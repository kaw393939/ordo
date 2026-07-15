/* Site runtime */
import { ready } from './modules/dom.js';
import { initDeferredFontAwesome, initLazyImages, initSkipLink } from './modules/assets.js';
import { initAnalytics } from './modules/analytics.js';
import { initCookieConsent } from './modules/cookies.js';
import { initContactContext, initContactFloatState, initContactSensitiveDataGuard } from './modules/contact.js';
import { initFAQ } from './modules/faq.js';
import { initMobileMenu, initScrollState, initSmoothScroll } from './modules/navigation.js';
import { initPrintActions, initPrintPrep } from './modules/print.js';
import { initBriefAudio } from './modules/brief-audio.js?v=__ASSET_VERSION__';
import { initBriefDisclosure } from './modules/brief-disclosure.js?v=__ASSET_VERSION__';
import { initConsultingProof } from './modules/consulting-proof.js?v=__ASSET_VERSION__';
import { initStrategyComposer } from './modules/strategy-composer.js?v=__ASSET_VERSION__';
import { initStrategyDemo } from './modules/strategy-demo.js?v=__ASSET_VERSION__';
import { initStrategySite } from './modules/strategy-site.js?v=__ASSET_VERSION__';

ready(() => {
    initDeferredFontAwesome();
    initCookieConsent();
    initAnalytics();
    initMobileMenu();
    initSmoothScroll();
    initScrollState();
    initContactFloatState();
    initContactContext();
    initContactSensitiveDataGuard();
    initLazyImages();
    initSkipLink();
    initFAQ();
    initPrintActions();
    initPrintPrep();
    initBriefDisclosure();
    initBriefAudio();
    initConsultingProof();
    initStrategyComposer();
    initStrategyDemo();
    initStrategySite();
});
