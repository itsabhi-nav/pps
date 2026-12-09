"use client";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, Math.min(1, (i + 1.6) / n)], [0.14, 1]);
  return <motion.span style={{ opacity: o }} className="mr-[0.28em] inline-block">{w}</motion.span>;
}
// Words light up one by one as you scroll through the paragraph.
export default function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.45"] });
  const words = text.split(" ");
  return <p ref={ref} className={className}>{words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}</p>;
}
