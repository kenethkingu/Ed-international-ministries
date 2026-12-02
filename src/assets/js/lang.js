import en from "./i18n/en.js";
import sw from "./i18n/sw.js";

const DICTIONARIES = { en, sw };
const STORAGE_KEY = "eim-language";

export function dictionary(code) {
  return DICTIONARIES[code] ?? DICTIONARIES.en;
}

function readSaved() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveLanguage(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code);
    return true;
  } catch {
    return false;
  }
}

export function initialLanguage() {
  const saved = readSaved();
  if (saved && Object.hasOwn(DICTIONARIES, saved)) {
    return saved;
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language ?? "en"];
  return preferred.some((tag) => /^sw(-|$)/i.test(tag)) ? "sw" : "en";
}

export function translate(dict, path, vars = {}) {
  const value = path.split(".").reduce((node, key) => node?.[key], dict);
  if (typeof value !== "string") {
    return "";
  }
  return value.replaceAll(/\{(\w+)\}/g, (_, name) => vars[name] ?? "");
}
