import type { MetadataRoute } from "next";
import { langs, routes, site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return langs.flatMap((l) => ["", ...routes].map((r) => ({
    url: `${site.domain}/${l}${r ? "/" + r : ""}`,
    alternates: { languages: Object.fromEntries(langs.map((x) => [x, `${site.domain}/${x}${r ? "/" + r : ""}`])) },
  })));
}
