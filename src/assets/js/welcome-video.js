import { site } from "./content.js";
import { icon } from "./icons.js";
import { localized } from "./localized.js";
import { mountFacade } from "./video-facade.js";

const COVER_CONFIG = {
  play: "welcome.play",
  playWithDuration: "welcome.playWithDuration",
  title: "welcome.title",
  lazy: false,
};

function prepareLink(container) {
  const link = container.querySelector(".welcome__link");
  link.hidden = !link.getAttribute("href");
  if (!link.querySelector(".icon")) {
    link.prepend(icon("play"));
  }
}

function renderLeader(container) {
  const leader = container.querySelector("[data-welcome-leader]");
  const caption = site.welcomeVideo.caption;
  const name = caption?.name ?? "";
  const role = localized(caption?.role, document.documentElement.lang);
  const roleNode = leader.querySelector(".welcome__leader-role");
  leader.hidden = !name;
  leader.querySelector(".welcome__leader-name").textContent = name;
  roleNode.textContent = role;
  roleNode.hidden = !role;
}

export function renderWelcome(container, dict) {
  const hasVideo = Boolean(site.welcomeVideo?.src);
  container.hidden = !hasVideo;
  if (!hasVideo) {
    return;
  }
  prepareLink(container);
  renderLeader(container);
  mountFacade(container.querySelector("[data-welcome-frame]"), site.welcomeVideo, dict, COVER_CONFIG);
}
