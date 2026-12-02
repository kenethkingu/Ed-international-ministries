import { renderCall } from "./contact.js";
import { renderSchedule } from "./schedule.js";

export function renderVisit(section, dict, lang) {
  const schedule = renderSchedule(dict, lang);
  section.hidden = !schedule;
  if (!schedule) {
    return;
  }
  const parts = [schedule, renderCall(dict)].filter(Boolean);
  section.querySelector("[data-visit-body]").replaceChildren(...parts);
}
