import { phoneFooterItems } from "./contact.js";
import { site } from "./content.js";
import { el } from "./dom.js";
import { hasIcon, icon } from "./icons.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";
import { safeHttpsUrl } from "./safe-url.js";
import { featuredDay, localizedTime } from "./schedule.js";

function socialItem(social) {
  const icons = hasIcon(social.id) ? [icon(social.id)] : [];
  const link = el(
    "a",
    { href: social.url, target: "_blank", rel: "noopener noreferrer" },
    [...icons, social.name],
  );
  return el("li", {}, [link]);
}

function renderSocial(footer) {
  const socials = site.socials.filter((social) => safeHttpsUrl(social.url));
  footer.querySelector("[data-footer-social]").hidden = socials.length === 0;
  footer.querySelector("[data-footer-social-list]").replaceChildren(...socials.map(socialItem));
}

function renderPhones(footer) {
  const items = phoneFooterItems();
  for (const item of items) {
    item.querySelector("a").prepend(icon("phone"));
  }
  footer.querySelector("[data-footer-call]").hidden = items.length === 0;
  footer.querySelector("[data-footer-call-list]").replaceChildren(...items);
}

function renderDirections(footer) {
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const item = footer.querySelector("[data-footer-directions]");
  item.hidden = !maps;
  if (maps) {
    item.querySelector("a").href = maps;
  }
}

function renderVisit(footer, dict, lang) {
  footer.querySelector("[data-footer-visit]").hidden = site.visit.schedule.length === 0;
  const day = featuredDay();
  const line = footer.querySelector("[data-footer-service]");
  line.hidden = !day;
  if (day) {
    line.textContent = translate(dict, "footer.service", {
      day: localized(day.day, lang),
      time: localizedTime(day.main.time, dict),
    });
  }
}

export function renderFooter(footer, dict, lang) {
  renderDirections(footer);
  renderVisit(footer, dict, lang);
  renderSocial(footer);
  renderPhones(footer);
  footer.querySelector("[data-footer-year]").textContent = new Date().getFullYear();
}
