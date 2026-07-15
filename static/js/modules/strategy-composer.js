import { $, closest, doc, on, win } from './dom.js';
import { sensitiveDataIssue, sensitiveDataMessage } from './sensitive-data.js';

const MAX_ATTACHMENTS = 8;
const MAX_FILE_SIZE = 20 * 1024 * 1024;
let attachmentId = 0;

function escapeHtml(value = '') {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatBytes(bytes) {
    if (!bytes) return '0 KB';
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileKind(file) {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) return 'pdf';
    return 'file';
}

function validFile(file) {
    if (!['image', 'pdf'].includes(fileKind(file))) return 'Please attach images or PDFs for this first strategy.';
    if (file.size > MAX_FILE_SIZE) return `${file.name} is larger than 20 MB.`;
    return '';
}

function attachmentSummary(items) {
    if (!items.length) return '';
    const images = items.filter((item) => item.kind === 'image').length;
    const pdfs = items.filter((item) => item.kind === 'pdf').length;
    const parts = [];
    if (images) parts.push(`${images} photo${images === 1 ? '' : 's'}`);
    if (pdfs) parts.push(`${pdfs} PDF${pdfs === 1 ? '' : 's'}`);
    return parts.join(', ');
}

function updateTextareaHeight(input) {
    if (!input) return;
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
}

function setError(form, message = '') {
    const error = $('[data-strategy-composer-error]', form);
    if (!error) return;
    error.hidden = !message;
    error.textContent = message;
}

function updateViewportOffset() {
    if (!win.visualViewport) return;
    const offset = Math.max(0, win.innerHeight - win.visualViewport.height - win.visualViewport.offsetTop);
    doc.documentElement.style.setProperty('--strategy-keyboard-offset', `${Math.round(offset)}px`);
}

function plainAttachment(item) {
    return {
        id: item.id,
        name: item.file.name,
        size: item.file.size,
        type: item.file.type,
        kind: item.kind,
        url: item.url,
        status: item.status
    };
}

function renderAttachments(form, attachments) {
    const tray = $('[data-strategy-attachment-tray]', form);
    if (!tray) return;
    tray.hidden = attachments.length === 0;
    tray.innerHTML = attachments.map((item) => {
        const preview = item.kind === 'image' && item.url
            ? `<img src="${escapeHtml(item.url)}" alt="">`
            : `<span class="strategy-file-icon">${item.kind === 'pdf' ? 'PDF' : 'File'}</span>`;
        return `<article class="strategy-attachment-card">
            ${preview}
            <span><strong>${escapeHtml(item.file.name)}</strong><small>${formatBytes(item.file.size)} - ${escapeHtml(item.status)}</small></span>
            <button type="button" data-strategy-remove-attachment="${item.id}" aria-label="Remove ${escapeHtml(item.file.name)}">Remove</button>
        </article>`;
    }).join('');
}

function addFiles(form, files, attachments) {
    const incoming = Array.from(files || []);
    if (!incoming.length) return;

    const errors = [];
    incoming.forEach((file) => {
        if (attachments.length >= MAX_ATTACHMENTS) {
            errors.push(`You can attach up to ${MAX_ATTACHMENTS} files for this first strategy.`);
            return;
        }
        const issue = validFile(file);
        if (issue) {
            errors.push(issue);
            return;
        }
        const kind = fileKind(file);
        const item = {
            id: String(++attachmentId),
            file,
            kind,
            status: kind === 'image' ? 'Reviewing photo' : 'Reviewing file',
            url: kind === 'image' ? URL.createObjectURL(file) : ''
        };
        attachments.push(item);
        win.setTimeout(() => {
            item.status = 'Ready for Keith';
            renderAttachments(form, attachments);
        }, 650);
    });

    renderAttachments(form, attachments);
    setError(form, errors[0] || '');
}

function clearAttachments(form, attachments, { revoke = true } = {}) {
    if (revoke) attachments.forEach((item) => { if (item.url) URL.revokeObjectURL(item.url); });
    attachments.length = 0;
    renderAttachments(form, attachments);
}

function initSpeechButton(form, input) {
    const trigger = $('[data-strategy-record-note]', form);
    if (!trigger) return;
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;
    let recognition = null;

    on(trigger, 'click', () => {
        if (!Recognition) {
            setError(form, 'Use your phone keyboard microphone, or type a short note for Keith.');
            input.focus();
            return;
        }
        if (recognition) {
            recognition.stop();
            recognition = null;
            trigger.setAttribute('aria-pressed', 'false');
            return;
        }
        recognition = new Recognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.addEventListener('result', (event) => {
            const text = Array.from(event.results).map((result) => result[0].transcript).join(' ');
            input.value = `${input.value ? `${input.value} ` : ''}${text}`.trim();
            updateTextareaHeight(input);
        });
        recognition.addEventListener('end', () => {
            trigger.setAttribute('aria-pressed', 'false');
            recognition = null;
        });
        trigger.setAttribute('aria-pressed', 'true');
        recognition.start();
    });
}

function initComposer(form) {
    const input = $('[data-strategy-input]', form);
    const attachments = [];
    if (!input) return;

    const fileInputs = Array.from(form.querySelectorAll('[data-strategy-file-input]'));
    form.querySelectorAll('[data-strategy-file-trigger]').forEach((trigger) => {
        on(trigger, 'click', () => {
            const target = fileInputs.find((item) => item.dataset.strategyFileInput === trigger.dataset.strategyFileTrigger);
            if (target) target.click();
            const menu = $('#strategy-attach-menu', form);
            if (menu && typeof menu.hidePopover === 'function') menu.hidePopover();
        });
    });

    fileInputs.forEach((fileInput) => {
        on(fileInput, 'change', () => {
            addFiles(form, fileInput.files, attachments);
            fileInput.value = '';
        });
    });

    on(input, 'input', () => {
        updateTextareaHeight(input);
        setError(form, '');
    });
    on(input, 'keydown', (event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            form.requestSubmit();
        }
    });
    on(input, 'paste', (event) => {
        const files = event.clipboardData ? Array.from(event.clipboardData.files || []) : [];
        if (!files.length) return;
        event.preventDefault();
        addFiles(form, files, attachments);
    });

    ['dragenter', 'dragover'].forEach((type) => on(form, type, (event) => {
        const types = event.dataTransfer ? Array.from(event.dataTransfer.types || []) : [];
        if (!types.includes('Files')) return;
        event.preventDefault();
        form.classList.add('is-dragging');
    }));
    ['dragleave', 'drop'].forEach((type) => on(form, type, (event) => {
        if (type === 'drop' && event.dataTransfer) {
            event.preventDefault();
            addFiles(form, event.dataTransfer.files, attachments);
        }
        if (!form.contains(event.relatedTarget)) form.classList.remove('is-dragging');
    }));

    on(form, 'click', (event) => {
        const remove = closest(event.target, '[data-strategy-remove-attachment]');
        if (!remove) return;
        const index = attachments.findIndex((item) => item.id === remove.dataset.strategyRemoveAttachment);
        if (index < 0) return;
        const [item] = attachments.splice(index, 1);
        if (item.url) URL.revokeObjectURL(item.url);
        renderAttachments(form, attachments);
    });

    on(form, 'submit', (event) => {
        event.preventDefault();
        const text = input.value.trim();
        const issue = sensitiveDataIssue(text);
        if (issue) {
            setError(form, sensitiveDataMessage(issue));
            input.focus();
            return;
        }
        const detail = { text, attachments: attachments.map(plainAttachment), summary: attachmentSummary(attachments) };
        form.dispatchEvent(new CustomEvent('strategy:submit', { bubbles: true, detail }));
        input.value = '';
        updateTextareaHeight(input);
        clearAttachments(form, attachments, { revoke: false });
        setError(form, '');
    });

    on(win.visualViewport, 'resize', updateViewportOffset, { passive: true });
    on(win.visualViewport, 'scroll', updateViewportOffset, { passive: true });
    on(win, 'pagehide', () => clearAttachments(form, attachments), { once: true });
    initSpeechButton(form, input);
    updateTextareaHeight(input);
    updateViewportOffset();
}

export function initStrategyComposer() {
    doc.querySelectorAll('[data-strategy-composer]').forEach(initComposer);
}
