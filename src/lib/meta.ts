import type { Metadata } from "next";
import { langs, site, type Lang } from "./site";

const og = { hi: "hi_IN", en: "en_IN", mr: "mr_IN" } as const;
export const OG_IMAGE = "/brand/og.jpg"; // 1200x630, used when a page has no photo of its own

// One place that builds every page's title, canonical, language alternates, Open Graph (Facebook, WhatsApp,
// LinkedIn, Telegram...) and Twitter/X card, so a shared link always previews properly.
export function pageMeta(lang: Lang, o: { title: string; description: string; path?: string; image?: string; type?: "website" | "article"; brand: string; absolute?: boolean; published?: string }): Metadata {
  const path = o.path ? `/${o.path}` : "";
  const url = `/${lang}${path}`;
  const full = o.absolute ? o.title : `${o.title} | ${o.brand}`;
  const img = { url: o.image ?? OG_IMAGE, alt: o.title, ...(o.image ? {} : { width: 1200, height: 630 }) }; // size only known for our own card
  return {
    title: o.absolute ? { absolute: o.title } : o.title,
    description: o.description,
    alternates: { canonical: url, languages: { ...Object.fromEntries(langs.map((l) => [l, `/${l}${path}`])), "x-default": `/hi${path}` } },
    openGraph: {
      type: o.type ?? "website", url, siteName: o.brand, title: full, description: o.description, locale: og[lang],
      alternateLocale: langs.filter((l) => l !== lang).map((l) => og[l]), images: [img],
      ...(o.type === "article" && o.published ? { publishedTime: o.published, authors: [o.brand] } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description: o.description, images: [img.url] },
  };
}
export const siteDomain = site.domain;
