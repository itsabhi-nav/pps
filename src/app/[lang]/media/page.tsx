import PageHero from "@/components/PageHero";
import MediaSection from "@/sections/MediaSection";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.media.title, description: d.media.lead, path: "media", brand: d.brand.name });
}

// Gallery, videos, logos and downloads. News and articles now live on the separate "Our Views" page.
export default async function Media({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  return (
    <>
      <PageHero eyebrow={d.nav.media} title={d.media.title} lead={d.media.lead} />
      <MediaSection d={d} />
      <div className="h-6 bg-ivory md:h-12" />
    </>
  );
}
