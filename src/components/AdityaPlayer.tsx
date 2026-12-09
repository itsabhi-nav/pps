"use client";
import { useRef, useState } from "react";
import Image from "next/image";

export default function AdityaPlayer({ src, poster, labels }: { src: string; poster: string; labels: { watch: string; unmute: string; mute: string } }) {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const toggle = () => {
    const el = v.current!;
    if (!playing) { el.muted = false; setMuted(false); el.play(); setPlaying(true); }
    else { el.muted = !el.muted; setMuted(el.muted); }
  };
  return (
    <div className="relative mx-auto w-[min(78vw,340px)]">
            <div className="relative aspect-[9/16] overflow-hidden rounded-[2.2rem] border-[7px] border-black bg-black ring-1 ring-ivory/15">
        <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <video ref={v} src={src} poster={poster} playsInline loop preload="metadata" className="h-full w-full object-cover" onEnded={() => setPlaying(false)} />
        {!playing && <Image src={poster} alt="" fill sizes="340px" className="pointer-events-none object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <button onClick={toggle} data-cursor={playing ? "" : labels.watch} className="absolute inset-0 z-10 flex items-end justify-center pb-8" aria-label={playing ? (muted ? labels.unmute : labels.mute) : labels.watch}>
          {!playing ? (
            <span className="flex items-center gap-3 rounded-sm bg-ivory py-2 pl-2 pr-5 text-sm font-medium text-ink transition hover:bg-white">
              <span className="grid h-9 w-9 place-items-center rounded-sm bg-saffron text-xs text-white">▶</span>{labels.watch}
            </span>
          ) : (
            <span className="rounded-sm bg-black/70 px-4 py-2 text-xs text-ivory backdrop-blur">{muted ? labels.unmute : labels.mute}</span>
          )}
        </button>
      </div>
    </div>
  );
}
