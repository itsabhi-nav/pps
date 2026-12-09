"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";

const imgs = ["/photos/aarti.jpg", "/photos/redfort.jpg", "/gallery/prog_e.jpg", "/gallery/jai-jawan-kisan.png", "/gallery/prog_A.jpg"];
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function AgendaScroller({ items, eyebrow, title, sub, hint, all, href }: { items: { t: string; d: string }[]; eyebrow: string; title: string; sub: string; hint: string; all: string; href: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 25, mass: 0.4 });
  const x = useTransform(p, (v) => `calc(${-v * 100}% + ${v * 100}vw)`);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const n = items.length;
  const counter = useTransform(p, (v) => String(Math.min(n, Math.floor(v * n) + 1)).padStart(2, "0"));

  return (
    <div ref={ref} className="relative h-[calc(var(--n)*24vh)] bg-ink md:h-[calc(var(--n)*38vh)]" style={{ "--n": n } as React.CSSProperties}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-end justify-between gap-6 px-5 pt-24 md:px-8 md:pt-28">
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

        <motion.div style={{ x }} className="relative z-10 mt-6 flex w-max flex-1 items-center gap-5 pl-5 pr-5 md:pr-10 md:mt-10 md:gap-7 md:pl-[max(2rem,calc((100vw-1400px)/2+2rem))]">
          {items.map((it, i) => (
            <article key={i} onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }} className="group relative flex h-[58vh] max-h-[480px] w-[78vw] shrink-0 flex-col justify-between overflow-hidden border border-ivory/12 bg-ember p-6 md:w-[400px] md:p-8">
              <Image src={imgs[i % imgs.length]} alt="" fill sizes="400px" className="object-cover opacity-30 grayscale transition-all duration-[900ms] ease-out group-hover:scale-110 group-hover:opacity-70 group-hover:grayscale-0" />
              <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20 transition-opacity duration-500 group-hover:from-ink/95" />
              <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(320px circle at var(--mx) var(--my), rgba(242,106,27,.28), transparent 65%)" }} />
              <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron transition-transform duration-700 group-hover:scale-x-100" />
              <div className="relative flex items-start justify-between">
                <span className="text-outline font-display text-[5.5rem] leading-[0.9] md:text-[7rem]">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-2 flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-all duration-500 group-hover:-rotate-45 group-hover:border-saffron group-hover:bg-saffron">→</span>
              </div>
              <div className="relative">
                <h3 className="font-display text-2xl leading-[1.3] text-ivory md:text-[1.9rem]">{it.t}</h3>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ivory/70 md:text-[15px]">{it.d}</p>
              </div>
            </article>
          ))}
          <Link href={href} className="flex h-[58vh] max-h-[480px] w-[70vw] shrink-0 items-center justify-center bg-saffron p-8 text-center font-display text-3xl text-white transition-colors hover:bg-saffron-deep md:w-[360px] md:text-4xl">
            {all} →
          </Link>
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pb-8 md:px-8">
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] text-ivory/40">
            <span>{hint}</span>
            <div className="h-px flex-1 bg-ivory/15"><motion.div style={{ width: bar }} className="h-px bg-saffron" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
