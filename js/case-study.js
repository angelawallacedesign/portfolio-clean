import { initThemeControls } from "../../shared/js/theme.js";
import { initPatternSlides } from "../../shared/js/pattern-slides.js?v=play-pause-icons";
import {
  initBackToTop,
  initPageLoad,
  initPageTransitions,
  initSmoothAnchors
} from "./interactions.js?v=smooth-scroll-3";

initThemeControls();
initPageLoad({ onDomReady: document.body.classList.contains('case-study-page') });
initPageTransitions();
initSmoothAnchors();
initPatternSlides();
initBackToTop();
