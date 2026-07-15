const routes = [
  { path: "/", label: "Home chat", role: "customer" },
  { path: "/customer/prequal", label: "Pre-qual", role: "customer" },
  { path: "/customer/draft", label: "Draft", role: "customer" },
  { path: "/customer/revise", label: "Revise", role: "customer" },
  { path: "/customer/submit-review", label: "Submit", role: "customer" },
  { path: "/staff/queue", label: "Queue", role: "staff" },
  { path: "/staff/review", label: "Staff review", role: "staff" },
  { path: "/customer/approval", label: "Approval", role: "customer" },
  { path: "/workflow/timeline", label: "Audit", role: "staff" }
];

const app = document.querySelector("#app");
const ui = {
  data: null,
  chatOpen: false,
  feedbackOpen: false,
  walkthroughRunning: false,
  walkthroughStep: "",
  busy: null,
  toast: ""
};

document.addEventListener("click", handleDocumentClick);
document.addEventListener("submit", handleSubmit);
document.addEventListener("change", handleDocumentChange);
window.addEventListener("popstate", () => loadState());

await loadState();

async function loadState() {
  const response = await fetch("/api/state");
  ui.data = await response.json();
  render();
}

function render() {
  if (!ui.data) return;

  const path = normalizePath(window.location.pathname);
  const route = routes.find((candidate) => candidate.path === path) || routes[0];
  const page = renderPage(path, ui.data, route);

  app.innerHTML = `
    <div class="app-shell">
      <a class="skip-link" href="#main-content">Skip to workflow</a>
      ${renderSidebar(ui.data, path)}
      <div class="workspace">
        ${renderTopbar(ui.data, route)}
        <main class="workspace-main" id="main-content">
          ${page}
        </main>
      </div>
      ${path === "/" ? "" : renderFab(ui.data, route)}
      ${renderFeedbackDrawer(ui.data, route)}
      ${ui.toast ? `<div class="toast" role="status">${escapeHtml(ui.toast)}</div>` : ""}
    </div>
  `;
}

function renderPage(path, data, route) {
  switch (path) {
    case "/customer/prequal":
      return renderPrequal(data);
    case "/customer/draft":
      return renderDraft(data, route);
    case "/customer/revise":
      return renderRevision(data, route);
    case "/customer/submit-review":
      return renderSubmitReview(data);
    case "/staff/queue":
      return renderStaffQueue(data);
    case "/staff/review":
      return renderStaffReview(data, route);
    case "/customer/approval":
      return renderApproval(data, route);
    case "/workflow/timeline":
      return renderTimeline(data);
    case "/":
    default:
      return renderHome(data);
  }
}

function renderTopbar(data, route) {
  return `
    <header class="topbar">
      <div>
        <p class="eyebrow">HITL Artifact Lab</p>
        <h1>${escapeHtml(route.label)}</h1>
      </div>
      <div class="topbar-meta">
        <span class="matter-chip">${escapeHtml(data.scenario.shortLabel)} scenario</span>
        <span class="mode-badge ${data.mode === "openai" ? "mode-openai" : "mode-story"}">
          ${data.mode === "openai" ? "OpenAI ready" : "Storyboard mode"}
        </span>
        ${data.walkthrough?.status === "running" ? `<span class="matter-chip">Walkthrough: ${escapeHtml(data.walkthrough.currentStep)}</span>` : ""}
        <span class="matter-chip">${escapeHtml(data.matter.status.replaceAll("_", " "))}</span>
      </div>
    </header>
  `;
}

function renderSidebar(data, currentPath) {
  const nav = routes.map((route) => `
    <a class="nav-link ${currentPath === route.path ? "is-active" : ""}" href="${route.path}" data-route>
      <span>${escapeHtml(route.label)}</span>
      <small>${escapeHtml(route.role)}</small>
    </a>
  `).join("");

  const stages = data.stages.map((stage) => `
    <a class="stage-step ${stage.status}" href="${stage.route}" data-route>
      <span class="stage-dot" aria-hidden="true"></span>
      <span>
        <strong>${escapeHtml(stage.label)}</strong>
        <small>${escapeHtml(stage.status)}</small>
      </span>
    </a>
  `).join("");

  return `
    <aside class="sidebar" aria-label="Workflow navigation">
      <div class="brand-block">
        <div class="brand-mark">LD</div>
        <div>
          <strong>Legacy Defenders</strong>
          <small>AI to human review lab</small>
        </div>
      </div>
      <section class="scenario-switcher" aria-label="Scenario selection">
        <label for="scenarioSelect">Scenario</label>
        <select id="scenarioSelect" data-scenario-select>
          ${data.scenarios.map((scenario) => `
            <option value="${escapeAttribute(scenario.id)}" ${scenario.id === data.scenario.id ? "selected" : ""}>
              ${escapeHtml(scenario.shortLabel)}
            </option>
          `).join("")}
        </select>
        <p>${escapeHtml(data.scenario.description)}</p>
      </section>
      <nav class="primary-nav">${nav}</nav>
      <section class="stage-rail" aria-label="Current workflow stage">
        <h2>Process</h2>
        ${stages}
      </section>
    </aside>
  `;
}

function renderHome(data) {
  const version = getActiveVersion(data);
  return `
    <section class="home-grid">
      <div class="home-chat">
        <div class="panel-heading">
          <p class="eyebrow">Customer role</p>
          <h2>Start with the estate problem</h2>
          <p>${escapeHtml(data.matter.customerName)} is using AI to shape a first draft before any human promise is made.</p>
        </div>
        ${renderChat(data, { embedded: true, role: "customer" })}
      </div>
      <div class="home-status">
        ${renderScenarioPanel(data)}
        ${renderMatterCard(data)}
        <section class="panel">
          <div class="panel-heading compact">
            <p class="eyebrow">Next click</p>
            <h2>Walk the staged workflow</h2>
          </div>
          <div class="action-stack">
            <button class="command-button primary" data-run-walkthrough ${ui.walkthroughRunning ? "disabled" : ""}>
              ${ui.walkthroughRunning ? "Running walkthrough..." : "Run guided walkthrough"}
            </button>
            <button class="command-button primary" data-action="generate-prequal">Prepare pre-qual summary</button>
            <button class="command-button" data-action="open-first-draft">Open AI first draft</button>
            <a class="command-button ghost" href="/workflow/timeline" data-route>View audit trail</a>
          </div>
          ${ui.walkthroughStep ? `<p class="walkthrough-status">${escapeHtml(ui.walkthroughStep)}</p>` : ""}
        </section>
        <section class="document-glance">
          <div>
            <p class="eyebrow">Current artifact</p>
            <h2>${escapeHtml(data.artifact.title)}</h2>
            <p>${escapeHtml(version.summary)}</p>
          </div>
          <div class="glance-metrics">
            ${version.money.map((item) => `
              <span><strong>${escapeHtml(item.value)}</strong>${escapeHtml(item.label)}</span>
            `).join("")}
          </div>
        </section>
      </div>
    </section>
  `;
}

function renderPrequal(data) {
  return `
    <section class="page-grid two-col">
      <div class="stack">
        <section class="panel">
          <div class="panel-heading">
            <p class="eyebrow">Customer pre-qualification</p>
            <h2>Facts, gaps, and fit</h2>
            <p>The AI is translating chat into a reviewable intake summary, not making a final commitment.</p>
          </div>
          <div class="summary-strip">
            <span><strong>${data.qualification.knownFacts.length}</strong> known facts</span>
            <span><strong>${data.qualification.missingFacts.length}</strong> missing facts</span>
            <span><strong>${data.qualification.riskFlags.length}</strong> risk flags</span>
          </div>
        </section>
        <section class="panel">
          <h2>Known facts</h2>
          ${renderList(data.qualification.knownFacts)}
        </section>
        <section class="panel">
          <h2>Missing before staff approval</h2>
          ${renderList(data.qualification.missingFacts)}
        </section>
      </div>
      <aside class="stack">
        ${renderRiskPanel(data)}
        <section class="panel accent-panel">
          <p class="eyebrow">Service fit</p>
          <h2>${escapeHtml(data.qualification.recommendedServiceFit)}</h2>
          <p>Human review still owns price, scope, exclusions, and customer-facing promise.</p>
          <button class="command-button primary" data-action="open-first-draft">Continue to AI draft</button>
        </section>
      </aside>
    </section>
  `;
}

function renderDraft(data, route) {
  return `
    <section class="page-grid artifact-layout">
      <div class="stack">
        ${renderArtifact(data, { staff: route.role === "staff" })}
      </div>
      <aside class="stack sticky-column">
        ${renderVersionPanel(data)}
        <section class="panel">
          <h2>Customer can revise before staff</h2>
          <p>Use the next step to model how Dana changes the AI draft before it becomes a staff review packet.</p>
          <button class="command-button primary" data-action="create-customer-revision">Create customer revision</button>
          <a class="command-button ghost" href="/customer/revise" data-route>Open revision page</a>
        </section>
      </aside>
    </section>
  `;
}

function renderRevision(data, route) {
  return `
    <section class="page-grid artifact-layout">
      <div class="stack">
        ${renderArtifact(data, { staff: route.role === "staff" })}
      </div>
      <aside class="stack sticky-column">
        <section class="panel">
          <div class="panel-heading compact">
            <p class="eyebrow">Customer revision</p>
            <h2>Revise with AI before handoff</h2>
          </div>
          <textarea id="revisionText" class="text-input tall" aria-label="Revision note">Please make the plan clearer about the bill deadline, the remote executor problem, and how we avoid rushing into a lowball offer.</textarea>
          <div class="revision-chips" aria-label="Revision suggestions">
            <button type="button" data-fill-revision="Add stronger timeline pressure and carrying cost language.">Timeline pressure</button>
            <button type="button" data-fill-revision="Explain what photos and records are needed before staff can approve the promise.">Needed evidence</button>
            <button type="button" data-fill-revision="Make the three decision paths easier for my sibling to compare.">Family comparison</button>
          </div>
          <div class="action-stack">
            <button class="command-button primary" data-action="create-customer-revision">Save revised version</button>
            <button class="command-button" data-action="request-human-review">Submit current version to staff</button>
            <a class="command-button ghost" href="/customer/submit-review" data-route>Preview handoff packet</a>
          </div>
        </section>
        <section class="panel accent-panel">
          <p class="eyebrow">Ready for staff</p>
          <h2>Send the current version to human review</h2>
          <p>The staff reviewer will see private notes, missing facts, active version, and risk flags.</p>
          <a class="command-button ghost" href="/customer/submit-review" data-route>Open handoff preview</a>
        </section>
      </aside>
    </section>
  `;
}

function renderSubmitReview(data) {
  return `
    <section class="page-grid two-col">
      <div class="stack">
        <section class="panel">
          <div class="panel-heading">
            <p class="eyebrow">Review packet</p>
            <h2>What staff receives</h2>
            <p>This models the handoff between AI-assisted customer drafting and human operator review.</p>
          </div>
          ${renderPacket(data, { staff: false })}
        </section>
        <section class="panel">
          <h2>Attached artifact</h2>
          ${renderMiniArtifact(data)}
        </section>
      </div>
      <aside class="stack">
        <section class="panel accent-panel">
          <p class="eyebrow">Customer action</p>
          <h2>Submit current version</h2>
          <p>After this, the customer can see status but the business owner controls staff revision and approval.</p>
          <button class="command-button primary" data-action="request-human-review">Submit to staff review</button>
        </section>
        ${renderRiskPanel(data)}
      </aside>
    </section>
  `;
}

function renderStaffQueue(data) {
  const active = getActiveVersion(data);
  return `
    <section class="page-grid two-col">
      <div class="stack">
        <section class="panel">
          <div class="panel-heading">
            <p class="eyebrow">Staff role</p>
            <h2>Review queue</h2>
            <p>The owner sees the AI/customer draft as a work item, not as an approved answer.</p>
          </div>
          <div class="queue-card">
            <div>
              <strong>${escapeHtml(data.matter.title)}</strong>
              <p>${escapeHtml(data.reviewPacket.customerSummary)}</p>
            </div>
            <dl>
              <div><dt>Status</dt><dd>${escapeHtml(data.reviewPacket.status)}</dd></div>
              <div><dt>Version</dt><dd>v${active.version}</dd></div>
              <div><dt>Risk flags</dt><dd>${data.qualification.riskFlags.length}</dd></div>
            </dl>
            <a class="command-button primary" href="/staff/review" data-route>Open review workspace</a>
          </div>
        </section>
      </div>
      <aside class="stack">
        <section class="panel">
          <h2>Staff checklist</h2>
          ${renderList([
            "Confirm authority and service area.",
            "Confirm missing photos and records.",
            "Rewrite customer-facing promise.",
            "Approve only a specific artifact version.",
            "Send approved version back to customer."
          ])}
        </section>
        ${renderVersionPanel(data)}
      </aside>
    </section>
  `;
}

function renderStaffReview(data, route) {
  return `
    <section class="page-grid artifact-layout">
      <div class="stack">
        ${renderArtifact(data, { staff: route.role === "staff" })}
      </div>
      <aside class="stack sticky-column">
        <section class="panel">
          <div class="panel-heading compact">
            <p class="eyebrow">Owner review</p>
            <h2>Revise the proposal</h2>
          </div>
          <textarea id="staffNote" class="text-input tall" aria-label="Staff revision note">Staff narrows the proposal to a bounded triage engagement, keeps price as a prototype placeholder, and clarifies exclusions before customer acceptance.</textarea>
          <div class="action-stack">
            <button class="command-button primary" data-action="staff-revise">Create staff version</button>
            <button class="command-button" data-action="approve-artifact">Approve and send to customer</button>
          </div>
        </section>
        <section class="panel staff-only">
          <h2>Private staff notes</h2>
          ${renderList(data.reviewPacket.privateStaffNotes)}
        </section>
        <section class="panel">
          <h2>Packet context</h2>
          ${renderPacket(data, { staff: true })}
        </section>
      </aside>
    </section>
  `;
}

function renderApproval(data, route) {
  const active = getActiveVersion(data);
  const approved = data.artifact.approvedVersion ? `v${data.artifact.approvedVersion}` : "not approved yet";
  return `
    <section class="page-grid artifact-layout">
      <div class="stack">
        ${renderArtifact(data, { staff: route.role === "staff" })}
      </div>
      <aside class="stack sticky-column">
        <section class="panel accent-panel">
          <p class="eyebrow">Customer acceptance</p>
          <h2>Approved version: ${escapeHtml(approved)}</h2>
          <p>${escapeHtml(data.reviewPacket.customerVisibleStatus)}</p>
          <dl class="approval-list">
            <div><dt>Current version</dt><dd>v${active.version}</dd></div>
            <div><dt>Review status</dt><dd>${escapeHtml(data.artifact.reviewStatus)}</dd></div>
            <div><dt>Publication</dt><dd>${escapeHtml(data.artifact.publicationStatus)}</dd></div>
          </dl>
          <button class="command-button primary" data-action="customer-accept">Accept approved proposal</button>
        </section>
        <section class="panel">
          <h2>Customer sees</h2>
          ${renderList([
            "The staff-reviewed proposal.",
            "The assumptions and exclusions.",
            "The next action and response window.",
            "A clear path to ask for another revision."
          ])}
        </section>
      </aside>
    </section>
  `;
}

function renderTimeline(data) {
  const commandRows = data.commands.slice().reverse().map((command) => `
    <tr>
      <td>${escapeHtml(command.type)}</td>
      <td>${escapeHtml(command.actorType)}</td>
      <td>${escapeHtml(command.requestedCapability || "")}</td>
      <td>${formatTime(command.timestamp)}</td>
    </tr>
  `).join("");

  const eventRows = data.events.slice().reverse().map((event) => `
    <tr>
      <td>${escapeHtml(event.type)}</td>
      <td>${escapeHtml(event.aggregateType)}</td>
      <td>${escapeHtml(String(event.aggregateSequence))}</td>
      <td>${formatTime(event.timestamp)}</td>
    </tr>
  `).join("");

  const feedbackCards = data.feedback.slice().reverse().map((feedback) => `
    <article class="feedback-card">
      <div>
        <strong>${escapeHtml(feedback.type.replaceAll("-", " "))}</strong>
        <p>${escapeHtml(feedback.note)}</p>
      </div>
      <small>${escapeHtml(feedback.scenarioLabel)} · ${escapeHtml(feedback.role)} · v${feedback.artifactVersion} · ${formatTime(feedback.createdAt)}</small>
    </article>
  `).join("") || `<p class="muted">No feedback captured yet. Use the Feedback button on any page.</p>`;

  const versionCards = data.artifact.versions.map((version) => `
    <article class="version-timeline-card">
      <strong>v${version.version} ${escapeHtml(version.label)}</strong>
      <span>${escapeHtml(version.reviewStatus)} · ${escapeHtml(version.publicationStatus)}</span>
      <small>${escapeHtml(version.createdBy)} · ${formatTime(version.createdAt)}</small>
    </article>
  `).join("");

  const visibilityRows = data.visibility.map((row) => `
    <tr>
      <td>${escapeHtml(row.field)}</td>
      <td>${row.customer ? "Yes" : "No"}</td>
      <td>${row.staff ? "Yes" : "No"}</td>
      <td>${escapeHtml(row.source)}</td>
    </tr>
  `).join("");

  const promptPackets = data.promptPackets.slice().reverse().map((packet) => `
    <article class="packet-card">
      <div>
        <strong>${escapeHtml(packet.modelProviderRequest.provider)} / ${escapeHtml(packet.modelProviderRequest.model)}</strong>
        <p>${escapeHtml(packet.capabilityContext.page)} as ${escapeHtml(packet.capabilityContext.role)}</p>
      </div>
      <small>${formatTime(packet.createdAt)}</small>
    </article>
  `).join("") || `<p class="muted">No prompt packets yet. Send a chat message to create one.</p>`;

  return `
    <section class="audit-grid">
      <div class="stack">
        <section class="panel audit-cockpit">
          <div class="panel-heading">
            <p class="eyebrow">Testing cockpit</p>
            <h2>${escapeHtml(data.scenario.name)}</h2>
            <p>${escapeHtml(data.scenario.description)}</p>
          </div>
          <div class="summary-strip">
            <span><strong>${escapeHtml(data.activeStage.replaceAll("_", " "))}</strong> stage</span>
            <span><strong>v${data.artifact.activeVersion}</strong> active artifact</span>
            <span><strong>${data.feedback.length}</strong> feedback notes</span>
          </div>
        </section>
        <section class="panel">
          <div class="panel-heading compact">
            <p class="eyebrow">Artifact chain</p>
            <h2>Version history</h2>
          </div>
          <div class="version-timeline">${versionCards}</div>
        </section>
        <section class="panel">
          <div class="panel-heading compact">
            <p class="eyebrow">Tester notes</p>
            <h2>Feedback capture</h2>
          </div>
          <div class="feedback-list">${feedbackCards}</div>
        </section>
        <section class="panel">
          <div class="panel-heading">
            <p class="eyebrow">Audit view</p>
            <h2>Commands and events</h2>
            <p>This page makes the process inspectable while the prototype is still moving fast.</p>
          </div>
          <div class="table-wrap">
            <table>
              <caption>Recent commands</caption>
              <thead><tr><th>Command</th><th>Actor</th><th>Capability</th><th>Time</th></tr></thead>
              <tbody>${commandRows}</tbody>
            </table>
          </div>
        </section>
        <section class="panel">
          <div class="table-wrap">
            <table>
              <caption>Recent events</caption>
              <thead><tr><th>Event</th><th>Aggregate</th><th>Seq</th><th>Time</th></tr></thead>
              <tbody>${eventRows}</tbody>
            </table>
          </div>
        </section>
      </div>
      <aside class="stack">
        <section class="panel">
          <h2>Customer vs staff visibility</h2>
          <div class="table-wrap">
            <table>
              <caption>Role visibility matrix</caption>
              <thead><tr><th>Field</th><th>Customer</th><th>Staff</th><th>Source</th></tr></thead>
              <tbody>${visibilityRows}</tbody>
            </table>
          </div>
        </section>
        <section class="panel">
          <h2>Prompt packets</h2>
          <div class="packet-list">${promptPackets}</div>
        </section>
        <section class="panel accent-panel">
          <p class="eyebrow">Reset lab</p>
          <h2>Replay controls</h2>
          <p>Reset the current scenario, clear notes, or return the whole lab to the first scenario.</p>
          <div class="action-stack">
            <button class="command-button" data-reset-scope="scenario">Reset current scenario</button>
            <button class="command-button" data-reset-scope="feedback">Clear feedback</button>
            <button class="command-button" data-reset-scope="all">Reset whole lab</button>
          </div>
        </section>
      </aside>
    </section>
  `;
}

function renderMatterCard(data) {
  return `
    <section class="panel matter-panel">
      <div class="panel-heading compact">
        <p class="eyebrow">Matter</p>
        <h2>${escapeHtml(data.matter.title)}</h2>
      </div>
      <dl class="detail-list">
        <div><dt>Customer</dt><dd>${escapeHtml(data.matter.customerName)}</dd></div>
        <div><dt>Role</dt><dd>${escapeHtml(data.matter.customerRole)}</dd></div>
        <div><dt>Area</dt><dd>${escapeHtml(data.matter.serviceArea)}</dd></div>
        <div><dt>Urgency</dt><dd>${escapeHtml(data.matter.urgency)}</dd></div>
      </dl>
    </section>
  `;
}

function renderScenarioPanel(data) {
  return `
    <section class="panel scenario-panel">
      <div class="panel-heading compact">
        <p class="eyebrow">Scenario library</p>
        <h2>${escapeHtml(data.scenario.name)}</h2>
        <p>${escapeHtml(data.scenario.description)}</p>
      </div>
      <div class="scenario-grid">
        ${data.scenarios.map((scenario) => `
          <button class="scenario-card ${scenario.id === data.scenario.id ? "is-active" : ""}" data-scenario-id="${escapeAttribute(scenario.id)}" type="button">
            <strong>${escapeHtml(scenario.shortLabel)}</strong>
            <span>${escapeHtml(scenario.customerRole)}</span>
            <small>${escapeHtml(scenario.urgency)}</small>
          </button>
        `).join("")}
      </div>
    </section>
  `;
}

function renderRiskPanel(data) {
  return `
    <section class="panel">
      <h2>Risk flags</h2>
      <div class="risk-list">
        ${data.qualification.riskFlags.map((risk) => `
          <article class="risk-item severity-${escapeHtml(risk.severity)}">
            <strong>${escapeHtml(risk.label)}</strong>
            <span>${escapeHtml(risk.severity)}</span>
            <p>${escapeHtml(risk.detail)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderArtifact(data, options = {}) {
  const version = getActiveVersion(data);
  const staffNote = options.staff
    ? version.staffNotes
    : "Staff-only review notes are hidden on customer pages. Final price, promise, and scope become customer-visible only after human approval.";
  return `
    <article class="artifact">
      <header class="artifact-header">
        <div>
          <p class="eyebrow">${escapeHtml(data.artifact.type.replaceAll("_", " "))}</p>
          <h2>${escapeHtml(data.artifact.title)}</h2>
          <p>${escapeHtml(version.summary)}</p>
        </div>
        <div class="artifact-status">
          <span>v${version.version}</span>
          <strong>${escapeHtml(data.artifact.reviewStatus.replaceAll("_", " "))}</strong>
        </div>
      </header>
      <section class="artifact-metrics" aria-label="Key numbers">
        ${version.money.map((item) => `
          <article>
            <span>${escapeHtml(item.label)}</span>
            <strong>${escapeHtml(item.value)}</strong>
            <p>${escapeHtml(item.detail)}</p>
          </article>
        `).join("")}
      </section>
      <section class="artifact-assets" aria-label="Generated assets">
        ${version.generatedAssets.map((asset, index) => renderAsset(asset, index)).join("")}
      </section>
      <div class="artifact-body">
        ${version.sections.map(renderSection).join("")}
      </div>
      <footer class="artifact-footer">
        <div>
          <strong>Assumptions</strong>
          ${renderList(version.assumptions)}
        </div>
        <p class="${options.staff ? "staff-note-visible" : "customer-safe-note"}">${escapeHtml(staffNote)}</p>
      </footer>
    </article>
  `;
}

function renderAsset(asset, index) {
  const hasImage = asset.src && asset.type === "image";
  return `
    <article class="asset-card asset-${index + 1}">
      <div class="asset-visual" role="img" aria-label="${escapeHtml(asset.alt)}">
        ${hasImage ? `<img src="${escapeAttribute(asset.src)}" alt="${escapeAttribute(asset.alt)}">` : renderStoryboardVisual(asset)}
      </div>
      <div>
        <span class="asset-status">${escapeHtml(asset.status)}</span>
        <h3>${escapeHtml(asset.title)}</h3>
        <p>${escapeHtml(asset.alt)}</p>
        ${asset.type === "image" ? `<button class="text-button" data-image-asset="${escapeAttribute(asset.id)}">Generate with OpenAI</button>` : ""}
      </div>
    </article>
  `;
}

function renderStoryboardVisual(asset) {
  if (asset.type === "data_visual") {
    return `
      <div class="curve-chart" aria-hidden="true">
        <span style="height: 32%"></span>
        <span style="height: 46%"></span>
        <span style="height: 62%"></span>
        <span style="height: 78%"></span>
        <span style="height: 92%"></span>
      </div>
    `;
  }

  return `
    <div class="room-map" aria-hidden="true">
      <span>Entry</span>
      <span>Kitchen</span>
      <span>Bath</span>
      <span>Basement</span>
      <span>Storage</span>
    </div>
  `;
}

function renderSection(section) {
  if (section.kind === "steps") {
    return `
      <section class="artifact-section">
        <h3>${escapeHtml(section.label)}</h3>
        <ol class="step-list">${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ol>
      </section>
    `;
  }

  if (section.kind === "options") {
    return `
      <section class="artifact-section">
        <h3>${escapeHtml(section.label)}</h3>
        <div class="option-grid">
          ${section.items.map((item) => `
            <article>
              <strong>${escapeHtml(item.title)}</strong>
              <p>${escapeHtml(item.fit)}</p>
              <small>${escapeHtml(item.tradeoff)}</small>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  if (section.kind === "list") {
    return `
      <section class="artifact-section">
        <h3>${escapeHtml(section.label)}</h3>
        ${renderList(section.items)}
      </section>
    `;
  }

  return `
    <section class="artifact-section">
      <h3>${escapeHtml(section.label)}</h3>
      <p>${escapeHtml(section.content)}</p>
    </section>
  `;
}

function renderMiniArtifact(data) {
  const version = getActiveVersion(data);
  return `
    <div class="mini-artifact">
      <div>
        <strong>${escapeHtml(data.artifact.title)} v${version.version}</strong>
        <p>${escapeHtml(version.summary)}</p>
      </div>
      <span>${escapeHtml(data.artifact.reviewStatus.replaceAll("_", " "))}</span>
    </div>
  `;
}

function renderVersionPanel(data) {
  return `
    <section class="panel">
      <h2>Versions</h2>
      <div class="version-list">
        ${data.artifact.versions.slice().reverse().map((version) => `
          <article class="${version.version === data.artifact.activeVersion ? "is-active" : ""}">
            <strong>v${version.version} ${escapeHtml(version.label)}</strong>
            <span>${escapeHtml(version.reviewStatus)}</span>
            <small>${formatTime(version.createdAt)} by ${escapeHtml(version.createdBy)}</small>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderPacket(data, options = {}) {
  const active = getActiveVersion(data);
  return `
    <dl class="packet-grid">
      <div><dt>Status</dt><dd>${escapeHtml(data.reviewPacket.status)}</dd></div>
      <div><dt>Assignment</dt><dd>${escapeHtml(data.reviewPacket.assignment)}</dd></div>
      <div><dt>Current version</dt><dd>v${active.version}</dd></div>
      <div><dt>Customer status</dt><dd>${escapeHtml(data.reviewPacket.customerVisibleStatus)}</dd></div>
      <div class="wide"><dt>Customer summary</dt><dd>${escapeHtml(data.reviewPacket.customerSummary)}</dd></div>
      <div class="wide"><dt>Recommended human action</dt><dd>${escapeHtml(data.reviewPacket.recommendedHumanAction)}</dd></div>
      ${options.staff ? `<div class="wide"><dt>Private staff notes</dt><dd>${escapeHtml(data.reviewPacket.privateStaffNotes.join(" "))}</dd></div>` : ""}
    </dl>
  `;
}

function renderChat(data, { embedded = false, role = "customer" } = {}) {
  const path = normalizePath(window.location.pathname);
  const messages = data.conversation.messages.slice(-8).map((message) => `
    <article class="chat-message ${message.role}">
      <span>${escapeHtml(message.actorType)}</span>
      <p>${escapeHtml(message.text)}</p>
    </article>
  `).join("");

  return `
    <section class="chat-panel ${embedded ? "embedded" : ""}" aria-label="${embedded ? "Home chat" : "Floating chat"}">
      <div class="chat-log">${messages}</div>
      <form class="chat-form" data-chat-form data-role="${escapeAttribute(role)}" data-page="${escapeAttribute(path)}">
        <textarea name="message" aria-label="Message to AI companion" placeholder="Ask the AI to revise, explain, or prepare the handoff..." required></textarea>
        <button type="submit" class="command-button primary" ${ui.busy === "chat" ? "disabled" : ""}>Send</button>
      </form>
    </section>
  `;
}

function renderFab(data, route) {
  if (!ui.chatOpen) {
    return `
      <button class="fab" type="button" data-toggle-chat aria-label="Open AI companion">
        AI
      </button>
    `;
  }

  return `
    <aside class="fab-panel" aria-label="AI companion">
      <header>
        <div>
          <p class="eyebrow">Companion</p>
          <h2>${route.role === "staff" ? "Staff assistant" : "Customer assistant"}</h2>
        </div>
        <button type="button" class="icon-button" data-toggle-chat aria-label="Close AI companion">x</button>
      </header>
      ${renderChat(data, { role: route.role })}
    </aside>
  `;
}

function renderFeedbackDrawer(data, route) {
  const path = normalizePath(window.location.pathname);
  if (!ui.feedbackOpen) {
    return `
      <button class="feedback-fab" type="button" data-toggle-feedback aria-label="Open feedback capture">
        Feedback
      </button>
    `;
  }

  return `
    <aside class="feedback-panel" aria-label="Feedback capture">
      <header>
        <div>
          <p class="eyebrow">Tester feedback</p>
          <h2>${escapeHtml(route.label)}</h2>
        </div>
        <button type="button" class="icon-button" data-toggle-feedback aria-label="Close feedback capture">x</button>
      </header>
      <form class="feedback-form" data-feedback-form>
        <input type="hidden" name="page" value="${escapeAttribute(path)}">
        <input type="hidden" name="role" value="${escapeAttribute(route.role)}">
        <label>
          Issue type
          <select name="type">
            <option value="confusing">Confusing</option>
            <option value="missing">Missing</option>
            <option value="wrong-role-visibility">Wrong role visibility</option>
            <option value="needs-ai-help">Needs AI help</option>
            <option value="needs-human-review">Needs human review</option>
          </select>
        </label>
        <label>
          Note
          <textarea name="note" class="text-input" required placeholder="What should change on this page or stage?"></textarea>
        </label>
        <p class="feedback-context">${escapeHtml(data.scenario.shortLabel)} · ${escapeHtml(route.role)} · v${data.artifact.activeVersion}</p>
        <button type="submit" class="command-button primary">Capture note</button>
      </form>
    </aside>
  `;
}

function renderList(items) {
  return `<ul class="clean-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

async function handleDocumentClick(event) {
  const routeLink = event.target.closest("a[data-route]");
  if (routeLink) {
    event.preventDefault();
    history.pushState({}, "", routeLink.getAttribute("href"));
    await loadState();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    event.preventDefault();
    await runAction(actionButton.dataset.action);
    return;
  }

  const resetButton = event.target.closest("[data-reset]");
  if (resetButton) {
    event.preventDefault();
    await resetLab("scenario");
    return;
  }

  const resetScopeButton = event.target.closest("[data-reset-scope]");
  if (resetScopeButton) {
    event.preventDefault();
    await resetLab(resetScopeButton.dataset.resetScope);
    return;
  }

  const scenarioCard = event.target.closest("[data-scenario-id]");
  if (scenarioCard) {
    event.preventDefault();
    await switchScenario(scenarioCard.dataset.scenarioId);
    return;
  }

  const walkthroughButton = event.target.closest("[data-run-walkthrough]");
  if (walkthroughButton) {
    event.preventDefault();
    await runWalkthrough();
    return;
  }

  const fillRevision = event.target.closest("[data-fill-revision]");
  if (fillRevision) {
    const textarea = document.querySelector("#revisionText");
    if (textarea) textarea.value = fillRevision.dataset.fillRevision;
    return;
  }

  const chatToggle = event.target.closest("[data-toggle-chat]");
  if (chatToggle) {
    ui.chatOpen = !ui.chatOpen;
    render();
    return;
  }

  const feedbackToggle = event.target.closest("[data-toggle-feedback]");
  if (feedbackToggle) {
    ui.feedbackOpen = !ui.feedbackOpen;
    render();
    return;
  }

  const imageButton = event.target.closest("[data-image-asset]");
  if (imageButton) {
    event.preventDefault();
    await generateImage(imageButton.dataset.imageAsset);
  }
}

async function handleDocumentChange(event) {
  const scenarioSelect = event.target.closest("[data-scenario-select]");
  if (!scenarioSelect) return;
  await switchScenario(scenarioSelect.value);
}

async function handleSubmit(event) {
  const chatForm = event.target.closest("[data-chat-form]");
  const feedbackForm = event.target.closest("[data-feedback-form]");
  if (!chatForm && !feedbackForm) return;

  event.preventDefault();
  if (feedbackForm) {
    await submitFeedback(feedbackForm);
    return;
  }

  const formData = new FormData(chatForm);
  const message = String(formData.get("message") || "").trim();
  if (!message) return;

  ui.busy = "chat";
  render();

  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message,
      role: chatForm.dataset.role || inferRole(),
      page: normalizePath(window.location.pathname)
    })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  ui.toast = result.source === "openai" ? "OpenAI response added." : "Storyboard response added.";
  ui.busy = null;
  render();
  clearToastSoon();
}

async function runAction(action, options = {}) {
  ui.busy = action;
  const payload = { ...(options.payload || {}) };
  const revisionText = document.querySelector("#revisionText");
  const staffNote = document.querySelector("#staffNote");

  if (action === "create-customer-revision" && revisionText && !payload.revisionText) {
    payload.revisionText = revisionText.value;
  }

  if (action === "staff-revise" && staffNote && !payload.staffNote) {
    payload.staffNote = staffNote.value;
  }

  const response = await fetch("/api/actions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action,
      actorType: inferRole(),
      payload,
      idempotencyKey: options.idempotencyKey || `${action}:${Date.now()}:${Math.random().toString(16).slice(2)}`
    })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  ui.toast = result.message || "Action recorded.";
  ui.busy = null;

  if (result.nextRoute && options.navigate !== false) {
    history.pushState({}, "", result.nextRoute);
  }

  render();
  clearToastSoon();
}

async function switchScenario(scenarioId) {
  const response = await fetch("/api/scenario", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scenarioId })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  ui.toast = result.message || "Scenario loaded.";
  ui.chatOpen = false;
  ui.feedbackOpen = false;
  ui.walkthroughRunning = false;
  ui.walkthroughStep = "";
  history.pushState({}, "", "/");
  render();
  clearToastSoon();
}

async function submitFeedback(form) {
  const formData = new FormData(form);
  const response = await fetch("/api/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      page: formData.get("page"),
      role: formData.get("role"),
      type: formData.get("type"),
      note: formData.get("note")
    })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  ui.toast = result.message || "Feedback captured.";
  ui.feedbackOpen = false;
  render();
  clearToastSoon();
}

async function runWalkthrough() {
  if (ui.walkthroughRunning) return;

  ui.walkthroughRunning = true;
  ui.chatOpen = false;
  ui.feedbackOpen = false;
  await resetLab("scenario", { silent: true, navigate: false });
  history.pushState({}, "", "/");
  render();

  const scenario = ui.data.scenario;
  const steps = [
    {
      label: "Customer starts chat",
      route: "/",
      run: () => postChat({
        message: `I am testing the ${scenario.shortLabel} scenario. Please summarize the problem and prepare the pre-qualification path.`,
        role: "customer",
        page: "/"
      })
    },
    {
      label: "AI prepares pre-qual",
      route: "/customer/prequal",
      run: () => runAction("generate-prequal", { idempotencyKey: `walkthrough-prequal-${Date.now()}` })
    },
    {
      label: "AI opens first draft",
      route: "/customer/draft",
      run: () => runAction("open-first-draft", { idempotencyKey: `walkthrough-draft-${Date.now()}` })
    },
    {
      label: "Customer revises draft",
      route: "/customer/revise",
      run: () => runAction("create-customer-revision", {
        payload: { revisionText: scenario.revisionPrompt },
        idempotencyKey: `walkthrough-customer-revision-${Date.now()}`
      })
    },
    {
      label: "Customer submits to staff",
      route: "/staff/queue",
      run: () => runAction("request-human-review", { idempotencyKey: `walkthrough-review-${Date.now()}` })
    },
    {
      label: "Staff revises proposal",
      route: "/staff/review",
      run: () => runAction("staff-revise", {
        payload: { staffNote: scenario.staffNote },
        idempotencyKey: `walkthrough-staff-revision-${Date.now()}`
      })
    },
    {
      label: "Staff approves and sends",
      route: "/customer/approval",
      run: () => runAction("approve-artifact", { idempotencyKey: `walkthrough-approve-${Date.now()}` })
    },
    {
      label: "Customer accepts",
      route: "/customer/approval",
      run: () => runAction("customer-accept", { idempotencyKey: `walkthrough-accept-${Date.now()}` })
    }
  ];

  for (let index = 0; index < steps.length; index += 1) {
    const step = steps[index];
    ui.walkthroughStep = step.label;
    await postWalkthroughStatus("running", index + 1, step.label);
    history.pushState({}, "", step.route);
    render();
    await delay(550);
    await step.run();
    ui.walkthroughStep = step.label;
    render();
    await delay(650);
  }

  ui.walkthroughRunning = false;
  ui.walkthroughStep = "Walkthrough complete";
  await postWalkthroughStatus("complete", steps.length, "Walkthrough complete");
  history.pushState({}, "", "/workflow/timeline");
  ui.toast = "Guided walkthrough complete.";
  render();
  clearToastSoon();
}

async function postChat({ message, role, page }) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, role, page })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  return result;
}

async function postWalkthroughStatus(status, stepIndex, currentStep) {
  const response = await fetch("/api/walkthrough", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status, stepIndex, currentStep })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  return result;
}

async function generateImage(assetId) {
  ui.busy = "image";
  const response = await fetch("/api/image", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      assetId,
      role: inferRole(),
      page: normalizePath(window.location.pathname)
    })
  });
  const result = await response.json();
  ui.data = result.state || ui.data;
  ui.toast = result.source === "openai"
    ? "Generated image added to artifact."
    : "Storyboard image remains until an API key is set.";
  ui.busy = null;
  render();
  clearToastSoon();
}

async function resetLab(scope = "scenario", options = {}) {
  const response = await fetch("/api/reset", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ scope })
  });
  ui.data = await response.json();
  if (!options.silent) {
    ui.toast = scope === "feedback" ? "Feedback cleared." : "Prototype reset.";
  }
  if (options.navigate !== false && scope === "all") {
    history.pushState({}, "", "/");
  }
  render();
  if (!options.silent) clearToastSoon();
}

function clearToastSoon() {
  window.clearTimeout(clearToastSoon.timer);
  clearToastSoon.timer = window.setTimeout(() => {
    ui.toast = "";
    render();
  }, 2600);
}

function delay(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function getActiveVersion(data) {
  return data.artifact.versions.find((version) => version.version === data.artifact.activeVersion)
    || data.artifact.versions[data.artifact.versions.length - 1];
}

function inferRole() {
  return normalizePath(window.location.pathname).startsWith("/staff") ? "staff" : "customer";
}

function normalizePath(path) {
  if (!path || path === "/index.html") return "/";
  return path.endsWith("/") && path !== "/" ? path.slice(0, -1) : path;
}

function formatTime(timestamp) {
  if (!timestamp) return "";
  const date = new Date(timestamp);
  if (Number.isNaN(date.valueOf())) return timestamp;
  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}
