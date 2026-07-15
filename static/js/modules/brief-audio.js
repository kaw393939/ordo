import { $, doc, on, win } from './dom.js';

let activeCard = null;
let activeButton = null;
let activeTitle = '';
let activePaused = false;

function getSpeech() {
    return 'speechSynthesis' in win ? win.speechSynthesis : null;
}

function audioText(card) {
    const textNode = $('[data-brief-audio-text]', card);
    return textNode ? textNode.textContent.replace(/\s+/g, ' ').trim() : '';
}

function setButton(button, label, pressed = false) {
    if (!button) return;
    const text = $('[data-brief-audio-button-text]', button);
    if (text) text.textContent = label;
    else button.textContent = label;
    button.setAttribute('aria-pressed', String(pressed));
}

function miniPlayer() {
    return $('[data-brief-audio-player]');
}

function updateMiniPlayer({ title = '', state = '' } = {}) {
    const player = miniPlayer();
    if (!player) return;
    const titleNode = $('[data-brief-audio-title]', player);
    const stateNode = $('[data-brief-audio-state]', player);
    if (titleNode) titleNode.textContent = title;
    if (stateNode) stateNode.textContent = state;
    player.hidden = !title;
}

function clearActive({ cancel = false } = {}) {
    const speech = getSpeech();
    if (cancel && speech) speech.cancel();
    if (activeCard) activeCard.classList.remove('is-playing', 'is-paused');
    setButton(activeButton, 'Listen', false);
    activeCard = null;
    activeButton = null;
    activeTitle = '';
    activePaused = false;
    updateMiniPlayer();
}

function pauseActive() {
    const speech = getSpeech();
    if (!speech || !activeCard) return;
    speech.pause();
    activePaused = true;
    activeCard.classList.add('is-paused');
    setButton(activeButton, 'Resume', true);
    updateMiniPlayer({ title: activeTitle, state: 'Paused' });
}

function resumeActive() {
    const speech = getSpeech();
    if (!speech || !activeCard) return;
    speech.resume();
    activePaused = false;
    activeCard.classList.remove('is-paused');
    setButton(activeButton, 'Pause', true);
    updateMiniPlayer({ title: activeTitle, state: 'Listening' });
}

function fallbackToTranscript(card) {
    const transcript = $('.brief-transcript', card);
    if (transcript) transcript.open = true;
    card.classList.add('audio-unavailable');
    updateMiniPlayer({ title: 'Audio is not available in this browser', state: 'Transcript opened' });
}

function playCard(card, button) {
    const speech = getSpeech();
    if (!speech) {
        fallbackToTranscript(card);
        return;
    }

    if (activeCard === card && activePaused) {
        resumeActive();
        return;
    }
    if (activeCard === card && !activePaused) {
        pauseActive();
        return;
    }

    clearActive({ cancel: true });
    const text = audioText(card);
    if (!text) return;

    activeCard = card;
    activeButton = button;
    activeTitle = card.dataset.briefAudioTitle || 'Strategy audio';
    activePaused = false;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.addEventListener('start', () => {
        card.classList.add('is-playing');
        setButton(button, 'Pause', true);
        updateMiniPlayer({ title: activeTitle, state: 'Listening' });
    });
    utterance.addEventListener('end', () => clearActive());
    utterance.addEventListener('error', () => clearActive());
    speech.speak(utterance);
}

export function initBriefAudio() {
    if (!$('[data-brief-audio]')) return;

    on(doc, 'click', (event) => {
        const button = event.target.closest('[data-brief-audio-button]');
        if (!button) return;
        const card = button.closest('[data-brief-audio]');
        if (card) playCard(card, button);
    });

    const player = miniPlayer();
    if (player) {
        on(player, 'click', (event) => {
            if (event.target.closest('[data-brief-audio-stop]')) {
                clearActive({ cancel: true });
                return;
            }
            if (event.target.closest('[data-brief-audio-toggle]')) {
                if (activePaused) resumeActive();
                else pauseActive();
            }
        });
    }

    on(win, 'pagehide', () => clearActive({ cancel: true }));
}
