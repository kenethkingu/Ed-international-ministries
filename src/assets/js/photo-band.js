import { site } from "./content.js";
import { localized } from "./localized.js";
import { safeLocalImage } from "./safe-url.js";

const FOCUS_PROPERTY = "--band-focus";
const SIZES = "100vw";

function variant(stem, data, width, ext) {
  return width === data.width ? `${stem}.${ext}` : `${stem}-${width}.${ext}`;
}

function srcset(stem, data, ext) {
  return data.widths.map((width) => `${variant(stem, data, width, ext)} ${width}w`).join(", ");
}

function mountImage(band, src, data) {
  const stem = src.replace(/\.[^.]+$/, "");
  const image = band.querySelector(".photo-band__image");
  const webp = band.querySelector("[data-photo-band-webp]");
  webp.srcset = srcset(stem, data, "webp");
  webp.sizes = SIZES;
  image.src = src;
  image.srcset = srcset(stem, data, "jpg");
  image.sizes = SIZES;
  image.width = data.width;
  image.height = data.height;
}

export function renderPhotoBand(band, lang) {
  const data = site.photoBand;
  const src = safeLocalImage(data?.image);
  band.hidden = !src;
  if (!src) {
    return;
  }
  const image = band.querySelector(".photo-band__image");
  if (!image.getAttribute("src")) {
    mountImage(band, src, data);
  }
  image.alt = localized(data.alt, lang);
  if (data.focalPoint) {
    band.style.setProperty(FOCUS_PROPERTY, data.focalPoint);
  }
  const caption = localized(data.caption, lang);
  const node = band.querySelector(".photo-band__caption");
  node.textContent = caption;
  node.hidden = !caption;
}
