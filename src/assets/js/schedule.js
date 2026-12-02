import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";

const TIME_WORDS = [
  [/\bto\b/g, "time.to"],
  [/\bAM\b/g, "time.am"],
  [/\bPM\b/g, "time.pm"],
];

export function featuredDay() {
  return site.visit.schedule.find((day) => day.featured && day.main);
}

export function localizedTime(time, dict) {
  return TIME_WORDS.reduce((text, [pattern, key]) => text.replace(pattern, translate(dict, key)), time);
}

function slotItem(slot, dict, lang) {
  return el("li", { className: "slot-list__item" }, [
    el("strong", { className: "slot-list__time", text: localizedTime(slot.time, dict) }),
    el("span", { text: localized(slot.label, lang) }),
  ]);
}

function slotList(slots, dict, lang) {
  return el(
    "ul",
    { className: "slot-list" },
    slots.map((slot) => slotItem(slot, dict, lang)),
  );
}

function mainService(main, dict, lang) {
  return [
    el("p", { className: "day-card__time", text: localizedTime(main.time, dict) }),
    el("p", { className: "day-card__label", text: localized(main.label, lang) }),
  ];
}

function dayCard(day, dict, lang) {
  const featured = Boolean(day.featured);
  const intro = featured && day.main ? mainService(day.main, dict, lang) : [];
  return el("article", { className: `card day-card${featured ? " card--featured" : ""}` }, [
    el("h3", { className: "card__title", text: localized(day.day, lang) }),
    ...intro,
    slotList(day.slots ?? [], dict, lang),
  ]);
}

export function renderSchedule(dict, lang) {
  const days = site.visit.schedule;
  if (days.length === 0) {
    return null;
  }
  const ordered = [...days.filter((day) => day.featured), ...days.filter((day) => !day.featured)];
  return el(
    "div",
    { className: "day-grid" },
    ordered.map((day) => dayCard(day, dict, lang)),
  );
}
