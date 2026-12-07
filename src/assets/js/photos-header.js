import { site } from "./content.js";
import { localized } from "./localized.js";
import { safeLocalImage } from "./safe-url.js";

const FOCUS_PROPERTY = "--photos-focus";
const WITH_IMAGE_CLASS = "gallery--with-image";
const SIZES = "100vw";

function variant(stem, data, width, ext) {
  return width === data.width ? `${stem}.${ext}` : `${stem}-${width}.${ext}`;
}

function srcset(stem, data, ext) {
  return data.widths.map((width) => `${variant(stem, data, width, ext)} ${width}w`).join(", ");
}

function mountImage(header, src, data) {
  const stem = src.replace(/\.[^.]+$/, "");
  const image = header.querySelector(".photos-header__image");
  const webp = header.querySelector("[data-photos-header-webp]");
  webp.srcset = srcset(stem, data, "webp");
  webp.sizes = SIZES;
  image.src = src;
  image.srcset = srcset(stem, data, "jpg");
  image.sizes = SIZES;
  image.width = data.width;
  image.height = data.height;
}

export function renderPhotosHeader(section, lang) {
  const data = site.photoBand;
  const src = safeLocalImage(data?.image);
  const header = section.querySelector("[data-photos-header]");
  const picture = header.querySelector(".photos-header__picture");
  picture.hidden = !src;
  section.classList.toggle(WITH_IMAGE_CLASS, Boolean(src));
  if (!src) {
    return;
  }
  const image = header.querySelector(".photos-header__image");
  if (!image.getAttribute("src")) {
    mountImage(header, src, data);
  }
  image.alt = localized(data.alt, lang);
  if (data.focalPoint) {
    header.style.setProperty(FOCUS_PROPERTY, data.focalPoint);
  }
}
