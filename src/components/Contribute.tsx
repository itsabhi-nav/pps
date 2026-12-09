"use client";
import Image from "next/image";
import { useState } from "react";
import type { Dict } from "@/i18n";
import { site } from "@/lib/site";

const presets = [100, 500, 1000, 2500, 5000];
export default function Contribute({ d, name }: { d: Dict["contribute"]; name: string }) {
  const [amt, setAmt] = useState<number | "">(500);
  const [copied, setCopied] = useState(false);
  const link = `upi://pay?pa=${site.upi.id}&pn=${encodeURIComponent(site.upi.name)}${amt ? `&am=${amt}` : ""}&cu=INR&tn=${encodeURIComponent(name)}`;
  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-16 md:px-8 md:py-28 lg:grid-cols-[1.1fr_1fr]">
      <div className="rounded-md bg-ink p-8 text-ivory md:p-12">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">{d.amount}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {presets.map((p) => (
            <button key={p} onClick={() => setAmt(p)} className={`rounded-sm border px-6 py-3 font-display text-2xl transition ${amt === p ? "border-saffron bg-saffron text-white" : "border-ivory/20 hover:border-gold"}`}>₹{p}</button>
          ))}
        </div>
        <label className="mt-6 block"><span className="text-xs uppercase tracking-[0.2em] text-ivory/50">{d.custom}</span>
          <div className="mt-2 flex items-center rounded-md border border-ivory/20 px-5 focus-within:border-saffron"><span className="font-display text-3xl text-gold">₹</span>
            <input inputMode="numeric" value={amt} onChange={(e) => setAmt(e.target.value.replace(/\D/g, "") ? Number(e.target.value.replace(/\D/g, "")) : "")} className="w-full bg-transparent px-3 py-4 font-display text-4xl outline-none" /></div></label>
        <a href={link} className="btn-shine relative mt-8 inline-flex w-full items-center justify-center overflow-hidden rounded-sm bg-saffron px-8 py-4 text-base font-medium text-white  hover:bg-saffron-deep sm:w-auto">{d.openApp} →</a>
        <div className="mt-10 rounded-md border border-dashed border-ivory/20 p-6"><p className="font-display text-xl text-gold-soft">{d.razorpayTitle}</p><p className="mt-1 text-sm text-ivory/55">{d.razorpaySoon}</p></div>
        <p className="mt-8 text-sm leading-relaxed text-ivory/55">{d.declare}</p><p className="mt-3 text-xs leading-relaxed text-ivory/40">{d.legal}</p>
      </div>
      <div className="rounded-md bg-parchment p-8 text-center md:p-12">
        <p className="font-display text-3xl">{d.upiTitle}</p><p className="mt-1 text-sm text-clay">{d.scan}</p>
        <div className="mx-auto mt-6 max-w-[300px] overflow-hidden rounded-md ring-1 ring-ink/10"><Image src="/brand/upi-qr.jpg" alt="UPI QR" width={724} height={1024} className="h-auto w-full" /></div>
        <div className="mt-6 inline-flex items-center gap-3 rounded-sm bg-white px-5 py-3 text-sm"><span className="text-clay">{d.upiId}</span><b>{site.upi.id}</b>
          <button onClick={() => { navigator.clipboard?.writeText(site.upi.id); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="rounded-sm bg-ink px-3 py-1 text-xs text-ivory hover:bg-saffron">{copied ? d.copied : d.copy}</button></div>
      </div>
    </div>
  );
}
