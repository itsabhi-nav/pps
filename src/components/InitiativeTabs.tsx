"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Item = { k: string; t: string; problem: string[]; proposals: string[]; outcome: string[] };
export default function InitiativeTabs({ items, labels }: { items: Item[]; labels: { problem: string; proposals: string; outcome: string } }) {
  const [i, setI] = useState(0);
  const it = items[i];
  return (
    <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:px-8 md:py-28 lg:grid-cols-[320px_1fr] lg:gap-16">
      <div role="tablist" className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar lg:sticky lg:top-28 lg:flex-col lg:self-start lg:overflow-visible">
        {items.map((x, k) => (
          <button key={x.k} role="tab" aria-selected={i === k} onClick={() => setI(k)}
            className={`flex shrink-0 items-center gap-4 rounded-md border px-5 py-4 text-left transition ${i === k ? "border-saffron bg-saffron text-white" : "border-ink/10 bg-white/60 hover:border-saffron/50"}`}>
            <span className="font-display text-2xl opacity-70">{String(k + 1).padStart(2, "0")}</span>
            <span className="font-display text-lg leading-snug md:text-xl">{x.t}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={it.k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
          <h2 className="font-display text-4xl leading-[1.15] md:text-6xl">{it.t}</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Block tone="clay" label={labels.problem} items={it.problem} />
            <Block tone="fire" label={labels.proposals} items={it.proposals} />
            <div className="md:col-span-2"><Block tone="gold" label={labels.outcome} items={it.outcome} /></div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
function Block({ label, items, tone }: { label: string; items: string[]; tone: "clay" | "fire" | "gold" }) {
  const t = { clay: "bg-white/70 text-ink", fire: "bg-ink text-ivory", gold: "bg-maroon text-ivory" }[tone];
  return (
    <div className={`rounded-md p-7 md:p-9 ${t}`}>
      <p className={`text-xs uppercase tracking-[0.3em] ${tone === "clay" ? "text-saffron-deep" : "text-gold"}`}>{label}</p>
      <ul className="mt-5 space-y-3.5">
        {items.map((x, k) => <li key={k} className="flex gap-3 leading-relaxed"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-saffron" /><span className={tone === "clay" ? "text-clay" : "text-ivory/80"}>{x}</span></li>)}
      </ul>
    </div>
  );
}
