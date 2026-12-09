import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { load } from "@/lib/page";
import { langs } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";

const slugs = ["privacy", "terms", "disclaimer"] as const;
export function generateStaticParams() { return langs.flatMap((lang) => slugs.map((slug) => ({ lang, slug }))); }

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { lang, d } = await load(params);
  if (!(slugs as readonly string[]).includes(slug)) notFound();
  const page = d.legal[slug as (typeof slugs)[number]];
  return pageMetadata(lang, `/legal/${slug}`, page.title, page.body[0]);
}

export default async function Legal({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { d } = await load(params);
  if (!(slugs as readonly string[]).includes(slug)) notFound();
  const p = d.legal[slug as (typeof slugs)[number]];
  return (
    <>
      <PageHero title={p.title} />
      <section className="bg-ivory text-ink"><div className="mx-auto max-w-3xl space-y-6 px-5 py-14 text-lg leading-relaxed md:px-8">{p.body.map((x, i) => <p key={i}>{x}</p>)}</div></section>
    </>
  );
}
