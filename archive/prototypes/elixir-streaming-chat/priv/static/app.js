const state = {
  authenticated: false,
  user: null,
  messages: [],
  events: [],
  config: null,
  streaming: false,
  abortController: null
};

const els = {
  authGate: document.querySelector("[data-auth-gate]"),
  runtimeLayout: document.querySelector("[data-runtime-layout]"),
  authError: document.querySelector("[data-auth-error]"),
  log: document.querySelector("[data-chat-log]"),
  form: document.querySelector("[data-chat-form]"),
  input: document.querySelector("[data-composer-input]"),
  abort: document.querySelector("[data-abort]"),
  logout: document.querySelector("[data-logout]"),
  reset: document.querySelector("[data-reset]"),
  newTurn: document.querySelector("[data-focus-composer]"),
  statusLabel: document.querySelector("[data-status-label]"),
  statusDetail: document.querySelector("[data-status-detail]"),
  streamState: document.querySelector("[data-stream-state]"),
  providerLabel: document.querySelector("[data-provider-label]"),
  modelLabel: document.querySelector("[data-model-label]"),
  messageCount: document.querySelector("[data-message-count]"),
  artifactSummary: document.querySelector("[data-artifact-summary]"),
  eventList: document.querySelector("[data-event-list]"),
  userCard: document.querySelector("[data-user-card]"),
  userName: document.querySelector("[data-user-name]"),
  userEmail: document.querySelector("[data-user-email]")
};

document.addEventListener("click", handleClick);
document.addEventListener("submit", handleSubmit);
els.input.addEventListener("input", autoGrow);
els.input.addEventListener("keydown", handleComposerKeys);

await loadSession();

async function loadSession() {
  setStatus("Connecting", "Opening local runtime projection.");

  try {
    const payload = await apiJson("/api/session");
    applyProjection(payload);
    setStatus(
      state.authenticated ? (payload.openai_configured || payload.demo_mode ? "Ready" : "Needs key") : "Login required",
      state.authenticated ? statusDetail(payload) : "Register or log in to load your chat history."
    );
    render();
  } catch (error) {
    setStatus("Offline", error.message || "Could not reach the Elixir runtime.");
  }
}

function applyProjection(payload) {
  state.authenticated = Boolean(payload.authenticated);
  state.user = payload.user || null;
  state.messages = state.authenticated ? normalizeServerMessages(payload.messages || []) : [];
  state.events = state.authenticated ? payload.events || [] : [];
  state.config = payload;
}

function handleClick(event) {
  const prompt = event.target.closest("[data-prompt]");
  if (prompt) {
    if (!state.authenticated) return;
    els.input.value = prompt.dataset.prompt || "";
    autoGrow();
    els.input.focus();
    return;
  }

  if (event.target.closest("[data-focus-composer]")) {
    if (state.authenticated) els.input.focus();
    return;
  }

  if (event.target.closest("[data-abort]")) {
    stopStream();
    return;
  }

  if (event.target.closest("[data-reset]")) {
    resetSession();
    return;
  }

  if (event.target.closest("[data-logout]")) {
    logout();
  }
}

async function handleSubmit(event) {
  const registerForm = event.target.closest("[data-register-form]");
  const loginForm = event.target.closest("[data-login-form]");
  const chatForm = event.target.closest("[data-chat-form]");

  if (!registerForm && !loginForm && !chatForm) return;
  event.preventDefault();

  if (registerForm) {
    await register(registerForm);
    return;
  }

  if (loginForm) {
    await login(loginForm);
    return;
  }

  await submitChat(chatForm);
}

async function register(form) {
  setAuthError("");

  try {
    const payload = await apiJson("/api/register", {
      method: "POST",
      body: JSON.stringify(formObject(form))
    });

    form.reset();
    applyProjection(payload);
    setStatus("Ready", statusDetail(payload));
    render();
    els.input.focus();
  } catch (error) {
    setAuthError(error.message);
  }
}

async function login(form) {
  setAuthError("");

  try {
    const payload = await apiJson("/api/login", {
      method: "POST",
      body: JSON.stringify(formObject(form))
    });

    form.reset();
    applyProjection(payload);
    setStatus("Ready", statusDetail(payload));
    render();
    els.input.focus();
  } catch (error) {
    setAuthError(error.message);
  }
}

async function logout() {
  if (state.streaming) stopStream();
  await fetch("/api/logout", { method: "DELETE", credentials: "same-origin" });
  state.authenticated = false;
  state.user = null;
  state.messages = [];
  state.events = [];
  setAuthError("");
  setStatus("Login required", "Register or log in to load your chat history.");
  render();
}

async function submitChat() {
  if (!state.authenticated || state.streaming) return;

  const text = els.input.value.trim();
  if (!text) return;

  const userMessage = localMessage("user", text);
  const assistantMessage = localMessage("assistant", "", { streaming: true });

  state.messages.push(userMessage, assistantMessage);
  els.input.value = "";
  autoGrow();
  render();

  state.streaming = true;
  state.abortController = new AbortController();
  updateStreamingUi("Streaming");

  let shouldReload = false;

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      credentials: "same-origin",
      headers: {
        "content-type": "application/json",
        accept: "text/event-stream"
      },
      body: JSON.stringify({
        messages: state.messages
          .filter((message) => message.role === "user" || (message.role === "assistant" && message.text))
          .map((message) => ({ role: message.role, content: message.text })),
        context: {
          page: "elixir-runtime-chat",
          workMatter: "Agentic Business Appliance runtime prototype"
        }
      }),
      signal: state.abortController.signal
    });

    if (!response.ok || !response.body) {
      const payload = await safeJson(response);
      throw new Error(errorMessage(payload, `Chat request failed with HTTP ${response.status}.`));
    }

    await readSse(response.body, {
      meta(payload) {
        setStatus("Streaming", payload.model ? `Model ${payload.model}` : "OpenAI stream open.");
      },
      delta(payload) {
        assistantMessage.text += payload.text || "";
        renderMessages();
      },
      done(payload) {
        assistantMessage.text = payload.text || assistantMessage.text;
        assistantMessage.streaming = false;
        assistantMessage.source = payload.source || "openai";
        shouldReload = true;
        setStatus("Ready", statusDetail(state.config || {}));
        render();
      },
      error(payload) {
        assistantMessage.streaming = false;
        assistantMessage.error = true;
        assistantMessage.text = payload.message || "The stream returned an error.";
        setStatus("Needs attention", assistantMessage.text);
        render();
      }
    });
  } catch (error) {
    if (error.name !== "AbortError") {
      assistantMessage.streaming = false;
      assistantMessage.error = true;
      assistantMessage.text = error.message || "The stream stopped unexpectedly.";
      setStatus(error.message === "authentication_required" ? "Login required" : "Needs attention", assistantMessage.text);
      render();
    }
  } finally {
    state.streaming = false;
    state.abortController = null;
    updateStreamingUi("Idle");
    if (shouldReload) await loadSession();
  }
}

async function readSse(body, handlers) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
    const parts = buffer.split("\n\n");
    buffer = parts.pop() || "";

    for (const part of parts) {
      const event = parseSseEvent(part);
      if (!event) continue;
      const handler = handlers[event.event];
      if (handler) handler(event.data);
    }
  }
}

function parseSseEvent(block) {
  const lines = block.split("\n");
  const event = lines.find((line) => line.startsWith("event:"))?.slice(6).trim() || "message";
  const rawData = lines
    .filter((line) => line.startsWith("data:"))
    .map((line) => line.slice(5).trimStart())
    .join("\n");

  try {
    return { event, data: rawData ? JSON.parse(rawData) : {} };
  } catch {
    return { event, data: { message: rawData } };
  }
}

function render() {
  renderChrome();
  renderMessages();
  renderEvents();
}

function renderChrome() {
  const config = state.config || {};
  const provider = config.openai_configured ? "OpenAI ready" : config.demo_mode ? "Demo stream" : "Key missing";

  els.providerLabel.textContent = provider;
  els.modelLabel.textContent = config.model ? `Model ${config.model}` : "Model pending.";
  els.messageCount.textContent = String(state.messages.length);
  els.artifactSummary.textContent = state.authenticated ? summarizeLastAssistant() : "Sign in to start a private runtime conversation.";

  els.authGate.hidden = state.authenticated;
  els.runtimeLayout.hidden = !state.authenticated;
  els.logout.hidden = !state.authenticated;
  els.reset.hidden = !state.authenticated;
  els.newTurn.hidden = !state.authenticated;
  els.userCard.hidden = !state.authenticated;

  if (state.user) {
    els.userName.textContent = state.user.display_name || "Operator";
    els.userEmail.textContent = state.user.email || "";
  }
}

function renderMessages() {
  els.log.innerHTML = "";

  for (const message of state.messages) {
    const article = document.createElement("article");
    article.className = `message is-${message.role}${message.streaming ? " is-streaming" : ""}${message.error ? " is-error" : ""}`;

    const avatar = document.createElement("span");
    avatar.className = "avatar";
    avatar.textContent = message.role === "assistant" ? "AI" : "You";

    const body = document.createElement("div");
    body.className = "message-body";

    const label = document.createElement("strong");
    label.textContent = message.role === "assistant" ? "Runtime companion" : "Operator";

    const text = document.createElement("p");
    text.textContent = message.text || (message.streaming ? "Thinking..." : "");

    body.append(label, text);
    article.append(avatar, body);
    els.log.append(article);
  }

  els.log.scrollTop = els.log.scrollHeight;
  els.messageCount.textContent = String(state.messages.length);
}

function renderEvents() {
  const events = state.events.slice(0, 6);
  els.eventList.innerHTML = "";

  if (!events.length) {
    const empty = document.createElement("p");
    empty.textContent = "No runtime events yet.";
    els.eventList.append(empty);
    return;
  }

  for (const event of events) {
    const row = document.createElement("div");
    row.className = "event-row";

    const type = document.createElement("strong");
    type.textContent = event.type || "runtime.event";

    const time = document.createElement("small");
    time.textContent = event.created_at ? new Date(event.created_at).toLocaleTimeString() : "now";

    row.append(type, time);
    els.eventList.append(row);
  }
}

async function resetSession() {
  if (!state.authenticated) return;
  if (state.streaming) stopStream();

  const payload = await apiJson("/api/reset", { method: "POST" });
  applyProjection(payload);
  render();
  els.input.focus();
}

function stopStream() {
  if (state.abortController) state.abortController.abort();
  state.streaming = false;
  updateStreamingUi("Stopped");
}

function handleComposerKeys(event) {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    els.form.requestSubmit();
  }
}

function autoGrow() {
  els.input.style.height = "auto";
  els.input.style.height = `${Math.min(els.input.scrollHeight, 180)}px`;
}

function updateStreamingUi(label) {
  els.streamState.textContent = label;
  els.abort.hidden = !state.streaming;
  els.input.disabled = state.streaming;
}

function setStatus(label, detail) {
  els.statusLabel.textContent = label;
  els.statusDetail.textContent = detail;
}

function statusDetail(payload) {
  if (payload.openai_configured) return "Server-side key is configured.";
  if (payload.demo_mode) return "Demo stream is enabled.";
  return "Set OPENAI_API_KEY in the server environment.";
}

async function apiJson(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });
  const payload = await safeJson(response);

  if (!response.ok) {
    throw new Error(errorMessage(payload, `Request failed with HTTP ${response.status}.`));
  }

  return payload;
}

async function safeJson(response) {
  try {
    return await response.json();
  } catch {
    return {};
  }
}

function errorMessage(payload, fallback) {
  if (payload.message) return payload.message;
  if (payload.error && !payload.errors) return payload.error;
  if (!payload.errors) return fallback;

  return Object.entries(payload.errors)
    .flatMap(([field, messages]) => messages.map((message) => `${humanize(field)} ${message}`))
    .join(" ");
}

function setAuthError(message) {
  els.authError.hidden = !message;
  els.authError.textContent = message;
}

function formObject(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function normalizeServerMessages(messages) {
  return messages.map((message) => ({
    id: message.id || crypto.randomUUID(),
    role: message.role === "user" ? "user" : "assistant",
    text: message.text || message.content || "",
    source: message.source || "server"
  }));
}

function localMessage(role, text, extras = {}) {
  return {
    id: crypto.randomUUID(),
    role,
    text,
    created_at: new Date().toISOString(),
    ...extras
  };
}

function summarizeLastAssistant() {
  const latest = [...state.messages].reverse().find((message) => message.role === "assistant" && message.text);
  if (!latest) return "Waiting for the first live turn.";
  return latest.text.length > 180 ? `${latest.text.slice(0, 180)}...` : latest.text;
}

function humanize(value) {
  return value.replaceAll("_", " ");
}
