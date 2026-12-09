import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import JoinForm from "@/components/JoinForm";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/join", d.join.title, d.join.lead);
}

export default async function Join({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ type?: string }> }) {
  const { d } = await load(params);
  const { type } = await searchParams;
  return (
    <>
      <PageHero eyebrow={d.nav.join} title={d.join.title} lead={d.join.lead} />
      <section className="bg-ivory text-ink"><div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8 md:py-28"><JoinForm d={d.join} submitLabel={d.cta.submit} initialType={type === "active" ? "active" : "general"} /></div></section>
    </>
  );
}
