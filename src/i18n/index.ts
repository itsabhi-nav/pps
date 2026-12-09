import { hi, type Dict } from "./hi";
import { en } from "./en";
import { mr } from "./mr";
import type { Lang } from "@/lib/site";

type Json = unknown;
function merge(base: Json, over: Json): Json {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(over)) return base;
    return base.map((b, i) => merge(b, (over as Json[])[i]));
  }
  if (base && typeof base === "object") {
    const o = over as Record<string, Json>;
    return Object.fromEntries(Object.entries(base).map(([k, v]) => [k, merge(v, o[k])]));
  }
  return over;
}
const cache: Partial<Record<Lang, Dict>> = {};
export function getDict(lang: Lang): Dict {
  if (!cache[lang]) {
    cache[lang] = lang === "hi" ? hi : lang === "en" ? en : (merge(en, mr) as Dict);
  }
  return cache[lang]!;
}
export type { Dict };
