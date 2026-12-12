"use client";
import { useEffect, useState } from "react";

type W = Window & { __lenis?: { scrollTo: (y: number, o?: object) => void } };

// Floating bottom-right button: appears after the first screen, ring shows page progress.
export default function BackToTop({ label = "Back to top" }: { label?: string }) {
  const [show, setShow] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    let tick = false;
    const on = () => {
      if (tick) return; tick = true;
      requestAnimationFrame(() => {
        const y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
        setShow(y > 500); setP(max > 0 ? Math.min(1, y / max) : 0); tick = false;
      });
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const C = 2 * Math.PI * 21;
  return (
    <button type="button" aria-label={label} title={label}
      onClick={() => { const l = (window as W).__lenis; if (l) l.scrollTo(0, { duration: 1.3 }); else window.scrollTo({ top: 0, behavior: "smooth" }); }}
      className={`fixed bottom-5 right-5 z-40 max-md:[html[data-sticky]_&]:bottom-[92px] grid h-12 w-12 place-items-center rounded-full bg-ink/85 text-ivory shadow-lg shadow-black/40 backdrop-blur-md transition-all duration-300 hover:bg-saffron md:bottom-8 md:right-8 md:h-14 md:w-14 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
      <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
        <circle cx="24" cy="24" r="21" fill="none" stroke="rgba(250,246,239,.15)" strokeWidth="1.5" />
        <circle cx="24" cy="24" r="21" fill="none" stroke="#f26a1b" strokeWidth="1.8" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} />
      </svg>
      <svg viewBox="0 0 24 24" className="relative h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
    </button>
  );
}
