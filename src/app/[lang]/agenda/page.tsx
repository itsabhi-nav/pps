import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import AgendaList from "@/components/AgendaList";
import { load } from "@/lib/page";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/agenda", d.agendaPage.title, d.agendaPage.lead);
}

export default async function Agenda({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const a = d.agendaPage;
  return (
    <>
      <PageHero eyebrow="20 / 20" title={a.title} lead={a.lead} />
      <div className="bg-ivory text-ink">
        <AgendaList items={d.agenda} index={a.index} point={a.point} print={d.cta.print} />
        <p className="mx-auto max-w-[1400px] px-5 pb-20 text-sm text-clay md:px-8">{a.note}</p>
      </div>
    </>
  );
}
