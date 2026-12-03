import { site } from "./content.js";
import { el } from "./dom.js";

const ROOT = document.documentElement;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const INTRO_CLASS = "intro-play";
const STICKY_CLASS = "sticky-header";
const STUCK_CLASS = "is-stuck";
const CHARS_PROPERTY = "--intro-chars";
const WRITE_ANIMATION = "intro-write";

function taglineLines() {
  return [...document.querySelectorAll(".hero__tagline > span")];
}

function endIntro(lines) {
  ROOT.classList.remove(INTRO_CLASS);
  for (const line of lines) {
    line.style.removeProperty(CHARS_PROPERTY);
  }
}

function startIntro() {
  const lines = taglineLines();
  if (lines.length === 0) {
    return;
  }
  for (const line of lines) {
    line.style.setProperty(CHARS_PROPERTY, line.textContent.trim().length);
  }
  lines.at(-1).addEventListener("animationend", (event) => {
    if (event.animationName === WRITE_ANIMATION) {
      endIntro(lines);
    }
  });
  ROOT.classList.add(INTRO_CLASS);
}

function playIntro() {
  if (globalThis.matchMedia(REDUCED_MOTION).matches) {
    return;
  }
  // Wait until main.js has applied the current language, so the character count is right.
  queueMicrotask(startIntro);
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
