"use client";
import { useEffect, useState } from "react";

/** True once the intro preloader has lifted (or immediately on repeat visits). */
export function useReady() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const w = window as unknown as { __ppsReady?: boolean };
    if (w.__ppsReady) { setR(true); return; }
    const f = () => setR(true);
    window.addEventListener("pps-ready", f);
    return () => window.removeEventListener("pps-ready", f);
  }, []);
  return r;
}
