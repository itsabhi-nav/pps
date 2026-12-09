import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Mandala from "@/components/Mandala";
import { Eyebrow } from "@/components/ui";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/ideology", d.ideology.title, d.ideology.lead);
}

export default async function Ideology({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const i = d.ideology;
  return (
    <>
      <PageHero eyebrow={d.nav.ideology} title={i.title} lead={i.lead} />
      <section className="bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 py-14 md:px-8 md:py-32 lg:grid-cols-3">
          {i.pillars.map((p, k) => (
            <Reveal key={k} delay={k * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-md bg-ink p-6 text-ivory md:p-10">
                <span className="text-xs tracking-[0.3em] text-gold">0{k + 1}</span>
                <h2 className="font-display mt-10 text-4xl leading-[1.15] text-gradient-fire md:text-5xl">{p.t}</h2>
                <p className="relative mt-5 leading-relaxed text-ivory/70">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-parchment text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 md:px-8 md:py-32 lg:grid-cols-2">
          <div>
            <Reveal><Eyebrow>{i.areasTitle}</Eyebrow></Reveal>
            <ul className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {i.areas.map((a, k) => (
                <Reveal key={k} delay={k * 0.03} y={14}><li className="flex gap-5 py-4"><span className="w-7 text-sm text-saffron-deep">{String(k + 1).padStart(2, "0")}</span><span className="font-display text-xl md:text-2xl">{a}</span></li></Reveal>
              ))}
            </ul>
          </div>
          <div>
            <Reveal><Eyebrow>{i.goalsTitle}</Eyebrow></Reveal>
            <ul className="mt-6 space-y-3">
              {i.goals.map((g, k) => (
                <Reveal key={k} delay={k * 0.03} y={14}><li className="flex gap-4 rounded-md bg-white/70 p-4 text-[15px] leading-relaxed md:p-5"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-saffron" />{g}</li></Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <Reveal><Eyebrow light>{i.idolsTitle}</Eyebrow></Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            {d.home.idols.map((n, k) => (
              <Reveal key={n} delay={k * 0.04} y={14}><span className="font-display block rounded-sm border border-gold/30 bg-ink/40 px-6 py-3 text-xl text-gold-soft transition hover:border-saffron hover:bg-saffron hover:text-white md:text-2xl">{n}</span></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
