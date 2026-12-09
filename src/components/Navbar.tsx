"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { langs, langLabels, routes, site, type Lang } from "@/lib/site";
import type { Dict } from "@/i18n";


export default function Navbar({ lang, nav, cta, brand }: { lang: Lang; nav: Dict["nav"]; cta: Dict["cta"]; brand: string }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => { document.documentElement.classList.toggle("lenis-stopped", open); }, [open]);

  const swap = (l: Lang) => {
    const rest = path.split("/").slice(2).join("/");
    return `/${l}${rest ? "/" + rest : ""}`;
  };
  const href = (r: string) => `/${lang}/${r}`;
  const active = (r: string) => path === href(r);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled ? "border-ivory/10 bg-ink/90 backdrop-blur-md" : "border-transparent"}`}>
        <div className={`hidden overflow-hidden border-b border-ivory/10 text-[12px] text-ivory/60 transition-all duration-300 md:block ${scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-10 opacity-100"}`}>
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-8 py-2">
            <span>{brand} · {site.registrationNo}</span>
            <span className="flex items-center gap-6"><a className="hover:text-saffron" href={`tel:${site.phone}`}>{site.phoneDisplay}</a><a className="hover:text-saffron" href={`mailto:${site.email}`}>{site.email}</a></span>
          </div>
        </div>
        <nav className="mx-auto flex max-w-[1400px] items-center gap-6 px-5 py-3 md:px-8" aria-label="Main">
          <Link href={`/${lang}`} className="group flex items-center gap-3" aria-label={brand} onClick={(e) => { setOpen(false); if (path === `/${lang}`) { e.preventDefault(); const l = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis; if (l) l.scrollTo(0, { duration: 1.2 }); else window.scrollTo({ top: 0, behavior: "smooth" }); } }}>
            <Image src="/brand/seal.png" alt="" width={44} height={44} className="h-10 w-10 rounded-full md:h-11 md:w-11" priority />
            <span className="font-display text-xl leading-none tracking-wide md:hidden">PPS</span>
            <span className="font-display hidden text-[1.35rem] leading-none md:block">{brand}</span>
          </Link>


          <div className="ml-auto flex items-center gap-2">
            <div className="flex items-center rounded-sm border border-ivory/15 p-0.5 text-[11px] md:text-xs" role="group" aria-label={nav.language}>
              {langs.map((l) => (
                <Link key={l} href={swap(l)} hrefLang={l} className={`rounded-sm px-2 py-1.5 transition md:px-3 ${l === lang ? "bg-ivory text-ink" : "text-ivory/65 hover:text-ivory"}`}>{langLabels[l]}</Link>
              ))}
            </div>
            <Link href={href("join")} className="hidden whitespace-nowrap rounded-sm bg-saffron px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-saffron-deep md:block">{cta.join}</Link>
            <button onClick={() => setOpen((o) => !o)} aria-label={open ? nav.close : nav.menu} aria-expanded={open}
              className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/15 transition hover:border-ivory/60 md:h-11 md:w-11">
              <span className={`absolute h-px w-5 bg-ivory transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-5 bg-ivory transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button aria-label={nav.close} onClick={() => setOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 cursor-default bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, y: -12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[64px] z-[45] max-h-[calc(100svh-80px)] origin-top-right overflow-y-auto rounded-md border border-ivory/12 bg-ember p-4 shadow-2xl shadow-black/50 md:inset-x-auto md:right-8 md:top-[76px] md:w-[420px] md:p-5">
              <ul className="grid grid-cols-2 gap-1.5">
                {[["", nav.home], ...routes.filter((r) => r !== "join").map((r) => [r, nav[r]])].map(([r, label], i) => (
                  <li key={r || "home"}>
                    <Link href={r ? href(r) : `/${lang}`} className={`group flex items-center justify-between rounded-sm px-3.5 py-3 text-[15px] transition-colors ${(r ? active(r) : path === `/${lang}`) ? "bg-saffron text-white" : "bg-ivory/[0.04] text-ivory/90 hover:bg-ivory/10"}`}>
                      <span className="font-display">{label}</span>
                      <span className="text-xs opacity-0 transition group-hover:opacity-70">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={href("join")} className="mt-3 block rounded-sm bg-saffron px-4 py-3.5 text-center text-sm font-medium text-white">{cta.join} →</Link>
              <div className="mt-3 flex items-center justify-between gap-2 border-t border-ivory/10 pt-3">
                <span className="text-xs text-ivory/50">{nav.language}</span>
                <div className="flex gap-1.5">
                  {langs.map((l) => (
                    <Link key={l} href={swap(l)} className={`rounded-sm px-3 py-1.5 text-xs ${l === lang ? "bg-ivory text-ink" : "bg-ivory/[0.06] text-ivory/80"}`}>{langLabels[l]}</Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
