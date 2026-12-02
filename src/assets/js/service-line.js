import { translate } from "./lang.js";
import { localized } from "./localized.js";
import { featuredDay, localizedTime } from "./schedule.js";

export function renderServiceLine(link, dict, lang) {
  const day = featuredDay();
  link.hidden = !day;
  if (!day) {
    return;
  }
  link.textContent = translate(dict, "hero.service", {
    day: localized(day.day, lang),
    time: localizedTime(day.main.time, dict),
  });
}
