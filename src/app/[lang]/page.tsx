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
import HomeGallery from "@/components/HomeGallery";
import { images } from "@/lib/gallery";
import PledgeList from "@/components/PledgeList";
import NameMeaning from "@/components/NameMeaning";
import IdolMarquee from "@/components/IdolMarquee";
import VelocityMarquee from "@/components/VelocityMarquee";
import HomeJoin from "@/components/HomeJoin";
import FireCanvas from "@/components/FireCanvas";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import type { Lang } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = getDict(lang as Lang);
  return pageMeta(lang as Lang, { title: d.meta.title, description: d.meta.description, brand: d.brand.name, absolute: true });
}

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

      {/* IDOLS — running portraits */}
      <section className="overflow-hidden bg-maroon py-12 md:py-24">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal><Eyebrow light>{h.idolsLabel}</Eyebrow></Reveal>
          <Reveal delay={0.06}><h2 className="font-display max-w-3xl text-[clamp(2rem,4.6vw,3.8rem)] leading-[1.2] text-ivory">{d.ideology.idolsTitle}</h2></Reveal>
        </div>
        <IdolMarquee names={h.idols} />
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
              <ButtonLink href={L("join") + "?plan=donate"} variant="ghost">{d.cta.donate}</ButtonLink>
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
            <AdityaPlayer src={site.aditya.video} poster={site.aditya.poster} labels={{ watch: h.aditya.watch, unmute: h.aditya.unmute, mute: h.aditya.mute }} />
          </Reveal>
        </div>
      </section>

      {/* AGENDA — pinned horizontal scroll */}
      <AgendaScroller items={d.agenda} eyebrow={h.agenda.eyebrow} title={h.agenda.title} sub={h.agenda.sub} hint={h.agenda.hint} watch={h.agenda.watch} watchSound={h.agenda.watchSound} close={h.agenda.close} point={h.agenda.point} all={h.agenda.all} href={L("agenda")} />

      {/* PLEDGES */}
      <section className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <Reveal><Eyebrow>{h.pledges.eyebrow}</Eyebrow></Reveal>
          <Reveal delay={0.06}><h2 className="font-display max-w-3xl text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.2]">{h.pledges.title}</h2></Reveal>
          <Reveal delay={0.1} className="mt-8 md:mt-12"><PledgeList items={h.pledges.items} /></Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-ink">
        <HomeGallery all={images} featured={[3, 1, 0, 2]} href={L("media") + "#gallery"} labels={h.gallery} />
      </section>

      <VelocityMarquee text={d.brand.tagline} />

      {/* LEADERS */}
      <section className="bg-parchment text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-14 md:px-8 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><Reveal><Eyebrow>{h.leaders.eyebrow}</Eyebrow></Reveal><Reveal delay={0.06}><h2 className="font-display text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.2]">{h.leaders.title}</h2></Reveal></div>
            <Reveal><ButtonLink href={L("about") + "#leadership"} variant="dark">{h.leaders.all}</ButtonLink></Reveal>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {d.leadership.people.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <Link href={L("about") + "#leadership"} data-cursor={d.cta.explore} className="group block bg-ink">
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
              <div className="grid h-40 w-40 place-items-center rounded-full bg-ivory"><Image src="/brand/symbol-fruit-basket.png" alt="" width={140} height={110} loading="eager" className="w-[78%]" /></div>
              <div><h3 className="font-display text-2xl text-ivory md:text-3xl">{h.symbols.basketTitle}</h3><p className="mt-3 max-w-md leading-relaxed text-ivory/60">{h.symbols.basketText}</p></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section className="relative isolate overflow-hidden bg-ink">
        <FireCanvas className="absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full md:h-[85%]" intensity={1} />
        <Image src="/brand/seal.png" alt="" width={900} height={900} sizes="(min-width:1024px) 720px, 120vw" className="pointer-events-none absolute -right-[25%] top-1/2 -z-10 w-[120vw] max-w-none -translate-y-1/2 opacity-[0.07] md:-right-[8%] md:w-[720px]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-transparent to-ink/60" />
        <div className="relative mx-auto max-w-[1400px] px-5 pt-16 pb-24 md:px-8 md:pt-32 md:pb-48">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal><Eyebrow light>{d.support.eyebrow}</Eyebrow></Reveal>
              <Reveal delay={0.06}><h2 className="font-display text-[clamp(2.8rem,7.5vw,6.4rem)] leading-[1.1] text-ivory">{d.support.homeTitle}</h2></Reveal>
              <Reveal delay={0.12}><p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/70 md:text-xl">{d.support.homeText}</p></Reveal>
              <Reveal delay={0.18}>
                <ul className="mt-8 flex flex-wrap gap-2.5">
                  {d.support.chips.map((c) => <li key={c} className="flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/5 px-4 py-2 text-sm text-ivory/80 backdrop-blur"><span className="text-saffron">✓</span>{c}</li>)}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-5"><HomeJoin d={d.support} lang={lang} /></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
