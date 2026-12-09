import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import InitiativeTabs from "@/components/InitiativeTabs";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/initiatives", d.initiatives.title, d.initiatives.lead);
}

export default async function Initiatives({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const n = d.initiatives;
  return (
    <>
      <PageHero eyebrow={d.nav.initiatives} title={n.title} lead={n.lead} />
      <div className="bg-ivory text-ink"><InitiativeTabs items={n.items} labels={n} /></div>
    </>
  );
}
