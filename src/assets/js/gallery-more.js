import { translate } from "./lang.js";

const VISIBLE_LIMIT = 6;
const REVEAL_CLASS = "gallery__item--reveal";
const CHANGE_EVENT = "gallery:change";

const state = { expanded: false, dict: null };

function markLastVisible(items) {
  for (const item of items) {
    item.removeAttribute("data-last-visible");
  }
  items.findLast((item) => !item.hidden)?.setAttribute("data-last-visible", "");
}

export function syncShowMore(section, dict, items) {
  state.dict = dict;
  const wrap = section.querySelector("[data-gallery-more]");
  const hasMore = items.length > VISIBLE_LIMIT;
  wrap.hidden = !hasMore;
  for (const item of items.slice(VISIBLE_LIMIT)) {
    item.hidden = !state.expanded;
  }
  markLastVisible(items);
  const button = wrap.querySelector("button");
  button.setAttribute("aria-expanded", String(state.expanded));
  wrap.querySelector("[data-gallery-more-label]").textContent = translate(
    dict,
    state.expanded ? "gallery.fewer" : "gallery.more",
  );
  const count = wrap.querySelector("[data-gallery-more-count]");
  count.textContent = String(items.length - VISIBLE_LIMIT);
  count.hidden = state.expanded;
}

function toggle(section) {
  const items = [...section.querySelectorAll(".gallery__item")];
  state.expanded = !state.expanded;
  const extras = items.slice(VISIBLE_LIMIT);
  for (const item of extras) {
    item.classList.toggle(REVEAL_CLASS, state.expanded);
  }
  syncShowMore(section, state.dict, items);
  section.dispatchEvent(new CustomEvent(CHANGE_EVENT));
  const target = state.expanded
    ? extras[0]?.querySelector(".gallery__tile")
    : section.querySelector("[data-gallery-more] button");
  target?.focus();
}

export function initShowMore(section) {
  section.querySelector("[data-gallery-more] button").addEventListener("click", () => toggle(section));
}
