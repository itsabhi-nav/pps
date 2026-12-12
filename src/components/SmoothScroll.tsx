"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

type W = Window & { __lenis?: Lenis };

export default function SmoothScroll() {
  const path = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return; // phones scroll natively, which is smoother and cheaper
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    (window as W).__lenis = lenis;
    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); delete (window as W).__lenis; };
  }, []);

  // Every page opens at the top.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (location.hash) return;
    const l = (window as W).__lenis;
    if (l) l.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [path]);
  return null;
}
