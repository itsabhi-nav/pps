import "server-only";

const configuredUrl = process.env.SITE_URL?.trim();

if (!configuredUrl && process.env.NODE_ENV === "production") {
  throw new Error("SITE_URL is required in production. Set it to the public site URL before building.");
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
