import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { load } from "@/lib/page";
import { pageMeta } from "@/lib/meta";
import { site, offices } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMeta(lang, { title: d.contact.title, description: d.contact.lead, path: "contact", brand: d.brand.name });
}

const I = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  chat: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  pin: <><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
};
const Icon = ({ n }: { n: keyof typeof I }) => <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{I[n]}</svg>;

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const c = d.contact;
  const quick = [
    { n: "phone" as const, l: c.call, v: site.phoneDisplay, href: `tel:${site.phone}` },
    { n: "chat" as const, l: c.whatsapp, v: site.phoneDisplay, href: site.social.whatsapp },
    { n: "mail" as const, l: c.mail, v: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <>
      <PageHero eyebrow={d.nav.contact} title={c.title} lead={c.lead} />

      {/* quick ways to reach us */}
      <section className="bg-ivory text-ink">
        <div className="mx-auto max-w-[1400px] px-5 pt-10 md:px-8 md:pt-20">
          <Reveal><p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-saffron-deep"><span className="h-px w-6 bg-saffron" />{c.reach}</p></Reveal>
          <div className="grid gap-3 md:grid-cols-3 md:gap-4">
            {quick.map((q, i) => (
              <Reveal key={q.n} delay={i * 0.06} className="min-w-0">
                <a href={q.href} {...(q.n === "chat" ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-4 rounded-sm border border-ink/10 bg-white p-4 shadow-[0_8px_20px_-14px_rgba(11,7,6,.4)] transition duration-300 hover:-translate-y-1 hover:border-saffron md:p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-gold-soft transition-colors duration-300 group-hover:bg-saffron group-hover:text-white md:h-14 md:w-14"><Icon n={q.n} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] uppercase tracking-[0.22em] text-clay">{q.l}</span>
                    <span className={`font-display mt-0.5 block leading-snug ${q.n === "mail" ? "break-all text-[0.98rem] md:text-lg" : "text-[1.1rem] md:text-xl"}`}>{q.v}</span>
                  </span>
                  <span aria-hidden className="text-lg text-ink/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-saffron">→</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* form + offices */}
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-12 pt-10 md:px-8 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <Reveal>
            <div className="relative overflow-hidden rounded-sm bg-ink p-5 text-ivory md:p-10">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(242,106,27,.22),transparent)]" />
              <p className="relative flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold"><span className="h-px w-6 bg-saffron" />{c.write}</p>
              <div className="relative mt-5 md:mt-7"><ContactForm d={c} send={d.cta.send} error={d.support.error} /></div>
            </div>
          </Reveal>

          <div>
            <Reveal><p className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-saffron-deep"><span className="h-px w-6 bg-saffron" />{c.offices}</p></Reveal>
            <ul className="space-y-3">
              {offices.map((o, i) => (
                <Reveal key={o.key} delay={i * 0.07}>
                  <li className="group relative overflow-hidden rounded-sm border border-ink/10 bg-white p-5 transition duration-300 hover:border-saffron/60 md:p-6">
                    <span className={`absolute inset-y-0 left-0 w-[3px] ${i === 0 ? "bg-saffron" : "bg-ink/15 transition-colors group-hover:bg-saffron"}`} />
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-parchment text-saffron-deep"><Icon n="pin" /></span>
                      <div className="min-w-0">
                        <p className="font-display text-[1.2rem] leading-snug md:text-2xl">{c.officeNames[o.key]}</p>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-clay md:text-[15px]">{c.officeAddr[o.key]}</p>
                        <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.officeAddr[o.key])}`} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-saffron-deep hover:text-saffron">{c.directions} <span aria-hidden>↗</span></a>
                      </div>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-[1400px] md:px-8 md:pb-20">
          <div className="overflow-hidden ring-ink/10 md:rounded-sm md:ring-1">
            <iframe title="Map" loading="lazy" className="h-[380px] w-full grayscale-[.3] md:h-[420px]" src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
          </div>
        </div>
      </section>
    </>
  );
}
