"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

export default function Stat({ n, label, i = 0 }: { n: number; label: string; i?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(n); return; }
    const c = animate(0, n, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, n]);
  return (
    <div ref={ref} className={`border-ivory/10 px-1 py-7 md:px-8 md:py-9 ${i % 2 === 0 ? "pr-4" : "border-l pl-5"} ${i < 2 ? "border-b md:border-b-0" : ""} ${i > 0 ? "md:border-l" : ""} md:first:pl-0`}>
      <div className="font-display text-[2.6rem] leading-none text-saffron tabular-nums md:text-6xl">{v}</div>
      <div className="mt-3 text-[13px] leading-snug text-ivory/80 md:text-sm">{label}</div>
    </div>
  );
}
