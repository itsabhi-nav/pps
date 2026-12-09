"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Gallery({ images }: { images: { src: string; w: number; h: number }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o! + 1) % images.length);
      if (e.key === "ArrowLeft") setOpen((o) => (o! - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [open, images.length]);
  return (
    <>
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {images.map((im, i) => (
          <button key={im.src} onClick={() => setOpen(i)} className="group relative block w-full overflow-hidden rounded-md bg-ink">
            <Image src={im.src} alt="" width={im.w} height={im.h} sizes="(min-width:1024px) 25vw, 50vw" className="h-auto w-full transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
            <span className="absolute inset-0 grid place-items-center bg-saffron/0 text-3xl text-white opacity-0 transition group-hover:bg-saffron/30 group-hover:opacity-100">⤢</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] grid place-items-center bg-ink/95 p-4" onClick={() => setOpen(null)}>
            <button className="absolute right-5 top-5 rounded-sm border border-ivory/30 px-4 py-2 text-ivory" aria-label="Close">✕</button>
            <button className="absolute left-4 top-1/2 text-4xl text-ivory/70 hover:text-saffron" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + images.length) % images.length); }} aria-label="Prev">‹</button>
            <button className="absolute right-4 top-1/2 text-4xl text-ivory/70 hover:text-saffron" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % images.length); }} aria-label="Next">›</button>
            <motion.div key={open} initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="relative h-[86vh] w-[92vw]" onClick={(e) => e.stopPropagation()}>
              <Image src={images[open].src} alt="" fill sizes="92vw" className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
