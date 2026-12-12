import type { MetadataRoute } from "next";
import { langs, routes } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import { posts } from "@/lib/posts";
export default function sitemap(): MetadataRoute.Sitemap {
  return langs.flatMap((l) => ["", ...routes, ...posts.map((p) => `views/${p.slug}`)].map((r) => ({
    url: `${siteUrl}/${l}${r ? "/" + r : ""}`,
    alternates: { languages: Object.fromEntries(langs.map((x) => [x, `${siteUrl}/${x}${r ? "/" + r : ""}`])) },
  })));
}
