import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");
const port = Number(process.env.SMOKE_PORT || 4577);
const baseUrl = `http://127.0.0.1:${port}`;

const server = spawn(process.execPath, ["server.js"], {
  cwd: projectRoot,
  env: {
    ...process.env,
    PORT: String(port),
    OPENAI_API_KEY: ""
  },
  stdio: ["ignore", "pipe", "pipe"]
});

let stdout = "";
let stderr = "";
server.stdout.on("data", (chunk) => {
  stdout += chunk.toString();
});
server.stderr.on("data", (chunk) => {
  stderr += chunk.toString();
});

try {
  await waitForHealth();
  await assertRoutes();
  await assertAssets();
  await assertScenarioAndFeedbackWorkflow();
  await assertApiWorkflow();
  console.log("Smoke QA passed.");
} finally {
  server.kill();
}

async function waitForHealth() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 6000) {
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {
      await delay(120);
    }
  }

  throw new Error(`Server did not become healthy.\nstdout:\n${stdout}\nstderr:\n${stderr}`);
}

async function assertRoutes() {
  const routes = [
    "/",
    "/customer/prequal",
    "/customer/draft",
    "/customer/revise",
    "/customer/submit-review",
    "/staff/queue",
    "/staff/review",
    "/customer/approval",
    "/workflow/timeline"
  ];

  for (const route of routes) {
    const response = await fetch(`${baseUrl}${route}`);
    assert.equal(response.status, 200, `${route} should render`);
    const html = await response.text();
    assert.match(html, /HITL Artifact Lab/, `${route} should use the app shell`);
  }
}

async function assertAssets() {
  const css = await fetch(`${baseUrl}/styles.css`);
  assert.equal(css.status, 200, "styles.css should load");
  assert.match(await css.text(), /\.artifact/, "styles should include artifact rules");

  const js = await fetch(`${baseUrl}/app.js`);
  assert.equal(js.status, 200, "app.js should load");
  assert.match(await js.text(), /renderStaffReview/, "client should include staff review UI");
}

async function assertScenarioAndFeedbackWorkflow() {
  let state = await getJson("/api/state");
  assert.equal(state.scenarios.length, 4, "scenario catalog should include four scenarios");
  assert.equal(state.scenario.id, "dana-urgent-bills");
  assert.ok(state.visibility.some((row) => row.field === "Private staff notes" && row.customer === false && row.staff === true));

  for (const scenario of state.scenarios) {
    const switched = await postJson("/api/scenario", { scenarioId: scenario.id });
    assert.equal(switched.ok, true, `${scenario.id} should switch`);
    assert.equal(switched.state.scenario.id, scenario.id);
    assert.equal(switched.state.artifact.activeVersion, 1);
    assert.equal(switched.state.reviewPacket.status, "prepared");
  }

  state = await postJson("/api/scenario", { scenarioId: "sam-authority-uncertain" });
  assert.equal(state.state.matter.customerName, "Sam Patel");
  assert.ok(state.state.qualification.riskFlags.some((risk) => risk.label === "Authority unclear"));

  const feedback = await postJson("/api/feedback", {
    page: "/customer/draft",
    role: "customer",
    type: "wrong-role-visibility",
    note: "Make sure private staff notes never appear on the customer draft."
  });
  assert.equal(feedback.ok, true);
  assert.equal(feedback.state.feedback.length, 1);
  assert.equal(feedback.state.feedback[0].artifactVersion, 1);
  assert.ok(feedback.state.events.some((event) => event.type === "feedback.submitted"));

  state = await postJson("/api/reset", { scope: "scenario" });
  assert.equal(state.scenario.id, "sam-authority-uncertain");
  assert.equal(state.feedback.length, 1, "scenario reset should preserve tester feedback");
  assert.equal(state.artifact.activeVersion, 1);

  state = await postJson("/api/reset", { scope: "feedback" });
  assert.equal(state.feedback.length, 0, "feedback reset should clear tester notes");

  state = await postJson("/api/reset", { scope: "all" });
  assert.equal(state.scenario.id, "dana-urgent-bills", "whole lab reset should return to first scenario");
}

async function assertApiWorkflow() {
  let state = await getJson("/api/state");
  assert.equal(state.mode, "storyboard");
  assert.equal(state.artifact.activeVersion, 1);
  assert.equal(state.artifact.reviewStatus, "draft");

  const chat = await postJson("/api/chat", {
    message: "Can you make this easier for my sibling to understand?",
    role: "customer",
    page: "/"
  });
  assert.equal(chat.ok, true);
  assert.equal(chat.source, "storyboard");
  assert.ok(chat.assistantMessage.text.length > 40);
  assert.equal(chat.state.promptPackets.length, 1);

  const first = await postJson("/api/actions", {
    action: "generate-prequal",
    actorType: "customer",
    idempotencyKey: "smoke-generate-prequal"
  });
  assert.equal(first.ok, true);
  assert.equal(first.state.activeStage, "customer_prequal");

  const duplicate = await postJson("/api/actions", {
    action: "generate-prequal",
    actorType: "customer",
    idempotencyKey: "smoke-generate-prequal"
  });
  assert.equal(duplicate.duplicate, true);

  await postJson("/api/actions", {
    action: "open-first-draft",
    actorType: "customer",
    idempotencyKey: "smoke-open-first-draft"
  });

  state = await postWorkflowAction("create-customer-revision", "customer", {
    revisionText: "Add a clearer explanation of the ten day bill pressure and the photo checklist."
  });
  assert.equal(state.artifact.activeVersion, 2);
  assert.equal(state.artifact.versions.length, 2);

  state = await postWorkflowAction("request-human-review", "customer");
  assert.equal(state.artifact.reviewStatus, "human_review_requested");
  assert.equal(state.reviewPacket.status, "queued");

  state = await postWorkflowAction("staff-revise", "staff", {
    staffNote: "Staff reviewed scope, placeholder price, exclusions, and response window."
  });
  assert.equal(state.artifact.activeVersion, 3);
  assert.equal(state.artifact.reviewStatus, "human_reviewed");

  state = await postWorkflowAction("approve-artifact", "staff");
  assert.equal(state.artifact.reviewStatus, "approved");
  assert.equal(state.artifact.publicationStatus, "customer_visible");
  assert.equal(state.artifact.approvedVersion, 3);
  assert.equal(state.activeStage, "customer_acceptance");

  state = await postWorkflowAction("customer-accept", "customer");
  assert.equal(state.matter.status, "accepted");
  assert.ok(state.events.some((event) => event.type === "proposal.accepted"));

  const walkthrough = await postJson("/api/walkthrough", {
    status: "complete",
    stepIndex: 8,
    currentStep: "Walkthrough complete"
  });
  assert.equal(walkthrough.state.walkthrough.status, "complete");
  assert.ok(walkthrough.state.events.some((event) => event.type === "walkthrough.completed"));

  state = await postJson("/api/reset", { scope: "scenario" });
  assert.equal(state.artifact.activeVersion, 1);
  assert.equal(state.artifact.reviewStatus, "draft");
}

async function postWorkflowAction(action, actorType, payload = {}) {
  const result = await postJson("/api/actions", {
    action,
    actorType,
    payload,
    idempotencyKey: `smoke-${action}-${Date.now()}-${Math.random()}`
  });
  assert.equal(result.ok, true, `${action} should succeed`);
  return result.state;
}

async function getJson(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`);
  assert.equal(response.status, 200, `${pathname} should return 200`);
  return response.json();
}

async function postJson(pathname, body) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  assert.equal(response.status, 200, `${pathname} should return 200`);
  return response.json();
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
