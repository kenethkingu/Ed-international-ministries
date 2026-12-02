export function localized(value, lang) {
  return value?.[lang] ?? value?.en ?? "";
}
