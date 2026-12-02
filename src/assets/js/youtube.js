const VIDEO_ID_PATTERN = /^[\w-]{11}$/;
const EMBED_BASE = "https://www.youtube-nocookie.com/embed/";
const EMBED_QUERY = "autoplay=1&rel=0&playsinline=1";
const WATCH_BASE = "https://youtube.com/shorts/";

export function validVideoId(id) {
  return typeof id === "string" && VIDEO_ID_PATTERN.test(id) ? id : null;
}

export function embedUrl(id) {
  return `${EMBED_BASE}${id}?${EMBED_QUERY}`;
}

export function watchUrl(id) {
  const valid = validVideoId(id);
  return valid ? `${WATCH_BASE}${valid}` : "";
}
