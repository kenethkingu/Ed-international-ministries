const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return String(value).replaceAll(/[&<>"']/g, (char) => ESCAPES[char]);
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
    sameAs: site.socials.map((social) => social.url),
  };
  const json = JSON.stringify(data).replaceAll("<", "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}

export function socialNoscript(site) {
  const items = site.socials
    .map(
      (social) =>
        `<li><a href="${escapeHtml(social.url)}" rel="noopener noreferrer">${escapeHtml(social.name)} ${escapeHtml(social.handle)}</a></li>`,
    )
    .join("");
  return `<noscript><ul class="plain-list">${items}</ul></noscript>`;
}
