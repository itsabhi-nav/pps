"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// 5 placeholder clips repeated across the 20 points; swap the files in /public/agenda when final.
const VIDEOS = 5;
const vsrc = (i: number) => `/agenda/v${(i % VIDEOS) + 1}.mp4`;

type Item = { t: string; d: string };

// All clips run on one shared clock that starts when the page loads, each with its own offset. A card that
// comes into range (about two screens away) fetches its file, jumps to "where it would be by now" and plays,
// so when you scroll to it the clip is already mid-way, never restarting from 0:00. Cards far from view pause
// to spare the device, and re-sync the moment they are near again.
const T0 = Date.now();
const clock = (v: HTMLVideoElement, offset: number) => {
  if (!v.duration || !isFinite(v.duration)) return;
  try { v.currentTime = ((Date.now() - T0) / 1000 + offset) % v.duration; } catch { /* not seekable yet */ }
};

function CardVideo({ src, paused, halt = false, muted = true, active = false, onLeave, offset = 0 }: { src: string; paused: boolean; halt?: boolean; muted?: boolean; active?: boolean; onLeave?: () => void; offset?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);   // within ~2 screens: keep it playing
  const [loaded, setLoaded] = useState(false); // has ever been near: file attached
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);       // actually on screen
  useEffect(() => {
    const el = box.current; if (!el) return;
    const far = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting) setLoaded(true); }, { rootMargin: "0px 1400px 0px 1400px" });
    const vis = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.25 });
    far.observe(el); vis.observe(el);
    return () => { far.disconnect(); vis.disconnect(); };
  }, []);
  // coming into range (or metadata arriving): jump to the shared-clock position
  useEffect(() => { const v = vid.current; if (v && near && ready) clock(v, offset); }, [near, ready, offset]);
  useEffect(() => {
    const v = vid.current; if (!v || !ready) return;
    if (near && !paused && !halt) v.play().catch(() => {}); else v.pause();
  }, [near, ready, paused, halt]);
  useEffect(() => { const v = vid.current; if (v) v.muted = muted; }, [muted, loaded]);
  // a card that is playing with sound stops when it is swiped off screen
  useEffect(() => { if (active && !on && near) onLeave?.(); }, [active, on, near, onLeave]);
  return (
    <div ref={box} className="absolute inset-0">
      {loaded && <video ref={vid} src={src} muted loop playsInline preload="auto" onLoadedMetadata={() => setReady(true)} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110" />}
    </div>
  );
}

function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia("(min-width: 768px)"); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );
}

type Pinned = { items: Item[]; eyebrow: string; title: string; sub: string; hint: string; all: string; href: string; card: (it: Item, i: number) => React.ReactNode; paused: boolean };
function DesktopPinned({ items, eyebrow, title, sub, hint, all, href, card }: Pinned) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const x = useTransform(p, (v) => `calc(${-v * 100}% + ${v * 100}vw)`);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const n = items.length;
  const counter = useTransform(p, (v) => String(Math.min(n, Math.floor(v * n) + 1)).padStart(2, "0"));
  return (
    <div ref={ref} className="relative h-[calc(var(--n)*30vh)] bg-ink" style={{ "--n": n } as React.CSSProperties}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-1/3 h-[60vmin] w-[60vmin] rounded-full bg-[radial-gradient(closest-side,rgba(242,106,27,.16),transparent)]" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 pt-20 md:px-8 md:pt-24">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
            <h2 className="font-display text-4xl leading-[1.2] text-ivory md:text-6xl">{title}</h2>
            <p className="mt-4 hidden max-w-xl text-ivory/60 md:block">{sub}</p>
          </div>
          <div className="hidden text-right md:block">
            <div className="font-display text-7xl leading-[1.1] text-gradient-gold tabular-nums"><motion.span>{counter}</motion.span></div>
            <div className="mt-1 text-xs tracking-[0.3em] text-ivory/40">/ {n}</div>
          </div>
        </div>

        <motion.div style={{ x }} className="relative z-10 mt-5 flex w-max flex-1 items-center gap-4 pl-5 pr-5 md:mt-6 md:gap-6 md:pl-[max(2rem,calc((100vw-1400px)/2+2rem))] md:pr-10">
          {items.map((it, i) => card(it, i))}
          <Link href={href} className="flex h-[62vh] max-h-[560px] w-[60vw] shrink-0 items-center justify-center rounded-sm bg-saffron p-8 text-center font-display text-3xl text-white transition-colors hover:bg-saffron-deep md:w-[320px] md:text-4xl">
            {all} →
          </Link>
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-6 md:px-8">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ivory/40">
            <span>{hint}</span>
            <div className="h-px flex-1 bg-ivory/15"><motion.div style={{ width: bar }} className="h-px bg-saffron" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AgendaScroller({ items, eyebrow, title, sub, hint, all, href, watch = "Watch", watchSound = "Watch with sound", close = "Close", point = "Point" }: { items: Item[]; eyebrow: string; title: string; sub: string; hint: string; all: string; href: string; watch?: string; watchSound?: string; close?: string; point?: string }) {
  const n = items.length;
  const desktop = useIsDesktop();
  // a tap plays the card in place (restart + sound), on every screen size, never a popup
  const [playing, setPlaying] = useState<number | null>(null);
  const [halted, setHalted] = useState(false);
  const [mute, setMute] = useState(false);
  const stop = useCallback(() => { setPlaying(null); setHalted(false); }, []);
  const tapInline = (e: React.MouseEvent<HTMLElement>, i: number) => {
    if (playing === i) { setHalted((h) => !h); return; }
    const v = e.currentTarget.querySelector("video");
    if (v) { v.currentTime = 0; v.muted = false; v.play().catch(() => {}); } // inside the tap, so sound is allowed
    setPlaying(i); setHalted(false); setMute(false);
  };

  const card = (it: Item, i: number, w: string) => {
    const on = playing === i; // every screen size plays in place, no popup
    return (
            <article key={i} role="button" tabIndex={0} aria-label={`${watch}: ${it.t}`} onClick={(e) => tapInline(e, i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.currentTarget.click(); } }}
              onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}
              className={`group relative flex h-[62vh] max-h-[560px] ${w} shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-sm border border-ivory/15 bg-ember p-5 outline-none transition-[border-color,transform] duration-500 hover:-translate-y-1.5 hover:border-saffron/70 focus-visible:border-saffron md:p-6`}>
              <CardVideo src={vsrc(i)} offset={i * 2.3} paused={false} halt={on && halted} muted={!on || mute} active={on} onLeave={stop} />
              <span className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-500 group-hover:from-ink/90 ${on ? "from-ink/80 via-transparent to-ink/30" : "from-ink via-ink/55 to-ink/25"}`} />
              <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(300px circle at var(--mx) var(--my), rgba(242,106,27,.28), transparent 65%)" }} />
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron transition-transform duration-700 group-hover:scale-x-100" />
              <div className="relative flex items-start justify-between">
                <span className={`text-outline font-display leading-[0.9] drop-shadow-[0_2px_12px_rgba(0,0,0,.6)] transition-all duration-500 ${on ? "text-[2.6rem] md:text-[3.2rem]" : "text-[4.6rem] md:text-[5.6rem]"}`}>{String(i + 1).padStart(2, "0")}</span>
                {on && (
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    <button type="button" aria-label={mute ? "Sound on" : "Mute"} onClick={() => { setMute((m) => !m); }} className="grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-ivory backdrop-blur active:bg-saffron">
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />{mute ? <path d="m16 9 5 6m0-6-5 6" /> : <><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 6a9 9 0 0 1 0 12" /></>}</svg>
                    </button>
                    <button type="button" aria-label={close} onClick={stop} className="grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-xl leading-none text-ivory backdrop-blur active:bg-saffron">×</button>
                  </div>
                )}
              </div>
              {/* unmistakable play affordance, centred over the clip */}
              {on && halted && <div className="pointer-events-none absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-ink/60 text-xl text-white backdrop-blur"><span className="ml-1">▶</span></span></div>}
              <div className={`pointer-events-none absolute inset-x-0 top-[34%] flex -translate-y-1/2 flex-col items-center gap-3 transition-opacity duration-300 ${on ? "opacity-0" : ""}`}>
                <span className="relative grid h-16 w-16 place-items-center rounded-full bg-saffron text-xl text-white shadow-[0_8px_30px_rgba(242,106,27,.55)] transition-transform duration-500 group-hover:scale-110 md:h-[72px] md:w-[72px]">
                  <span className="absolute inset-0 rounded-full border border-saffron" style={{ animation: "play-ping 2.2s cubic-bezier(0,0,.2,1) infinite" }} />
                  <span className="ml-1">▶</span>
                </span>
                <span className="rounded-full bg-ink/65 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-ivory backdrop-blur-sm">{watchSound}</span>
              </div>
              <div className="relative">
                <h3 className={`font-display leading-[1.3] text-ivory drop-shadow-[0_2px_10px_rgba(0,0,0,.7)] transition-all duration-500 ${on ? "text-[1.1rem] md:text-[1.2rem]" : "text-[1.45rem] md:text-[1.6rem]"}`}>{it.t}</h3>
                <p className={`mt-2 line-clamp-3 text-[13px] leading-relaxed text-ivory/75 transition-all duration-500 md:text-sm ${on ? "hidden" : ""}`}>{it.d}</p>
              </div>
            </article>
    );
  };

  return (
    <>
    {/* Phones: plain swipe carousel. No pinned scroll-jacking, no dead space. Only the layout in use is mounted. */}
    {!desktop && (
    <section className="bg-ink py-14">
      <div className="px-5">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        <h2 className="font-display text-[2.4rem] leading-[1.2] text-ivory">{title}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory/60">{sub}</p>
      </div>
      <div className="hide-scrollbar mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-pl-5 px-5 pb-2">
        {items.map((it, i) => <div key={i} className="snap-start">{card(it, i, "w-[76vw] max-w-[320px]")}</div>)}
        <Link href={href} className="flex h-[62vh] max-h-[560px] w-[60vw] max-w-[260px] shrink-0 snap-start items-center justify-center rounded-sm bg-saffron p-8 text-center font-display text-3xl text-white">{all} →</Link>
      </div>
      <p className="mt-4 px-5 text-[10px] uppercase tracking-[0.3em] text-ivory/40">← {hint} →</p>
    </section>
    )}
    {desktop && <DesktopPinned items={items} eyebrow={eyebrow} title={title} sub={sub} hint={hint} all={all} href={href} card={(it, i) => card(it, i, "w-[320px]")} paused={false} />}
    </>
  );
}
