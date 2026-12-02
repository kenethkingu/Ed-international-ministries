import { site } from "./content.js";
import { el } from "./dom.js";
import { localized } from "./localized.js";

function item(entry, lang) {
  return el("details", { className: "faq__item" }, [
    el("summary", { className: "faq__question", text: localized(entry.q, lang) }),
    el("p", { className: "faq__answer", text: localized(entry.a, lang) }),
  ]);
}

export function renderNewHere(section, lang) {
  const entries = site.newHere.filter((entry) => localized(entry.q, lang) && localized(entry.a, lang));
  section.hidden = entries.length === 0;
  if (entries.length === 0) {
    return;
  }
  const list = section.querySelector("[data-new-here-list]");
  list.replaceChildren(...entries.map((entry) => item(entry, lang)));
}
