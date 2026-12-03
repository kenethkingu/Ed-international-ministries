import { icon } from "./icons.js";

const SHOWN_CLASS = "is-shown";
const HERO_SELECTOR = ".hero";
const FOCUS_TARGET_SELECTOR = "#hero-title";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function isPastHero(entry) {
  return !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
}

function watchHero(button) {
  const hero = document.querySelector(HERO_SELECTOR);
  if (!hero || !("IntersectionObserver" in globalThis)) {
    return;
  }
  const observer = new IntersectionObserver(([entry]) => {
    button.classList.toggle(SHOWN_CLASS, isPastHero(entry));
  });
  observer.observe(hero);
}

function focusTop() {
  const target = document.querySelector(FOCUS_TARGET_SELECTOR);
  if (!target) {
    return;
  }
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

function scrollToTop() {
  const reduced = globalThis.matchMedia(REDUCED_MOTION).matches;
  globalThis.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
  focusTop();
}

export function initBackToTop(button) {
  if (!button) {
    return;
  }
  button.append(icon("up"));
  button.addEventListener("click", scrollToTop);
  watchHero(button);
}
