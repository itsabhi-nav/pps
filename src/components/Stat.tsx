"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

// Compact: numeral and label sit side by side so the whole strip stays a slim band.
export default function Stat({ n, label, i = 0 }: { n: number; label: string; i?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(n); return; }
    const c = animate(0, n, { duration: 1.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, n, i]);
  return (
    <div ref={ref} className="flex flex-col items-start gap-1.5 border-ivory/10 py-4 md:flex-row md:items-center md:gap-4 md:px-7 md:py-6 md:first:pl-0 md:[&:not(:first-child)]:border-l max-md:odd:pr-3 max-md:even:border-l max-md:even:pl-5 max-md:[&:nth-child(-n+2)]:border-b">
      <div className="font-display shrink-0 whitespace-nowrap bg-gradient-to-b from-gold-soft to-saffron bg-clip-text text-[2.4rem] leading-none text-transparent tabular-nums md:min-w-[2ch] md:text-[3.2rem]">{v}</div>
      <div className="text-[11.5px] leading-snug text-ivory/65 md:max-w-[15ch] md:text-[13px]">{label}</div>
    </div>
  );
}
