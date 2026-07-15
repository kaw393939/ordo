import { $, doc, on } from './dom.js';

const specialistCopy = {
    keith: {
        title: 'Ask Keith',
        role: 'Estate strategy and money sequence',
        answer: 'I would compare the paths before spending. The offer is a floor, the bridge creates options, and the next safest move is protect, clear, prove value, then choose.',
    },
    mike: {
        title: 'Ask Mike',
        role: 'Property, ROI, restomod, contractor packet',
        answer: 'I would get room and systems photos, clear work zones, stay inside the neighborhood ceiling, then decide whether rent-ready, market-ready, or restomod work is justified.',
    },
    rachel: {
        title: 'Ask Rachel',
        role: 'Belongings, storage, heirs, sale and disposal routing',
        answer: 'I would separate memory decisions from house progress. Store uncertain items, sell only when the net makes sense, and route everything with photos, tags, status, and records.',
    },
    rodlena: {
        title: 'Prepare for review',
        role: 'Attorney and probate-record review path',
        answer: 'Legacy can organize the facts and questions, but legal and tax conclusions need a qualified professional. The goal is a clean records packet for review.',
    },
};

function emit(name, detail) {
    doc.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
}

function setAll(selector, value) {
    doc.querySelectorAll(selector).forEach((node) => {
        node.textContent = value;
    });
}

function companionRoot(trigger) {
    return trigger.closest('[data-context-companion]') || $('[data-context-companion]');
}

function openCompanion(trigger, mode = 'ask') {
    const root = companionRoot(trigger);
    if (!root) return;
    const panel = root.querySelector('[data-companion-panel]');
    if (!panel) return;

    const specialist = trigger.dataset.specialist || root.dataset.defaultSpecialist || 'keith';
    const topic = trigger.dataset.askTopic || root.dataset.defaultTopic || 'this strategy';
    const context = trigger.dataset.contextSummary || root.dataset.defaultContext || 'Estate strategy context';
    const artifact = trigger.dataset.targetArtifact || root.dataset.defaultArtifact || 'sample';
    const copy = specialistCopy[specialist] || specialistCopy.keith;
    const title = mode === 'handoff' ? 'Review packet preview' : copy.title;
    const answer = mode === 'handoff'
        ? 'This would send the selected draft, key numbers, photos or missing-photo prompts, risk flags, records questions, and requested next step to the right person before firm pricing or consequential decisions.'
        : trigger.dataset.sampleAnswer || copy.answer;

    const eyebrow = root.querySelector('[data-companion-eyebrow]');
    const heading = root.querySelector('[data-companion-title]');
    const contextNode = root.querySelector('[data-companion-context]');
    const answerNode = root.querySelector('[data-companion-answer]');
    if (eyebrow) eyebrow.textContent = mode === 'handoff' ? 'Qualified handoff' : copy.role;
    if (heading) heading.textContent = title;
    if (contextNode) contextNode.textContent = `${topic}: ${context}`;
    if (answerNode) answerNode.textContent = answer;

    panel.hidden = false;
    panel.dataset.mode = mode;
    emit(mode === 'handoff' ? 'strategy:handoff-preview' : 'strategy:context-ask', {
        specialist,
        topic,
        context,
        artifact,
        mode,
    });
}

function closeCompanion(trigger) {
    const root = companionRoot(trigger);
    const panel = root ? root.querySelector('[data-companion-panel]') : null;
    if (panel) panel.hidden = true;
}

function selectOption(button) {
    const card = button.closest('[data-option-card]');
    if (!card) return;
    const detail = {
        id: button.dataset.optionId,
        title: button.dataset.optionTitle,
        estateNet: button.dataset.optionNet,
        cashNeeded: button.dataset.optionCash,
        timeline: button.dataset.optionTimeline,
        confidence: button.dataset.optionConfidence,
    };

    doc.querySelectorAll('[data-option-card]').forEach((node) => node.classList.remove('is-selected'));
    doc.querySelectorAll('[data-option-select]').forEach((node) => {
        node.textContent = 'Use this draft';
    });
    card.classList.add('is-selected');
    button.textContent = 'Selected';
    setAll('[data-strategy-selected-option]', detail.title);
    setAll('[data-strategy-selected-net]', detail.estateNet);
    setAll('[data-strategy-selected-cash]', detail.cashNeeded);
    setAll('[data-strategy-selected-timeline]', detail.timeline);
    setAll('[data-strategy-selected-confidence]', detail.confidence);
    emit('strategy:option-select', detail);
}

function selectScenario(button) {
    const detail = {
        id: button.dataset.scenarioId,
        verdict: button.dataset.scenarioVerdict,
        summary: button.dataset.scenarioSummary,
        next: button.dataset.scenarioNext,
        range: button.dataset.scenarioRange,
        risk: button.dataset.scenarioRisk,
    };

    doc.querySelectorAll('[data-scenario-select]').forEach((node) => node.classList.remove('is-active'));
    button.classList.add('is-active');
    setAll('[data-strategy-verdict]', detail.verdict);
    setAll('[data-strategy-next-move]', detail.next);
    setAll('[data-strategy-verdict-summary]', `${detail.summary} ${detail.risk}`);
    emit('strategy:scenario-select', detail);
}

function showRevision(button) {
    const root = companionRoot(button);
    if (!root) return;
    const panel = root.querySelector('[data-companion-panel]');
    const answerNode = root.querySelector('[data-companion-answer]');
    const label = button.dataset.revisionLabel || 'Revise assumption';
    const verdict = button.dataset.assumptionVerdict;
    const next = button.dataset.assumptionNext;
    const net = button.dataset.assumptionNet;
    const timeline = button.dataset.assumptionTimeline;
    const confidence = button.dataset.assumptionConfidence;
    const sampleAnswer = button.dataset.sampleAnswer;

    if (verdict) setAll('[data-strategy-verdict]', verdict);
    if (next) setAll('[data-strategy-next-move]', next);
    if (net) setAll('[data-strategy-selected-net]', net);
    if (timeline) setAll('[data-strategy-selected-timeline]', timeline);
    if (confidence) setAll('[data-strategy-selected-confidence]', confidence);

    const contextNode = root.querySelector('[data-companion-context]');
    const heading = root.querySelector('[data-companion-title]');
    const eyebrow = root.querySelector('[data-companion-eyebrow]');
    if (panel) {
        panel.hidden = false;
        panel.dataset.mode = 'assumption';
    }
    if (eyebrow) eyebrow.textContent = 'Strategy revision';
    if (heading) heading.textContent = 'Keith would revise the draft';
    if (contextNode) contextNode.textContent = label;
    if (answerNode) {
        answerNode.textContent = sampleAnswer || `${label}: in the live system, Keith would update the draft strategy, preserve the old version, show what changed, and flag anything that needs a person before action.`;
    }
    emit('strategy:assumption-change', {
        label,
        verdict,
        next,
        net,
        timeline,
        confidence,
    });
}

export function initStrategySite() {
    if (!$('[data-strategy-site]') && !$('[data-context-companion]')) return;

    on(doc, 'click', (event) => {
        const close = event.target.closest('[data-companion-close]');
        if (close) {
            event.preventDefault();
            closeCompanion(close);
        }
    });

    on(doc, 'click', (event) => {
        const scenario = event.target.closest('[data-scenario-select]');
        if (scenario) {
            event.preventDefault();
            selectScenario(scenario);
        }
    });

    on(doc, 'click', (event) => {
        const option = event.target.closest('[data-option-select]');
        if (option) {
            event.preventDefault();
            selectOption(option);
        }
    });

    on(doc, 'click', (event) => {
        const revision = event.target.closest('[data-assumption-change]');
        if (revision) {
            event.preventDefault();
            showRevision(revision);
        }
    });

    on(doc, 'click', (event) => {
        const handoff = event.target.closest('[data-handoff-preview]');
        if (handoff) {
            event.preventDefault();
            openCompanion(handoff, 'handoff');
        }
    });

    on(doc, 'click', (event) => {
        const ask = event.target.closest('[data-context-ask]');
        if (ask) {
            event.preventDefault();
            openCompanion(ask, 'ask');
        }
    });

    on(doc, 'keydown', (event) => {
        if (event.key !== 'Escape') return;
        doc.querySelectorAll('[data-companion-panel]').forEach((panel) => {
            panel.hidden = true;
        });
    });
}
