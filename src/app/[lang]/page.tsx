import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDict } from "@/i18n";
import { isLang, site } from "@/lib/site";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import AdityaPlayer from "@/components/AdityaPlayer";
import AgendaScroller from "@/components/AgendaScroller";
import ParallaxImage from "@/components/ParallaxImage";
import PledgeList from "@/components/PledgeList";
import NameMeaning from "@/components/NameMeaning";
import VelocityMarquee from "@/components/VelocityMarquee";
import CircularText from "@/components/CircularText";
import FireCanvas from "@/components/FireCanvas";
import { ButtonLink, Eyebrow } from "@/components/ui";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = getDict(lang);
  const h = d.home;
  const L = (p: string) => `/${lang}/${p}`;

  return (
    <>
      <Hero lang={lang} d={d} />

      {/* NAME — interactive meaning */}
      <section className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-24">
          <Reveal><Eyebrow light>{h.meaning.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.06}><h2 className="font-display mb-8 max-w-4xl text-[clamp(2.2rem,5vw,4.2rem)] leading-[1.2] text-ivory md:mb-12">{h.meaning.title}</h2></Reveal>
          <NameMeaning panels={[{ n: "01", t: h.meaning.prajaTitle, x: h.meaning.prajaText }, { n: "02", t: h.meaning.samTitle, x: h.meaning.samText }]} foundation={h.meaning.foundation} pillars={h.meaning.pillars} href={L("ideology")} />
        </div>
      </section>

      {/* GROUND — temple aarti, party rally */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0 -z-10"><ParallaxImage src="/photos/aarti.jpg" sizes="100vw" className="h-full w-full" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/10" />
        <div className="absolute inset-x-0 top-0 z-10 flex h-1.5"><span className="flex-1 bg-saffron" /><span className="flex-1 bg-ivory" /><span className="flex-1 bg-[#138808]" /></div>
        <div className="mx-auto grid min-h-[64svh] md:min-h-[82svh] max-w-[1400px] items-end gap-10 px-5 py-14 md:px-8 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal><Eyebrow light>{h.ground.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.06}><h2 className="font-display max-w-3xl text-[clamp(2.6rem,6.2vw,5.6rem)] leading-[1.2] text-ivory">{h.ground.title}</h2></Reveal>
            <Reveal delay={0.12}><p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/75">{h.ground.text}</p></Reveal>
            <Reveal delay={0.18} className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={L("join")}>{d.cta.join}</ButtonLink>
              <ButtonLink href={L("contribute")} variant="ghost">{d.cta.donate}</ButtonLink>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="hidden justify-self-end lg:col-span-4 lg:block">
            <div className="relative h-56 w-56 rounded-full border border-gold/40 bg-ink/60 p-3 backdrop-blur-sm">
              <Image src="/brand/seal.png" alt={d.brand.name} fill sizes="224px" className="rounded-full object-contain p-4" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ADITYA */}
      <section className="relative bg-ember">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-14 md:px-8 md:py-32 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Reveal><Eyebrow light>{h.aditya.eyebrow}</Eyebrow></Reveal>
            <Reveal delay={0.06}><h2 className="font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[1.15] text-ivory">{h.aditya.title}</h2></Reveal>
            <Reveal delay={0.12}><p className="mt-7 max-w-md text-lg leading-relaxed text-ivory/65">{h.aditya.text}</p></Reveal>
            {site.aditya.instagram && (
              <Reveal delay={0.18}><a href={site.aditya.instagram} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex rounded-sm border border-ivory/30 px-6 py-3 text-[13px] text-ivory hover:bg-ivory hover:text-ink">{h.aditya.follow} ↗</a></Reveal>
            )}
          </div>
          <Reveal className="relative order-1 lg:order-2 lg:col-span-6" y={30}>
            <CircularText text={h.aditya.eyebrow} className="absolute -top-6 right-[6%] z-10 hidden h-32 w-32 text-gold md:block lg:right-[14%]" />
            <AdityaPlayer src={site.aditya.video} poster={site.aditya.poster} labels={{ watch: h.aditya.watch, unmute: h.aditya.unmute, mute: h.aditya.mute }} />
          </Reveal>
        </div>
      </section>

      {/* AGENDA — pinned horizontal scroll */}
      <AgendaScroller items={d.agenda} eyebrow={h.agenda.eyebrow} title={h.agenda.title} sub={h.agenda.sub} hint={h.agenda.hint} all={h.agenda.all} href={L("agenda")} />

      {/* PLEDGES */}
      <section className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <Reveal><Eyebrow>{h.pledges.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.06}><h2 className="font-display max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.2]">{h.pledges.title}</h2></Reveal>
          <Reveal delay={0.1} className="mt-8 md:mt-12"><PledgeList items={h.pledges.items} /></Reveal>
        </div>
      </section>

      {/* ON THE GROUND */}
      <section className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <Reveal><p className="text-lg text-ivory/60">{h.ground.text}</p></Reveal>
            </div>
            <Reveal><ButtonLink href={L("media")} variant="ghost">{h.ground.all}</ButtonLink></Reveal>
          </div>
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:mt-14 md:grid md:grid-cols-12 md:grid-rows-2 md:overflow-visible md:px-0 md:pb-0">
            <ParallaxImage src="/gallery/prog_e.jpg" sizes="(min-width:768px) 66vw, 100vw" cursor="◐" className="aspect-[4/5] w-[82vw] shrink-0 snap-center md:col-span-8 md:row-span-2 md:aspect-auto md:min-h-[560px] md:w-auto" />
            <ParallaxImage src="/gallery/prog_A.jpg" sizes="(min-width:768px) 33vw, 100vw" delay={0.12} className="aspect-[4/5] w-[82vw] shrink-0 snap-center md:col-span-4 md:aspect-[16/10] md:w-auto" />
            <ParallaxImage src="/gallery/jai-jawan-kisan.png" sizes="(min-width:768px) 33vw, 100vw" delay={0.24} className="aspect-[4/5] w-[82vw] shrink-0 snap-center md:col-span-4 md:aspect-[16/10] md:w-auto" />
          </div>
        </div>
      </section>

      <VelocityMarquee text={d.brand.tagline} />

      {/* LEADERS */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><Reveal><Eyebrow>{h.leaders.eyebrow}</Eyebrow></Reveal><Reveal delay={0.06}><h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.2]">{h.leaders.title}</h2></Reveal></div>
            <Reveal><ButtonLink href={L("leadership")} variant="dark">{h.leaders.all}</ButtonLink></Reveal>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {d.leadership.people.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <Link href={L("leadership")} data-cursor={d.cta.explore} className="group block bg-ink">
                  <div className="relative aspect-[1024/857] overflow-hidden">
                    <Image src={i === 0 ? "/people/ramkumar.png" : "/people/sadanand.png"} alt={p.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-[1200ms] group-hover:scale-[1.03]" />
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t-2 border-saffron p-6 md:p-8">
                    <div><p className="text-[11px] font-medium uppercase tracking-[0.25em] text-saffron">{p.role}</p><h3 className="font-display mt-2 text-2xl text-ivory md:text-3xl">{p.name}</h3></div>
                    <span className="text-xl text-ivory transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SYMBOLS */}
      <section className="bg-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <Reveal><Eyebrow light>{h.symbols.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.06}><h2 className="font-display max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.2] text-ivory">{h.symbols.title}</h2></Reveal>
          <div className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-0 md:border-y md:hairline">
            <Reveal className="flex flex-col items-center gap-7 rounded-md border border-ivory/10 bg-ember p-8 text-center md:items-start md:rounded-none md:border-0 md:bg-transparent md:py-12 md:pl-0 md:pr-14 md:text-left md:border-r md:hairline">
              <Image src="/brand/seal.png" alt="" width={200} height={200} className="h-40 w-40 drop-shadow-[0_12px_40px_rgba(242,106,27,.35)]" />
              <div><h3 className="font-display text-2xl text-ivory md:text-3xl">{h.symbols.torchTitle}</h3><p className="mt-3 max-w-md leading-relaxed text-ivory/60">{h.symbols.torchText}</p></div>
            </Reveal>
            <Reveal delay={0.08} className="flex flex-col items-center gap-7 rounded-md border border-ivory/10 bg-ember p-8 text-center md:items-start md:rounded-none md:border-0 md:bg-transparent md:py-12 md:pl-14 md:text-left">
              <div className="grid h-40 w-40 place-items-center rounded-full bg-ivory"><Image src="/brand/symbol-fruit-basket.png" alt="" width={140} height={110} className="w-[78%]" /></div>
              <div><h3 className="font-display text-2xl text-ivory md:text-3xl">{h.symbols.basketTitle}</h3><p className="mt-3 max-w-md leading-relaxed text-ivory/60">{h.symbols.basketText}</p></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section className="relative overflow-hidden bg-ink">
        <FireCanvas className="absolute inset-x-0 bottom-0 h-[85%] w-full" intensity={1} />
        <div className="relative mx-auto max-w-[1400px] px-5 pt-24 pb-28 md:px-8 md:pt-32 md:pb-56">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal><Eyebrow light>{h.join.eyebrow}</Eyebrow></Reveal>
              <Reveal delay={0.06}><h2 className="font-display text-[clamp(2.2rem,4.8vw,4.2rem)] leading-[1.2] text-ivory">{h.join.title}</h2></Reveal>
              <Reveal delay={0.12}><p className="mt-6 max-w-md text-lg text-ivory/70">{h.join.text}</p></Reveal>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {[{ t: h.join.generalTitle, x: h.join.generalText, fee: site.fees.general, q: "" }, { t: h.join.activeTitle, x: h.join.activeText, fee: site.fees.active, q: "?type=active" }].map((c, i) => (
                <Reveal key={c.t} delay={0.08 + i * 0.08}>
                  <Link href={L("join") + c.q} data-cursor={d.cta.join} className="group flex h-full min-h-[300px] flex-col justify-between border border-ivory/15 bg-ink/80 p-8 text-ivory backdrop-blur-md transition-colors hover:border-saffron">
                    <div><h3 className="font-display text-3xl">{c.t}</h3><p className="mt-3 text-ivory/60">{c.x}</p></div>
                    <div className="mt-10 flex items-end justify-between border-t hairline pt-6">
                      <div><p className="text-[11px] uppercase tracking-[0.25em] text-gold">{h.join.fee}</p><p className="font-display text-5xl text-ivory">₹{c.fee}</p></div>
                      <span className="text-2xl text-saffron transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
