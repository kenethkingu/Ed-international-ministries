import { renderActionBar } from "./action-bar.js";
import { site } from "./content.js";
import { renderFollow, renderLinks } from "./follow.js";
import { renderGallery } from "./gallery.js";
import { renderHeroPrimary } from "./hero-actions.js";
import { dictionary, initialLanguage, saveLanguage } from "./lang.js";
import { renderLocation } from "./location.js";
import { renderNewHere, syncNewHereLinks } from "./new-here.js";
import { observeReveal } from "./reveal.js";
import { renderServiceLine } from "./service-line.js";
import { bindShare } from "./share.js";
import { applyTones } from "./tones.js";
import { applyDictionary } from "./translate-dom.js";
import { renderVisit } from "./visit.js";
import { renderWelcome } from "./welcome-video.js";

const followList = document.querySelector("#follow-cards");
const visitSection = document.querySelector("#visit");
const newHereSection = document.querySelector("#new-here");
const locationSection = document.querySelector("#location");
const gallerySection = document.querySelector("#gallery");
const welcome = document.querySelector("#welcome");
const heroPrimary = document.querySelector("[data-hero-primary]");
const newHereLinks = document.querySelectorAll("[data-new-here-link]");
const serviceLine = document.querySelector("[data-service-line]");
const actionBar = document.querySelector("[data-action-bar]");
const footerLinks = document.querySelector("#footer-links");
const toggles = document.querySelectorAll("[data-lang]");
const toned = [visitSection, newHereSection, locationSection, gallerySection];

const SWITCHING_CLASS = "is-switching";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const MS_PER_SECOND = 1000;

let current = initialLanguage();

function fadeDuration() {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--duration-fast");
  return Number.parseFloat(value) * MS_PER_SECOND;
}

function switchLanguage(code) {
  if (code === current || document.body.classList.contains(SWITCHING_CLASS)) {
    return;
  }
  if (globalThis.matchMedia(REDUCED_MOTION).matches) {
    setLanguage(code);
    return;
  }
  document.body.classList.add(SWITCHING_CLASS);
  setTimeout(() => {
    setLanguage(code);
    document.body.classList.remove(SWITCHING_CLASS);
  }, fadeDuration());
}

function setLanguage(code) {
  current = code;
  const dict = dictionary(code);
  document.documentElement.lang = code;
  document.title = dict.meta.title;
  applyDictionary(document, dict);
  renderWelcome(welcome, dict);
  renderHeroPrimary(heroPrimary, dict);
  renderServiceLine(serviceLine, dict, code);
  renderFollow(followList, dict);
  renderVisit(visitSection, dict, code);
  renderNewHere(newHereSection, code);
  syncNewHereLinks(newHereSection, newHereLinks, footerLinks, dict);
  renderLocation(locationSection, code);
  renderGallery(gallerySection, dict, code);
  applyTones(toned);
  for (const button of toggles) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === code));
  }
}

for (const button of toggles) {
  button.addEventListener("click", () => {
    saveLanguage(button.dataset.lang);
    switchLanguage(button.dataset.lang);
  });
}

bindShare(document.querySelectorAll("[data-share]"), () => ({
  title: site.name,
  text: dictionary(current).share.text,
}));

renderLinks(footerLinks);
renderActionBar(actionBar);
setLanguage(current);
observeReveal(document.querySelectorAll("[data-reveal]"));
