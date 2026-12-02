import { phoneFooterItems } from "./contact.js";
import { site } from "./content.js";
import { el } from "./dom.js";
import { translate } from "./lang.js";

const WIDE_SCREEN = "(min-width: 720px)";

function externalLink(props) {
  return el("a", { ...props, target: "_blank", rel: "noopener noreferrer" });
}

function qrBox(social, dict) {
  const vars = { name: social.name, handle: social.handle };
  const image = el("img", {
    className: "qr",
    src: `/qr/${social.id}.svg`,
    alt: translate(dict, "follow.qrAlt", vars),
    width: 172,
    height: 172,
    loading: "lazy",
    decoding: "async",
  });
  return el("details", { className: "qr-box" }, [
    el("summary", { text: translate(dict, "follow.showQr") }),
    el("div", { className: "qr-frame" }, [image]),
  ]);
}

function card(social, dict) {
  const vars = { name: social.name, handle: social.handle };
  return el("article", { className: "card" }, [
    el("h3", { className: "card__title", text: social.name }),
    el("p", { className: "card__handle", text: social.handle }),
    externalLink({
      className: "btn btn--primary",
      href: social.url,
      text: translate(dict, "follow.cta", vars),
    }),
    qrBox(social, dict),
  ]);
}

export function renderFollow(container, dict) {
  container.replaceChildren(...site.socials.map((social) => card(social, dict)));
  const open = globalThis.matchMedia(WIDE_SCREEN).matches;
  for (const details of container.querySelectorAll("details")) {
    details.open = open;
  }
}

export function renderLinks(list) {
  const items = site.socials.map((social) =>
    el("li", {}, [externalLink({ href: social.url, text: social.name })]),
  );
  list.replaceChildren(...items, ...phoneFooterItems());
}
