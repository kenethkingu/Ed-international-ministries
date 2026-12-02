import { site } from "./content.js";
import { translate } from "./lang.js";
import { safeHttpsUrl } from "./safe-url.js";

const EXTERNAL_ATTRIBUTES = { target: "_blank", rel: "noopener noreferrer" };
const SCHEDULE_TARGET = "#visit";

function setExternal(link, external) {
  for (const [name, value] of Object.entries(EXTERNAL_ATTRIBUTES)) {
    if (external) {
      link.setAttribute(name, value);
    } else {
      link.removeAttribute(name);
    }
  }
}

export function renderHeroPrimary(button, dict) {
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const hasSchedule = site.visit.schedule.length > 0;
  button.hidden = !maps && !hasSchedule;
  if (button.hidden) {
    return;
  }
  button.dataset.i18n = maps ? "location.directions" : "visit.title";
  button.textContent = translate(dict, button.dataset.i18n);
  button.href = maps ?? SCHEDULE_TARGET;
  setExternal(button, Boolean(maps));
}
