"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDict } from "@/i18n";
import { isLang } from "@/lib/site";

export default function NotFound() {
  const seg = (usePathname() || "").split("/")[1] || "hi";
  const lang = isLang(seg) ? seg : "hi";
  const n = getDict(lang).notFound;
  return (
    <section className="grid min-h-[80svh] place-items-center bg-ink px-6 pt-24 text-center">
      <div>
        <p className="font-display text-[34vw] leading-none text-gradient-fire md:text-[14rem]">404</p>
        <h1 className="font-display -mt-2 text-3xl text-ivory md:text-4xl">{n.title}</h1>
        <p className="mx-auto mt-3 max-w-sm text-ivory/60">{n.text}</p>
        <Link href={`/${lang}`} className="mt-8 inline-flex rounded-sm bg-saffron px-8 py-4 text-sm font-medium text-white transition hover:bg-saffron-deep">← {n.home}</Link>
      </div>
    </section>
  );
}
