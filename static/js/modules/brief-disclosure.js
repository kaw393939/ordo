import { $$, doc, on, win } from './dom.js';

const MOBILE_QUERY = '(max-width: 56rem)';
const OPEN_SECTION_IDS = new Set(['brief-abstract', 'brief-legacy-plan']);

function sectionTitle(section) {
    const kicker = section.querySelector('.brief-kicker');
    const heading = section.querySelector('h1, h2, h3');
    const label = section.querySelector('[data-mobile-label]');

    return {
        eyebrow: label ? label.textContent.trim() : (kicker ? kicker.textContent.trim() : 'Brief section'),
        title: heading ? heading.textContent.trim() : 'Open section',
    };
}

function sectionSummary({ eyebrow, title }, index) {
    const button = doc.createElement('button');
    button.className = 'brief-section-toggle';
    button.type = 'button';
    button.setAttribute('aria-expanded', 'true');
    button.innerHTML = `
        <span>${String(index + 1).padStart(2, '0')}</span>
        <strong>${title}</strong>
        <small>${eyebrow}</small>
    `;
    return button;
}

function prepareSection(section, index) {
    if (section.dataset.briefDisclosureReady) return;
    if (OPEN_SECTION_IDS.has(section.id)) return;

    const title = sectionTitle(section);
    const content = doc.createElement('div');
    content.className = 'brief-section-content';
    content.id = `${section.id || `brief-section-${index}`}-content`;

    while (section.firstChild) content.appendChild(section.firstChild);

    const toggle = sectionSummary(title, index);
    toggle.setAttribute('aria-controls', content.id);

    section.append(toggle, content);
    section.classList.add('is-mobile-collapsible');
    section.dataset.briefDisclosureReady = 'true';
}

function setMobileState(matches) {
    $$('.page-estate-strategy-report .briefing-section.is-mobile-collapsible').forEach((section) => {
        const toggle = section.querySelector('.brief-section-toggle');
        if (!toggle) return;

        const collapsed = matches && !section.classList.contains('is-user-open');
        section.classList.toggle('is-collapsed', collapsed);
        toggle.setAttribute('aria-expanded', String(!collapsed));
    });
}

export function initBriefDisclosure() {
    const app = doc.querySelector('.page-estate-strategy-report .strategy-brief-app');
    if (!app) return;

    const sections = $$('.brief-main > .briefing-section', app);
    sections.forEach(prepareSection);

    on(doc, 'click', (event) => {
        const toggle = event.target.closest('.brief-section-toggle');
        if (!toggle) return;
        const section = toggle.closest('.briefing-section');
        if (!section) return;

        const isCollapsed = section.classList.toggle('is-collapsed');
        section.classList.toggle('is-user-open', !isCollapsed);
        toggle.setAttribute('aria-expanded', String(!isCollapsed));
    });

    const media = win.matchMedia ? win.matchMedia(MOBILE_QUERY) : null;
    if (!media) return;

    setMobileState(media.matches);
    if (media.addEventListener) media.addEventListener('change', (event) => setMobileState(event.matches));
    else media.addListener((event) => setMobileState(event.matches));
}
