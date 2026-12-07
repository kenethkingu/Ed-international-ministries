export function safeHttpsUrl(value) {
  return typeof value === "string" && /^https:\/\//i.test(value) ? value : null;
}

export function safeLocalImage(value) {
  return typeof value === "string" && /^\/assets\/img\/[\w./-]+$/.test(value) && !value.includes("..") ? value : null;
}
