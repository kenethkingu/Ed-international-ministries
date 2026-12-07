import { site } from "./content.js";
import { socialItem, validSocials } from "./social-links.js";
import { mountFacade } from "./video-facade.js";

const LINK_IDS = ["instagram", "tiktok", "youtube"];

const COVER_CONFIG = {
  play: "worship.play",
  playWithDuration: "worship.playWithDuration",
  title: "worship.videoLabel",
  lazy: true,
};

function renderLinks(section) {
  const socials = validSocials(LINK_IDS);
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
