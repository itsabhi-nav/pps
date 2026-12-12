"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LoaderView } from "./Preloader";

const MIN = 450; // keep the veil up at least this long so it reads as a transition, not a flash

// Page-to-page transition: the same frosted veil as the first load, fading in over the old page and
// fading out on the new one.
export default function NavLoader({ name }: { name: string }) {
  const path = usePathname();
  const [phase, setPhase] = useState<"idle" | "pre" | "in" | "out">("idle");
  const t0 = useRef(0);
  const timers = useRef<number[]>([]);
  const raf = useRef(0);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; cancelAnimationFrame(raf.current); };

  const finish = () => {
    setPhase("out");
    timers.current.push(window.setTimeout(() => { setPhase("idle"); document.documentElement.classList.remove("lenis-stopped"); }, 650));
  };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      clear();
      t0.current = performance.now();
      document.documentElement.classList.add("lenis-stopped");
      setPhase("pre");
      raf.current = requestAnimationFrame(() => { raf.current = requestAnimationFrame(() => setPhase("in")); });
      timers.current.push(window.setTimeout(finish, 8000)); // never leave the veil up if navigation stalls
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // New route rendered: hold the veil for the minimum time, then fade it away.
  useEffect(() => {
    if (phase !== "in" && phase !== "pre") return;
    const wait = Math.max(0, MIN - (performance.now() - t0.current));
    const t = window.setTimeout(() => { window.scrollTo(0, 0); finish(); }, wait);
    timers.current.push(t);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  useEffect(() => () => { clear(); document.documentElement.classList.remove("lenis-stopped"); }, []);

  if (phase === "idle") return null;
  return <LoaderView name={name} open={phase === "pre" || phase === "out"} />;
}
