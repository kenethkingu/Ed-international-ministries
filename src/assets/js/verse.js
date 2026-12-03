import { translate } from "./lang.js";
import { localized } from "./localized.js";
import { site } from "./content.js";

export function renderVerse(node, dict, lang) {
  const text = localized(site.verse?.text, lang);
  const reference = translate(dict, "hero.verse");
  const visible = Boolean(text && reference);
  node.hidden = !visible;
  node.textContent = visible ? `${text} ${reference}` : "";
}
