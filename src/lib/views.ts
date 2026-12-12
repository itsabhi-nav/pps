import { byDate, type Cat, type Post } from "./posts";
import type { Lang } from "./site";

export type Card = { slug: string; cat: Cat; date: string; min: number; image: string; title: string; excerpt: string };
export const toCard = (p: Post, lang: Lang): Card => ({ slug: p.slug, cat: p.cat, date: p.date, min: p.min, image: p.image, title: p.title[lang], excerpt: p.excerpt[lang] });
export const cards = (lang: Lang) => byDate.map((p) => toCard(p, lang));
export const fmtDate = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString({ hi: "hi-IN", en: "en-IN", mr: "mr-IN" }[lang], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const minRead = (t: string, n: number) => t.replace("{n}", String(n));
