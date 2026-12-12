"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Lightbox from "./Lightbox";
import type { Img } from "@/lib/gallery";

// Bento: one large frame with three around it. Fixed, not scrollable; every tile opens the full-screen viewer,
// which can step through the whole set.
export default function HomeGallery({ all, featured, href, labels }: { all: Img[]; featured: number[]; href: string; labels: { eyebrow: string; title: string; tap: string; cta: string } }) {
  const [open, setOpen] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => setOpen(null), []);
  const desk = ["col-span-6 row-span-2", "col-span-6", "col-span-3", "col-span-3"];
  const mobileThumbs = [featured[1], featured[2], featured[3]];
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold"><span className="h-px w-6 bg-saffron" />{labels.eyebrow}</p>
          <h2 className="font-display max-w-2xl text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.2] text-ivory">{labels.title}</h2>
        </div>
        <Link href={href} className="group hidden items-center gap-3 rounded-sm border border-ivory/30 px-6 py-3.5 text-[13px] text-ivory transition hover:border-ivory hover:bg-ivory hover:text-ink md:inline-flex">{labels.cta}<span className="transition-transform group-hover:translate-x-1">→</span></Link>
      </div>

      {/* desktop bento (md+) */}
      <div className="mt-10 hidden h-[620px] grid-cols-12 grid-rows-2 gap-4 md:grid">
        {featured.map((idx, k) => <Tile key={k} im={all[idx]} className={desk[k]} onClick={() => setOpen(idx)} big={k === 0} />)}
      </div>

      {/* mobile: one large, three below */}
      <div className="mt-7 grid grid-cols-3 gap-2 md:hidden">
        <Tile im={all[featured[0]]} className="col-span-3 aspect-[4/3]" onClick={() => setOpen(featured[0])} big />
        {mobileThumbs.map((idx) => <Tile key={idx} im={all[idx]} className="aspect-square" onClick={() => setOpen(idx)} />)}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="flex items-center gap-2 text-[12px] text-ivory/45"><span className="h-1.5 w-1.5 rounded-full bg-saffron" />{labels.tap}</p>
        <Link href={href} className="inline-flex items-center gap-2 text-[13px] font-medium text-saffron md:hidden">{labels.cta} →</Link>
      </div>
      {mounted && open !== null && <Lightbox images={all} index={open} onClose={close} onGo={setOpen} />}
    </div>
  );
}

function Tile({ im, className, onClick, big }: { im: Img; className: string; onClick: () => void; big?: boolean }) {
  return (
    <button type="button" onClick={onClick} aria-label="Open photo" className={`group relative overflow-hidden rounded-sm bg-ember ${className}`}>
      <Image src={im.src} alt="" fill sizes={big ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 33vw"} className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105" />
      <span className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-80" />
      <span className="absolute inset-0 border border-ivory/10 transition-colors duration-300 group-hover:border-saffron" />
      <span className="absolute bottom-2.5 right-2.5 grid h-9 w-9 place-items-center rounded-full bg-ink/60 text-sm text-ivory opacity-100 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-saffron md:bottom-4 md:right-4 md:h-10 md:w-10">⤢</span>
    </button>
  );
}
