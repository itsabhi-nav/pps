import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { load } from "@/lib/page";
import { langs } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

const slugs = ["privacy", "terms", "disclaimer"] as const;
export function generateStaticParams() { return langs.flatMap((lang) => slugs.map((slug) => ({ lang, slug }))); }

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const { lang, d } = await load(params);
  const page = (d.legal as Record<string, { title: string; body: string[] }>)[slug];
  if (!page) return {};
  return pageMeta(lang, { title: page.title, description: page.body[0], path: `legal/${slug}`, brand: d.brand.name });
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
