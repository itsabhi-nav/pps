"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Item = { t: string; d: string };

// Phones/tablets: compact accordion (one row per point, tap to open) so 20 points don't become 20 screens.
// Large screens: sticky index on the left, full cards on the right.
export default function AgendaList({ items, index, point, print }: { items: Item[]; index: string; point: string; print: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  useEffect(() => {
    const els = items.map((_, i) => document.getElementById(`pt-${i + 1}`)!).filter(Boolean);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <>
      {/* compact accordion */}
      <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-14 lg:hidden">
        <ol className="divide-y divide-ink/10 border-y border-ink/10">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.li key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-20px" }} transition={{ duration: 0.45, delay: Math.min(i, 4) * 0.04, ease: [0.22, 1, 0.36, 1] }}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="group relative flex w-full items-center gap-4 py-4 text-left md:py-5">
                  <span className={`absolute inset-y-2 -left-5 w-[3px] origin-center rounded-full bg-saffron transition-transform duration-300 md:-left-8 ${isOpen ? "scale-y-100" : "scale-y-0"}`} />
                  <span className={`font-display w-9 shrink-0 text-[1.35rem] tabular-nums transition-colors md:text-2xl ${isOpen ? "text-saffron" : "text-ink/30"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={`font-display flex-1 text-[1.1rem] leading-snug transition-colors md:text-2xl ${isOpen ? "text-ink" : "text-ink/80"}`}>{it.t}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg leading-none transition-all duration-300 ${isOpen ? "rotate-45 border-saffron bg-saffron text-white" : "border-ink/20 text-ink/60"}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <p className="pb-5 pl-[52px] pr-2 text-[15px] leading-relaxed text-clay md:text-[17px]">{it.d}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ol>
        <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-clay/70">{point} 1–{items.length}</p>
      </div>

      {/* desktop */}
      <div className="mx-auto hidden max-w-[1400px] gap-20 px-8 py-28 lg:grid lg:grid-cols-[300px_1fr]">
        <aside className="no-print">
          <div className="sticky top-28">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-saffron-deep">{index}</p>
            <ul className="max-h-[70vh] space-y-0.5 overflow-y-auto pr-2 hide-scrollbar">
              {items.map((it, i) => (
                <li key={i}>
                  <a href={`#pt-${i + 1}`} onClick={(e) => { e.preventDefault(); document.getElementById(`pt-${i + 1}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }}
                    className={`flex gap-3 rounded-lg px-3 py-2 text-sm transition ${active === i ? "bg-saffron text-white" : "text-clay hover:bg-ink/5"}`}>
                    <span className="w-6 tabular-nums opacity-70">{String(i + 1).padStart(2, "0")}</span><span className="line-clamp-1">{it.t}</span>
                  </a>
                </li>
              ))}
            </ul>
            <button onClick={() => window.print()} className="mt-6 rounded-sm border border-ink/20 px-5 py-2.5 text-sm hover:border-saffron hover:text-saffron-deep">{print}</button>
          </div>
        </aside>
        <div className="space-y-6">
          {items.map((it, i) => (
            <article key={i} id={`pt-${i + 1}`} data-i={i}
              className={`scroll-mt-28 overflow-hidden rounded-md border p-10 transition duration-500 ${active === i ? "border-saffron/60 bg-white " : "border-ink/10 bg-white/50"}`}>
              <div className="flex items-start gap-10">
                <span className={`font-display w-[2.1ch] shrink-0 text-8xl leading-none tabular-nums transition ${active === i ? "text-gradient-fire" : "text-ink/15"}`}>{String(i + 1).padStart(2, "0")}</span>
                <div className="pt-3">
                  <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-saffron-deep">{point} {i + 1}</p>
                  <h2 className="font-display text-4xl leading-[1.25]">{it.t}</h2>
                  <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-clay">{it.d}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
