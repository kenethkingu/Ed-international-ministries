const FALLBACK_ORIGIN = "http://localhost:3000";

export function resolveSiteUrl(env = process.env) {
  const host = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL;
  if (!host) {
    return FALLBACK_ORIGIN;
  }
  const origin = /^https?:\/\//i.test(host) ? host : `https://${host}`;
  return origin.replace(/\/+$/, "");
}
