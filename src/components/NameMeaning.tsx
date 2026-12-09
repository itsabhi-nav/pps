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

      <div className="mt-8 flex flex-wrap items-center gap-2.5 md:mt-10 md:gap-3">
        <span className="mr-1 w-full text-[11px] font-medium uppercase tracking-[0.28em] text-ivory/50 md:mr-3 md:w-auto">{foundation}</span>
        {pillars.map((x) => (
          <Link key={x} href={href} className="group inline-flex items-center gap-2 rounded-full border border-ivory/20 px-4 py-2 text-[15px] text-ivory/90 transition-colors duration-300 hover:border-saffron hover:bg-saffron hover:text-white md:px-5 md:py-2.5 md:text-base">
            <span className="font-display">{x}</span>
            <span className="text-xs opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100">↗</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
