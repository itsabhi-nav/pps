import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import SectionNav from "@/components/SectionNav";
import LeadershipSection from "@/sections/LeadershipSection";
import OrganisationSection from "@/sections/OrganisationSection";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.about.title, description: d.about.lead, path: "about", brand: d.brand.name });
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const a = d.about;
  const rows: [string, string][] = [
    [a.info.name, d.brand.name], [a.info.short, d.brand.short], [a.info.tagline, d.brand.tagline],
    [a.info.reg, site.registrationNo], [a.info.site, new URL(siteUrl).host], [a.info.hq, d.contact.officeAddr.hq],
  ];
  return (
    <>
      <PageHero eyebrow={d.brand.short} title={a.title} lead={a.lead} />
      <SectionNav items={[{ id: "story", label: d.nav.about }, { id: "leadership", label: d.nav.leadership }, { id: "organisation", label: d.nav.organisation }]} />

      {/* STORY + FACTS */}
      <section id="story" className="scroll-mt-28 bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 md:px-8 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <Reveal><p className="font-display text-[1.75rem] leading-[1.3] md:text-5xl md:leading-[1.25]">{a.story[0]}</p></Reveal>
            <div className="mt-6 space-y-5 border-l-2 border-saffron pl-5 md:mt-10 md:pl-8">
              {a.story.slice(1).map((s, i) => (
                <Reveal key={i} delay={0.06 * (i + 1)}><p className="text-[15px] leading-relaxed text-clay md:text-lg">{s}</p></Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.1}>
            <dl className="overflow-hidden rounded-sm bg-ink text-ivory lg:sticky lg:top-28">
              <div className="flex items-center gap-3 border-b border-ivory/10 px-5 py-4 md:px-7">
                <span className="h-px w-6 bg-saffron" />
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{a.infoTitle}</p>
              </div>
              {rows.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_1fr] gap-3 border-b border-ivory/10 px-5 py-3.5 last:border-0 md:grid-cols-[150px_1fr] md:px-7 md:py-4">
                  <dt className="text-[12px] text-ivory/50 md:text-[13px]">{k}</dt>
                  <dd className="text-[14px] leading-snug md:text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="relative overflow-hidden bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-24">
          <Reveal><Eyebrow light>{a.timeline.title}</Eyebrow></Reveal>
          <ol className="relative mt-6 md:mt-12 md:grid md:grid-cols-5 md:gap-6 md:border-t md:border-gold/25 md:pt-10">
            <span aria-hidden className="absolute bottom-2 left-[4.25rem] top-2 w-px bg-gradient-to-b from-saffron via-gold/30 to-transparent md:hidden" />
            {a.timeline.items.map((it, i) => (
              <Reveal key={it.y} delay={i * 0.06} className="relative grid grid-cols-[3.5rem_1fr] items-start gap-x-6 pb-7 last:pb-0 md:block md:pb-0">
                <span className="absolute left-[4.25rem] top-[0.62rem] h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-saffron ring-4 ring-ink md:-top-[46px] md:left-0 md:translate-x-0 md:rounded-sm md:ring-0" />
                <p className="font-display text-[1.35rem] leading-tight text-gradient-fire md:text-5xl">{it.y}</p>
                <p className="text-[15px] leading-snug text-ivory/80 md:mt-3 md:text-[15px] md:leading-relaxed md:text-ivory/75">{it.t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <LeadershipSection d={d} />

      {/* MESSAGE */}
      <section className="relative overflow-hidden bg-maroon text-ivory">
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 px-5 py-12 md:px-8 md:py-24 lg:grid-cols-[480px_1fr] lg:gap-16">
          <Reveal>
            <div className="relative mx-auto aspect-[1024/857] w-full overflow-hidden rounded-sm ring-1 ring-gold/30">
              <Image src="/people/ramkumar.png" alt={a.messageBy} fill sizes="(min-width:1024px) 480px, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <Reveal><Eyebrow light>{a.messageTitle}</Eyebrow></Reveal>
            <div className="space-y-4 md:space-y-6">
              {a.message.map((m, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className={i === 0 ? "font-display text-[1.35rem] leading-[1.5] text-gold-soft md:text-3xl" : "text-[15px] leading-relaxed text-ivory/75 md:text-lg"}>{i === 0 && "“"}{m}{i === a.message.length - 1 && "”"}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <div className="mt-7 flex items-center gap-4 border-t border-ivory/10 pt-5 md:mt-10">
                <span className="h-px w-8 bg-saffron" />
                <div><p className="font-display text-xl md:text-2xl">{a.messageBy}</p><p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-saffron">{a.messageRole}</p></div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <OrganisationSection d={d} />
    </>
  );
}
