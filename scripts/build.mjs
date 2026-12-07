import { cp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import en from "../src/assets/js/i18n/en.js";
import { site } from "../src/assets/js/content.js";
import { heroModifier, heroPicture, heroPreload } from "./hero-fragments.mjs";
import { jsonLd, noscriptFallback, videoPoster } from "./html-fragments.mjs";
import { writeQrFiles } from "./qr.mjs";
import { validSocials } from "../src/assets/js/social-links.js";
import { resolveSiteUrl } from "./site-url.mjs";
import { safeHttpsUrl } from "../src/assets/js/safe-url.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "src");
const distDir = path.join(root, "dist");
const origin = resolveSiteUrl();
const JUNK_SUFFIX = ":Zone.Identifier";

function fill(text) {
  return text
    .replaceAll("%SITE_URL%", origin)
    .replace("%HERO_PRELOAD%", heroPreload(site.hero, srcDir))
    .replace("%HERO_MODIFIER%", heroModifier(site.hero, srcDir))
    .replace("<!--HERO_PICTURE-->", heroPicture(site.hero, srcDir))
    .replace("<!--JSON_LD-->", jsonLd(site, origin, en.meta.description))
    .replace("<!--NOSCRIPT_FALLBACK-->", noscriptFallback(site, en))
    .replace("<!--WELCOME_POSTER-->", videoPoster(site.welcomeVideo))
    .replace("<!--LOCATION_POSTER-->", videoPoster(site.locationVideo, "lazy"))
    .replace("<!--WORSHIP_POSTER-->", videoPoster(site.worshipVideo, "lazy"))
    .replaceAll("%WELCOME_URL%", safeHttpsUrl(site.welcomeVideo?.youtubeUrl) ?? "");
}

await rm(distDir, { recursive: true, force: true });
await cp(srcDir, distDir, { recursive: true, filter: (source) => !source.endsWith(JUNK_SUFFIX) });

for (const file of ["index.html", "robots.txt"]) {
  const target = path.join(distDir, file);
  await writeFile(target, fill(await readFile(target, "utf8")));
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n</urlset>\n`;
await writeFile(path.join(distDir, "sitemap.xml"), sitemap);

const qrTargets = [
  ...validSocials().map(({ id, url }) => ({ id, url })),
  { id: "site", url: `${origin}/` },
];
await writeQrFiles(qrTargets, path.join(distDir, "qr"));

console.log(`Built for ${origin} with ${qrTargets.length} QR codes`);
