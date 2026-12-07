import { el } from "./dom.js";
import { icon } from "./icons.js";
import { translate } from "./lang.js";
import { localized } from "./localized.js";
import { largeSrc } from "./photo-sources.js";

const SWIPE_THRESHOLD = 50;
const OPEN_CLASS = "lightbox-open";
const KEEP_OPEN_SELECTOR = "img, button, figcaption, .lightbox__counter";

const state = { photos: [], dict: null, lang: "en", index: 0, opener: null, tileAt: () => null };
const preloaded = new Set();
let parts = null;
let swipeStart = null;
let suppressClick = false;

export function lightboxSupported() {
  return typeof HTMLDialogElement === "function" && typeof HTMLDialogElement.prototype.showModal === "function";
}

function total() {
  return state.photos.length;
}

function label(key, vars) {
  return translate(state.dict, `gallery.${key}`, vars);
}

function preload(index) {
  const src = largeSrc(state.photos[(index + total()) % total()]);
  if (!preloaded.has(src)) {
    preloaded.add(src);
    new Image().src = src;
  }
}

function preloadNext() {
  if (total() > 1) {
    preload(state.index + 1);
  }
}

function render() {
  const photo = state.photos[state.index];
  const alt = localized(photo.alt, state.lang);
  const position = label("position", { n: state.index + 1, total: total() });
  const { dialog, image, caption, counter, previous, next, close } = parts;
  image.src = largeSrc(photo);
  image.alt = alt;
  image.width = photo.width;
  image.height = photo.height;
  caption.textContent = alt;
  counter.textContent = label("counter", { n: state.index + 1, total: total() });
  counter.setAttribute("aria-label", position);
  dialog.setAttribute("aria-label", alt);
  previous.setAttribute("aria-label", label("previous"));
  next.setAttribute("aria-label", label("next"));
  close.setAttribute("aria-label", label("close"));
  previous.hidden = total() < 2;
  next.hidden = total() < 2;
}

function goTo(index) {
  state.index = (index + total()) % total();
  render();
  preloadNext();
}

const KEY_ACTIONS = {
  ArrowLeft: () => goTo(state.index - 1),
  ArrowRight: () => goTo(state.index + 1),
  Home: () => goTo(0),
  End: () => goTo(total() - 1),
};

function onKeydown(event) {
  const action = KEY_ACTIONS[event.key];
  if (action && total() > 1) {
    event.preventDefault();
    action();
  }
}

function onClick(event) {
  if (suppressClick) {
    suppressClick = false;
    return;
  }
  if (!event.target.closest(KEEP_OPEN_SELECTOR)) {
    parts.dialog.close();
  }
}

function onPointerDown(event) {
  suppressClick = false;
  swipeStart = event.pointerType === "touch" ? event.clientX : null;
}

function onPointerUp(event) {
  if (swipeStart === null) {
    return;
  }
  const delta = event.clientX - swipeStart;
  swipeStart = null;
  if (Math.abs(delta) >= SWIPE_THRESHOLD && total() > 1) {
    suppressClick = true;
    goTo(state.index + (delta < 0 ? 1 : -1));
  }
}

function onClose() {
  document.documentElement.classList.remove(OPEN_CLASS);
  const opener = state.opener?.isConnected && !state.opener.closest("[hidden]") ? state.opener : null;
  (opener ?? state.tileAt(state.index))?.focus();
}

function button(name, className, onActivate) {
  const node = el("button", { type: "button", className: `lightbox__button ${className}` }, [icon(name)]);
  node.addEventListener("click", onActivate);
  return node;
}

function build() {
  const dialog = el("dialog", { className: "lightbox" });
  const image = el("img", { className: "lightbox__image" });
  const caption = el("figcaption", { className: "lightbox__caption" });
  const counter = el("p", { className: "lightbox__counter" });
  const previous = button("previous", "lightbox__button--previous", () => goTo(state.index - 1));
  const next = button("next", "lightbox__button--next", () => goTo(state.index + 1));
  const close = button("close", "lightbox__button--close", () => dialog.close());
  dialog.append(
    el("div", { className: "lightbox__stage" }, [
      close,
      el("figure", { className: "lightbox__figure" }, [image, caption]),
      el("div", { className: "lightbox__nav" }, [previous, counter, next]),
    ]),
  );
  dialog.addEventListener("keydown", onKeydown);
  dialog.addEventListener("click", onClick);
  dialog.addEventListener("close", onClose);
  dialog.addEventListener("pointerdown", onPointerDown);
  dialog.addEventListener("pointerup", onPointerUp);
  dialog.addEventListener("pointercancel", () => {
    swipeStart = null;
  });
  document.body.append(dialog);
  return { dialog, image, caption, counter, previous, next, close };
}

export function openLightbox(index, opener) {
  parts ??= build();
  state.index = index;
  state.opener = opener;
  render();
  parts.dialog.showModal();
  document.documentElement.classList.add(OPEN_CLASS);
  preloadNext();
}

export function updateLightbox(data) {
  Object.assign(state, data);
  if (!parts?.dialog.open) {
    return;
  }
  if (total() === 0) {
    parts.dialog.close();
    return;
  }
  state.index = Math.min(state.index, total() - 1);
  render();
}
