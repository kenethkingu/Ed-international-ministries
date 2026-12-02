import { site } from "./content.js";
import { el } from "./dom.js";
import { icon } from "./icons.js";
import { translate } from "./lang.js";
import { lightboxSupported, openLightbox, updateLightbox } from "./lightbox.js";
import { localized } from "./localized.js";

const DEFAULT_FOCUS = "50% 35%";
const LABEL_SEPARATOR = ": ";

function image(photo, lang) {
  const node = el("img", {
    className: "gallery__image",
    src: photo.src,
    alt: localized(photo.alt, lang),
    width: photo.width,
    height: photo.height,
    loading: "lazy",
    decoding: "async",
  });
  node.style.objectPosition = photo.focus ?? DEFAULT_FOCUS;
  return node;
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
    image(photo, lang),
    el("span", { className: "gallery__icon" }, [icon("enlarge")]),
  ]);
  if (supported) {
    node.addEventListener("click", () => openLightbox(index));
  }
  return el("li", { className: "gallery__item" }, [node]);
}

export function renderGallery(section, dict, lang) {
  const photos = site.photos.filter((photo) => photo.src && photo.width && photo.height);
  section.hidden = photos.length === 0;
  const list = section.querySelector("[data-gallery-list]");
  list.replaceChildren(...photos.map((photo, index) => tile(photo, index, photos, dict, lang)));
  updateLightbox({
    photos,
    dict,
    lang,
    tileAt: (index) => list.querySelectorAll(".gallery__tile")[index],
  });
}
