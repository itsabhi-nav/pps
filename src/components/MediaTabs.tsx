"use client";
import { useState } from "react";
import Image from "next/image";
import Gallery from "./Gallery";

type Asset = { title: string; desc: string; href: string; preview: string; file: string };
export default function MediaTabs({ tabs, images, assets, video, videoTitle, docsSoon, usage, download }: {
  tabs: { photos: string; videos: string; brand: string; docs: string }; images: { src: string; w: number; h: number }[]; assets: Asset[];
  video: { src: string; poster: string }; videoTitle: string; docsSoon: string; usage: string; download: string;
}) {
  const keys = ["photos", "videos", "brand", "docs"] as const;
  const [t, setT] = useState<(typeof keys)[number]>("photos");
  return (
    <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
      <div role="tablist" className="mb-8 flex flex-wrap gap-2.5">
        {keys.map((k) => (
          <button key={k} role="tab" aria-selected={t === k} onClick={() => setT(k)} className={`rounded-sm border px-6 py-2.5 text-sm transition ${t === k ? "border-saffron bg-saffron text-white" : "border-ink/15 hover:border-saffron/60"}`}>{tabs[k]}</button>
        ))}
      </div>
      {t === "photos" && <Gallery images={images} />}
      {t === "videos" && (
        <div className="grid gap-8 md:grid-cols-[320px_1fr]">
          <video src={video.src} poster={video.poster} controls playsInline className="aspect-[9/16] w-full max-w-xs rounded-md bg-ink object-cover" />
          <div className="self-center"><h3 className="font-display text-3xl md:text-5xl">{videoTitle}</h3></div>
        </div>
      )}
      {t === "brand" && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((a) => (
            <div key={a.file} className="group overflow-hidden rounded-md border border-ink/10 bg-white/70">
              <div className="grid aspect-[4/3] place-items-center bg-parchment p-6"><Image src={a.preview} alt={a.title} width={400} height={300} className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-105" /></div>
              <div className="flex items-center justify-between gap-3 p-5">
                <div><p className="font-display text-xl leading-snug">{a.title}</p><p className="text-xs text-clay">{a.desc}</p></div>
                <a href={a.href} download={a.file} className="shrink-0 rounded-sm bg-ink px-4 py-2 text-xs text-ivory transition hover:bg-saffron">{download} ↓</a>
              </div>
            </div>
          ))}
        </div>
      )}
      {t === "docs" && <p className="rounded-md border border-dashed border-ink/20 p-10 text-lg text-clay">{docsSoon}</p>}
      <p className="mt-9 text-sm text-clay">{usage}</p>
    </div>
  );
}
