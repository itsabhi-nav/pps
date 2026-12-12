import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import IdolMarquee from "@/components/IdolMarquee";
import { Eyebrow } from "@/components/ui";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";
import SectionNav from "@/components/SectionNav";
import InitiativesSection from "@/sections/InitiativesSection";
import Image from "next/image";

// Backdrops for the three pillars: temple aarti, Red Fort, public gathering.
const pillarImgs = ["/photos/aarti.jpg", "/photos/redfort.jpg", "/gallery/prog_e.jpg"];

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.ideology.title, description: d.ideology.lead, path: "ideology", brand: d.brand.name });
}

export default async function Ideology({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const i = d.ideology;
  return (
    <>
      <PageHero eyebrow={d.nav.ideology} title={i.title} lead={i.lead} />
      <SectionNav items={[{ id: "pillars", label: d.nav.ideology }, { id: "initiatives", label: d.nav.initiatives }]} />
      <section id="pillars" className="scroll-mt-28 bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 py-14 md:px-8 md:py-32 lg:grid-cols-3">
          {i.pillars.map((p, k) => (
            <Reveal key={k} delay={k * 0.1}>
              <div className="group relative isolate flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-md bg-ink p-6 text-ivory md:min-h-[460px] md:p-10">
                <Image src={pillarImgs[k]} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="-z-20 object-cover opacity-60 transition-transform duration-[1400ms] ease-out group-hover:scale-110" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron transition-transform duration-700 group-hover:scale-x-100" />
                <span className="font-display text-7xl leading-none text-outline md:text-8xl">0{k + 1}</span>
                <div>
                  <h2 className="font-display text-4xl leading-[1.15] text-gradient-fire md:text-5xl">{p.t}</h2>
                  <p className="relative mt-5 leading-relaxed text-ivory/80">{p.d}</p>
                </div>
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
                <Reveal key={k} delay={k * 0.03} y={14}><li className="flex gap-5 py-4"><span className="w-7 shrink-0 text-sm tabular-nums text-saffron-deep">{String(k + 1).padStart(2, "0")}</span><span className="font-display text-xl md:text-2xl">{a}</span></li></Reveal>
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

      <section className="relative overflow-hidden bg-maroon py-14 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal><Eyebrow light>{i.idolsTitle}</Eyebrow></Reveal>
        </div>
        <IdolMarquee names={d.home.idols} />
      </section>

      <InitiativesSection d={d} />
    </>
  );
}
