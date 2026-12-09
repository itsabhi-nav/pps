"use client";
import { useEffect, useState } from "react";

export default function AgendaList({ items, index, point, print }: { items: { t: string; d: string }[]; index: string; point: string; print: string }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const els = items.map((_, i) => document.getElementById(`pt-${i + 1}`)!).filter(Boolean);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-14 md:px-8 md:py-28 lg:grid-cols-[300px_1fr] lg:gap-20">
      <aside className="no-print hidden lg:block">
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
      <div className="space-y-3 md:space-y-6">
        {items.map((it, i) => (
          <article key={i} id={`pt-${i + 1}`} data-i={i}
            className={`scroll-mt-28 overflow-hidden rounded-md border p-5 transition duration-500 md:p-10 ${active === i ? "border-saffron/60 bg-white " : "border-ink/10 bg-white/50"}`}>
            <div className="flex items-start gap-4 md:gap-10">
              <span className={`font-display text-4xl leading-none transition md:text-8xl ${active === i ? "text-gradient-fire" : "text-ink/15"}`}>{String(i + 1).padStart(2, "0")}</span>
              <div className="pt-1 md:pt-3">
                <p className="mb-2 text-[11px] uppercase tracking-[0.3em] text-saffron-deep">{point} {i + 1}</p>
                <h2 className="font-display text-xl leading-[1.25] md:text-4xl">{it.t}</h2>
                <p className="mt-3 max-w-2xl text-[15px] md:mt-4 md:text-[17px] leading-relaxed text-clay">{it.d}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
