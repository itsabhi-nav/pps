"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";

// Page-to-page loader: slim top bar right away, seal overlay only if the page is slow (>350ms).
export default function NavLoader() {
  const path = usePathname();
  const [bar, setBar] = useState<"idle" | "go" | "done">("idle");
  const [veil, setVeil] = useState(false);
  const timers = useRef<number[]>([]);
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search)) return;
      clear(); setBar("go");
      timers.current.push(window.setTimeout(() => setVeil(true), 350));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    clear(); setVeil(false);
    setBar((b) => (b === "go" ? "done" : b));
    const t = window.setTimeout(() => setBar("idle"), 500);
    return () => clearTimeout(t);
  }, [path]);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[3px]">
        <div className="h-full origin-left bg-saffron" style={{
          transform: bar === "idle" ? "scaleX(0)" : bar === "go" ? "scaleX(0.82)" : "scaleX(1)",
          opacity: bar === "done" ? 0 : bar === "idle" ? 0 : 1,
          transition: bar === "go" ? "transform 6s cubic-bezier(.1,.7,.2,1)" : bar === "done" ? "transform .25s ease-out, opacity .4s .2s" : "none",
        }} />
      </div>
      <div aria-hidden className={`pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-ink/70 backdrop-blur-sm transition-opacity duration-300 ${veil ? "opacity-100" : "opacity-0"}`}>
        <Image src="/brand/seal.png" alt="" width={88} height={88} className="h-20 w-20 animate-pulse rounded-full" />
      </div>
    </>
  );
}
