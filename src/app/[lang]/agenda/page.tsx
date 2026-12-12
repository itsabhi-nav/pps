import PageHero from "@/components/PageHero";
import AgendaList from "@/components/AgendaList";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.agendaPage.title, description: d.agendaPage.lead, path: "agenda", brand: d.brand.name });
}

export default async function Agenda({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const a = d.agendaPage;
  return (
    <>
      <PageHero eyebrow="20 / 20" title={a.title} lead={a.lead} />
      <div className="bg-ivory text-ink">
        <AgendaList items={d.agenda} index={a.index} point={a.point} print={d.cta.print} />
        <p className="mx-auto max-w-[1400px] px-5 pb-12 text-sm text-clay md:pb-20 md:px-8">{a.note}</p>
      </div>
    </>
  );
}
