"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const C = 2 * Math.PI * 46;

// Shown on every full page load. Cheap on purpose: ring is a CSS animation, the counter writes
// straight to the DOM (no React re-render per frame), curtains are plain transforms.
export default function Preloader({ name }: { name: string }) {
  const [phase, setPhase] = useState<"show" | "out" | "gone">("show");
  const num = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const w = window as unknown as { __ppsReady?: boolean };
    const finish = () => { w.__ppsReady = true; window.dispatchEvent(new Event("pps-ready")); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("gone"); finish(); return; }
    document.documentElement.classList.add("lenis-stopped");
    const DUR = 1100;
    const t0 = performance.now();
    let raf = 0; const timers: number[] = [];
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / DUR);
      if (num.current) num.current.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 100)).padStart(3, "0");
      if (p < 1) { raf = requestAnimationFrame(tick); return; }
      setPhase("out");
      timers.push(window.setTimeout(finish, 250));
      timers.push(window.setTimeout(() => { setPhase("gone"); document.documentElement.classList.remove("lenis-stopped"); }, 750));
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); document.documentElement.classList.remove("lenis-stopped"); };
  }, []);

  if (phase === "gone") return null;
  return (
    <div aria-hidden className="fixed inset-0 z-[100]" style={{ pointerEvents: phase === "out" ? "none" : "auto" }}>
      {(["top", "bottom"] as const).map((s) => (
        <div key={s} className="absolute inset-x-0 bg-ink transition-transform duration-[700ms] ease-[cubic-bezier(.76,0,.24,1)] will-change-transform"
          style={{ [s]: 0, height: "50.2%", transform: phase === "out" ? `translateY(${s === "top" ? "-100%" : "100%"})` : "none" }} />
      ))}
      <div className="absolute inset-0 grid place-items-center transition-opacity duration-300" style={{ opacity: phase === "out" ? 0 : 1 }}>
        <div className="flex flex-col items-center">
          <div className="relative h-36 w-36 md:h-44 md:w-44">
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(250,246,239,.12)" strokeWidth=".6" />
              <circle cx="50" cy="50" r="46" fill="none" stroke="#f26a1b" strokeWidth=".9" strokeDasharray={C} strokeDashoffset={C} style={{ animation: "preload-ring 1.1s cubic-bezier(.22,1,.36,1) forwards" }} />
            </svg>
            <Image src="/brand/seal.png" alt="" width={140} height={140} priority className="absolute inset-0 m-auto h-[78%] w-[78%] rounded-full" />
          </div>
          <p className="font-display mt-6 px-6 text-center text-lg text-ivory/90 md:mt-8 md:text-xl">{name}</p>
          <p ref={num} className="mt-2 font-mono text-xs tabular-nums tracking-widest text-ivory/40">000</p>
        </div>
      </div>
    </div>
  );
}
