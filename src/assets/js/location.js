import { site } from "./content.js";
import { localized } from "./localized.js";
import { safeHttpsUrl } from "./safe-url.js";

export function renderLocation(section, lang) {
  const landmark = localized(site.visit.landmark, lang);
  const note = section.querySelector("[data-location-landmark]");
  note.textContent = landmark;
  note.hidden = !landmark;

  const directions = section.querySelector("[data-location-directions]");
  const url = safeHttpsUrl(site.visit.mapsUrl);
  directions.hidden = !url;
  if (url) {
    directions.href = url;
  }
}
