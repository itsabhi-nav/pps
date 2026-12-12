"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TabBar from "./TabBar";

type Item = { k: string; t: string; problem: string[]; proposals: string[]; outcome: string[] };
export default function InitiativeTabs({ items, labels }: { items: Item[]; labels: { problem: string; proposals: string; outcome: string; pick: string } }) {
  const [i, setI] = useState(0);
  const it = items[i];
  return (
    <div className="mx-auto grid max-w-[1400px] gap-6 px-5 py-8 md:px-8 md:py-24 lg:grid-cols-[320px_1fr] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="mb-2.5 text-[11px] uppercase tracking-[0.25em] text-clay">{labels.pick}</p>
        <TabBar vertical numbered value={it.k} onChange={(k) => setI(items.findIndex((x) => x.k === k))} items={items.map((x) => ({ key: x.k, label: x.t }))} />
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={it.k} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
          <h2 className="font-display text-[1.9rem] leading-[1.2] md:text-5xl">{it.t}</h2>
          <div className="mt-5 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-5">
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
    <div className={`rounded-sm p-5 md:p-9 ${t}`}>
      <p className={`text-xs uppercase tracking-[0.3em] ${tone === "clay" ? "text-saffron-deep" : "text-gold"}`}>{label}</p>
      <ul className="mt-4 space-y-3">
        {items.map((x, k) => <li key={k} className="flex gap-3 text-[15px] leading-relaxed md:text-base"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-saffron" /><span className={tone === "clay" ? "text-clay" : "text-ivory/80"}>{x}</span></li>)}
      </ul>
    </div>
  );
}
