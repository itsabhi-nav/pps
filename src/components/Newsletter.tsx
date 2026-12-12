"use client";
import { useState } from "react";
import type { Dict } from "@/i18n";

export default function Newsletter({ d, error, tone = "dark" }: { d: Dict["newsletter"]; error: string; tone?: "dark" | "light" }) {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [f, setF] = useState({ name: "", email: "", state: "", consent: false, website: "" });
  const input = `w-full rounded-sm border px-4 py-3 text-sm outline-none transition focus:border-saffron ${tone === "dark" ? "border-ivory/15 bg-ink/50 text-ivory placeholder:text-ivory/40" : "border-ink/15 bg-white text-ink"}`;
  if (state === "ok") return <p className="font-display text-2xl text-gold-soft">✓ {d.ok}</p>;
  return (
    <form onSubmit={async (e) => {
      e.preventDefault(); setState("busy");
      try { const r = await fetch("/api/newsletter", { method: "POST", body: JSON.stringify(f) }); setState(r.ok ? "ok" : "err"); }
      catch { setState("err"); }
    }} className="grid gap-3 sm:grid-cols-2">
      <input className="hidden" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} aria-hidden />
      <input className={input} placeholder={d.name} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <input className={input} type="email" required placeholder={d.email} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <input className={`${input} sm:col-span-2`} placeholder={d.state} value={f.state} onChange={(e) => setF({ ...f, state: e.target.value })} />
      <label className="flex items-start gap-3 text-sm opacity-80 sm:col-span-2"><input type="checkbox" required className="mt-1 accent-[#ff6a13]" checked={f.consent} onChange={(e) => setF({ ...f, consent: e.target.checked })} />{d.consent}</label>
      {state === "err" && <p role="alert" className="text-sm text-red-400 sm:col-span-2">{error}</p>}
      <button disabled={state === "busy"} className="rounded-sm bg-saffron px-7 py-3.5 text-sm font-medium text-white transition hover:bg-saffron-deep disabled:opacity-60 sm:col-span-2 sm:justify-self-start">{state === "busy" ? "…" : "→"} {d.title}</button>
    </form>
  );
}
