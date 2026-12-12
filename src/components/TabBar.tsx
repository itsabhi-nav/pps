"use client";
import { motion } from "framer-motion";
import { useId } from "react";

type Item = { key: string; label: string };

// Shared tab control. Looks like buttons (raised, arrow chip, press feedback) so it's obvious they can be
// tapped; the active one goes dark with a saffron bar that slides between tabs. Grid on phones, row or
// column on larger screens, never a sideways scroll.
export default function TabBar({ items, value, onChange, vertical = false, numbered = false, className = "" }: { items: Item[]; value: string; onChange: (k: string) => void; vertical?: boolean; numbered?: boolean; className?: string }) {
  const id = useId();
  return (
    <div role="tablist" className={`grid grid-cols-2 gap-2 ${vertical ? "lg:flex lg:flex-col lg:gap-2.5" : "md:flex md:flex-wrap md:gap-3"} ${className}`}>
      {items.map((x, i) => {
        const on = x.key === value;
        return (
          <button key={x.key} role="tab" type="button" aria-selected={on} onClick={() => onChange(x.key)}
            className={`group relative flex min-h-[3.5rem] items-center justify-between gap-2 overflow-hidden rounded-sm border px-3.5 py-3 text-left transition duration-300 active:scale-[.97] md:px-5 ${vertical ? "lg:min-h-[4.5rem] lg:px-5" : ""} ${on
              ? "border-ink bg-ink text-ivory shadow-[0_14px_30px_-14px_rgba(11,7,6,.7)]"
              : "border-ink/15 bg-white text-ink shadow-[0_1px_0_rgba(11,7,6,.05),0_8px_18px_-12px_rgba(11,7,6,.35)] hover:-translate-y-0.5 hover:border-saffron"}`}>
            <span className="flex items-center gap-2.5">
              {numbered && <span className={`font-display text-lg leading-none tabular-nums transition-colors ${on ? "text-saffron" : "text-ink/35"}`}>{String(i + 1).padStart(2, "0")}</span>}
              <span className={`font-display text-[14px] leading-snug md:text-lg ${vertical ? "lg:text-xl" : ""}`}>{x.label}</span>
            </span>
            <span aria-hidden className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] transition-all duration-300 md:h-7 md:w-7 ${on ? "rotate-90 bg-saffron text-white" : "border border-ink/20 text-ink/50 group-hover:border-saffron group-hover:bg-saffron group-hover:text-white"}`}>→</span>
            {on && <motion.span layoutId={`bar-${id}`} className="absolute inset-x-0 bottom-0 h-[3px] bg-saffron" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
          </button>
        );
      })}
    </div>
  );
}
