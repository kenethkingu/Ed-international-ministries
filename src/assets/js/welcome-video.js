import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";
import { embedUrl, validVideoId } from "./youtube.js";

const IFRAME_ALLOW = "autoplay; encrypted-media; picture-in-picture; fullscreen";
const REFERRER_POLICY = "strict-origin-when-cross-origin";
const LOGO_SIZE = 560;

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

function facade(frame, id, dict) {
  const button = el("button", { type: "button", className: "welcome__facade" }, [
    el("img", {
      className: "welcome__logo",
      src: "/assets/img/logo.webp",
      alt: "",
      width: LOGO_SIZE,
      height: LOGO_SIZE,
      decoding: "async",
    }),
    el("span", { className: "welcome__play", "aria-hidden": "true" }),
    el("span", { className: "welcome__caption", text: translate(dict, "welcome.play") }),
  ]);
  button.addEventListener("click", () => play(frame, id, dict));
  return button;
}

export function renderWelcome(container, dict) {
  const id = validVideoId(site.welcomeVideo?.id);
  container.hidden = !id;
  if (!id) {
    return;
  }
  const frame = container.querySelector("[data-welcome-frame]");
  const player = frame.querySelector("iframe");
  if (player) {
    player.title = translate(dict, "welcome.title");
    return;
  }
  frame.replaceChildren(facade(frame, id, dict));
}
