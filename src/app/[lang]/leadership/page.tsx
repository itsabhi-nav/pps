import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/leadership", d.leadership.title, d.leadership.lead);
}

const photos = ["/people/ramkumar.png", "/people/sadanand.png"];

export default async function Leadership({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const l = d.leadership;
  return (
    <>
      <PageHero eyebrow={d.nav.leadership} title={l.title} lead={l.lead} />
      <div className="bg-ivory text-ink">
        {l.people.map((p, i) => (
          <section key={i} className="mx-auto grid max-w-[1400px] items-start gap-12 px-5 py-14 md:px-8 md:py-28 lg:grid-cols-2 lg:gap-24">
            <Reveal className={i % 2 ? "lg:order-2" : ""}>
              <div className="relative lg:sticky lg:top-28">
                <div className="relative aspect-[1024/857] overflow-hidden rounded-md bg-ink ring-1 ring-ink/10">
                  <Image src={photos[i]} alt={p.name} fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal><p className="text-xs uppercase tracking-[0.3em] text-saffron-deep">{String(i + 1).padStart(2, "0")} · {p.role}</p></Reveal>
              <Reveal delay={0.08}><h2 className="font-display mt-4 text-5xl leading-[1.15] md:text-7xl">{p.name}</h2></Reveal>
              <Reveal delay={0.16}>
                <dl className="mt-10 grid gap-px overflow-hidden rounded-md border border-ink/10 bg-ink/10 sm:grid-cols-3">
                  {([[l.profile.region, p.region], [l.profile.education, p.education], [l.profile.contested, p.contested]] as const).map(([k, v]) => (
                    <div key={k} className="bg-white/70 p-5"><dt className="text-[11px] uppercase tracking-[0.2em] text-clay">{k}</dt><dd className="mt-2 text-sm font-medium leading-snug">{v}</dd></div>
                  ))}
                </dl>
              </Reveal>
              <div className="mt-10 space-y-5">
                {p.bio.map((b, k) => <Reveal key={k} delay={0.1 + k * 0.06} y={16}><p className={k === 0 ? "font-display text-2xl leading-[1.4]" : "text-lg leading-relaxed text-clay"}>{b}</p></Reveal>)}
              </div>
            </div>
          </section>
        ))}
        <p className="mx-auto max-w-[1400px] px-5 pb-14 text-sm text-clay md:px-8">{l.more}</p>
      </div>
    </>
  );
}
