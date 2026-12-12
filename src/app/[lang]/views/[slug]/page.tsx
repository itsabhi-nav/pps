import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ShareBar from "@/components/ShareBar";
import PostPhotos from "@/components/PostPhotos";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";
import { getPost, posts } from "@/lib/posts";
import { langs } from "@/lib/site";
import { fmtDate, toCard } from "@/lib/views";

export const dynamicParams = false;
export function generateStaticParams() {
  return langs.flatMap((lang) => posts.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, d } = await load(params);
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta(lang, { title: p.title[lang], description: p.excerpt[lang], path: `views/${p.slug}`, image: p.image, type: "article", published: p.date, brand: d.brand.name });
}

export default async function Post({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, d } = await load(params);
  const p = getPost((await params).slug);
  if (!p) notFound();
  const v = d.views;
  const body = p.body[lang];
  const first = body.findIndex((x) => !x.startsWith("## "));
  // photos go in the middle of the article, never straight after a sub-heading
  let mid = Math.ceil(body.length / 2);
  while (mid < body.length && body[mid - 1].startsWith("## ")) mid++;
  const related = posts.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.cat === p.cat) - Number(a.cat === p.cat) || b.date.localeCompare(a.date)).slice(0, 3).map((x) => toCard(x, lang));
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-28 pb-12 md:pt-48 md:pb-20">
        <Image src={p.image} alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/40" />
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Link href={`/${lang}/views`} className="text-sm text-ivory/60 transition hover:text-saffron">← {v.back}</Link>
          <span className="mt-6 block w-fit rounded-full bg-saffron px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white">{v.cats[p.cat]}</span>
          <h1 className="font-display mt-5 text-[clamp(2rem,5.2vw,3.8rem)] leading-[1.2] text-ivory">{p.title[lang]}</h1>
          <p className="mt-5 text-xs uppercase tracking-[0.2em] text-gold">{v.by} · {fmtDate(p.date, lang)} · {v.minRead.replace("{n}", String(p.min))}</p>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[3px]"><span className="flex-1 bg-saffron" /><span className="flex-1 bg-ivory" /><span className="flex-1 bg-[#138808]" /></div>
      </section>

      <article className="bg-ivory text-ink">
        <div className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
          <p className="font-display border-l-4 border-saffron pl-5 text-[1.45rem] leading-[1.45] text-ink/80 md:text-[1.9rem]">{p.excerpt[lang]}</p>
          <div className="mt-10 flex flex-col gap-6 text-[17px] leading-[1.85] text-ink/85 md:text-[18px]">
            {body.map((t, i) => (
              <div key={i} className="contents">
                {t.startsWith("## ")
                  ? <h2 className="font-display pt-4 text-[1.7rem] leading-[1.3] text-ink md:text-3xl">{t.slice(3)}</h2>
                  : <p className={i === first && lang === "en" ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[4.2rem] first-letter:leading-[0.8] first-letter:text-saffron-deep" : ""}>{t}</p>}
                {i === mid - 1 && p.photos && p.photos.length > 0 && <PostPhotos photos={p.photos} caption={p.photoCap?.[lang]} />}
              </div>
            ))}
          </div>
          <blockquote className="my-12 rounded-md bg-ink p-7 text-ivory md:p-10">
            <span className="font-display block text-6xl leading-none text-saffron">“</span>
            <p className="font-display -mt-2 text-[1.5rem] leading-[1.4] md:text-3xl">{p.quote[lang]}</p>
            <footer className="mt-5 text-xs uppercase tracking-[0.25em] text-gold">{v.by}</footer>
          </blockquote>
          <div className="border-t border-ink/10 pt-8"><ShareBar label={v.share} text={v.shareText} whatsapp={v.whatsapp} copy={v.copyLink} copied={v.linkCopied} /></div>
        </div>

        <div className="mx-auto max-w-3xl px-5 pb-12 md:px-8">
          <div className="rounded-md bg-gradient-to-br from-saffron to-saffron-deep p-7 text-white md:p-10">
            <h3 className="font-display text-[1.7rem] leading-[1.25] md:text-3xl">{v.ctaTitle}</h3>
            <p className="mt-3 max-w-lg text-white/85">{v.ctaText}</p>
            <Link href={`/${lang}/join`} className="mt-6 inline-flex rounded-sm bg-ink px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-black">{d.cta.join} →</Link>
          </div>
        </div>

        <div className="border-t border-ink/10 bg-parchment/50">
          <div className="mx-auto max-w-[1400px] px-5 py-12 md:px-8 md:py-20">
            <h3 className="font-display mb-8 text-3xl md:text-4xl">{v.more}</h3>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link key={r.slug} href={`/${lang}/views/${r.slug}`} className="group overflow-hidden rounded-md border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-saffron/50">
                  <div className="relative aspect-[16/10] bg-ink"><Image src={r.image} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" /></div>
                  <div className="p-5"><p className="text-[11px] uppercase tracking-[0.18em] text-saffron-deep">{v.cats[r.cat]}</p><h4 className="font-display mt-2 text-xl leading-[1.3]">{r.title}</h4></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
