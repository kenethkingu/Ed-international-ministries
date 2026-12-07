import { site } from "./content.js";
import { syncShowMore } from "./gallery-more.js";
import { el } from "./dom.js";
import { icon } from "./icons.js";
import { translate } from "./lang.js";
import { lightboxSupported, openLightbox, updateLightbox } from "./lightbox.js";
import { localized } from "./localized.js";
import { sizesFor, srcsetFor } from "./photo-sources.js";

const DEFAULT_FOCUS = "50% 35%";
const LABEL_SEPARATOR = ": ";
const CHANGE_EVENT = "gallery:change";

const current = { photos: [], dict: null, lang: "en" };
const bound = new WeakSet();

function image(photo, lang, isLead) {
  const sizes = sizesFor(isLead);
  const node = el("img", {
    className: "gallery__image",
    src: photo.src,
    srcset: srcsetFor(photo, "jpg"),
    sizes,
    alt: localized(photo.alt, lang),
    width: photo.width,
    height: photo.height,
    loading: "lazy",
    decoding: "async",
  });
  node.style.objectPosition = photo.focalPoint ?? DEFAULT_FOCUS;
  return el("picture", {}, [
    el("source", { type: "image/webp", srcset: srcsetFor(photo, "webp"), sizes }),
    node,
  ]);
}

function tileProps(photo, label, dict) {
  const shared = {
    className: "gallery__tile",
    "aria-label": label,
    title: translate(dict, "gallery.enlarge"),
  };
  if (lightboxSupported()) {
    return { ...shared, type: "button" };
  }
  return { ...shared, href: photo.src, target: "_blank", rel: "noopener noreferrer" };
}

function tile(photo, index, photos, dict, lang) {
  const position = translate(dict, "gallery.position", { n: index + 1, total: photos.length });
  const label = `${position}${LABEL_SEPARATOR}${localized(photo.alt, lang)}`;
  const supported = lightboxSupported();
  const node = el(supported ? "button" : "a", tileProps(photo, label, dict), [
    image(photo, lang, index === 0),
    el("span", { className: "gallery__icon" }, [icon("enlarge")]),
  ]);
  if (supported) {
    node.addEventListener("click", () => openLightbox(index, node));
  }
  return el("li", { className: `gallery__item${index === 0 ? " gallery__item--lead" : ""}` }, [node]);
}

function refreshLightbox(list) {
  const visible = [...list.children].filter((item) => !item.hidden);
  updateLightbox({
    photos: current.photos.slice(0, visible.length),
    dict: current.dict,
    lang: current.lang,
    tileAt: (index) => visible[index]?.querySelector(".gallery__tile"),
  });
}

export function renderGallery(section, dict, lang) {
  const photos = site.photos.filter((photo) => photo.src && photo.width && photo.height && photo.widths);
  Object.assign(current, { photos, dict, lang });
  section.hidden = photos.length === 0;
  const list = section.querySelector("[data-gallery-list]");
  list.replaceChildren(...photos.map((photo, index) => tile(photo, index, photos, dict, lang)));
  syncShowMore(section, dict, [...list.children]);
  if (!bound.has(section)) {
    bound.add(section);
    section.addEventListener(CHANGE_EVENT, () => refreshLightbox(list));
  }
  refreshLightbox(list);
}
