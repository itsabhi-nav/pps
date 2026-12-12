"use client";
import { useState } from "react";
import type { Dict } from "@/i18n";

export default function ContactForm({ d, send, error }: { d: Dict["contact"]; send: string; error: string }) {
  const [f, setF] = useState({ name: "", mobile: "", email: "", category: d.categories[0], message: "", website: "" });
  const [st, setSt] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const inp = "w-full rounded-sm border border-ivory/15 bg-ivory/[0.06] px-4 py-3.5 text-[15px] text-ivory outline-none transition placeholder:text-ivory/40 focus:border-saffron focus:bg-ivory/10 focus:ring-4 focus:ring-saffron/20";
  if (st === "ok") return <div className="rounded-sm border border-gold/30 p-8 text-center text-ivory md:p-10"><p className="font-display text-3xl text-gradient-gold">✓ {d.ok}</p></div>;
  return (
    <form onSubmit={async (e) => { e.preventDefault(); setSt("busy"); try { const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(f) }); setSt(r.ok ? "ok" : "err"); } catch { setSt("err"); } }} className="grid gap-4 sm:grid-cols-2">
      <input className="hidden" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} aria-hidden />
      <input required className={inp} placeholder={d.f.name} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <input required inputMode="tel" className={inp} placeholder={d.f.mobile} value={f.mobile} onChange={(e) => setF({ ...f, mobile: e.target.value })} />
      <input type="email" className={`${inp} sm:col-span-2`} placeholder={d.f.email} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <div className="flex flex-wrap gap-2 sm:col-span-2">{d.categories.map((c) => <button type="button" key={c} onClick={() => setF({ ...f, category: c })} className={`rounded-full border px-4 py-2 text-[13px] transition ${f.category === c ? "border-saffron bg-saffron text-white" : "border-ivory/20 text-ivory/75 hover:border-ivory/50"}`}>{c}</button>)}</div>
      <textarea required rows={5} className={`${inp} sm:col-span-2`} placeholder={d.f.message} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
      {st === "err" && <p role="alert" className="text-sm text-red-300 sm:col-span-2">{error}</p>}
      <button disabled={st === "busy"} className="btn-shine relative overflow-hidden rounded-sm bg-saffron px-9 py-4 text-sm font-medium text-white  hover:bg-saffron-deep disabled:opacity-60 sm:justify-self-start">{st === "busy" ? "…" : send} ↗</button>
    </form>
  );
}
