import { site } from "./content.js";
import { el } from "./dom.js";
import { hasIcon, icon } from "./icons.js";
import { safeHttpsUrl } from "./safe-url.js";

export function validSocials(ids) {
  return site.socials.filter((social) => safeHttpsUrl(social.url) && (!ids || ids.includes(social.id)));
}

export function socialItem(social) {
  const icons = hasIcon(social.id) ? [icon(social.id)] : [];
  const link = el("a", { href: social.url, target: "_blank", rel: "noopener noreferrer" }, [
    ...icons,
    social.name,
  ]);
  return el("li", {}, [link]);
}
