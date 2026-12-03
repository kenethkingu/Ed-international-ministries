import { site } from "./content.js";
import { socialItem, validSocials } from "./social-links.js";
import { mountFacade } from "./video-facade.js";

const COVER_CONFIG = {
  play: "worship.play",
  playWithDuration: "worship.playWithDuration",
  title: "worship.videoLabel",
  lazy: true,
};
const LINK_SOCIALS = ["instagram", "youtube"];

function renderLinks(section) {
  const socials = validSocials(LINK_SOCIALS);
  section.querySelector("[data-worship-links]").hidden = socials.length === 0;
  section.querySelector("[data-worship-links-list]").replaceChildren(...socials.map(socialItem));
}

export function renderWorship(section, dict) {
  const hasVideo = Boolean(site.worshipVideo?.src);
  section.hidden = !hasVideo;
  if (!hasVideo) {
    return;
  }
  mountFacade(section.querySelector("[data-worship-frame]"), site.worshipVideo, dict, COVER_CONFIG);
  renderLinks(section);
}
