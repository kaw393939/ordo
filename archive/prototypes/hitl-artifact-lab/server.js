import http from "node:http";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.join(__dirname, "public");
const DATA_PATH = path.join(__dirname, "data", "story.json");
const SCENARIOS_PATH = path.join(__dirname, "data", "scenarios.json");
const PORT = Number(process.env.PORT || 4327);

await loadDotEnv();

const baseSeedState = await readSeed();
const scenarioCatalog = await readScenarios();
let state = createScenarioState(scenarioCatalog[0], []);

const contentTypes = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "application/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml; charset=utf-8"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".ico", "image/x-icon"]
]);

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

    if (requestUrl.pathname.startsWith("/api/")) {
      await handleApi(req, res, requestUrl);
      return;
    }

    await servePublic(req, res, requestUrl);
  } catch (error) {
    sendJson(res, 500, {
      error: "internal_error",
      message: error instanceof Error ? error.message : String(error)
    });
  }
});

server.listen(PORT, () => {
  console.log(`HITL Artifact Lab running at http://localhost:${PORT}`);
});

async function loadDotEnv() {
  const envPath = path.join(__dirname, ".env");
  try {
    const raw = await fs.readFile(envPath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const equalsAt = trimmed.indexOf("=");
      if (equalsAt === -1) continue;
      const key = trimmed.slice(0, equalsAt).trim();
      const value = trimmed.slice(equalsAt + 1).trim().replace(/^["']|["']$/g, "");
      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

async function readSeed() {
  const raw = await fs.readFile(DATA_PATH, "utf8");
  return JSON.parse(raw);
}

async function readScenarios() {
  const raw = await fs.readFile(SCENARIOS_PATH, "utf8");
  const scenarios = JSON.parse(raw);
  if (!Array.isArray(scenarios) || scenarios.length === 0) {
    throw new Error("data/scenarios.json must contain at least one scenario.");
  }
  return scenarios;
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function now() {
  return new Date().toISOString();
}

function newId(prefix) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

function createScenarioState(scenario, feedback = []) {
  const next = clone(baseSeedState);
  const suffix = scenario.id;
  const nowIso = now();

  next.scenario = {
    id: scenario.id,
    name: scenario.name,
    shortLabel: scenario.shortLabel,
    description: scenario.description,
    revisionPrompt: scenario.revisionPrompt,
    staffNote: scenario.staffNote
  };
  next.feedback = clone(feedback);
  next.walkthrough = {
    status: "idle",
    stepIndex: 0,
    currentStep: "Ready",
    completedAt: null
  };

  next.matter = {
    ...next.matter,
    id: `matter-${suffix}`,
    managedConversationId: `conv-${suffix}`,
    title: scenario.matterTitle,
    customerName: scenario.customerName,
    customerRole: scenario.customerRole,
    serviceArea: scenario.serviceArea,
    urgency: scenario.urgency,
    status: "draft_in_progress"
  };

  next.qualification = {
    knownFacts: clone(scenario.knownFacts),
    missingFacts: clone(scenario.missingFacts),
    riskFlags: clone(scenario.riskFlags),
    recommendedServiceFit: scenario.recommendedServiceFit
  };

  next.artifact = {
    ...next.artifact,
    id: `artifact-estate-strategy-${suffix}`,
    managedConversationId: next.matter.managedConversationId,
    activeVersion: 1,
    approvedVersion: null,
    reviewStatus: "draft",
    publicationStatus: "private",
    versions: [
      buildInitialArtifactVersion(scenario, nowIso)
    ]
  };

  next.reviewPacket = {
    ...next.reviewPacket,
    id: `packet-${suffix}`,
    status: "prepared",
    assignment: "unassigned",
    customerSummary: scenario.customerSummary,
    recommendedHumanAction: scenario.recommendedHumanAction,
    privateStaffNotes: clone(scenario.privateStaffNotes),
    customerVisibleStatus: "Draft is being prepared."
  };

  next.workflow = {
    id: `workflow-${suffix}`,
    steps: clone(baseSeedState.workflow.steps)
  };

  next.conversation = {
    id: next.matter.managedConversationId,
    messages: [
      {
        id: `msg-seed-${suffix}`,
        role: "assistant",
        actorType: "ai",
        page: "/",
        text: scenario.initialMessage,
        createdAt: nowIso
      }
    ]
  };

  next.commands = [
    {
      id: `cmd-seed-${suffix}`,
      type: "create_free_artifact",
      actorType: "ai",
      businessPackId: next.matter.businessPackId,
      managedConversationId: next.matter.managedConversationId,
      targetType: "artifact",
      targetId: next.artifact.id,
      requestedCapability: "create_free_artifact",
      inputPayload: { scenarioId: scenario.id },
      validationResult: { ok: true },
      idempotencyKey: `seed-create-free-artifact-${suffix}`,
      expectedEvents: ["artifact.created", "artifact.version_created"],
      recoveryBehavior: "scenario seed can be replayed",
      status: "accepted",
      timestamp: nowIso
    }
  ];

  next.events = [
    {
      id: `evt-seed-created-${suffix}`,
      type: "artifact.created",
      aggregateType: "artifact",
      aggregateId: next.artifact.id,
      aggregateSequence: 1,
      businessPackId: next.matter.businessPackId,
      managedConversationId: next.matter.managedConversationId,
      actorType: "ai",
      causationId: `cmd-seed-${suffix}`,
      correlationId: `corr-seed-${suffix}`,
      schemaVersion: 1,
      privacyClassification: "customer_private",
      payload: { version: 1, reviewStatus: "draft", scenarioId: scenario.id },
      timestamp: nowIso
    },
    {
      id: `evt-seed-version-${suffix}`,
      type: "artifact.version_created",
      aggregateType: "artifact",
      aggregateId: next.artifact.id,
      aggregateSequence: 2,
      businessPackId: next.matter.businessPackId,
      managedConversationId: next.matter.managedConversationId,
      actorType: "ai",
      causationId: `cmd-seed-${suffix}`,
      correlationId: `corr-seed-${suffix}`,
      schemaVersion: 1,
      privacyClassification: "customer_private",
      payload: { version: 1, label: "AI first draft", scenarioId: scenario.id },
      timestamp: nowIso
    }
  ];
  next.promptPackets = [];
  next.idempotencyKeys = [];
  next.activeStage = "home";
  next.stages = clone(baseSeedState.stages);

  return next;
}

function buildInitialArtifactVersion(scenario, createdAt) {
  return {
    version: 1,
    label: "AI first draft",
    createdBy: "ai-companion",
    createdAt,
    reviewStatus: "draft",
    publicationStatus: "private",
    summary: scenario.artifactSummary,
    customerVisible: true,
    staffNotes: "AI-generated draft. Needs human review before final price, promise, or service commitment.",
    assumptions: clone(scenario.assumptions),
    money: clone(scenario.money),
    sections: [
      {
        id: "executive-summary",
        label: "Recommended path",
        kind: "narrative",
        content: scenario.executiveSummary
      },
      {
        id: "decision-map",
        label: "Decision map",
        kind: "steps",
        items: [
          "Confirm authority, deadlines, and immediate risk.",
          "Collect photos, records, and constraints before price or promise.",
          "Separate customer-visible assumptions from staff-only review notes.",
          "Compare three paths before committing to the business owner review.",
          "Route the current artifact version to staff for approval."
        ]
      },
      {
        id: "options",
        label: "Three options",
        kind: "options",
        items: clone(scenario.options)
      },
      {
        id: "boundaries",
        label: "Boundaries",
        kind: "list",
        items: [
          "This is not legal, tax, insurance, or financial advice.",
          "Final price and service promise require human review.",
          "Property, document, and authority assumptions must be verified before staff approval."
        ]
      }
    ],
    generatedAssets: [
      {
        id: "asset-room-risk-map",
        type: "image",
        status: "storyboard",
        title: "Scenario risk map concept",
        alt: "A privacy-safe generated visual concept showing the scenario's highest-risk parts of the estate workflow.",
        prompt: `Create a privacy-safe estate workflow visual for ${scenario.name}: ${scenario.description}. Editorial report style, no personal documents visible.`
      },
      {
        id: "asset-decision-curve",
        type: "data_visual",
        status: "storyboard",
        title: "Decision pressure curve",
        alt: "A data concept showing urgency rising as missing facts, costs, and family risk compound.",
        prompt: `Generate a clean business report visual showing decision pressure for ${scenario.name}.`
      }
    ]
  };
}

async function handleApi(req, res, requestUrl) {
  if (req.method === "GET" && requestUrl.pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      mode: hasOpenAIKey() ? "openai" : "storyboard",
      time: now()
    });
    return;
  }

  if (req.method === "GET" && requestUrl.pathname === "/api/state") {
    sendJson(res, 200, getProjection());
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/reset") {
    const body = await readJsonBody(req);
    const result = handleReset(body);
    sendJson(res, 200, result);
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/scenario") {
    const body = await readJsonBody(req);
    const result = handleScenarioSwitch(body);
    sendJson(res, result.ok ? 200 : 400, result);
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/feedback") {
    const body = await readJsonBody(req);
    const result = handleFeedback(body);
    sendJson(res, result.ok ? 200 : 400, result);
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/walkthrough") {
    const body = await readJsonBody(req);
    const result = handleWalkthrough(body);
    sendJson(res, 200, result);
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/chat") {
    const body = await readJsonBody(req);
    const result = await handleChat(body);
    sendJson(res, 200, result);
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/actions") {
    const body = await readJsonBody(req);
    const result = await handleAction(body);
    sendJson(res, 200, result);
    return;
  }

  if (req.method === "POST" && requestUrl.pathname === "/api/image") {
    const body = await readJsonBody(req);
    const result = await handleImageRequest(body);
    sendJson(res, 200, result);
    return;
  }

  sendJson(res, 404, { error: "not_found" });
}

async function servePublic(req, res, requestUrl) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" });
    res.end();
    return;
  }

  const pathname = decodeURIComponent(requestUrl.pathname);
  const hasFileExtension = Boolean(path.extname(pathname));
  const requested = hasFileExtension ? pathname : "/index.html";
  const normalized = path.normalize(requested).replace(/^(\.\.[/\\])+/, "");
  const filePath = path.resolve(PUBLIC_DIR, `.${normalized}`);

  if (!filePath.startsWith(path.resolve(PUBLIC_DIR))) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(filePath);
    const type = contentTypes.get(path.extname(filePath)) || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-store"
    });
    if (req.method !== "HEAD") res.end(data);
    else res.end();
  } catch (error) {
    if (error.code === "ENOENT") {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    throw error;
  }
}

async function readJsonBody(req) {
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 1_000_000) {
      throw new Error("Request body is too large.");
    }
  }
  return raw ? JSON.parse(raw) : {};
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(body);
}

function handleReset(body) {
  const scope = String(body.scope || "scenario");
  const currentScenario = getScenarioById(state.scenario?.id) || scenarioCatalog[0];
  const preservedFeedback = scope === "scenario" ? clone(state.feedback || []) : [];

  if (scope === "feedback") {
    state.feedback = [];
    appendEvent({
      type: "feedback.cleared",
      aggregateType: "workflow",
      aggregateId: state.workflow.id,
      actorType: "system",
      payload: { scope },
      privacyClassification: "internal"
    });
    return getProjection();
  }

  if (scope === "all") {
    state = createScenarioState(scenarioCatalog[0], []);
  } else {
    state = createScenarioState(currentScenario, preservedFeedback);
  }

  appendEvent({
    type: "prototype.reset",
    aggregateType: "workflow",
    aggregateId: state.workflow.id,
    actorType: "system",
    payload: { scope, scenarioId: state.scenario.id },
    privacyClassification: "internal"
  });
  return getProjection();
}

function handleScenarioSwitch(body) {
  const scenario = getScenarioById(body.scenarioId);
  if (!scenario) {
    return {
      ok: false,
      error: "scenario_not_found",
      message: "Scenario was not found.",
      state: getProjection()
    };
  }

  state = createScenarioState(scenario, clone(state.feedback || []));
  appendEvent({
    type: "scenario.selected",
    aggregateType: "workflow",
    aggregateId: state.workflow.id,
    actorType: "system",
    payload: { scenarioId: scenario.id },
    privacyClassification: "internal"
  });

  return {
    ok: true,
    message: `${scenario.shortLabel} scenario loaded.`,
    state: getProjection()
  };
}

function handleFeedback(body) {
  const note = String(body.note || "").trim();
  const type = String(body.type || "confusing").trim();
  const page = String(body.page || "/");
  const role = String(body.role || inferRoleFromPage(page));

  if (!note) {
    return {
      ok: false,
      error: "empty_feedback",
      message: "Feedback note is required.",
      state: getProjection()
    };
  }

  const feedback = {
    id: newId("fb"),
    scenarioId: state.scenario.id,
    scenarioLabel: state.scenario.shortLabel,
    page,
    stage: state.activeStage,
    role,
    type,
    note,
    artifactVersion: state.artifact.activeVersion,
    createdAt: now()
  };
  state.feedback.push(feedback);

  appendEvent({
    type: "feedback.submitted",
    aggregateType: "workflow",
    aggregateId: state.workflow.id,
    actorType: role,
    payload: {
      feedbackId: feedback.id,
      scenarioId: feedback.scenarioId,
      page,
      type,
      artifactVersion: feedback.artifactVersion
    },
    privacyClassification: "internal"
  });

  return {
    ok: true,
    message: "Feedback captured.",
    feedback,
    state: getProjection()
  };
}

function handleWalkthrough(body) {
  const status = String(body.status || "running");
  state.walkthrough = {
    status,
    stepIndex: Number(body.stepIndex || 0),
    currentStep: String(body.currentStep || "Walkthrough running"),
    completedAt: status === "complete" ? now() : null
  };

  appendEvent({
    type: status === "complete" ? "walkthrough.completed" : "walkthrough.step",
    aggregateType: "workflow",
    aggregateId: state.workflow.id,
    actorType: "system",
    payload: {
      status: state.walkthrough.status,
      stepIndex: state.walkthrough.stepIndex,
      currentStep: state.walkthrough.currentStep,
      scenarioId: state.scenario.id
    },
    privacyClassification: "internal"
  });

  return {
    ok: true,
    message: state.walkthrough.currentStep,
    state: getProjection()
  };
}

function getProjection() {
  return {
    mode: hasOpenAIKey() ? "openai" : "storyboard",
    openAI: {
      ready: hasOpenAIKey(),
      textModel: process.env.OPENAI_MODEL || "gpt-5.6",
      imageModel: process.env.OPENAI_IMAGE_MODEL || "gpt-image-2"
    },
    scenarios: scenarioCatalog.map((scenario) => ({
      id: scenario.id,
      name: scenario.name,
      shortLabel: scenario.shortLabel,
      description: scenario.description,
      customerRole: scenario.customerRole,
      urgency: scenario.urgency
    })),
    scenario: state.scenario,
    matter: state.matter,
    activeStage: state.activeStage,
    stages: state.stages,
    participants: state.participants,
    qualification: state.qualification,
    artifact: state.artifact,
    reviewPacket: state.reviewPacket,
    workflow: state.workflow,
    conversation: state.conversation,
    commands: state.commands,
    events: state.events,
    promptPackets: state.promptPackets,
    feedback: state.feedback || [],
    walkthrough: state.walkthrough,
    visibility: getVisibilityMatrix()
  };
}

function getScenarioById(scenarioId) {
  return scenarioCatalog.find((scenario) => scenario.id === scenarioId);
}

function getVisibilityMatrix() {
  return [
    { field: "Known facts", customer: true, staff: true, source: "qualification" },
    { field: "Missing facts", customer: true, staff: true, source: "qualification" },
    { field: "Risk flags", customer: true, staff: true, source: "qualification" },
    { field: "Artifact narrative", customer: true, staff: true, source: "artifact version" },
    { field: "AI prompt packets", customer: false, staff: true, source: "audit" },
    { field: "Private staff notes", customer: false, staff: true, source: "review packet" },
    { field: "Final price and promise", customer: true, staff: true, source: "approved artifact only" }
  ];
}

function hasOpenAIKey() {
  return Boolean(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.trim());
}

async function handleChat(body) {
  const text = String(body.message || "").trim();
  const role = String(body.role || inferRoleFromPage(body.page));
  const page = String(body.page || "/");

  if (!text) {
    return {
      ok: false,
      error: "empty_message",
      message: "Enter a message before sending."
    };
  }

  const userMessage = appendMessage({
    role: "user",
    actorType: role,
    page,
    text
  });

  const promptPacket = createPromptPacket({
    page,
    role,
    userMessage: text,
    mode: hasOpenAIKey() ? "openai" : "storyboard"
  });

  let answer;
  let source = "storyboard";
  let providerError = null;

  if (hasOpenAIKey()) {
    try {
      answer = await callOpenAIText({
        promptPacket,
        page,
        role,
        userMessage: text
      });
      source = "openai";
    } catch (error) {
      providerError = error instanceof Error ? error.message : String(error);
      answer = storyboardReply({ page, role, text, providerError });
    }
  } else {
    answer = storyboardReply({ page, role, text });
  }

  const assistantMessage = appendMessage({
    role: "assistant",
    actorType: "ai",
    page,
    text: answer
  });

  appendEvent({
    type: source === "openai" ? "ai.response.received" : "ai.storyboard_response.created",
    aggregateType: "conversation",
    aggregateId: state.conversation.id,
    actorType: "ai",
    causationId: userMessage.id,
    correlationId: promptPacket.id,
    payload: {
      page,
      role,
      messageId: assistantMessage.id,
      promptPacketId: promptPacket.id,
      providerError
    },
    privacyClassification: "customer_private"
  });

  return {
    ok: true,
    source,
    providerError,
    userMessage,
    assistantMessage,
    state: getProjection()
  };
}

function appendMessage({ role, actorType, page, text }) {
  const message = {
    id: newId("msg"),
    role,
    actorType,
    page,
    text,
    createdAt: now()
  };
  state.conversation.messages.push(message);
  return message;
}

function createPromptPacket({ page, role, userMessage, mode }) {
  const active = getActiveVersion();
  const packet = {
    id: newId("packet"),
    managedConversationId: state.matter.managedConversationId,
    artifactTarget: state.artifact.id,
    createdAt: now(),
    modelProviderRequest: {
      provider: mode === "openai" ? "openai" : "storyboard",
      model: mode === "openai" ? process.env.OPENAI_MODEL || "gpt-5.6" : "storyboard-deterministic"
    },
    privacyClassification: "customer_private",
    slotManifest: [
      "brand_tone",
      "privacy_rules",
      "artifact_state",
      "qualification_context",
      "role_context",
      "output_contract"
    ],
    capabilityContext: {
      role,
      page,
      allowedActions: role === "staff"
        ? ["summarize", "revise_staff_version", "prepare_customer_response"]
        : ["summarize", "suggest_revision", "prepare_handoff"]
    },
    businessPackContext: {
      businessPackId: state.matter.businessPackId,
      artifactType: state.artifact.type,
      rule: "AI may draft. Staff must approve final price, scope, risk, promise, and customer-facing commitment."
    },
    artifactSnapshot: {
      activeVersion: state.artifact.activeVersion,
      reviewStatus: state.artifact.reviewStatus,
      publicationStatus: state.artifact.publicationStatus,
      summary: active.summary
    },
    outputContract: {
      format: "plain_text",
      maxLength: 1200,
      mustNot: [
        "make legal, tax, financial, or insurance claims",
        "approve final pricing without staff",
        "hide missing facts"
      ]
    },
    tokenCostBudget: {
      intent: "prototype_small_response",
      maxOutputTokens: 900
    },
    userMessage
  };

  state.promptPackets.push(packet);
  return packet;
}

async function callOpenAIText({ promptPacket, page, role, userMessage }) {
  const model = process.env.OPENAI_MODEL || "gpt-5.6";
  const input = [
    `Current page: ${page}`,
    `Current role: ${role}`,
    `Matter: ${JSON.stringify(state.matter)}`,
    `Qualification: ${JSON.stringify(state.qualification)}`,
    `Artifact active version: ${JSON.stringify(getActiveVersion())}`,
    `Prompt packet: ${JSON.stringify(promptPacket)}`,
    `User message: ${userMessage}`
  ].join("\n\n");

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      instructions: [
        "You are the Legacy Defenders Strategy Companion inside a HITL workflow prototype.",
        "Help prepare and revise reviewable business artifacts.",
        "Be concrete, concise, and careful about boundaries.",
        "Never approve final price, scope, risk, promise, legal claims, tax claims, or provider commitments.",
        "When facts are missing, name them clearly and route to human review."
      ].join(" "),
      input,
      max_output_tokens: 900,
      store: false
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI text request failed with ${response.status}: ${errorText.slice(0, 400)}`);
  }

  const payload = await response.json();
  const text = extractOutputText(payload);
  if (!text) {
    throw new Error("OpenAI text response did not include output text.");
  }
  return text;
}

function extractOutputText(payload) {
  if (typeof payload.output_text === "string") {
    return payload.output_text.trim();
  }

  if (Array.isArray(payload.output)) {
    const parts = [];
    for (const item of payload.output) {
      if (!Array.isArray(item.content)) continue;
      for (const content of item.content) {
        if (typeof content.text === "string") parts.push(content.text);
        if (typeof content.output_text === "string") parts.push(content.output_text);
      }
    }
    return parts.join("\n").trim();
  }

  return "";
}

function storyboardReply({ page, role, text, providerError = null }) {
  const lower = text.toLowerCase();
  const prefix = providerError
    ? "The live model call failed, so I am using storyboard mode for this turn. "
    : "";

  if (role === "staff" || page.startsWith("/staff")) {
    if (lower.includes("approve") || lower.includes("send")) {
      return `${prefix}Before approval, confirm authority, photos, insurance, and price boundaries. Then approve only the specific artifact version you intend to send back to ${state.matter.customerName}.`;
    }
    return `${prefix}Staff review should focus on the promise: scope, exclusions, risk, price range, and what the customer can safely rely on. I would tighten the proposal around a staged triage visit, photo review, and a bounded next-step fee.`;
  }

  if (lower.includes("price") || lower.includes("cost")) {
    return `${prefix}I can help frame a range, but the final price belongs to the human reviewer. For now, the draft should show cost pressure, missing facts, and three paths instead of a fixed promise.`;
  }

  if (lower.includes("photo") || lower.includes("image")) {
    return `${prefix}Add photos for the exterior, basement, kitchen, baths, mechanicals, roof line, and any rooms with water or structural concerns. The artifact can generate privacy-safe visuals from those facts without exposing personal documents.`;
  }

  if (page.includes("approval")) {
    return `${prefix}This version is ready for customer acceptance only after staff approval. Review the assumptions, exclusions, and next action, then accept or ask for a staff revision.`;
  }

  if (page.includes("submit-review")) {
    return `${prefix}The handoff packet should include the customer summary, risk flags, missing facts, current artifact version, and the exact question staff must answer.`;
  }

  return `${prefix}I would turn that into a reviewable artifact update: clarify the urgency, preserve the missing facts, and keep final commitments for the human reviewer. The next useful step is to revise the draft, then send the packet to staff.`;
}

async function handleAction(body) {
  const action = normalizeAction(body.action);
  const actorType = String(body.actorType || "customer");
  const payload = body.payload && typeof body.payload === "object" ? body.payload : {};
  const idempotencyKey = String(body.idempotencyKey || `${action}:${actorType}:${crypto.randomUUID()}`);

  if (state.idempotencyKeys.includes(idempotencyKey)) {
    return {
      ok: true,
      duplicate: true,
      action,
      message: "Duplicate command ignored.",
      state: getProjection()
    };
  }

  state.idempotencyKeys.push(idempotencyKey);

  const command = appendCommand({
    type: action,
    actorType,
    targetType: action.includes("review") ? "review_packet" : "artifact",
    targetId: action.includes("review") ? state.reviewPacket.id : state.artifact.id,
    idempotencyKey,
    payload
  });

  const result = applyAction(action, actorType, payload, command);
  return {
    ok: true,
    duplicate: false,
    action,
    command,
    message: result.message,
    nextRoute: result.nextRoute,
    state: getProjection()
  };
}

function normalizeAction(action) {
  return String(action || "")
    .trim()
    .toLowerCase()
    .replace(/_/g, "-");
}

function appendCommand({ type, actorType, targetType, targetId, idempotencyKey, payload }) {
  const command = {
    id: newId("cmd"),
    type,
    actorType,
    businessPackId: state.matter.businessPackId,
    managedConversationId: state.matter.managedConversationId,
    targetType,
    targetId,
    requestedCapability: capabilityForAction(type),
    inputPayload: payload,
    validationResult: { ok: true },
    idempotencyKey,
    expectedEvents: expectedEventsForAction(type),
    recoveryBehavior: "command can be retried with the same idempotency key",
    status: "accepted",
    timestamp: now()
  };
  state.commands.push(command);
  return command;
}

function capabilityForAction(action) {
  const map = {
    "generate-prequal": "create_free_artifact",
    "open-first-draft": "view_customer_artifact",
    "create-customer-revision": "revise_draft",
    "request-human-review": "request_human_review",
    "staff-revise": "revise_staff_version",
    "approve-artifact": "approve_artifact",
    "customer-accept": "accept_customer_visible_artifact"
  };
  return map[action] || "prototype_action";
}

function expectedEventsForAction(action) {
  const map = {
    "generate-prequal": ["qualification.prepared"],
    "open-first-draft": ["artifact.viewed"],
    "create-customer-revision": ["artifact.version_created"],
    "request-human-review": ["artifact.review_requested", "handoff_packet.queued"],
    "staff-revise": ["artifact.version_created", "artifact.human_reviewed"],
    "approve-artifact": ["artifact.approved", "artifact.published"],
    "customer-accept": ["proposal.accepted"]
  };
  return map[action] || ["prototype.event"];
}

function applyAction(action, actorType, payload, command) {
  switch (action) {
    case "generate-prequal":
      setStage("customer_prequal");
      setWorkflowStep("qualify", "complete");
      appendEvent({
        type: "qualification.prepared",
        aggregateType: "work_matter",
        aggregateId: state.matter.id,
        actorType,
        causationId: command.id,
        payload: {
          knownFactCount: state.qualification.knownFacts.length,
          missingFactCount: state.qualification.missingFacts.length,
          riskFlagCount: state.qualification.riskFlags.length
        }
      });
      return {
        message: "Pre-qualification prepared.",
        nextRoute: "/customer/prequal"
      };

    case "open-first-draft":
      setStage("customer_draft");
      appendEvent({
        type: "artifact.viewed",
        aggregateType: "artifact",
        aggregateId: state.artifact.id,
        actorType,
        causationId: command.id,
        payload: { version: state.artifact.activeVersion, route: "/customer/draft" }
      });
      return {
        message: "First draft opened.",
        nextRoute: "/customer/draft"
      };

    case "create-customer-revision":
      createCustomerRevision(actorType, payload, command.id);
      setStage("customer_revise");
      setWorkflowStep("customer-revise", "complete");
      return {
        message: "Customer revision saved as a new artifact version.",
        nextRoute: "/customer/revise"
      };

    case "request-human-review":
      state.artifact.reviewStatus = "human_review_requested";
      state.reviewPacket.status = "queued";
      state.reviewPacket.assignment = "staff-owner";
      state.reviewPacket.customerVisibleStatus = "A human reviewer is checking scope, price boundaries, and next steps.";
      state.matter.status = "awaiting_staff_review";
      setStage("human_review");
      setWorkflowStep("human-review", "ready");
      appendEvent({
        type: "artifact.review_requested",
        aggregateType: "artifact",
        aggregateId: state.artifact.id,
        actorType,
        causationId: command.id,
        payload: {
          version: state.artifact.activeVersion,
          reviewPacketId: state.reviewPacket.id
        }
      });
      appendEvent({
        type: "handoff_packet.queued",
        aggregateType: "review_packet",
        aggregateId: state.reviewPacket.id,
        actorType,
        causationId: command.id,
        payload: {
          assignment: state.reviewPacket.assignment,
          customerVisibleStatus: state.reviewPacket.customerVisibleStatus
        }
      });
      return {
        message: "Handoff packet queued for staff review.",
        nextRoute: "/staff/queue"
      };

    case "staff-revise":
      createStaffRevision(actorType, payload, command.id);
      setWorkflowStep("human-review", "complete");
      setWorkflowStep("staff-approval", "ready");
      return {
        message: "Staff revision created.",
        nextRoute: "/staff/review"
      };

    case "approve-artifact":
      state.artifact.reviewStatus = "approved";
      state.artifact.publicationStatus = "customer_visible";
      state.artifact.approvedVersion = state.artifact.activeVersion;
      state.reviewPacket.status = "responded";
      state.reviewPacket.customerVisibleStatus = "A staff-reviewed proposal is ready for your acceptance.";
      state.matter.status = "awaiting_customer_acceptance";
      setStage("customer_acceptance");
      setWorkflowStep("staff-approval", "complete");
      setWorkflowStep("customer-acceptance", "ready");
      appendEvent({
        type: "artifact.approved",
        aggregateType: "artifact",
        aggregateId: state.artifact.id,
        actorType,
        causationId: command.id,
        payload: {
          approvedVersion: state.artifact.approvedVersion,
          reviewStatus: state.artifact.reviewStatus
        }
      });
      appendEvent({
        type: "artifact.published",
        aggregateType: "artifact",
        aggregateId: state.artifact.id,
        actorType,
        causationId: command.id,
        payload: {
          publicationStatus: state.artifact.publicationStatus,
          customerVisible: true
        }
      });
      return {
        message: "Approved version sent back to the customer.",
        nextRoute: "/customer/approval"
      };

    case "customer-accept":
      state.matter.status = "accepted";
      setWorkflowStep("customer-acceptance", "complete");
      appendEvent({
        type: "proposal.accepted",
        aggregateType: "work_matter",
        aggregateId: state.matter.id,
        actorType,
        causationId: command.id,
        payload: {
          acceptedArtifactId: state.artifact.id,
          acceptedVersion: state.artifact.approvedVersion || state.artifact.activeVersion
        }
      });
      return {
        message: "Customer accepted the approved proposal.",
        nextRoute: "/customer/approval"
      };

    default:
      appendEvent({
        type: "prototype.event",
        aggregateType: "workflow",
        aggregateId: state.workflow.id,
        actorType,
        causationId: command.id,
        payload: { action, payload }
      });
      return {
        message: "Prototype action recorded.",
        nextRoute: "/workflow/timeline"
      };
  }
}

function createCustomerRevision(actorType, payload, causationId) {
  const previous = getActiveVersion();
  const nextVersion = previous.version + 1;
  const revisionText = String(payload.revisionText || state.scenario.revisionPrompt || "Customer asked for a clearer explanation before staff review.");
  const revised = clone(previous);

  revised.version = nextVersion;
  revised.label = "Customer revised draft";
  revised.createdBy = actorType;
  revised.createdAt = now();
  revised.reviewStatus = "draft";
  revised.publicationStatus = "private";
  revised.summary = "Customer revised the AI draft before human review.";
  revised.staffNotes = "Customer revision added. Still requires human review before final promise or price.";
  revised.assumptions = [
    ...new Set([
      ...previous.assumptions,
      "Customer prefers a clear staged plan over a single all-or-nothing sale decision."
    ])
  ];
  revised.sections = previous.sections.map((section) => {
    if (section.id !== "executive-summary") return clone(section);
    return {
      ...clone(section),
      content: `${section.content} Customer revision: ${revisionText}`
    };
  });
  revised.sections.push({
    id: "customer-revision",
    label: "Customer revision note",
    kind: "narrative",
    content: revisionText
  });

  state.artifact.versions.push(revised);
  state.artifact.activeVersion = nextVersion;
  state.artifact.reviewStatus = "draft";
  state.artifact.publicationStatus = "private";

  appendEvent({
    type: "artifact.version_created",
    aggregateType: "artifact",
    aggregateId: state.artifact.id,
    actorType,
    causationId,
    payload: {
      fromVersion: previous.version,
      version: nextVersion,
      label: revised.label,
      reason: "customer_revision"
    }
  });
}

function createStaffRevision(actorType, payload, causationId) {
  const previous = getActiveVersion();
  const nextVersion = previous.version + 1;
  const staffNote = String(payload.staffNote || state.scenario.staffNote || "Staff narrowed the next step and preserved human approval boundaries.");
  const revised = clone(previous);

  revised.version = nextVersion;
  revised.label = "Staff reviewed proposal";
  revised.createdBy = actorType;
  revised.createdAt = now();
  revised.reviewStatus = "human_reviewed";
  revised.publicationStatus = "private";
  revised.summary = "Staff revised the proposal into a customer-ready version pending approval.";
  revised.staffNotes = staffNote;
  revised.money = [
    { "label": "Triage visit", "value": "$475", "detail": "Initial paid review, photo analysis, and action plan. Placeholder for prototype." },
    { "label": "Potential avoidable loss", "value": "$22k-$48k", "detail": "Estimate remains a decision-support range, not a guarantee." },
    { "label": "Response window", "value": "48 hours", "detail": "Customer should respond while bills and access windows are still manageable." }
  ];
  revised.sections.push({
    id: "staff-proposal",
    label: "Staff proposal",
    kind: "narrative",
    content: "Staff recommends a bounded triage engagement before any sale recommendation. The approved promise is to review authority documents, photo evidence, immediate carrying costs, cleanout risk, and decision paths. Final legal, tax, insurance, repair, and sale decisions remain outside the AI artifact."
  });
  revised.sections.push({
    id: "approved-next-action",
    label: "Approved next action",
    kind: "steps",
    items: [
      `${state.matter.customerName} uploads authority documents and room photos.`,
      "Legacy Defenders confirms service fit and schedules the triage review.",
      "Staff returns a service plan with scope, exclusions, and any referral needs.",
      `${state.matter.customerName} chooses whether to proceed with cleanout support, sale preparation, or a controlled as-is option.`
    ]
  });

  state.artifact.versions.push(revised);
  state.artifact.activeVersion = nextVersion;
  state.artifact.reviewStatus = "human_reviewed";
  state.reviewPacket.status = "reviewed";
  state.reviewPacket.customerVisibleStatus = "Staff is finalizing an approved proposal.";

  appendEvent({
    type: "artifact.version_created",
    aggregateType: "artifact",
    aggregateId: state.artifact.id,
    actorType,
    causationId,
    payload: {
      fromVersion: previous.version,
      version: nextVersion,
      label: revised.label,
      reason: "staff_revision"
    }
  });
  appendEvent({
    type: "artifact.human_reviewed",
    aggregateType: "artifact",
    aggregateId: state.artifact.id,
    actorType,
    causationId,
    payload: {
      version: nextVersion,
      reviewStatus: state.artifact.reviewStatus,
      reviewPacketId: state.reviewPacket.id
    }
  });
}

function setStage(stageId) {
  state.activeStage = stageId;
  const activeIndex = state.stages.findIndex((stage) => stage.id === stageId);
  state.stages = state.stages.map((stage, index) => {
    if (index < activeIndex) return { ...stage, status: "complete" };
    if (index === activeIndex) return { ...stage, status: "ready" };
    if (stage.id === "customer_acceptance") return { ...stage, status: "blocked" };
    return { ...stage, status: "waiting" };
  });
}

function setWorkflowStep(stepId, status) {
  state.workflow.steps = state.workflow.steps.map((step) => (
    step.id === stepId ? { ...step, status } : step
  ));
}

function getActiveVersion() {
  return state.artifact.versions.find((version) => version.version === state.artifact.activeVersion)
    || state.artifact.versions[state.artifact.versions.length - 1];
}

function appendEvent({
  type,
  aggregateType,
  aggregateId,
  actorType,
  causationId = null,
  correlationId = null,
  payload = {},
  privacyClassification = "customer_private"
}) {
  const aggregateEvents = state.events.filter((event) => (
    event.aggregateType === aggregateType && event.aggregateId === aggregateId
  ));
  const event = {
    id: newId("evt"),
    type,
    aggregateType,
    aggregateId,
    aggregateSequence: aggregateEvents.length + 1,
    businessPackId: state.matter.businessPackId,
    managedConversationId: state.matter.managedConversationId,
    actorType,
    causationId,
    correlationId: correlationId || causationId || newId("corr"),
    schemaVersion: 1,
    privacyClassification,
    payload,
    timestamp: now()
  };
  state.events.push(event);
  return event;
}

function inferRoleFromPage(page) {
  return String(page || "").startsWith("/staff") ? "staff" : "customer";
}

async function handleImageRequest(body) {
  const assetId = String(body.assetId || "asset-room-risk-map");
  const active = getActiveVersion();
  const asset = active.generatedAssets.find((candidate) => candidate.id === assetId)
    || active.generatedAssets[0];

  if (!asset) {
    return {
      ok: false,
      error: "asset_not_found",
      message: "No generated asset is available on the active artifact version."
    };
  }

  if (!hasOpenAIKey()) {
    asset.status = "storyboard";
    asset.generatedAt = now();
    return {
      ok: true,
      source: "storyboard",
      asset,
      message: "Storyboard asset retained. Add OPENAI_API_KEY to generate a real image."
    };
  }

  const promptPacket = createPromptPacket({
    page: String(body.page || "/customer/draft"),
    role: String(body.role || "customer"),
    userMessage: `Generate image asset ${asset.id}: ${asset.prompt}`,
    mode: "openai"
  });

  try {
    const image = await callOpenAIImage(asset.prompt);
    asset.status = "generated";
    asset.generatedAt = now();
    asset.src = image.src;
    asset.mimeType = image.mimeType;

    appendEvent({
      type: "artifact.image_generated",
      aggregateType: "artifact",
      aggregateId: state.artifact.id,
      actorType: "ai",
      correlationId: promptPacket.id,
      payload: {
        version: active.version,
        assetId: asset.id,
        promptPacketId: promptPacket.id
      }
    });

    return {
      ok: true,
      source: "openai",
      asset,
      state: getProjection()
    };
  } catch (error) {
    asset.status = "storyboard";
    asset.providerError = error instanceof Error ? error.message : String(error);
    return {
      ok: true,
      source: "storyboard",
      asset,
      providerError: asset.providerError,
      message: "Image generation failed, so the prototype kept the storyboard visual."
    };
  }
}

async function callOpenAIImage(prompt) {
  const model = process.env.OPENAI_IMAGE_MODEL || "gpt-image-2";
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model,
      prompt,
      size: "1024x1024",
      quality: "medium",
      output_format: "png"
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI image request failed with ${response.status}: ${errorText.slice(0, 400)}`);
  }

  const payload = await response.json();
  const first = Array.isArray(payload.data) ? payload.data[0] : null;
  if (!first) throw new Error("OpenAI image response did not include image data.");

  if (first.b64_json) {
    return {
      src: `data:image/png;base64,${first.b64_json}`,
      mimeType: "image/png"
    };
  }

  if (first.url) {
    return {
      src: first.url,
      mimeType: "image/png"
    };
  }

  throw new Error("OpenAI image response did not include b64_json or url.");
}
