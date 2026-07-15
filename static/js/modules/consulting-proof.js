import { $$, on } from './dom.js';

const SCENARIOS = {
    city: {
        source: 'city',
        need: 'training',
        urgency: 'soon',
        authority: 'decision'
    },
    founder: {
        source: 'conference',
        need: 'automation',
        urgency: 'now',
        authority: 'decision'
    },
    partner: {
        source: 'referral',
        need: 'governance',
        urgency: 'exploring',
        authority: 'influencer'
    }
};

const SOURCE_LABELS = {
    city: 'City AI training program',
    conference: 'Conference QR scan',
    referral: 'Trusted referral',
    contractor: 'Contractor partner'
};

const NEEDS = {
    training: {
        summary: 'A public or educational group wants practical AI training that produces artifacts, not abstract chatbot advice.',
        draft: 'Workshop brief, audience assumptions, artifact examples, and follow-up plan.',
        risk: 'Do not promise job placement, legal outcomes, or guaranteed model performance.'
    },
    automation: {
        summary: 'A business owner wants to turn repeated customer conversations into a reliable intake, briefing, and proposal path.',
        draft: 'Workflow map, intake fields, first artifact, review checklist, and implementation path.',
        risk: 'Do not automate pricing, claims, or customer promises without review.'
    },
    governance: {
        summary: 'A team wants safer AI adoption with quality gates, roles, model boundaries, and human review.',
        draft: 'Governance brief, Race Track/Pit Stop map, review triggers, and rollout plan.',
        risk: 'Do not treat model output as policy, legal advice, or validated truth.'
    },
    legacy: {
        summary: 'A service business wants to qualify estate-related customers and route photos, records, and service plans safely.',
        draft: 'Estate intake brief, module fit, missing records list, and human handoff packet.',
        risk: 'Do not cross legal, appraisal, tax, insurance, or professional boundaries.'
    }
};

function valueFor(root, key) {
    const input = root.querySelector(`[data-proof-input="${key}"]`);
    return input ? input.value : '';
}

function setOutput(root, key, value) {
    const output = root.querySelector(`[data-proof-output="${key}"]`);
    if (output) output.textContent = value;
}

function fitLabel(urgency, authority) {
    if (authority === 'decision' && urgency !== 'exploring') return 'Strong fit';
    if (authority === 'influencer') return 'Good fit, needs sponsor';
    return 'Needs qualification';
}

function nextAction(need, urgency) {
    if (urgency === 'now') return 'Prepare a callback packet and fast proposal review.';
    if (need === 'governance') return 'Draft a governance review brief and working session scope.';
    if (need === 'training') return 'Prepare a scoped workshop proposal.';
    return 'Draft an implementation brief and review call path.';
}

function reviewText(need, authority) {
    const base = authority === 'decision'
        ? 'Review price, scope, promise, and delivery path.'
        : 'Confirm sponsor, authority, price path, and follow-up owner.';
    if (need === 'governance') return `${base} Include policy and risk boundaries.`;
    return base;
}

function handoffText(urgency) {
    if (urgency === 'now') return 'Send urgent callback packet, then finalize proposal after human review.';
    if (urgency === 'exploring') return 'Send briefing, ask for missing facts, and schedule a low-pressure follow-up.';
    return 'Send proposal path, callback options, and next-step summary.';
}

function updateProof(root) {
    const source = valueFor(root, 'source');
    const need = valueFor(root, 'need');
    const urgency = valueFor(root, 'urgency');
    const authority = valueFor(root, 'authority');
    const needProfile = NEEDS[need] || NEEDS.training;

    setOutput(root, 'headline', SOURCE_LABELS[source] || 'New opportunity');
    setOutput(root, 'summary', needProfile.summary);
    setOutput(root, 'fit', fitLabel(urgency, authority));
    setOutput(root, 'nextAction', nextAction(need, urgency));
    setOutput(root, 'review', reviewText(need, authority));
    setOutput(root, 'risk', needProfile.risk);
    setOutput(root, 'draft', needProfile.draft);
    setOutput(root, 'pitStop', reviewText(need, authority));
    setOutput(root, 'handoff', handoffText(urgency));
}

function applyScenario(root, name) {
    const scenario = SCENARIOS[name];
    if (!scenario) return;

    Object.entries(scenario).forEach(([key, value]) => {
        const input = root.querySelector(`[data-proof-input="${key}"]`);
        if (input) input.value = value;
    });

    $$('[data-proof-scenario]', root).forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.proofScenario === name));
    });

    updateProof(root);
}

export function initConsultingProof() {
    $$('[data-consulting-proof]').forEach((root) => {
        $$('[data-proof-input]', root).forEach((input) => {
            on(input, 'change', () => updateProof(root));
        });

        $$('[data-proof-scenario]', root).forEach((button) => {
            on(button, 'click', () => applyScenario(root, button.dataset.proofScenario));
        });

        applyScenario(root, 'city');
    });
}
