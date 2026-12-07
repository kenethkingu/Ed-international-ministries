import { hasPillarIcon, pillarIcon } from "./about-icons.js";
import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";

function text(value, lang) {
  return localized(value, lang) || value?.en || "";
}

function statement(labelKey, value, dict, lang) {
  const body = text(value, lang);
  if (!body) {
    return null;
  }
  return el("div", { className: "about-us__statement" }, [
    el("p", { className: "about-us__label", text: translate(dict, labelKey) }),
    el("p", { className: "about-us__text", text: body }),
  ]);
}

function reasonBlock(lang) {
  const body = site.about.showReason ? text(site.about.reason, lang) : "";
  return body ? el("p", { className: "about-us__reason", text: body }) : null;
}

function renderStatements(root, dict, lang) {
  const parts = [
    statement("aboutUs.vision", site.about.vision, dict, lang),
    statement("aboutUs.mission", site.about.mission, dict, lang),
    reasonBlock(lang),
  ].filter(Boolean);
  root.hidden = parts.length === 0;
  root.replaceChildren(...parts);
  return parts.length > 0;
}

function renderValues(block, lang) {
  const items = site.about.values
    .map((value) => text(value, lang))
    .filter(Boolean)
    .map((title) =>
      el("li", { className: "card value-card stagger-item" }, [
        el("h4", { className: "value-card__title", text: title }),
      ]),
    );
  block.hidden = items.length === 0;
  block.querySelector("[data-about-values]").replaceChildren(...items);
  return items.length > 0;
}

function pillarItem(pillar, lang) {
  const label = text(pillar.label, lang);
  if (!label || !hasPillarIcon(pillar.icon)) {
    return null;
  }
  return el("li", { className: "pillar" }, [
    pillarIcon(pillar.icon),
    el("span", { className: "pillar__label", text: label }),
  ]);
}

function renderPillars(block, lang) {
  const items = site.about.pillars.map((pillar) => pillarItem(pillar, lang)).filter(Boolean);
  const title = text(site.about.pillarsTitle, lang);
  const heading = block.querySelector("[data-about-pillars-title]");
  heading.textContent = title;
  heading.hidden = !title;
  block.hidden = items.length === 0;
  block.querySelector("[data-about-pillars]").replaceChildren(...items);
  return items.length > 0;
}

function renderStrategies(block, lang) {
  const items = site.about.strategies
    .map((value) => text(value, lang))
    .filter(Boolean)
    .map((title) => el("li", { text: title }));
  block.hidden = items.length === 0;
  block.querySelector("[data-about-strategies]").replaceChildren(...items);
  return items.length > 0;
}

export function renderAbout(section, dict, lang) {
  const shown = [
    renderStatements(section.querySelector("[data-about-statements]"), dict, lang),
    renderValues(section.querySelector("[data-about-values-block]"), lang),
    renderPillars(section.querySelector("[data-about-pillars-block]"), lang),
    renderStrategies(section.querySelector("[data-about-strategies-block]"), lang),
  ];
  section.hidden = !shown.some(Boolean);
}

export function renderClosing(band, lang) {
  const { text: closingText, reference } = site.about.closing ?? {};
  const body = text(closingText, lang);
  band.hidden = !body;
  band.querySelector("[data-closing-text]").textContent = body;
  const ref = band.querySelector("[data-closing-reference]");
  ref.textContent = reference ?? "";
  ref.hidden = !reference;
}
