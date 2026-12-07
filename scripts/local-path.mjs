export function safeLocalPath(value) {
  return typeof value === "string" && /^\/assets\/[\w./-]+$/.test(value) && !value.includes("..") ? value : null;
}
