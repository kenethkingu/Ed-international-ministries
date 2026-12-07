import { phoneFooterItems } from "./contact.js";
import { site } from "./content.js";
import { el } from "./dom.js";
import { hasIcon, icon } from "./icons.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";
import { safeHttpsUrl } from "./safe-url.js";
import { localizedTime } from "./schedule.js";
import { validSocials } from "./social-links.js";

function socialButton(social) {
  const link = el(
    "a",
    { href: social.url, target: "_blank", rel: "noopener noreferrer", "aria-label": social.name },
    [hasIcon(social.id) ? icon(social.id) : social.name],
  );
  return el("li", {}, [link]);
}

function renderSocial(footer) {
  const socials = validSocials();
  footer.querySelector("[data-footer-social]").hidden = socials.length === 0;
  footer.querySelector("[data-footer-social-list]").replaceChildren(...socials.map(socialButton));
}

function renderPhones(footer) {
  const items = phoneFooterItems();
  for (const item of items) {
    item.querySelector("a").prepend(icon("phone"));
  }
  footer.querySelector("[data-footer-call]").hidden = items.length === 0;
  footer.querySelector("[data-footer-call-list]").replaceChildren(...items);
}

function ensureIcon(link, name, atEnd) {
  if (!link.querySelector(".icon")) {
    link[atEnd ? "append" : "prepend"](icon(name));
  }
}

function renderDirections(footer) {
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const item = footer.querySelector("[data-footer-directions]");
  item.hidden = !maps;
  if (maps) {
    const link = item.querySelector("a");
    link.href = maps;
    ensureIcon(link, "pin", false);
  }
}

function timeEntries() {
  return site.visit.schedule.flatMap((day) =>
    (day.main ? [day.main] : (day.slots ?? [])).map((entry) => ({ day: day.day, time: entry.time })),
  );
}

function renderVisit(footer, dict, lang) {
  footer.querySelector("[data-footer-visit]").hidden = site.visit.schedule.length === 0;
  const items = timeEntries().map((entry) =>
    el("li", {
      text: translate(dict, "footer.service", {
        day: localized(entry.day, lang),
        time: localizedTime(entry.time, dict),
      }),
    }),
  );
  footer.querySelector("[data-footer-times]").replaceChildren(...items);
  ensureIcon(footer.querySelector("[data-footer-all-times]"), "arrow", true);
}

export function renderFooter(footer, dict, lang) {
  renderDirections(footer);
  renderVisit(footer, dict, lang);
  renderSocial(footer);
  renderPhones(footer);
  footer.querySelector("[data-footer-year]").textContent = new Date().getFullYear();
}
