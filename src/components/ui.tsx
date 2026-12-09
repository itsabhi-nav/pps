import Link from "next/link";
import Magnetic from "./Magnetic";

export function ButtonLink({ href, children, variant = "fire", className = "" }: { href: string; children: React.ReactNode; variant?: "fire" | "ghost" | "dark"; className?: string }) {
  const base = "group inline-flex items-center gap-3 rounded-sm px-6 py-3.5 text-[13px] font-medium tracking-wide transition-colors duration-200";
  const v = {
    fire: "bg-saffron text-white hover:bg-saffron-deep",
    ghost: "border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-ink",
    dark: "bg-ink text-ivory hover:bg-saffron",
  }[variant];
  return <Magnetic><Link href={href} className={`${base} ${v} ${className}`}>{children}<span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span></Link></Magnetic>;
}

export function Section({ children, tone = "ivory", className = "", id }: { children: React.ReactNode; tone?: "ivory" | "ink" | "maroon" | "parchment"; className?: string; id?: string }) {
  const t = { ivory: "bg-ivory text-ink", parchment: "bg-parchment text-ink", ink: "bg-ink text-ivory", maroon: "bg-maroon text-ivory" }[tone];
  return <section id={id} className={`relative ${t} ${className}`}><div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-28">{children}</div></section>;
}

export function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] ${light ? "text-gold" : "text-saffron-deep"}`}>
      {children}
    </p>
  );
}
