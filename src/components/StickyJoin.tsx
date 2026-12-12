"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Floating "Join & Support" bar on every page: appears once you scroll, can be dismissed (stays closed for the visit).
// While visible it sets data-sticky on <html> so the WhatsApp / back-to-top buttons lift above it on phones.
export default function StickyJoin({ lang, label, text, sub, close }: { lang: string; label: string; text: string; sub: string; close: string }) {
  const path = usePathname();
  const [show, setShow] = useState(false);
  const [gone, setGone] = useState(true); // true until storage is read, so it never flashes
  useEffect(() => {
    try { setGone(sessionStorage.getItem("pps-join-x") === "1"); } catch { setGone(false); }
    let tick = false;
    const on = () => { if (tick) return; tick = true; requestAnimationFrame(() => { setShow(window.scrollY > 600); tick = false; }); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const hidden = gone || path.endsWith("/join");
  useEffect(() => {
    const el = document.documentElement;
    if (show && !hidden) el.dataset.sticky = "1"; else delete el.dataset.sticky;
    return () => { delete el.dataset.sticky; };
  }, [show, hidden]);
  if (hidden) return null;
  const dismiss = () => { setGone(true); try { sessionStorage.setItem("pps-join-x", "1"); } catch { /* ignore */ } };
  return (
    <div className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-500 md:inset-x-0 md:bottom-8 md:flex md:justify-center ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"}`}>
      <div className="relative flex items-center gap-3 rounded-2xl border border-ivory/15 bg-ink/90 py-2.5 pl-4 pr-2.5 shadow-[0_14px_50px_rgba(0,0,0,.6)] backdrop-blur-xl md:gap-5 md:rounded-full md:p-1.5 md:pl-7">
        <span aria-hidden className="absolute inset-x-6 -top-px h-px bg-gradient-to-r from-transparent via-saffron to-transparent md:hidden" />
        <div className="min-w-0 flex-1 md:flex-none">
          <p className="font-display line-clamp-2 text-[1rem] leading-[1.2] text-ivory md:text-lg">{text}</p>
          <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-ivory/55 md:hidden"><span className="text-saffron">✓</span>{sub}</p>
        </div>
        <Link href={`/${lang}/join`} className="btn-shine relative shrink-0 overflow-hidden whitespace-nowrap rounded-xl bg-saffron px-4 py-3.5 text-[13px] font-medium text-white shadow-[0_8px_24px_rgba(242,106,27,.4)] transition active:scale-95 md:rounded-full md:px-7 md:py-3">{label} →</Link>
        <button type="button" aria-label={close} onClick={dismiss} className="absolute -right-1.5 -top-3 grid h-7 w-7 place-items-center rounded-full border border-ivory/20 bg-ink text-base leading-none text-ivory/80 md:static md:h-10 md:w-10 md:border-0 md:bg-transparent md:text-xl md:text-ivory/60 md:hover:bg-ivory/10 md:hover:text-ivory">×</button>
      </div>
    </div>
  );
}
