"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Plays as a muted loop while on screen so it reads as live video. Tapping turns the sound on and restarts
// from the beginning; tapping again toggles mute.
export default function AdityaPlayer({ src, poster, labels }: { src: string; poster: string; labels: { watch: string; unmute: string; mute: string } }) {
  const v = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);
  const heard = useRef(false);

  useEffect(() => {
    const el = v.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = v.current!;
    if (!heard.current) { heard.current = true; el.currentTime = 0; el.muted = false; setMuted(false); el.play().catch(() => {}); return; }
    el.muted = !el.muted; setMuted(el.muted);
  };

  return (
    <div className="relative mx-auto w-[min(70vw,320px)]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2.2rem] border-[7px] border-black bg-black ring-1 ring-ivory/15">
        <div className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
        <video ref={v} src={src} poster={poster} muted loop playsInline autoPlay preload="auto" onPlaying={() => setReady(true)} className="h-full w-full object-cover" />
        {!ready && <Image src={poster} alt="" fill sizes="340px" className="pointer-events-none object-cover" />}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
        <button onClick={toggle} aria-label={muted ? labels.unmute : labels.mute} className="absolute inset-0 z-10 flex items-end justify-center pb-5">
          <span className="flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-[12px] font-medium text-ivory backdrop-blur-md transition hover:bg-saffron">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />{muted ? <path d="m16 9 5 6m0-6-5 6" /> : <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 6a9 9 0 0 1 0 12" /></>}</svg>
            {muted ? labels.unmute : labels.mute}
          </span>
        </button>
      </div>
    </div>
  );
}
