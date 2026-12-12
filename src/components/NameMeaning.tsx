"use client";
import { useState } from "react";
import Link from "next/link";

type P = { n: string; t: string; x: string };

// Compact: pick a word of the party name on the left, its meaning shows on the right.
// The three pillars below are links to the ideology page.
export default function NameMeaning({ panels, foundation, pillars, href }: { panels: P[]; foundation: string; pillars: string[]; href: string }) {
  const [a, setA] = useState(0);
  const cur = panels[a];
  const tone = ["bg-saffron text-ink", "bg-maroon text-ivory"];
  return (
    <div>
      <div className="grid overflow-hidden rounded-sm border border-ivory/15 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div role="tablist" className="grid grid-cols-2 lg:grid-cols-1">
          {panels.map((p, i) => (
            <button key={p.n} role="tab" type="button" aria-selected={a === i} onClick={() => setA(i)}
              onMouseEnter={() => matchMedia("(hover:hover)").matches && setA(i)}
              className={`group relative flex items-center justify-between gap-3 px-4 py-5 text-left transition-colors duration-300 md:px-8 md:py-8 lg:border-b lg:border-ivory/15 lg:last:border-b-0 ${i === 0 ? "border-r border-ivory/15 lg:border-r-0" : ""} ${a === i ? "bg-ivory/[0.07]" : "hover:bg-ivory/[0.04]"}`}>
              <span className={`absolute left-0 top-0 h-full w-[3px] bg-saffron transition-transform duration-500 origin-top ${a === i ? "scale-y-100" : "scale-y-0"} max-lg:hidden`} />
              <span className={`absolute inset-x-0 bottom-0 h-[3px] bg-saffron transition-transform duration-500 origin-left ${a === i ? "scale-x-100" : "scale-x-0"} lg:hidden`} />
              <span>
                <span className={`font-display block text-xs transition-colors ${a === i ? "text-saffron" : "text-ivory/40"}`}>{p.n}</span>
                <span className={`font-display mt-1 block text-[1.55rem] leading-tight transition-colors md:text-4xl lg:text-5xl ${a === i ? "text-ivory" : "text-ivory/45 group-hover:text-ivory/80"}`}>{p.t}</span>
              </span>
              <span className={`hidden text-2xl transition-all duration-300 lg:block ${a === i ? "translate-x-0 text-saffron opacity-100" : "-translate-x-2 opacity-0"}`}>→</span>
            </button>
          ))}
        </div>
        <div key={a} className={`relative flex min-h-[170px] items-center overflow-hidden p-6 md:min-h-[210px] md:p-10 ${tone[a % 2]}`} style={{ animation: "fadeup .6s cubic-bezier(.22,1,.36,1)" }}>
          <span className="font-display pointer-events-none absolute -bottom-6 right-3 text-[8rem] leading-none opacity-[0.13] md:text-[11rem]">{cur.n}</span>
          <p className="font-display relative max-w-xl text-[1.25rem] leading-[1.55] md:text-[1.7rem]">{cur.x}</p>
        </div>
      </div>

      <div className="mt-12 md:mt-20">
        <div className="mb-5 flex items-center gap-4 md:mb-7">
          <span className="font-display text-2xl text-ivory md:text-4xl">{foundation}</span>
          <span className="h-px flex-1 bg-gradient-to-r from-saffron via-gold/40 to-transparent" />
        </div>
        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {pillars.map((x, i) => (
            <Link key={x} href={href} className="group relative isolate flex min-h-[130px] items-end justify-between gap-4 overflow-hidden rounded-sm border border-saffron/40 bg-gradient-to-br from-oxblood/70 to-ink p-5 transition-all duration-500 hover:-translate-y-1 hover:border-saffron hover:shadow-[0_18px_50px_-12px_rgba(242,106,27,.55)] md:min-h-[210px] md:p-7">
              <span className="absolute inset-0 -z-10 translate-y-full bg-saffron transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0" />
              <span className="font-display pointer-events-none absolute -right-2 -top-4 text-[7rem] leading-none text-ivory/[0.07] transition-colors duration-500 group-hover:text-ink/15 md:text-[9rem]">0{i + 1}</span>
              <span className="font-display relative text-[1.9rem] leading-[1.15] text-ivory drop-shadow-[0_0_24px_rgba(242,106,27,.5)] transition-colors duration-500 group-hover:text-white md:text-[2.4rem]">{x}</span>
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ivory/40 text-xl text-ivory transition-all duration-500 group-hover:-rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-saffron">→</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
