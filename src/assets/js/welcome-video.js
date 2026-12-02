import { site } from "./content.js";
import { el } from "./dom.js";
import { icon } from "./icons.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";

function captionTracks(lang) {
  const captions = site.welcomeVideo.captions ?? [];
  const defaultIndex = captions.findIndex((caption) => caption.lang === lang);
  return captions.map((caption, index) =>
    el("track", {
      kind: "captions",
      srclang: caption.lang,
      label: caption.label,
      src: caption.src,
      default: index === defaultIndex ? "" : null,
    }),
  );
}

function player(dict) {
  const { src, poster, width, height } = site.welcomeVideo;
  return el(
    "video",
    {
      className: "welcome__player",
      src,
      poster: poster?.src || null,
      width,
      height,
      controls: "",
      playsinline: "",
      preload: "metadata",
      "aria-label": translate(dict, "welcome.title"),
    },
    [...captionTracks(document.documentElement.lang), translate(dict, "location.fallback")],
  );
}

function play(frame, dict) {
  const video = player(dict);
  frame.replaceChildren(video);
  video.focus();
  video.play()?.catch(() => undefined);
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
    }),
    el("span", { className: "welcome__shade" }),
  ];
}

function facade(frame, dict) {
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
  button.addEventListener("click", () => play(frame, dict));
  return button;
}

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
  const frame = container.querySelector("[data-welcome-frame]");
  const video = frame.querySelector("video");
  if (video) {
    video.setAttribute("aria-label", translate(dict, "welcome.title"));
    return;
  }
  frame.replaceChildren(facade(frame, dict));
}
