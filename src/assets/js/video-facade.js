import { el } from "./dom.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";

const SECONDS_PER_MINUTE = 60;
const SECOND_DIGITS = 2;

function duration(video) {
  const seconds = video.durationSeconds;
  return Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds) : null;
}

function clockTime(total) {
  const seconds = String(total % SECONDS_PER_MINUTE).padStart(SECOND_DIGITS, "0");
  return `${Math.floor(total / SECONDS_PER_MINUTE)}:${seconds}`;
}

function spokenLength(total, dict) {
  const parts = [
    [Math.floor(total / SECONDS_PER_MINUTE), "minute"],
    [total % SECONDS_PER_MINUTE, "second"],
  ];
  return parts
    .filter(([count]) => count > 0)
    .map(([count, unit]) => `${count} ${translate(dict, `time.${count === 1 ? unit : `${unit}s`}`)}`)
    .join(" ");
}

function playLabel(dict, config, total) {
  const play = translate(dict, config.play);
  return total ? translate(dict, "welcome.withLength", { play, length: spokenLength(total, dict) }) : play;
}

function durationBadge(total) {
  return total ? [el("span", { className: "cover__duration", "aria-hidden": "true", text: clockTime(total) })] : [];
}

function captionTracks(video, lang) {
  const captions = video.captions ?? [];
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

function player(video, dict, config) {
  const { src, poster, width, height } = video;
  return el(
    "video",
    {
      src,
      poster: poster?.src || null,
      width,
      height,
      controls: "",
      playsinline: "",
      preload: "metadata",
      "aria-label": translate(dict, config.title),
    },
    [...captionTracks(video, document.documentElement.lang), translate(dict, "location.fallback")],
  );
}

function play(frame, video, dict, config) {
  const node = player(video, dict, config);
  frame.replaceChildren(node);
  node.focus();
  node.play()?.catch(() => undefined);
}

function posterLayers(poster, config) {
  return [
    el("img", {
      className: "cover__poster",
      src: poster.src,
      alt: localized(poster.alt, document.documentElement.lang),
      width: poster.width,
      height: poster.height,
      loading: config.lazy ? "lazy" : null,
      decoding: "async",
    }),
    el("span", { className: "cover__shade" }),
  ];
}

function facade(frame, video, dict, config) {
  const total = duration(video);
  const layers = video.poster?.src ? posterLayers(video.poster, config) : [];
  const button = el(
    "button",
    {
      type: "button",
      className: `cover${layers.length > 0 ? "" : " cover--plain"}`,
      "aria-label": playLabel(dict, config, total),
    },
    [
      ...layers,
      ...durationBadge(total),
      el("span", { className: "cover__play", "aria-hidden": "true" }),
      el("span", { className: "cover__label", "aria-hidden": "true", text: translate(dict, config.play) }),
    ],
  );
  button.addEventListener("click", () => play(frame, video, dict, config));
  return button;
}

export function mountFacade(frame, video, dict, config) {
  const current = frame.querySelector("video");
  if (current) {
    current.setAttribute("aria-label", translate(dict, config.title));
    return;
  }
  frame.replaceChildren(facade(frame, video, dict, config));
}
