import PageHero from "@/components/PageHero";
import Support from "@/components/Support";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.support.title, description: d.support.lead, path: "join", brand: d.brand.name });
}

// One page, one flow: details → free / ₹50 / any amount → pay. ?plan=free|member|donate pre-selects (read in the browser, page stays static).
export default async function Join({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return (
    <>
      <PageHero eyebrow={d.support.eyebrow} title={d.support.title} lead={d.support.lead} />
      <div className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-20">
          <Support d={d.support} name={d.brand.name} home={`/${lang}`} />
        </div>
      </div>
    </>
  );
}
