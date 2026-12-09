import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Newsletter from "@/components/Newsletter";
import Mandala from "@/components/Mandala";
import Reveal from "@/components/Reveal";
import { load } from "@/lib/page";
import { posts } from "@/lib/posts";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/articles", d.articles.title, d.articles.lead);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const c = d.articles;
  const list = posts.filter((p) => p.type === "articles");
  return (
    <>
      <PageHero eyebrow={d.nav.articles} title={c.title} lead={c.lead} />
      <section className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-wrap gap-2.5">
            {c.categories.map((x, i) => <span key={x} className={`rounded-sm border px-5 py-2 text-sm ${i === 0 ? "border-saffron bg-saffron text-white" : "border-ink/15 text-clay"}`}>{x}</span>)}
          </div>
          {list.length === 0 && (
            <Reveal>
              <div className="relative mt-12 overflow-hidden rounded-md bg-ink p-10 text-ivory md:p-16">
                <h2 className="font-display relative max-w-xl text-4xl leading-[1.2] text-gradient-gold md:text-6xl">{c.empty}</h2>
                <p className="relative mt-5 max-w-lg text-ivory/65">{c.emptyText}</p>
                <div className="relative mt-10 max-w-xl"><p className="mb-4 text-xs uppercase tracking-[0.3em] text-gold">{d.newsletter.title}</p><Newsletter d={d.newsletter} /></div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
