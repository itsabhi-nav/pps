import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { Eyebrow } from "@/components/ui";
import type { Dict } from "@/i18n";

export default function OrganisationSection({ d }: { d: Dict }) {
  const o = d.organisation;
  return (
    <>
      <div className="bg-ivory text-ink"><SectionHead id="organisation" eyebrow={d.nav.organisation} title={o.title} lead={o.lead} /></div>
      <section className="bg-ivory text-ink">
        <div className="mx-auto max-w-[900px] px-5 py-8 md:px-8 md:py-14">
          {/* one unbroken chain: a rail with a node per level, cards stepping from national down to the village */}
          <ol className="relative">
            <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-saffron via-saffron/40 to-saffron/10 md:left-[27px]" />
            {o.levels.map((l, i) => (
              <Reveal key={i} delay={i * 0.06} className="relative flex gap-4 pb-4 last:pb-0 md:gap-7 md:pb-6">
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink font-display text-[15px] text-gold-soft ring-[5px] ring-ivory md:h-14 md:w-14 md:text-xl">{String(i + 1).padStart(2, "0")}</span>
                <div className="group flex-1 rounded-sm border border-ink/10 bg-white/70 p-4 transition duration-500 hover:border-saffron/60 hover:bg-white md:p-7">
                  <h2 className="font-display text-[1.25rem] leading-snug md:text-3xl">{l.t}</h2>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-clay md:mt-2 md:text-base">{l.d}</p>
                  <span className="mt-3 block h-[2px] bg-saffron/70 transition-all duration-500 group-hover:w-24 md:mt-4" style={{ width: `${Math.max(20, 70 - i * 12)}px` }} />
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-[900px] px-5 py-12 md:px-8 md:py-20">
          <Reveal><Eyebrow>{o.wingsTitle}</Eyebrow></Reveal>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
            {o.wings.map((w, i) => (
              <Reveal key={w} delay={i * 0.04} y={10}>
                <span className="font-display flex h-full items-center gap-2 rounded-sm border border-saffron/35 bg-white/70 px-3 py-2.5 text-[15px] leading-snug sm:px-5 sm:py-3 sm:text-lg"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-saffron" />{w}</span>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-[13px] leading-relaxed text-clay md:mt-10 md:text-sm">{o.note}</p>
        </div>
      </section>
    </>
  );
}
