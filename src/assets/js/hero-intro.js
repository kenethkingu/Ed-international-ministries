import { site } from "./content.js";
import { el } from "./dom.js";

const ROOT = document.documentElement;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const INTRO_CLASS = "intro-play";
const STICKY_CLASS = "sticky-header";
const STUCK_CLASS = "is-stuck";

function playIntro() {
  if (globalThis.matchMedia(REDUCED_MOTION).matches) {
    return;
  }
  ROOT.classList.add(INTRO_CLASS);
}

function isAboveViewport(entry) {
  return !entry.isIntersecting && entry.boundingClientRect.top < 0;
}

function watchHeader() {
  const header = document.querySelector(".topbar");
  const title = document.querySelector("#hero-title");
  if (!header || !title || !("IntersectionObserver" in globalThis)) {
    return;
  }
  const name = el("span", { className: "topbar__name", "aria-hidden": "true", text: site.name });
  header.querySelector(".brand").after(name);
  ROOT.classList.add(STICKY_CLASS);
  const observer = new IntersectionObserver(([entry]) => {
    header.classList.toggle(STUCK_CLASS, isAboveViewport(entry));
  });
  observer.observe(title);
}

export function initHeroIntro() {
  playIntro();
  watchHeader();
}
