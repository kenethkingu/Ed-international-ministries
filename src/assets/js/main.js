import { site } from "./content.js";
import { renderFollow, renderLinks } from "./follow.js";
import { dictionary, initialLanguage, saveLanguage } from "./lang.js";
import { bindShare } from "./share.js";
import { applyDictionary } from "./translate-dom.js";
import { renderVisit } from "./visit.js";

const followList = document.querySelector("#follow-cards");
const visitSection = document.querySelector("#visit");
const footerLinks = document.querySelector("#footer-links");
const toggles = document.querySelectorAll("[data-lang]");

let current = initialLanguage();

function setLanguage(code) {
  current = code;
  const dict = dictionary(code);
  document.documentElement.lang = code;
  document.title = dict.meta.title;
  applyDictionary(document, dict);
  renderFollow(followList, dict);
  renderVisit(visitSection, dict, code);
  for (const button of toggles) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === code));
  }
}

for (const button of toggles) {
  button.addEventListener("click", () => {
    saveLanguage(button.dataset.lang);
    setLanguage(button.dataset.lang);
  });
}

bindShare(document.querySelectorAll("[data-share]"), () => ({
  title: site.name,
  text: dictionary(current).share.text,
}));

renderLinks(footerLinks);
setLanguage(current);
