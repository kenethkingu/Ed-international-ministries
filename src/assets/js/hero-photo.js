import { site } from "./content.js";
import { localized } from "./localized.js";

const FOCUS_PROPERTY = "--hero-focus";

export function renderHeroPhoto(hero, lang) {
  const image = hero.querySelector(".hero__image");
  if (!image) {
    return;
  }
  image.alt = localized(site.hero.imageAlt, lang);
  if (site.hero.focalPoint) {
    hero.style.setProperty(FOCUS_PROPERTY, site.hero.focalPoint);
  }
}
