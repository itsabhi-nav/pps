"use client";
import { useState } from "react";
import type { Dict } from "@/i18n";

export default function ContactForm({ d, send }: { d: Dict["contact"]; send: string }) {
  const [f, setF] = useState({ name: "", mobile: "", email: "", category: d.categories[0], message: "", website: "" });
  const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const inp = "w-full rounded-sm border border-ink/15 bg-white px-4 py-3.5 text-[15px] outline-none transition focus:border-saffron focus:ring-4 focus:ring-saffron/15";
  if (st === "ok") return <div className="rounded-md bg-ink p-10 text-center text-ivory"><p className="font-display text-3xl text-gradient-gold">✓ {d.ok}</p></div>;
  return (
    <form onSubmit={async (e) => { e.preventDefault(); setSt("busy"); const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(f) }); setSt(r.ok ? "ok" : "err"); }} className="grid gap-4 sm:grid-cols-2">
      <input className="hidden" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} aria-hidden />
      <input required className={inp} placeholder={d.f.name} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <input required inputMode="tel" className={inp} placeholder={d.f.mobile} value={f.mobile} onChange={(e) => setF({ ...f, mobile: e.target.value })} />
      <input type="email" className={`${inp} sm:col-span-2`} placeholder={d.f.email} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <div className="flex flex-wrap gap-2 sm:col-span-2">{d.categories.map((c) => <button type="button" key={c} onClick={() => setF({ ...f, category: c })} className={`rounded-sm border px-4 py-2 text-sm transition ${f.category === c ? "border-saffron bg-saffron text-white" : "border-ink/15 bg-white"}`}>{c}</button>)}</div>
      <textarea required rows={5} className={`${inp} sm:col-span-2`} placeholder={d.f.message} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      <button disabled={st === "busy"} className="btn-shine relative overflow-hidden rounded-sm bg-saffron px-9 py-4 text-sm font-medium text-white  hover:bg-saffron-deep disabled:opacity-60 sm:justify-self-start">{st === "busy" ? "…" : send} ↗</button>
    </form>
  );
}
