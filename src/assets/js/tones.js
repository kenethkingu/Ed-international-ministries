const TONES = ["dark", "light"];
const LAST_DARK_REPLACEMENT = "paper";

export function applyTones(sections) {
  const visible = sections.filter((section) => !section.hidden);
  visible.forEach((section, index) => {
    section.dataset.tone = TONES[index % TONES.length];
  });
  const last = visible.at(-1);
  if (last?.dataset.tone === "dark") {
    last.dataset.tone = LAST_DARK_REPLACEMENT;
  }
}
