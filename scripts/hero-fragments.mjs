import { existsSync } from "node:fs";
import path from "node:path";
import { safeLocalPath } from "./local-path.mjs";

const MODIFIER = " hero--photo";
const MIN_WIDTH = 1600;
const SIZES = "100vw";
const FORMATS = [
  { ext: ".avif", type: "image/avif" },
  { ext: ".webp", type: "image/webp" },
];

function escapeAttribute(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function usableHero(hero, srcDir) {
  const image = safeLocalPath(hero?.image);
  const sharp = Number(hero?.width) >= MIN_WIDTH && Number(hero?.height) > 0;
  if (!image || !sharp || !existsSync(path.join(srcDir, image))) {
    return null;
  }
  const stem = image.replace(/\.[^.]+$/, "");
  const formats = FORMATS.filter(({ ext }) => existsSync(path.join(srcDir, stem + ext)));
  const widths = Array.isArray(hero.widths) ? hero.widths : [];
  return { ...hero, image, stem, formats, widths };
}

function variant(usable, width, ext) {
  return width === usable.width ? usable.stem + ext : `${usable.stem}-${width}${ext}`;
}

function srcsetFor(usable, ext) {
  if (usable.widths.length === 0) {
    return escapeAttribute(usable.stem + ext);
  }
  return usable.widths.map((width) => `${escapeAttribute(variant(usable, width, ext))} ${width}w`).join(", ");
}

export function heroModifier(hero, srcDir) {
  return usableHero(hero, srcDir) ? MODIFIER : "";
}

export function heroPreload(hero, srcDir) {
  const usable = usableHero(hero, srcDir);
  if (!usable) {
    return "";
  }
  const [best] = usable.formats;
  const ext = best?.ext ?? path.extname(usable.image);
  const type = best ? ` type="${best.type}"` : "";
  const fallback = best ? usable.stem + best.ext : usable.image;
  return `<link rel="preload" as="image"${type} href="${escapeAttribute(fallback)}" imagesrcset="${srcsetFor(usable, ext)}" imagesizes="${SIZES}" fetchpriority="high">`;
}

export function heroPicture(hero, srcDir) {
  const usable = usableHero(hero, srcDir);
  if (!usable) {
    return "";
  }
  const sources = usable.formats.map(
    ({ ext, type }) => `<source type="${type}" srcset="${srcsetFor(usable, ext)}" sizes="${SIZES}">`,
  );
  const alt = escapeAttribute(usable.imageAlt?.en ?? "");
  const jpg = path.extname(usable.image);
  return [
    '<picture class="hero__media">',
    ...sources,
    `<img class="hero__image" src="${escapeAttribute(usable.image)}" srcset="${srcsetFor(usable, jpg)}" sizes="${SIZES}" width="${Number(usable.width)}" height="${Number(usable.height)}" alt="${alt}" fetchpriority="high" decoding="async">`,
    "</picture>",
  ].join("");
}
