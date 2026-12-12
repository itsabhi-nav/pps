"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

const C = 2 * Math.PI * 46;

// Soft frosted veil: the page behind is blurred and dimmed, the seal sits in the middle. It fades in and
// out (no doors, no sliding panels). Shared by the first-load intro and the page-to-page transition.
export function LoaderView({ name, open, intro = false }: { name: string; open: boolean; intro?: boolean }) {
  return (
    <div aria-hidden {...(intro ? { "data-intro": "" } : {})} className="fixed inset-0 z-[100] grid place-items-center bg-ink/80 backdrop-blur-2xl transition-opacity duration-[600ms] ease-out"
      style={{ opacity: open ? 0 : 1, pointerEvents: open ? "none" : "auto", WebkitBackdropFilter: "blur(28px)" }}>
      <div className="absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,106,27,.22),transparent)]" style={{ animation: "preload-glow 2.4s ease-in-out infinite alternate" }} />
      <div className="relative flex flex-col items-center">
        <div className="relative h-32 w-32 md:h-40 md:w-40">
          <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
            <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(250,246,239,.12)" strokeWidth=".5" />
            <circle cx="50" cy="50" r="46" fill="none" stroke="#e6cf9c" strokeWidth=".9" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} style={{ animation: "preload-ring .85s cubic-bezier(.22,1,.36,1) forwards" }} />
          </svg>
          <Image src="/brand/seal.png" alt="" width={140} height={140} priority className="absolute inset-0 m-auto h-[76%] w-[76%] rounded-full shadow-[0_0_50px_rgba(242,106,27,.35)]" style={{ animation: "preload-pop .8s cubic-bezier(.22,1,.36,1) both" }} />
        </div>
        <p className="font-display mt-7 px-6 text-center text-lg tracking-wide text-ivory md:text-xl" style={{ animation: "preload-rise .8s .2s cubic-bezier(.22,1,.36,1) both" }}>{name}</p>
      </div>
    </div>
  );
}

// Shown on every full page load.
export default function Preloader({ name }: { name: string }) {
  const [phase, setPhase] = useState<"show" | "out" | "gone">("show");

  useEffect(() => {
    const w = window as unknown as { __ppsReady?: boolean };
    const finish = () => { w.__ppsReady = true; window.dispatchEvent(new Event("pps-ready")); };
    // The intro plays once per browser session; every later full load goes straight to the page.
    let seen = false;
    try { seen = sessionStorage.getItem("pps-seen") === "1"; sessionStorage.setItem("pps-seen", "1"); } catch { /* storage blocked */ }
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhase("gone"); finish(); return; }
    document.documentElement.classList.add("lenis-stopped");
    const timers = [
      window.setTimeout(() => { setPhase("out"); }, 850),
      window.setTimeout(finish, 950),
      window.setTimeout(() => { setPhase("gone"); document.documentElement.classList.remove("lenis-stopped"); }, 1450),
    ];
    return () => { timers.forEach(clearTimeout); document.documentElement.classList.remove("lenis-stopped"); };
  }, []);

  if (phase === "gone") return null;
  return <LoaderView name={name} open={phase === "out"} intro />;
}
