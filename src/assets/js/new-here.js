import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";

const FOOTER_ATTRIBUTE = "data-new-here-footer";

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

function footerItem(list, section) {
  const existing = list.querySelector(`[${FOOTER_ATTRIBUTE}]`);
  if (existing) {
    return existing;
  }
  const item = el("li", { [FOOTER_ATTRIBUTE]: "" }, [el("a", { href: `#${section.id}` })]);
  list.append(item);
  return item;
}

export function syncNewHereLinks(section, links, footerList, dict) {
  const shown = !section.hidden;
  for (const link of links) {
    link.hidden = !shown;
  }
  if (!shown) {
    footerList.querySelector(`[${FOOTER_ATTRIBUTE}]`)?.remove();
    return;
  }
  footerItem(footerList, section).querySelector("a").textContent = translate(dict, "newHere.title");
}
