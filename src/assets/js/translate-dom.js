import { translate } from "./lang.js";

const ATTRIBUTE_TARGETS = {
  "data-i18n-alt": "alt",
  "data-i18n-label": "aria-label",
};

export function applyDictionary(root, dict) {
  for (const node of root.querySelectorAll("[data-i18n]")) {
    node.textContent = translate(dict, node.dataset.i18n);
  }
  for (const [source, target] of Object.entries(ATTRIBUTE_TARGETS)) {
    for (const node of root.querySelectorAll(`[${source}]`)) {
      node.setAttribute(target, translate(dict, node.getAttribute(source)));
    }
  }
}
