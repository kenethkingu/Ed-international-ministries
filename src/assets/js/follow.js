import { el } from "./dom.js";
import { translate } from "./lang.js";
import { validSocials } from "./social-links.js";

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
  const summary = el("summary", { text: translate(dict, "follow.showQr"), "aria-expanded": "false" });
  const details = el("details", { className: "qr-box" }, [summary, el("div", { className: "qr-frame" }, [image])]);
  details.addEventListener("toggle", () => {
    summary.textContent = translate(dict, details.open ? "follow.hideQr" : "follow.showQr");
    summary.setAttribute("aria-expanded", String(details.open));
  });
  return details;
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
  container.replaceChildren(...validSocials().map((social) => card(social, dict)));
}
