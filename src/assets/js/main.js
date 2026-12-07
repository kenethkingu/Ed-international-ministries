import { renderAbout, renderClosing } from "./about.js";
import { renderActionBar } from "./action-bar.js";
import { initBackToTop } from "./back-to-top.js";
import { site } from "./content.js";
import { renderFollow } from "./follow.js";
import { renderFooter } from "./footer.js";
import { renderGallery } from "./gallery.js";
import { renderHeroPrimary } from "./hero-actions.js";
import { renderHeroPhoto } from "./hero-photo.js";
import { initHeroIntro } from "./hero-intro.js";
import { icon } from "./icons.js";
import { initIconDraw } from "./icon-draw.js";
import { dictionary, initialLanguage, saveLanguage } from "./lang.js";
import { renderLocation } from "./location.js";
import { renderPhotoBand } from "./photo-band.js";
import { renderNewHere, syncNewHereLinks } from "./new-here.js";
import { observeReveal } from "./reveal.js";
import { renderServiceLine } from "./service-line.js";
import { bindShare } from "./share.js";
import { initStaggerReveal } from "./stagger-reveal.js";
import { applyTones, toneBetween } from "./tones.js";
import { applyDictionary } from "./translate-dom.js";
import { renderVisit } from "./visit.js";
import { renderWelcome } from "./welcome-video.js";
import { renderWorship } from "./worship.js";

const followList = document.querySelector("#follow-cards");
const hero = document.querySelector("[data-hero]");
const welcomeBand = document.querySelector(".welcome-band");
const photoBand = document.querySelector("[data-photo-band]");
const aboutUsSection = document.querySelector("#about-us");
const closingBand = document.querySelector("[data-about-closing]");
const visitSection = document.querySelector("#visit");
const worshipSection = document.querySelector("#worship");
const newHereSection = document.querySelector("#new-here");
const locationSection = document.querySelector("#location");
const gallerySection = document.querySelector("#gallery");
const welcome = document.querySelector("#welcome");
const heroPrimary = document.querySelector("[data-hero-primary]");
const serviceLine = document.querySelector("[data-service-line]");
const serviceBadge = document.querySelector("[data-service-badge]");
const actionBar = document.querySelector("[data-action-bar]");
const footer = document.querySelector(".footer");
const footerLinks = footer.querySelector("[data-footer-church-links]");
const toggles = document.querySelectorAll("[data-lang]");
const toned = [visitSection, worshipSection, newHereSection, locationSection, gallerySection];

const ABOUT_TONE_ABOVE = "light";
const WELCOME_TONE_ABOVE = "dark";
const WELCOME_TONE_BELOW = "light";
const SWITCHING_CLASS = "is-switching";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const MS_PER_SECOND = 1000;

let current = initialLanguage();

initHeroIntro();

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

function syncServiceBadge() {
  serviceBadge.hidden = serviceLine.hidden;
  if (!serviceBadge.querySelector(".icon")) {
    serviceBadge.prepend(icon("clock"));
  }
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
  syncServiceBadge();
  renderFollow(followList, dict);
  renderVisit(visitSection, dict, code);
  renderWorship(worshipSection, dict);
  renderNewHere(newHereSection, code);
  syncNewHereLinks(newHereSection, footerLinks, dict);
  renderFooter(footer, dict, code);
  renderLocation(locationSection, code);
  renderGallery(gallerySection, dict, code);
  applyTones(toned);
  renderAbout(aboutUsSection, dict, code);
  renderClosing(closingBand, code);
  renderHeroPhoto(hero, code);
  renderPhotoBand(photoBand, code);
  toneBetween(welcomeBand, WELCOME_TONE_ABOVE, WELCOME_TONE_BELOW);
  if (!aboutUsSection.hidden) {
    toneBetween(aboutUsSection, ABOUT_TONE_ABOVE, toned.find((section) => !section.hidden)?.dataset.tone);
  }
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

renderActionBar(actionBar);
initBackToTop(document.querySelector("[data-back-to-top]"));
setLanguage(current);
observeReveal(document.querySelectorAll("[data-reveal]"));
initStaggerReveal();
initIconDraw();
