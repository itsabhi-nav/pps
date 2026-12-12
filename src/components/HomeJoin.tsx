"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dict } from "@/i18n";

// First step of joining, right on the home page: name + mobile, then /join carries them forward to the rest.
export default function HomeJoin({ d, lang }: { d: Dict["support"]; lang: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState<{ name?: boolean; phone?: boolean }>({});
  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const ph = phone.replace(/\D/g, "").slice(-10);
    const bad = { name: !name.trim(), phone: ph.length < 10 };
    setErr(bad);
    if (bad.name || bad.phone) return;
    router.push(`/${lang}/join?name=${encodeURIComponent(name.trim())}&phone=${ph}`);
  };
  const cls = (bad?: boolean) => `w-full rounded-sm border bg-ink/60 px-4 py-4 text-base text-ivory outline-none transition placeholder:text-ivory/40 focus:border-saffron focus:ring-4 focus:ring-saffron/20 ${bad ? "border-red-400" : "border-ivory/20"}`;
  return (
    <form onSubmit={go} noValidate className="relative rounded-md border border-ivory/15 bg-ink/75 p-6 backdrop-blur-xl md:p-9">
      <span aria-hidden className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-saffron to-transparent" />
      <p className="text-[11px] uppercase tracking-[0.3em] text-gold">{d.formTitle}</p>
      <div className="mt-5 grid gap-3">
        <input value={name} onChange={(e) => { setName(e.target.value); setErr({ ...err, name: false }); }} placeholder={d.formName} autoComplete="name" aria-label={d.formName} className={cls(err.name)} />
        <input value={phone} onChange={(e) => { setPhone(e.target.value); setErr({ ...err, phone: false }); }} placeholder={d.formPhone} type="tel" inputMode="tel" autoComplete="tel" aria-label={d.formPhone} className={cls(err.phone)} />
      </div>
      <button type="submit" className="btn-shine relative mt-4 flex w-full items-center justify-center gap-2 overflow-hidden rounded-sm bg-saffron px-8 py-4 text-base font-medium text-white shadow-[0_10px_40px_rgba(242,106,27,.35)] transition hover:bg-saffron-deep">{d.formCta} <span aria-hidden>→</span></button>
      <p className="mt-3 text-center text-xs text-ivory/50">{d.formNote}</p>
    </form>
  );
}
