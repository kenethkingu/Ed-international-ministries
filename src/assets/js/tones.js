const DARK = "dark";
const LIGHT = "light";
const MID = "mid";
const TONE_ABOVE = LIGHT;
const TONE_BELOW = DARK;

function candidates(index) {
  const preferred = index % 2 === 0 ? DARK : LIGHT;
  return [preferred, MID, ...[DARK, LIGHT].filter((tone) => tone !== preferred)];
}

function pick(index, previous, isLast) {
  return candidates(index).find((tone) => tone !== previous && !(isLast && tone === TONE_BELOW));
}

export function applyTones(sections) {
  const visible = sections.filter((section) => !section.hidden);
  let previous = TONE_ABOVE;
  visible.forEach((section, index) => {
    previous = pick(index, previous, index === visible.length - 1);
    section.dataset.tone = previous;
  });
}

export function toneBetween(section, aboveTone, below) {
  const taken = new Set([aboveTone, below?.dataset.tone]);
  section.dataset.tone = [MID, DARK, LIGHT].find((tone) => !taken.has(tone));
}
