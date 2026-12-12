import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import type { Dict } from "@/i18n";

const photos = ["/people/ramkumar.png", "/people/sadanand.png"];

export default function LeadershipSection({ d }: { d: Dict }) {
  const l = d.leadership;
  return (
    <div className="bg-ivory text-ink">
      <SectionHead id="leadership" eyebrow={d.nav.leadership} title={l.title} lead={l.lead} />
      {l.people.map((p, i) => (
        <div key={i} className="mx-auto grid max-w-[1400px] items-start gap-6 px-5 py-8 md:px-8 md:py-16 lg:grid-cols-2 lg:gap-20">
          <Reveal className={i % 2 ? "lg:order-2" : ""}>
            <div className="relative lg:sticky lg:top-40">
              <div className="relative aspect-[1024/857] overflow-hidden rounded-sm bg-ink ring-1 ring-ink/10">
                <Image src={photos[i]} alt={p.name} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal><p className="text-[11px] uppercase tracking-[0.3em] text-saffron-deep">{String(i + 1).padStart(2, "0")} · {p.role}</p></Reveal>
            <Reveal delay={0.08}><h3 className="font-display mt-3 text-[2.2rem] leading-[1.15] md:text-6xl">{p.name}</h3></Reveal>
            <Reveal delay={0.14}>
              <dl className="mt-6 grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-3 md:mt-8">
                {([[l.profile.region, p.region], [l.profile.education, p.education], [l.profile.contested, p.contested]] as const).map(([k, v]) => (
                  <div key={k} className="bg-white/80 px-4 py-3 md:p-5"><dt className="text-[10.5px] uppercase tracking-[0.2em] text-clay">{k}</dt><dd className="mt-1 text-[14px] font-medium leading-snug md:mt-2 md:text-sm">{v}</dd></div>
                ))}
              </dl>
            </Reveal>
            <div className="mt-6 space-y-4 md:mt-9 md:space-y-5">
              {p.bio.map((b, k) => <Reveal key={k} delay={0.1 + k * 0.06} y={16}><p className={k === 0 ? "font-display text-[1.35rem] leading-[1.4] md:text-2xl" : "text-[15px] leading-relaxed text-clay md:text-lg"}>{b}</p></Reveal>)}
            </div>
          </div>
        </div>
      ))}
      <p className="mx-auto max-w-[1400px] px-5 pb-10 text-sm text-clay md:px-8 md:pb-16">{l.more}</p>
    </div>
  );
}
