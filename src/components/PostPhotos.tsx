"use client";
import { useState } from "react";
import Image from "next/image";
import Lightbox from "./Lightbox";

// Photos inside an article. Adapts to how many there are; every photo opens in the swipeable viewer.
export default function PostPhotos({ photos, caption }: { photos: string[]; caption?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = photos.length;
  const shown = photos.slice(0, 4);
  const tile = (i: number, cls: string, sizes: string) => (
    <button key={i} type="button" onClick={() => setOpen(i)} aria-label={`${i + 1} / ${n}`} className={`group relative overflow-hidden rounded-md bg-ink ${cls}`}>
      <Image src={photos[i]} alt="" fill sizes={sizes} className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
      <span className="absolute inset-0 bg-ink/0 transition-colors group-hover:bg-ink/10" />
      {i === 3 && n > 4 && <span className="absolute inset-0 grid place-items-center bg-ink/60 font-display text-4xl text-ivory">+{n - 3}</span>}
      <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-ink/60 text-ivory opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
      </span>
    </button>
  );
  return (
    <figure className="my-10 md:-mx-12 md:my-14 lg:-mx-24">
      {n === 1 && tile(0, "block aspect-[16/10] w-full md:aspect-[16/9]", "(min-width:1024px) 960px, 100vw")}
      {n === 2 && <div className="grid grid-cols-2 gap-2 md:gap-3">{[0, 1].map((i) => tile(i, "aspect-[4/5] md:aspect-square", "(min-width:768px) 480px, 50vw"))}</div>}
      {n === 3 && <div className="grid grid-cols-2 gap-2 md:gap-3">{tile(0, "col-span-2 aspect-[16/9]", "(min-width:1024px) 960px, 100vw")}{[1, 2].map((i) => tile(i, "aspect-[4/3]", "(min-width:768px) 480px, 50vw"))}</div>}
      {n >= 4 && <div className="grid grid-cols-6 gap-2 md:gap-3">{tile(0, "col-span-6 aspect-[16/9]", "(min-width:1024px) 960px, 100vw")}{[1, 2, 3].map((i) => tile(i, "col-span-2 aspect-square", "(min-width:768px) 320px, 33vw"))}</div>}
      {caption && <figcaption className="mt-3 border-l-2 border-saffron pl-3 text-sm italic text-clay">{caption}</figcaption>}
      {open !== null && <Lightbox images={photos.map((src) => ({ src, w: 1600, h: 1000 }))} index={open} onClose={() => setOpen(null)} onGo={setOpen} />}
    </figure>
  );
}
