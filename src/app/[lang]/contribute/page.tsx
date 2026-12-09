import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import Contribute from "@/components/Contribute";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/contribute", d.contribute.title, d.contribute.lead);
}
export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  return (<><PageHero eyebrow={d.nav.contribute} title={d.contribute.title} lead={d.contribute.lead} /><div className="bg-ivory text-ink"><Contribute d={d.contribute} name={d.brand.name} /></div></>);
}
