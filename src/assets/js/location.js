import { site } from "./content.js";
import { localized } from "./localized.js";
import { safeHttpsUrl } from "./safe-url.js";
import { mountFacade } from "./video-facade.js";

const COVER_CONFIG = {
  play: "location.play",
  title: "location.videoLabel",
  lazy: true,
};

function renderVideo(section, dict) {
  const frame = section.querySelector("[data-location-frame]");
  const hasVideo = Boolean(site.locationVideo?.src);
  frame.hidden = !hasVideo;
  if (hasVideo) {
    mountFacade(frame, site.locationVideo, dict, COVER_CONFIG);
  }
}

export function renderLocation(section, dict, lang) {
  renderVideo(section, dict);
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
