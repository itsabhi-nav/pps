"use client";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import { useRef } from "react";

// Big outlined type that speeds up and leans into the scroll direction.
export default function VelocityMarquee({ text, base = 1.1 }: { text: string; base?: number }) {
  const inner = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skew = useTransform(v, [-2500, 0, 2500], [7, 0, -7]);
  useAnimationFrame((_, dt) => {
    const el = inner.current; if (!el) return;
    const half = el.scrollWidth / 2;
    const boost = 1 + Math.min(Math.abs(v.get()) / 400, 6);
    let nx = x.get() - base * boost * (dt / 16);
    if (nx <= -half) nx += half;
    x.set(nx);
  });
  const row = Array.from({ length: 8 });
  return (
    <div className="overflow-hidden bg-saffron py-2 md:py-3" aria-hidden>
      <motion.div style={{ skewX: skew }}>
        <motion.div ref={inner} style={{ x }} className="flex w-max whitespace-nowrap">
          {row.map((_, i) => (
            <span key={i} className={`font-display flex items-center text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1.6] ${i % 2 ? "text-ivory" : "text-ink"}`}>{text}<span className="mx-5 inline-block h-[0.2em] w-[0.2em] rounded-full bg-ink/40 md:mx-8" /></span>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
