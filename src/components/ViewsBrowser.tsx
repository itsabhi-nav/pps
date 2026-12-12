"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Dict } from "@/i18n";
import type { Card } from "@/lib/views";
import { cats } from "@/lib/posts";

// Category chips + featured story + article grid. Dates are formatted by the server and passed in.
export default function ViewsBrowser({ d, lang, items, dates }: { d: Dict["views"]; lang: string; items: Card[]; dates: Record<string, string> }) {
  const [cat, setCat] = useState<"all" | (typeof cats)[number]>("all");
  const list = cat === "all" ? items : items.filter((p) => p.cat === cat);
  const [first, ...rest] = list;
  const meta = (p: Card) => `${dates[p.slug]} · ${d.minRead.replace("{n}", String(p.min))}`;
  const chips = [["all", d.all] as const, ...cats.map((c) => [c, d.cats[c]] as const)];
  return (
    <div>
      <div className="sticky top-[60px] z-20 -mx-5 border-b border-ink/10 bg-ivory/90 px-5 py-3 backdrop-blur-md md:top-[68px] md:mx-0 md:rounded-full md:border md:px-3">
        <div className="hide-scrollbar flex gap-2 overflow-x-auto">
          {chips.map(([k, label]) => (
            <button key={k} type="button" onClick={() => setCat(k)} aria-pressed={cat === k}
              className={`shrink-0 rounded-full px-5 py-2 text-sm transition ${cat === k ? "bg-ink text-ivory" : "text-clay hover:bg-ink/5 hover:text-ink"}`}>{label}</button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={cat} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {!first && <p className="py-20 text-center text-clay">{d.empty}</p>}
          {first && (
            <Link href={`/${lang}/views/${first.slug}`} className="group relative mt-6 grid overflow-hidden rounded-md bg-ink text-ivory md:mt-8 md:grid-cols-[1.15fr_1fr]">
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[420px]">
                <Image src={first.image} alt="" fill priority sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-[1400ms] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent md:bg-gradient-to-r md:from-transparent md:to-ink" />
              </div>
              <div className="relative flex flex-col justify-center p-6 md:p-12">
                <span className="w-fit rounded-full bg-saffron px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white">{d.featured} · {d.cats[first.cat]}</span>
                <h2 className="font-display mt-5 text-[1.9rem] leading-[1.25] md:text-[2.6rem]">{first.title}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-ivory/70 md:text-base">{first.excerpt}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold">{meta(first)}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-saffron">{d.read}<span className="transition-transform group-hover:translate-x-1.5">→</span></span>
              </div>
            </Link>
          )}
          {rest.length > 0 && (
            <>
              <h3 className="mt-12 mb-5 text-xs uppercase tracking-[0.3em] text-clay">{d.latest}</h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((p) => (
                  <Link key={p.slug} href={`/${lang}/views/${p.slug}`} className="group flex flex-col overflow-hidden rounded-md border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-saffron/50 hover:shadow-[0_24px_60px_rgba(10,5,4,.12)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-ink">
                      <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
                      <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-ivory backdrop-blur">{d.cats[p.cat]}</span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h4 className="font-display text-[1.45rem] leading-[1.3]">{p.title}</h4>
                      <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-clay">{p.excerpt}</p>
                      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-xs text-clay"><span>{meta(p)}</span><span className="text-lg text-saffron transition-transform group-hover:translate-x-1">→</span></div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
