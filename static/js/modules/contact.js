import { $, doc, win } from './dom.js';
import { runtimeConfig } from './runtime-config.js';
import { sensitiveDataIssue, sensitiveDataMessage } from './sensitive-data.js';

const contactIntentOptions = Array.isArray(runtimeConfig.contactIntentOptions) ? runtimeConfig.contactIntentOptions : [];

function selectByText(select, text) {
    if (!select || !text || select.value) return false;
    const option = Array.from(select.options).find((item) => item.text === text);
    if (!option) return false;
    select.value = option.text;
    return true;
}

function intentFor(value) {
    const normalized = value.toLowerCase();
    return contactIntentOptions.find((option) => option.terms.some((term) => normalized.includes(term))) || {
        situation: 'I am not sure yet'
    };
}

export function initContactFloatState() {
    const contact = $('#contact');
    const footer = $('.footer');
    const floats = Array.from(doc.querySelectorAll('.whatsapp-float, .strategy-float'));
    const blockers = [contact, footer].filter(Boolean);

    if (!blockers.length || !floats.length || !('IntersectionObserver' in win)) return;

    const visibleBlockers = new Map();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visibleBlockers.set(entry.target, entry.isIntersecting));
        doc.body.classList.toggle('contact-in-view', Array.from(visibleBlockers.values()).some(Boolean));
    }, {
        threshold: 0.08,
        rootMargin: '-80px 0px -12% 0px'
    });

    blockers.forEach((blocker) => {
        visibleBlockers.set(blocker, false);
        observer.observe(blocker);
    });
}

export function initContactContext() {
    const form = $('[data-form="care-intake"]');
    if (!form || !win.URLSearchParams) return;

    const params = new URLSearchParams(win.location.search || '');
    const interest = (params.get('interest') || '').replace(/\+/g, ' ').trim();
    if (!interest) return;

    const hidden = form.querySelector('input[name="Requested interest"]');
    if (hidden) hidden.value = interest;

    const intent = intentFor(interest);
    selectByText($('#contact-situation'), intent.situation);
    selectByText($('#contact-role'), intent.role);
    selectByText($('#contact-authority'), intent.authority);
    selectByText($('#contact-urgent'), intent.urgent);

    const note = $('[data-contact-context]');
    if (note) {
        note.hidden = false;
        note.textContent = `You clicked about ${interest}. We will use that to focus the first call.`;
    }
}

export function initContactSensitiveDataGuard() {
    const form = $('[data-form="care-intake"]');
    if (!form) return;

    const error = form.querySelector('[data-sensitive-data-error]');
    form.addEventListener('submit', (event) => {
        const values = Array.from(form.elements)
            .filter((field) => field.name && field.type !== 'hidden' && field.type !== 'checkbox')
            .map((field) => field.value || '')
            .join(' ');
        const issue = sensitiveDataIssue(values);
        if (!issue) {
            if (error) error.hidden = true;
            return;
        }

        event.preventDefault();
        if (error) {
            error.hidden = false;
            error.textContent = sensitiveDataMessage(issue);
        }
        const message = $('#contact-message');
        if (message) message.focus();
    });
}
