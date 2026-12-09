import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Mandala from "@/components/Mandala";
import { Eyebrow } from "@/components/ui";
import { load } from "@/lib/page";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/about", d.about.title, d.about.lead);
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

      <section className="bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:px-8 md:py-32 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-8">
            {a.story.map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={i === 0 ? "font-display text-3xl leading-[1.35] md:text-5xl" : "text-lg leading-relaxed text-clay md:text-xl"}>{s}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <dl className="overflow-hidden rounded-md border border-ink/10 bg-white/60">
              <p className="border-b border-ink/10 px-7 py-5 text-xs uppercase tracking-[0.3em] text-saffron-deep">{a.infoTitle}</p>
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-ink/10 px-7 py-4 last:border-0 sm:grid-cols-[170px_1fr]">
                  <dt className="text-sm text-clay">{k}</dt><dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <Reveal><Eyebrow light>{a.timeline.title}</Eyebrow></Reveal>
          <ol className="relative mt-10 border-l border-gold/25 pl-8 md:mt-14 md:grid md:grid-cols-5 md:gap-6 md:border-l-0 md:border-t md:pl-0 md:pt-10">
            {a.timeline.items.map((it, i) => (
              <Reveal key={it.y} delay={i * 0.06} className="relative pb-9 last:pb-0 md:pb-0">
                <span className="absolute -left-[39px] top-3 h-3 w-3 rounded-sm bg-saffron md:-top-[46px] md:left-0" />
                <p className="font-display text-5xl text-gradient-fire md:text-6xl">{it.y}</p>
                <p className="mt-2 max-w-xl text-base text-ivory/75 md:text-[15px] md:leading-relaxed">{it.t}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon text-ivory">
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-14 md:px-8 md:py-32 lg:grid-cols-[520px_1fr]">
          <Reveal>
            <div className="relative mx-auto aspect-[1024/857] w-full overflow-hidden rounded-md ring-1 ring-gold/30">
              <Image src="/people/ramkumar.png" alt={a.messageBy} fill sizes="520px" className="object-cover" />
            </div>
          </Reveal>
          <div>
            <Reveal><div className="flex flex-wrap items-center gap-3"><Eyebrow light>{a.messageTitle}</Eyebrow>
              <span className="mb-5 rounded-sm border border-gold/40 px-3 py-1 text-[10px] uppercase tracking-widest text-gold-soft">{a.messageDraft}</span></div></Reveal>
            <div className="space-y-6">
              {a.message.map((m, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className={i === 0 ? "font-display text-2xl leading-[1.5] text-gold-soft md:text-4xl" : "text-lg leading-relaxed text-ivory/75"}>{i === 0 && "“"}{m}{i === a.message.length - 1 && "”"}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}><p className="mt-10 font-display text-2xl">{a.messageBy}</p><p className="text-sm uppercase tracking-[0.25em] text-saffron">{a.messageRole}</p></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
