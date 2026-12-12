"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Img } from "@/lib/gallery";

// Full-screen photo viewer: arrows / keys / swipe to move, Esc or backdrop tap to close.
export default function Lightbox({ images, index, onClose, onGo }: { images: Img[]; index: number; onClose: () => void; onGo: (i: number) => void }) {
  const n = images.length;
  const touch = useRef(0);
  useEffect(() => {
    document.documentElement.classList.add("lenis-stopped");
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onGo((index + 1) % n);
      if (e.key === "ArrowLeft") onGo((index - 1 + n) % n);
    };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.documentElement.classList.remove("lenis-stopped"); };
  }, [index, n, onClose, onGo]);
  const side = "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/60 text-2xl text-ivory backdrop-blur transition hover:bg-saffron md:grid";
  const bar = "grid h-12 w-12 place-items-center rounded-full bg-ivory/10 text-2xl text-ivory backdrop-blur transition active:scale-95 active:bg-saffron";
  const nb = [(index + 1) % n, (index - 1 + n) % n];
  return createPortal(
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[90] bg-ink/95 backdrop-blur-md" style={{ animation: "preload-fade .3s both" }} onClick={onClose}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 50) onGo((index + (dx < 0 ? 1 : -1) + n) % n); }}>
      {/* desktop: counter + close on top, arrows on the sides */}
      <div className="absolute inset-x-0 top-0 z-10 hidden items-center justify-between p-6 md:flex">
        <span className="rounded-full bg-ink/60 px-3 py-1.5 text-[12px] tabular-nums tracking-widest text-ivory/80 backdrop-blur">{String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        <button type="button" onClick={onClose} aria-label="Close" className="grid h-11 w-11 place-items-center rounded-full bg-ink/60 text-xl text-ivory backdrop-blur transition hover:bg-saffron">×</button>
      </div>
      <button type="button" aria-label="Previous" className={`${side} left-4`} onClick={(e) => { e.stopPropagation(); onGo((index - 1 + n) % n); }}>‹</button>
      <button type="button" aria-label="Next" className={`${side} right-4`} onClick={(e) => { e.stopPropagation(); onGo((index + 1) % n); }}>›</button>

      <div key={index} className="absolute inset-x-0 bottom-28 top-6 px-3 md:inset-0 md:px-24 md:py-14" style={{ animation: "preload-pop .4s cubic-bezier(.22,1,.36,1) both" }}>
        <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
          <Image src={images[index].src} alt="" fill sizes="100vw" priority className="object-contain" />
        </div>
      </div>

      {/* phone: everything within thumb reach at the bottom */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:hidden" onClick={(e) => e.stopPropagation()}>
        <span className="text-[12px] tabular-nums tracking-[0.25em] text-ivory/60">{String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
        <div className="flex items-center gap-5">
          <button type="button" aria-label="Previous" className={bar} onClick={() => onGo((index - 1 + n) % n)}>‹</button>
          <button type="button" aria-label="Close" className="grid h-14 w-14 place-items-center rounded-full bg-saffron text-2xl text-white shadow-[0_8px_24px_rgba(242,106,27,.45)] transition active:scale-95" onClick={onClose}>×</button>
          <button type="button" aria-label="Next" className={bar} onClick={() => onGo((index + 1) % n)}>›</button>
        </div>
      </div>

      {/* warm the neighbours so next/prev feel instant */}
      <div aria-hidden className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        {nb.map((i) => <Image key={i} src={images[i].src} alt="" width={1} height={1} sizes="100vw" />)}
      </div>
    </div>,
    document.body,
  );
}
