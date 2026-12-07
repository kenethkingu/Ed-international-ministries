import { formatPhone, telHref, validPhones } from "../src/assets/js/phone.js";
import { safeHttpsUrl } from "../src/assets/js/safe-url.js";
import { validSocials } from "../src/assets/js/social-links.js";
import { openingHours } from "./opening-hours.mjs";

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return String(value).replaceAll(/[&<>"']/g, (char) => ESCAPES[char]);
}

function contactData(site) {
  const phones = validPhones(site.visit.phones);
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  const hours = openingHours(site.visit.schedule);
  return {
    ...(phones.length > 0 && { telephone: phones }),
    ...(hours.length > 0 && { openingHoursSpecification: hours }),
    ...(maps && { hasMap: maps }),
  };
}

export function jsonLd(site, origin, description) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: site.name,
    description,
    url: `${origin}/`,
    image: `${origin}/assets/img/og-image.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dar es Salaam",
      addressCountry: "TZ",
    },
    ...contactData(site),
    sameAs: validSocials().map((social) => social.url),
  };
  const json = JSON.stringify(data).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

function slotLine(slot) {
  return `<li><strong>${escapeHtml(slot.time)}</strong> ${escapeHtml(slot.label.en)}</li>`;
}

function dayFallback(day) {
  const lines = [day.main, ...(day.slots ?? [])].filter(Boolean).map(slotLine).join("");
  return `<li><strong>${escapeHtml(day.day.en)}</strong><ul class="plain-list">${lines}</ul></li>`;
}

function sectionFallback(title, body) {
  return `<h3 class="plain-list__title">${escapeHtml(title)}</h3>${body}`;
}

function scheduleFallback(site, dict) {
  if (site.visit.schedule.length === 0) {
    return "";
  }
  const days = site.visit.schedule.map(dayFallback).join("");
  return sectionFallback(dict.visit.title, `<ul class="plain-list">${days}</ul>`);
}

function phoneFallback(site, dict) {
  const items = validPhones(site.visit.phones).map(
    (number) => `<li><a href="${telHref(number)}">${formatPhone(number)}</a></li>`,
  );
  return items.length > 0
    ? sectionFallback(dict.visit.callTitle, `<ul class="plain-list">${items.join("")}</ul>`)
    : "";
}

function directionsFallback(site, dict) {
  const maps = safeHttpsUrl(site.visit.mapsUrl);
  if (!maps) {
    return "";
  }
  const link = `<a href="${escapeHtml(maps)}" rel="noopener noreferrer">${escapeHtml(dict.location.directions)}</a>`;
  return `<ul class="plain-list"><li>${link}</li></ul>`;
}

export function noscriptFallback(site, dict) {
  const social = validSocials()
    .map(
      (item) =>
        `<li><a href="${escapeHtml(item.url)}" rel="noopener noreferrer">${escapeHtml(item.name)} ${escapeHtml(item.handle)}</a></li>`,
    )
    .join("");
  const parts = [
    `<ul class="plain-list">${social}</ul>`,
    scheduleFallback(site, dict),
    phoneFallback(site, dict),
    directionsFallback(site, dict),
  ];
  return `<noscript>${parts.join("")}</noscript>`;
}

export function videoPoster(video, loading) {
  const poster = video?.poster;
  if (!video?.src || !poster?.src) {
    return "";
  }
  const attributes = `src="${escapeHtml(poster.src)}" width="${Number(poster.width)}" height="${Number(poster.height)}" alt="${escapeHtml(poster.alt?.en ?? "")}"`;
  const lazy = loading ? ` loading="${loading}"` : "";
  return `<img class="cover__poster" ${attributes}${lazy} decoding="async">`;
}
