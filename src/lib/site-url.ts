import "server-only";

// Netlify supplies URL at build time, including the primary custom domain when configured.
const configuredUrl = process.env.SITE_URL?.trim() || (process.env.NETLIFY === "true" ? process.env.URL?.trim() : undefined);

if (!configuredUrl && process.env.NODE_ENV === "production") {
  throw new Error("Set SITE_URL to the public site URL before building, or use Netlify's automatic URL.");
}

let url: URL;
try {
  url = new URL(configuredUrl || "http://localhost:3000");
} catch {
  throw new Error("SITE_URL must be a full URL, for example https://example.com.");
}

if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
  throw new Error("SITE_URL must be an HTTP(S) origin without credentials, a path, query, or fragment.");
}

export const siteUrl = url.origin;
