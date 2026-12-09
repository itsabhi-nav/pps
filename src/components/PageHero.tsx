import Image from "next/image";
import Reveal from "./Reveal";

export default function PageHero({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-28 pb-10 md:pt-52 md:pb-24">
      <Image src="/photos/aarti.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover opacity-[0.45]" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-ink/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/60 to-transparent" />
      <div className="relative mx-auto grid max-w-[1400px] items-end gap-6 px-5 md:gap-10 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {eyebrow && <Reveal><p className="mb-4 text-[11px] font-medium uppercase tracking-[0.28em] text-saffron md:mb-6">{eyebrow}</p></Reveal>}
          <Reveal delay={0.06}><h1 className="font-display text-[clamp(2.4rem,6vw,5.2rem)] leading-[1.15] text-ivory">{title}</h1></Reveal>
        </div>
        {lead && <Reveal delay={0.14} className="lg:col-span-4"><p className="border-l-2 border-saffron pl-5 text-[15px] leading-relaxed text-ivory/70 md:text-lg">{lead}</p></Reveal>}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-[3px]"><span className="flex-1 bg-saffron" /><span className="flex-1 bg-ivory" /><span className="flex-1 bg-[#138808]" /></div>
    </section>
  );
}
