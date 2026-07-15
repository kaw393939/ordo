import { $, doc, on, win } from './dom.js';
import { areaRequirements, estateViews, flowMessages, states, welcomeMessage } from './strategy-content.js?v=__ASSET_VERSION__';

let demoTimers = [];
let handoffRequested = false;
const assistantInitial = 'K';
const assistantName = 'Keith';

function clearDemoTimers() { demoTimers.forEach((timer) => win.clearTimeout(timer)); demoTimers = []; }
function renderList(selector, items) { const target = $(selector); if (target) target.innerHTML = items.map((item) => `<li>${item}</li>`).join(''); }
function setText(selector, value) { const target = $(selector); if (target) target.textContent = value; }
function escapeHtml(value = '') {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function setActiveView(viewId = 'start') {
    const aliases = { chat: 'start', mike: 'start', stuff: 'belongings', time: 'records', timeline: 'records', plan: 'report' };
    const normalizedViewId = aliases[viewId] || viewId;
    const view = estateViews[normalizedViewId] || estateViews.start;
    doc.querySelectorAll('[data-strategy-view]').forEach((button) => {
        button.classList.toggle('is-active', button.dataset.strategyView === normalizedViewId);
    });
    setText('[data-strategy-view-title]', view.title);
    setText('[data-strategy-view-copy]', view.copy);
    renderList('[data-strategy-view-list]', view.items);
}

function updateAreaAccess(stepIndex) {
    doc.querySelectorAll('[data-strategy-view]').forEach((button) => {
        const required = areaRequirements[button.dataset.strategyView] || 1;
        const locked = stepIndex < required;
        button.disabled = locked;
        button.setAttribute('aria-disabled', String(locked));
        button.classList.toggle('is-locked', locked);
        button.classList.toggle('is-unlocked', !locked);
    });
}

function getInitialView() {
    const params = new URLSearchParams(win.location.search);
    return params.get('view') || params.get('focus') || 'start';
}

function getInitialIntent() {
    const params = new URLSearchParams(win.location.search);
    const raw = params.get('intent') || params.get('start') || params.get('focus') || '';
    const aliases = {
        'tell-us': 'start', 'low-offer': 'lowOffer', 'out-of-state': 'outOfTown', 'urgent-risk': 'outOfTown',
        'plan-ahead': 'learn', 'single-decision-maker': 'start', 'hard-house': 'belongings', sorting: 'belongings',
        belongings: 'belongings', house: 'start', money: 'learn', keith: 'keith', learn: 'learn', start: 'start',
    };
    return aliases[raw] || '';
}

function setState(stepIndex) {
    const state = states[stepIndex - 1] || states[0];
    const app = $('[data-strategy-demo]');
    if (app) app.dataset.strategyStep = String(stepIndex);
    setText('[data-strategy-progress-step]', state.label);
    setText('[data-strategy-progress-time]', state.time);
    setText('[data-strategy-progress-note]', state.note);
    setText('[data-strategy-current-focus]', state.focus);
    setText('[data-strategy-net]', state.net);
    setText('[data-strategy-progress-value]', state.progress);
    setText('[data-strategy-top-progress]', state.progress);
    setText('[data-strategy-top-net]', state.net);
    setText('[data-strategy-top-burn]', state.burn);
    setText('[data-strategy-progress-label]', state.progressLabel);
    setText('[data-strategy-burn]', state.burn);
    setText('[data-strategy-confidence]', state.confidence);
    setText('[data-strategy-unlock]', state.unlock);
    setText('[data-strategy-next]', state.next);
    setText('[data-strategy-human-status]', handoffRequested ? 'Human requested' : state.human);
    setText('[data-strategy-liquid]', state.liquid);
    setText('[data-strategy-offer]', state.offer);
    setText('[data-strategy-mortgage]', state.mortgage);
    setText('[data-strategy-funding]', state.funding);
    setText('[data-strategy-belongings-headline]', state.routes.length > 1 ? 'Routes started' : 'Not started');
    Object.entries(state.areas).forEach(([key, value]) => setText(`[data-area-${key}]`, value));
    updateAreaAccess(stepIndex);
    setActiveView(state.view);
    const fill = $('[data-strategy-progress-fill]');
    if (fill) fill.style.width = `${state.fill}%`;
    renderList('[data-strategy-routes]', state.routes);
    renderList('[data-strategy-todo]', state.todo);
    renderList('[data-strategy-happening]', state.happening);
    renderList('[data-strategy-asks]', state.asks);
    renderList('[data-strategy-offers]', state.offers);
}

function appendMessage(container, item, { scroll = true } = {}) {
    const message = doc.createElement('div');
    const avatar = doc.createElement('span');
    const body = doc.createElement('div');
    message.className = `strategy-message is-${item.role} is-new`;
    avatar.className = 'strategy-avatar';
    avatar.textContent = item.role === 'ai' ? assistantInitial : 'You';
    body.className = 'strategy-message-body';
    body.innerHTML = item.html;
    if (body.querySelector('.strategy-message-hero')) message.classList.add('has-hero');
    message.append(avatar, body);
    container.appendChild(message);
    if (scroll) container.scrollTop = container.scrollHeight;
}

function attachmentHtml(attachment) {
    const title = escapeHtml(attachment.name);
    const status = escapeHtml(attachment.status || 'Ready for Keith');
    if (attachment.kind === 'image' && attachment.url) {
        return `<figure class="strategy-sent-attachment"><img src="${escapeHtml(attachment.url)}" alt=""><figcaption>${title}<small>${status}</small></figcaption></figure>`;
    }
    return `<div class="strategy-sent-attachment is-file"><span>${attachment.kind === 'pdf' ? 'PDF' : 'File'}</span><strong>${title}</strong><small>${status}</small></div>`;
}

function submissionMessage(detail) {
    const text = detail.text ? `<p>${escapeHtml(detail.text)}</p>` : '<p>I added photos or records for Keith to review.</p>';
    const attachments = Array.isArray(detail.attachments) ? detail.attachments : [];
    const attachmentGrid = attachments.length ? `<div class="strategy-sent-attachment-grid">${attachments.map(attachmentHtml).join('')}</div>` : '';
    return { role: 'user', step: 2, html: `${text}${attachmentGrid}` };
}

function playMessages(messages, { instant = false } = {}) {
    const container = $('[data-strategy-messages]');
    const typing = $('[data-strategy-typing]');
    if (!container) return;
    const reduceMotion = win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = instant || reduceMotion ? 24 : 2100;
    const firstDelay = instant || reduceMotion ? 24 : 520;
    messages.forEach((item, index) => {
        const timer = win.setTimeout(() => {
            setState(item.step || 2);
            if (typing) typing.textContent = item.role === 'ai' ? `${assistantName} is updating the strategy...` : 'Adding that to the estate strategy.';
            appendMessage(container, item);
            if (index === messages.length - 1) demoTimers.push(win.setTimeout(finishDemo, instant || reduceMotion ? 24 : 800));
        }, firstDelay + delay * index);
        demoTimers.push(timer);
    });
}

function finishDemo() {
    const typing = $('[data-strategy-input]') || $('[data-strategy-typing]');
    const reportCard = $('[data-strategy-report-card]');
    if (typing && typing.tagName === 'TEXTAREA') typing.placeholder = 'Ask Keith to revise the strategy, or add more photos.';
    else if (typing) typing.textContent = 'Your strategy can be edited, downloaded, shared, or reviewed with a person.';
    if (reportCard) reportCard.classList.add('is-ready');
}

function showWelcome() {
    const container = $('[data-strategy-messages]');
    const typing = $('[data-strategy-input]') || $('[data-strategy-typing]');
    if (!container) return;
    clearDemoTimers();
    handoffRequested = false;
    container.innerHTML = '';
    setState(1);
    const reportCard = $('[data-strategy-report-card]');
    if (reportCard) reportCard.classList.remove('is-ready');
    if (typing && typing.tagName === 'TEXTAREA') typing.placeholder = `Tell ${assistantName} what happened. One sentence is enough.`;
    else if (typing) typing.textContent = `Tell ${assistantName} what happened. One sentence is enough.`;
    appendMessage(container, welcomeMessage, { scroll: false });
}

function runFlow(intent = 'start', { instant = false, reset = false } = {}) {
    const container = $('[data-strategy-messages]');
    if (!container) return;
    clearDemoTimers();
    if (reset || !container.children.length) showWelcome();
    const messages = flowMessages[intent] || flowMessages.start;
    playMessages(messages, { instant });
}

function requestHandoff() {
    const container = $('[data-strategy-messages]');
    const typing = $('[data-strategy-input]') || $('[data-strategy-typing]');
    if (!container || handoffRequested) return;
    handoffRequested = true;
    setText('[data-strategy-human-status]', 'Person requested');
    renderList('[data-strategy-asks]', ['Best phone/email and good times to talk.', 'Permission to use this strategy summary when a person looks it over.']);
    renderList('[data-strategy-offers]', ['Talk to us inside this same estate thread.', 'A person can see estate range, risks, photos, current strategy, item routes, and missing info.']);
    appendMessage(container, { role: 'ai', html: '<p>I asked for a person to look this over in this same thread. Keith would prepare the handoff packet: estate range, urgent risks, photo set, missing info, item routes, current strategy, asks, and offers.</p>' });
    if (typing && typing.tagName === 'TEXTAREA') typing.placeholder = 'A person has been requested. Add any missing detail for the reviewer.';
    else if (typing) typing.textContent = 'A person has been requested. The estate summary is being prepared.';
}

function handleComposerSubmit(detail) {
    const container = $('[data-strategy-messages]');
    if (!container) return;
    const hasText = Boolean((detail.text || '').trim());
    const attachments = Array.isArray(detail.attachments) ? detail.attachments : [];
    if (!hasText && !attachments.length) {
        runFlow('start');
        return;
    }
    clearDemoTimers();
    setState(2);
    appendMessage(container, submissionMessage(detail));
    const summary = detail.summary ? ` I see ${escapeHtml(detail.summary)} attached.` : '';
    playMessages([
        { role: 'ai', step: 2, html: `<p>Good. I will keep this practical.${summary} First we protect the house from avoidable losses, then we estimate the estate math, look for assets that can fund the next step, and decide whether belongings or real estate is the bottleneck.</p><div class="strategy-process-grid"><div><small>1</small><strong>Protect</strong><span>Grass, insurance, access, utilities.</span></div><div><small>2</small><strong>Estimate</strong><span>Cash, offer, mortgage, carry.</span></div><div><small>3</small><strong>Route</strong><span>Belongings, photos, records.</span></div><div><small>4</small><strong>Choose</strong><span>Fast sale, list, rent, restomod.</span></div></div>` },
        ...flowMessages.start.slice(2)
    ]);
}

export function initStrategyDemo() {
    if (!$('[data-strategy-demo]')) return;
    on(doc, 'click', (event) => {
        const viewButton = event.target.closest('[data-strategy-view]');
        if (viewButton) {
            event.preventDefault();
            if (viewButton.disabled) return;
            setActiveView(viewButton.dataset.strategyView);
        }
    });
    on(doc, 'click', (event) => {
        const handoff = event.target.closest('[data-strategy-handoff]');
        if (handoff) { event.preventDefault(); requestHandoff(); }
    });
    on(doc, 'click', (event) => {
        const intentButton = event.target.closest('[data-strategy-intent]');
        if (intentButton) { event.preventDefault(); runFlow(intentButton.dataset.strategyIntent); }
    });
    on(doc, 'strategy:submit', (event) => {
        event.preventDefault();
        handleComposerSubmit(event.detail || {});
    });
    on(doc, 'submit', (event) => {
        if (event.defaultPrevented) return;
        if (event.target.closest('.strategy-composer')) { event.preventDefault(); runFlow('start'); }
    });
    setActiveView(getInitialView());
    showWelcome();
    const initialIntent = getInitialIntent();
    if (initialIntent) runFlow(initialIntent, { reset: false });
}
