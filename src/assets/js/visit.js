import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";

const MIN_PHONE_DIGITS = 9;

function safeHttpsUrl(value) {
  return typeof value === "string" && /^https:\/\//i.test(value) ? value : null;
}

function whatsappUrl(number) {
  const digits = String(number ?? "").replaceAll(/\D/g, "");
  return digits.length >= MIN_PHONE_DIGITS ? `https://wa.me/${digits}` : null;
}

function timesList(times, lang) {
  const rows = times.flatMap((item) => [
    el("dt", { text: item.label?.[lang] ?? item.label?.en ?? "" }),
    el("dd", { text: item.time }),
  ]);
  return el("dl", { className: "times" }, rows);
}

function actionLink(className, href, text) {
  return el("a", { className, href, target: "_blank", rel: "noopener noreferrer", text });
}

export function renderVisit(section, dict, lang) {
  const { times, address } = site.visit;
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const whatsapp = whatsappUrl(site.visit.whatsapp);
  const hasContent = times.length > 0 || Boolean(address) || Boolean(maps) || Boolean(whatsapp);

  section.hidden = !hasContent;
  if (!hasContent) {
    return;
  }

  const nodes = [];
  if (times.length > 0) {
    nodes.push(timesList(times, lang));
  }
  if (address) {
    nodes.push(el("p", { className: "visit__address", text: address }));
  }

  const actions = [];
  if (maps) {
    actions.push(actionLink("btn btn--primary", maps, translate(dict, "visit.directions")));
  }
  if (whatsapp) {
    actions.push(actionLink("btn btn--outline", whatsapp, translate(dict, "visit.whatsapp")));
  }
  if (actions.length > 0) {
    nodes.push(el("div", { className: "actions" }, actions));
  }

  section.querySelector("[data-visit-body]").replaceChildren(...nodes);
}
