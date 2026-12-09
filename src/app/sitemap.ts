import type { MetadataRoute } from "next";
import { langs, routes } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
export default function sitemap(): MetadataRoute.Sitemap {
  return langs.flatMap((l) => ["", ...routes].map((r) => ({
    url: `${siteUrl}/${l}${r ? "/" + r : ""}`,
    alternates: { languages: Object.fromEntries(langs.map((x) => [x, `${siteUrl}/${x}${r ? "/" + r : ""}`])) },
  })));
}
