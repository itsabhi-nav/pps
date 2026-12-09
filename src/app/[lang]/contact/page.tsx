import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { load } from "@/lib/page";
import { site, offices } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/contact", d.contact.title, d.contact.lead);
}

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const c = d.contact;
  return (
    <>
      <PageHero eyebrow={d.nav.contact} title={c.title} lead={c.lead} />
      <section className="bg-ivory text-ink">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:px-8 md:py-28 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5">
            <Reveal><a href={`tel:${site.phone}`} className="group block rounded-md bg-ink p-8 text-ivory transition hover:-translate-y-1"><p className="text-xs uppercase tracking-[0.3em] text-gold">{c.call}</p><p className="font-display mt-2 text-4xl group-hover:text-saffron md:text-5xl">{site.phoneDisplay}</p></a></Reveal>
            <Reveal delay={0.08}><a href={`mailto:${site.email}`} className="group block rounded-md bg-maroon p-8 text-ivory transition hover:-translate-y-1"><p className="text-xs uppercase tracking-[0.3em] text-gold">{c.mail}</p><p className="font-display mt-2 break-all text-[1.1rem] group-hover:text-saffron sm:text-2xl md:text-3xl">{site.email}</p></a></Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 text-xs uppercase tracking-[0.3em] text-saffron-deep">{c.offices}</p>
              <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
                {offices.map((o) => <li key={o.key} className="py-5"><p className="font-display text-xl">{c.officeNames[o.key]}</p><p className="mt-1 text-sm leading-relaxed text-clay">{c.officeAddr[o.key]}</p></li>)}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}><div className="rounded-md border border-ink/10 bg-white/50 p-6 md:p-10"><ContactForm d={c} send={d.cta.send} /></div></Reveal>
        </div>
        <div className="mx-auto max-w-[1400px] px-5 pb-14 md:px-8">
          <div className="overflow-hidden rounded-md ring-1 ring-ink/10">
            <iframe title="Map" loading="lazy" className="h-[300px] w-full md:h-[420px] grayscale-[.3]" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
          </div>
        </div>
      </section>
    </>
  );
}
