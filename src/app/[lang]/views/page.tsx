import PageHero from "@/components/PageHero";
import ViewsBrowser from "@/components/ViewsBrowser";
import Newsletter from "@/components/Newsletter";
import Reveal from "@/components/Reveal";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";
import { cards, fmtDate } from "@/lib/views";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.views.title, description: d.views.lead, path: "views", brand: d.brand.name });
}

export default async function Views({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  const items = cards(lang);
  const dates = Object.fromEntries(items.map((p) => [p.slug, fmtDate(p.date, lang)]));
  return (
    <>
      <PageHero eyebrow={d.views.eyebrow} title={d.views.title} lead={d.views.lead} />
      <div className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1400px] px-5 pb-16 pt-3 md:px-8 md:pb-24 md:pt-8">
          <ViewsBrowser d={d.views} lang={lang} items={items} dates={dates} />
        </div>
        <div className="mx-auto max-w-[1400px] px-5 pb-16 md:px-8 md:pb-24">
          <Reveal>
            <div className="rounded-md bg-ink p-6 text-ivory md:p-12">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-gold">{d.views.subscribeTitle}</p>
              <div className="max-w-xl"><Newsletter d={d.newsletter} error={d.support.error} /></div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
