import Reveal from "./Reveal";

// Heading for a part of a merged page. `id` is the anchor the sticky section nav jumps to.
export default function SectionHead({ id, eyebrow, title, lead, light = false }: { id: string; eyebrow?: string; title: string; lead?: string; light?: boolean }) {
  return (
    <div id={id} className="scroll-mt-28 mx-auto max-w-[1400px] px-5 pt-12 md:px-8 md:pt-24">
      <Reveal>
        {eyebrow && <p className={`mb-3 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] ${light ? "text-gold" : "text-saffron-deep"}`}><span className="h-px w-6 bg-saffron" />{eyebrow}</p>}
        <h2 className={`font-display text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.2] ${light ? "text-ivory" : "text-ink"}`}>{title}</h2>
        {lead && <p className={`mt-3 max-w-2xl text-[15px] leading-relaxed md:text-lg ${light ? "text-ivory/65" : "text-clay"}`}>{lead}</p>}
      </Reveal>
    </div>
  );
}
