"use client";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Stat from "./Stat";
import FireCanvas from "./FireCanvas";
import Magnetic from "./Magnetic";
import { useReady } from "@/lib/ready";
import type { Dict } from "@/i18n";
import type { Lang } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ lang, d }: { lang: Lang; d: Dict }) {
  const ref = useRef<HTMLElement>(null);
  const ready = useReady();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 }), sy = useSpring(my, { stiffness: 50, damping: 20 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const medY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const medScale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const px = useTransform(sx, (v) => v * 18), py = useTransform(sy, (v) => v * 12);
  const h = d.home.hero;
  const fade = (delay: number, y = 14) => ({ initial: { opacity: 0, y }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { delay, duration: 0.9, ease } });

  return (
    <section ref={ref} className="relative overflow-hidden bg-ink"
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5); }}>
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_80%_40%,rgba(242,106,27,.14),transparent_70%)]" />
      <FireCanvas className="absolute inset-x-0 bottom-0 h-[74%] w-full md:h-[72%]" intensity={1.2} />
      {/* phones: warm ember glow rising from the bottom so the flames read as light, not just shapes */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-[radial-gradient(90%_100%_at_50%_100%,rgba(242,106,27,.26),rgba(199,80,15,.1)_55%,transparent_80%)] md:hidden" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-5 pt-28 pb-24 md:px-8 md:pt-40 md:pb-20 lg:min-h-[calc(100svh-210px)] lg:grid-cols-12 lg:pb-16">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.p {...fade(0.1, 0)} className="mb-5 text-[11.5px] font-medium tracking-[0.04em] text-gold md:mb-7 md:text-[11px] md:uppercase md:tracking-[0.26em]">{h.eyebrow}</motion.p>
          <h1 className="font-display">
            <Line ready={ready} delay={0.15} className="text-[clamp(3.4rem,9.6vw,8.6rem)] text-ivory">{h.line1}</Line>
            <Line ready={ready} delay={0.3} className="text-[clamp(2.2rem,5.2vw,4.7rem)] text-saffron">{h.line2}</Line>
          </h1>
          <motion.p {...fade(0.8, 0)} className="keep-tracking mt-5 text-[11px] font-medium uppercase tracking-[0.28em] text-ivory/85 md:mt-8 md:text-sm">{d.brand.taglineRoman}</motion.p>
          <motion.p {...fade(0.9)} className="mt-4 line-clamp-3 max-w-xl text-[14px] leading-[1.65] text-ivory/70 md:mt-7 md:line-clamp-none md:text-lg">{h.sub}</motion.p>
          <motion.div {...fade(1)} className="mt-6 flex items-stretch gap-2 md:mt-10 md:gap-3">
            <Magnetic className="flex-1 md:flex-none"><Link href={`/${lang}/join`} className="group flex h-full items-center justify-center gap-1.5 whitespace-nowrap rounded-sm bg-saffron px-3 py-2.5 text-[12.5px] md:inline-flex md:gap-3 md:px-8 md:py-4 md:text-[13px] font-medium text-white transition-colors hover:bg-saffron-deep">{d.cta.join}<span className="hidden transition-transform group-hover:translate-x-1 sm:inline">→</span></Link></Magnetic>
            <Magnetic className="flex-1 md:flex-none"><Link href={`/${lang}/agenda`} className="flex h-full items-center justify-center whitespace-nowrap rounded-sm border border-ivory/30 bg-ink/40 px-3 py-2.5 text-center text-[12.5px] md:inline-block md:px-8 md:py-4 md:text-[13px] text-ivory backdrop-blur-sm transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"><span className="md:hidden">{d.nav.agenda}</span><span className="hidden md:inline">{d.cta.agenda}</span></Link></Magnetic>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: medY, scale: medScale }} className="relative mx-auto w-full max-w-[250px] sm:max-w-[390px] lg:col-span-5 lg:max-w-[470px]">
          <motion.div style={{ x: px, y: py }} initial={{ opacity: 0, scale: 0.9, rotate: -12 }} animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}} transition={{ duration: 1.6, ease }} className="relative aspect-square">
            <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(closest-side,rgba(242,106,27,.3),transparent)]" />
            <Image src="/brand/seal.png" alt={d.brand.name} fill priority sizes="(min-width:1024px) 470px, 90vw" className="object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,.6)]" />
          </motion.div>
        </motion.div>
      </div>

      <div className="relative border-t border-gold/25 bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {d.home.stats.map((s, i) => <Stat key={s.l} n={s.n} label={s.l} i={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ children, delay, className, ready }: { children: React.ReactNode; delay: number; className: string; ready: boolean }) {
  return (
    <span className="-mt-[0.16em] block overflow-hidden pb-[0.1em] pt-[0.3em]">
      <motion.span className={`block leading-[1.12] ${className}`} initial={{ y: "115%" }} animate={ready ? { y: 0 } : {}} transition={{ delay, duration: 1.1, ease }}>{children}</motion.span>
    </span>
  );
}
