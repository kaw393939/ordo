import { $, $$, closest, doc, on, win } from './dom.js';

export function initPrintPrep() {
    on(win, 'beforeprint', () => {
        $$('.faq-item').forEach((item) => {
            const answer = $('.faq-answer', item);
            const question = $('.faq-question', item);
            item.classList.add('active');
            if (question) question.setAttribute('aria-expanded', 'true');
            if (answer) answer.style.maxHeight = 'none';
        });
    });
}

export function initPrintActions() {
    doc.addEventListener('click', (event) => {
        const trigger = closest(event.target, '[data-print-page]');
        if (!trigger) return;

        event.preventDefault();
        win.print();
    });

    doc.addEventListener('click', async (event) => {
        const trigger = closest(event.target, '[data-share-page]');
        if (!trigger) return;

        event.preventDefault();
        const shareData = {
            title: trigger.dataset.shareTitle || doc.title,
            text: trigger.dataset.shareText || '',
            url: win.location.href
        };

        try {
            if (win.navigator.share) {
                await win.navigator.share(shareData);
                return;
            }
            if (win.navigator.clipboard && win.isSecureContext) {
                await win.navigator.clipboard.writeText(shareData.url);
                const original = trigger.textContent;
                trigger.textContent = 'Link Copied';
                win.setTimeout(() => { trigger.textContent = original; }, 1600);
                return;
            }
        } catch (error) {
            if (error && error.name === 'AbortError') return;
        }

        const mailto = trigger.dataset.shareMailto;
        if (mailto) win.location.href = mailto;
    });
}
