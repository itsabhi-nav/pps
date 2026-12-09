import type { Metadata } from "next";
import { getDict } from "@/i18n";
import { langs, type Lang } from "@/lib/site";

const locales: Record<Lang, string> = { hi: "hi_IN", en: "en_IN", mr: "mr_IN" };

export function pageMetadata(lang: Lang, path: string, title: string, description: string): Metadata {
  const d = getDict(lang);
  const url = `/${lang}${path}`;
  const socialTitle = path ? `${title} | ${d.brand.name}` : title;
  const image = { url: "/brand/social-preview.png", width: 1200, height: 630, alt: d.brand.name };

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(langs.map((language) => [language, `/${language}${path}`])),
    },
    openGraph: {
      type: "website", url, siteName: d.brand.name, locale: locales[lang],
      alternateLocale: langs.filter((language) => language !== lang).map((language) => locales[language]),
      title: socialTitle, description, images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
