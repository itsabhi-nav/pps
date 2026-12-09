import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/organisation", d.organisation.title, d.organisation.lead);
}

export default async function Organisation({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const o = d.organisation;
  return (
    <>
      <PageHero eyebrow={d.nav.organisation} title={o.title} lead={o.lead} />
      <section className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1100px] px-5 py-14 md:px-8 md:py-32">
          <div className="flex flex-col items-center">
            {o.levels.map((l, i) => (
              <Reveal key={i} delay={i * 0.08} className="flex w-full flex-col items-center" style={{ maxWidth: `${100 - (o.levels.length - 1 - i) * 0}%` }}>
                {i > 0 && <span className="h-10 w-px bg-gradient-to-b from-saffron/0 to-saffron" />}
                <div className="group w-full rounded-md bg-ink p-7 text-ivory transition duration-500 hover:-translate-y-1 hover: md:p-9"
                  style={{ width: `${100 - i * 9}%` }}>
                  <div className="flex items-center gap-5">
                    <span className="font-display text-4xl text-gradient-gold md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
                    <div><h2 className="font-display text-2xl md:text-3xl">{l.t}</h2><p className="mt-1 text-sm text-ivory/60">{l.d}</p></div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-28">
          <Reveal><Eyebrow>{o.wingsTitle}</Eyebrow></Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {o.wings.map((w, i) => <Reveal key={w} delay={i * 0.05} y={12}><span className="font-display block rounded-sm border border-saffron/40 bg-white/70 px-6 py-3 text-xl">{w}</span></Reveal>)}
          </div>
          <p className="mt-10 text-sm text-clay">{o.note}</p>
        </div>
      </section>
    </>
  );
}
