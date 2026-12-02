import { site } from "./content.js";
import { telHref, validPhones } from "./phone.js";
import { safeHttpsUrl } from "./safe-url.js";

const BODY_CLASS = "has-action-bar";

function showLink(link, href) {
  link.hidden = !href;
  if (href) {
    link.href = href;
  }
}

export function renderActionBar(bar) {
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const [phone] = validPhones(site.visit.phones);
  showLink(bar.querySelector("[data-bar-directions]"), maps);
  showLink(bar.querySelector("[data-bar-call]"), phone ? telHref(phone) : null);
  const visible = Boolean(maps || phone);
  bar.hidden = !visible;
  document.body.classList.toggle(BODY_CLASS, visible);
}
