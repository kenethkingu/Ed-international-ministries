import { site } from "./content.js";
import { el } from "./dom.js";
import { icon } from "./icons.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";
import { embedUrl, validVideoId } from "./youtube.js";

const IFRAME_ALLOW = "autoplay; encrypted-media; picture-in-picture; fullscreen";
const REFERRER_POLICY = "strict-origin-when-cross-origin";

function play(frame, id, dict) {
  const player = el("iframe", {
    className: "welcome__player",
    src: embedUrl(id),
    title: translate(dict, "welcome.title"),
    allow: IFRAME_ALLOW,
    allowfullscreen: "",
    referrerpolicy: REFERRER_POLICY,
  });
  frame.replaceChildren(player);
  player.focus();
}

function posterLayers(poster) {
  return [
    el("img", {
      className: "welcome__poster",
      src: poster.src,
      alt: localized(poster.alt, document.documentElement.lang),
      width: poster.width,
      height: poster.height,
      decoding: "async",
      fetchpriority: "low",
    }),
    el("span", { className: "welcome__shade" }),
  ];
}

function facade(frame, id, dict) {
  const poster = site.welcomeVideo.poster;
  const label = translate(dict, "welcome.play");
  const layers = poster?.src ? posterLayers(poster) : [];
  const button = el(
    "button",
    {
      type: "button",
      className: `welcome__facade${layers.length > 0 ? "" : " welcome__facade--plain"}`,
      "aria-label": label,
    },
    [
      ...layers,
      el("span", { className: "welcome__play", "aria-hidden": "true" }),
      el("span", { className: "welcome__caption", "aria-hidden": "true", text: label }),
    ],
  );
  button.addEventListener("click", () => play(frame, id, dict));
  return button;
}

function ensureLinkIcon(container) {
  const link = container.querySelector(".welcome__link");
  if (!link.querySelector(".icon")) {
    link.prepend(icon("play"));
  }
}

export function renderWelcome(container, dict) {
  const id = validVideoId(site.welcomeVideo?.id);
  container.hidden = !id;
  if (!id) {
    return;
  }
  ensureLinkIcon(container);
  const frame = container.querySelector("[data-welcome-frame]");
  const player = frame.querySelector("iframe");
  if (player) {
    player.title = translate(dict, "welcome.title");
    return;
  }
  frame.replaceChildren(facade(frame, id, dict));
}
