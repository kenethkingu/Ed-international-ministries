import { site } from "./content.js";
import { telHref, validPhones } from "./phone.js";
import { safeHttpsUrl } from "./safe-url.js";

const BODY_CLASS = "has-action-bar";
const SHOWN_CLASS = "is-shown";
const HERO_SELECTOR = ".hero";
const HERO_THRESHOLD = 0.1;

function showLink(link, href) {
  link.hidden = !href;
  if (href) {
    link.href = href;
  }
}

function watchHero(bar) {
  const hero = document.querySelector(HERO_SELECTOR);
  if (!hero || !("IntersectionObserver" in globalThis)) {
    bar.classList.add(SHOWN_CLASS);
    return;
  }
  const observer = new IntersectionObserver(
    ([entry]) => bar.classList.toggle(SHOWN_CLASS, entry.intersectionRatio < HERO_THRESHOLD),
    { threshold: HERO_THRESHOLD },
  );
  observer.observe(hero);
}

export function renderActionBar(bar) {
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const [phone] = validPhones(site.visit.phones);
  showLink(bar.querySelector("[data-bar-directions]"), maps);
  showLink(bar.querySelector("[data-bar-call]"), phone ? telHref(phone) : null);
  const visible = Boolean(maps || phone);
  bar.hidden = !visible;
  document.body.classList.toggle(BODY_CLASS, visible);
  if (visible) {
    watchHero(bar);
  }
}
