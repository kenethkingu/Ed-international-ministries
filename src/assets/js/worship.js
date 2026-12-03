import { site } from "./content.js";
import { mountFacade } from "./video-facade.js";

const COVER_CONFIG = {
  play: "worship.play",
  playWithDuration: "worship.playWithDuration",
  title: "worship.videoLabel",
  lazy: true,
};

export function renderWorship(section, dict) {
  const hasVideo = Boolean(site.worshipVideo?.src);
  section.hidden = !hasVideo;
  if (hasVideo) {
    mountFacade(section.querySelector("[data-worship-frame]"), site.worshipVideo, dict, COVER_CONFIG);
  }
}
