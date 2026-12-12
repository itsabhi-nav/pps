"use client";
import { useState } from "react";

export default function ShareBar({ label, text, whatsapp, copy, copied }: { label: string; text: string; whatsapp: string; copy: string; copied: string }) {
  const [ok, setOk] = useState(false);
  const url = () => location.href;
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-xs uppercase tracking-[0.25em] text-clay">{label}</span>
      <a onClick={(e) => { e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${text} ${url()}`)}`; }} href="https://wa.me/" target="_blank" rel="noopener" className="rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white transition hover:brightness-110">{whatsapp}</a>
      <button type="button" onClick={() => { navigator.clipboard?.writeText(url()); setOk(true); setTimeout(() => setOk(false), 1800); }} className="rounded-full border border-ink/20 px-4 py-2 text-sm transition hover:border-ink">{ok ? copied : copy}</button>
    </div>
  );
}
