"use client";
import Image from "next/image";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

// Outer box is observed (a clipped element never reports as visible), inner layer wipes in.
export default function ParallaxImage({ src, className = "", sizes, delay = 0 }: { src: string; className?: string; sizes: string; cursor?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-9%", "9%"]);
  return (
    <div ref={ref} className={`group relative overflow-hidden bg-ember ${className}`}>
      <motion.div className="absolute inset-0" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={seen ? { clipPath: "inset(0 0 0% 0)" } : {}} transition={{ duration: 1.1, delay, ease: [0.76, 0, 0.24, 1] }}>
        <motion.div style={{ y, scale: 1.2 }} className="absolute inset-0">
          <Image src={src} alt="" fill sizes={sizes} className="object-cover saturate-[.9] transition duration-700 group-hover:saturate-100" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
      </motion.div>
    </div>
  );
}
