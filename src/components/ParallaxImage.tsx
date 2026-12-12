import Image from "next/image";

// Plain framed image: loads lazily as it nears the viewport, no wipe or parallax. Subtle zoom on hover only.
export default function ParallaxImage({ src, className = "", sizes }: { src: string; className?: string; sizes: string; cursor?: string; delay?: number }) {
  return (
    <div className={`group relative overflow-hidden bg-ember ${className}`}>
      <Image src={src} alt="" fill sizes={sizes} className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
    </div>
  );
}
