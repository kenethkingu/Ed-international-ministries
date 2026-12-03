import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";
import { formatPhone, telHref, validPhones } from "./phone.js";

export function renderCall(dict) {
  const phones = validPhones(site.visit.phones);
  if (phones.length === 0) {
    return null;
  }
  const items = phones.map((number) =>
    el("li", {}, [
      el("a", {
        className: "btn btn--outline",
        href: telHref(number),
        "aria-label": translate(dict, "visit.callNumber", { number: formatPhone(number) }),
        text: formatPhone(number),
      }),
    ]),
  );
  return el("div", { className: "call" }, [
    el("h3", { className: "call__title", text: translate(dict, "visit.callTitle") }),
    el("ul", { className: "call__list" }, items),
  ]);
}

export function phoneFooterItems() {
  return validPhones(site.visit.phones).map((number) =>
    el("li", {}, [el("a", { href: telHref(number), text: formatPhone(number) })]),
  );
}
