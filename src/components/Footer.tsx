import Link from "next/link";
import Image from "next/image";
import type { Dict } from "@/i18n";
import { routes, site, type Lang } from "@/lib/site";

export default function Footer({ lang, dict }: { lang: Lang; dict: Dict }) {
  const f = dict.footer;
  return (
    <footer className="relative border-t hairline bg-ink pb-10">
      <Link href={`/${lang}/join`} data-cursor={dict.cta.join} className="group block border-b hairline">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-10 md:px-8 md:py-16">
          <span className="font-display text-[clamp(2.6rem,8vw,7rem)] leading-[1.2] text-outline transition-colors duration-500 group-hover:text-saffron group-hover:[-webkit-text-stroke:0]">{dict.nav.join}</span>
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-ivory/30 text-2xl text-ivory transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-saffron group-hover:bg-saffron md:h-28 md:w-28 md:text-4xl">→</span>
        </div>
      </Link>
      <div className="relative mx-auto max-w-[1400px] px-5 pt-12 md:px-8 md:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:gap-14">
          <div className="col-span-2 md:col-span-1">
            <Image src="/brand/seal.png" alt={dict.brand.name} width={72} height={72} className="h-[72px] w-[72px]" />
            <p className="font-display mt-6 text-2xl">{dict.brand.name}</p>
            <p className="mt-1 keep-tracking text-sm uppercase tracking-[0.3em] text-saffron">{dict.brand.taglineRoman}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">{f.blurb}</p>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold">{f.explore}</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
              {routes.slice(0, 3).map((r) => <li key={r}><Link className="hover:text-saffron" href={`/${lang}/${r}`}>{dict.nav[r]}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold">{f.connect}</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
              {routes.slice(3).map((r) => <li key={r}><Link className="hover:text-saffron" href={`/${lang}/${r}`}>{dict.nav[r]}</Link></li>)}
            </ul>
          </div>
          <div className="col-span-2 text-sm text-ivory/70 md:col-span-1">
            <h3 className="text-xs uppercase tracking-[0.25em] text-gold">{dict.contact.title}</h3>
            <p className="mt-5"><a className="hover:text-saffron" href={`tel:${site.phone}`}>{site.phoneDisplay}</a></p>
            <p className="mt-2 break-all"><a className="hover:text-saffron" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-4 leading-relaxed text-ivory/55">{dict.contact.officeAddr.hq}</p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <div><p>© 2026 {dict.brand.name}. {f.rights}</p></div>
          <p>{f.credit} <a href="https://lokdrishti.in/" target="_blank" rel="noopener" className="font-medium text-ivory/80 underline decoration-saffron/60 underline-offset-4 hover:text-saffron">Lokdrishti</a></p>
          <ul className="flex gap-5">
            {(["privacy", "terms", "disclaimer"] as const).map((k) => <li key={k}><Link className="hover:text-saffron" href={`/${lang}/legal/${k}`}>{f[k]}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
