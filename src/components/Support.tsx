"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { Dict } from "@/i18n";
import { site } from "@/lib/site";

type Plan = "free" | "member" | "donate";
const plans: Plan[] = ["free", "member", "donate"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

// One simple flow: 1) four details  2) choose free / ₹50 / any amount  3) pay (or welcome, if free).
export default function Support({ d, name, home }: { d: Dict["support"]; name: string; home: string }) {
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState<Plan>("member");
  const [amt, setAmt] = useState<number | "">(500);
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", website: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState("");
  const [copied, setCopied] = useState(false);
  const min = site.donation.min;

  // ?plan=free|member|donate (links from the home page) pre-selects the card; ?tab=contribute is the old link.
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const p = q.get("plan") ?? (q.get("tab") === "contribute" ? "donate" : null);
    if (p && (plans as string[]).includes(p)) setPlan(p as Plan);
    const n = q.get("name"), ph = q.get("phone"); // from the home-page starter form
    if (n || ph) setF((x) => ({ ...x, name: (n ?? "").slice(0, 80), phone: (ph ?? "").replace(/\D/g, "").slice(-10) }));
  }, []);

  const money = plan === "free" ? 0 : plan === "member" ? site.member.fee : Number(amt) || 0;
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: "" }); };

  const goChoose = () => {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = d.required;
    if (!/^\d{10}$/.test(f.phone.replace(/\D/g, "").slice(-10)) || f.phone.replace(/\D/g, "").length < 10) e.phone = f.phone.trim() ? d.badPhone : d.required;
    if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = d.badEmail;
    if (!f.address.trim()) e.address = d.required;
    setErr(e);
    if (!Object.keys(e).length) { setStep(1); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  const submit = async () => {
    if (plan === "donate" && money < min) { setErr({ amount: fill(d.min, { min }) }); return; }
    setBusy(true); setErr({});
    try {
      const r = await fetch("/api/join", { method: "POST", body: JSON.stringify({ fullName: f.name.trim(), mobile: f.phone.replace(/\D/g, "").slice(-10), email: f.email.trim(), address: f.address.trim(), plan, amount: money, website: f.website }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setErr({ form: d.error }); return; }
      setRef(j.ref ?? ""); setStep(2); window.scrollTo({ top: 0, behavior: "smooth" });
    } catch { setErr({ form: d.error }); } finally { setBusy(false); }
  };

  const input = (k: "name" | "phone" | "email", label: string, type: string, opt?: boolean, auto?: string) => (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between text-xs uppercase tracking-[0.15em] text-clay"><span>{label}{!opt && " *"}</span>{opt && <span className="normal-case tracking-normal text-clay/70">{d.f.optional}</span>}</span>
      <input type={type} value={f[k]} onChange={set(k)} autoComplete={auto} inputMode={type === "tel" ? "tel" : undefined}
        className={`w-full rounded-sm border bg-white px-4 py-4 text-base outline-none transition focus:border-saffron focus:ring-4 focus:ring-saffron/15 ${err[k] ? "border-red-500" : "border-ink/15"}`} />
      {err[k] && <span className="mt-1 block text-xs text-red-600">{err[k]}</span>}
    </label>
  );

  const paid = plan !== "free";
  const upi = `upi://pay?pa=${site.upi.id}&pn=${encodeURIComponent(site.upi.name)}&am=${money}&cu=INR&tn=${encodeURIComponent(`${name} ${ref}`)}`;
  const wa = `${site.social.whatsapp}?text=${encodeURIComponent(`${ref} · ₹${money} · ${f.name}`)}`;
  const stepLabels = d.steps;
  const visible = paid || step < 2 ? stepLabels : [stepLabels[0], stepLabels[1]];

  return (
    <div className="mx-auto max-w-3xl">
      <ol className="mb-8 flex items-center gap-2 md:mb-10" aria-label="progress">
        {visible.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2 last:flex-none">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-medium transition ${i <= step ? "bg-saffron text-white" : "bg-ink/10 text-clay"}`}>{i < step ? "✓" : i + 1}</span>
            <span className={`text-xs ${i === step ? "text-ink" : "text-clay"} ${i === step ? "" : "hidden sm:block"}`}>{s}</span>
            {i < visible.length - 1 && <span className={`h-px flex-1 ${i < step ? "bg-saffron" : "bg-ink/15"}`} />}
          </li>
        ))}
      </ol>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}>
          {step === 0 && (
            <form onSubmit={(e) => { e.preventDefault(); goChoose(); }} noValidate>
              <h2 className="font-display text-3xl leading-[1.25] md:text-4xl">{d.detailsTitle}</h2>
              <p className="mt-2 text-clay">{d.detailsText}</p>
              <div className="mt-7 grid gap-5">
                <input className="hidden" tabIndex={-1} autoComplete="off" aria-hidden value={f.website} onChange={set("website")} />
                {input("name", d.f.name, "text", false, "name")}
                <div className="grid gap-5 sm:grid-cols-2">{input("phone", d.f.phone, "tel", false, "tel")}{input("email", d.f.email, "email", true, "email")}</div>
                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-clay">{d.f.address} *</span>
                  <textarea rows={3} value={f.address} onChange={set("address")} placeholder={d.f.addressHint} autoComplete="street-address"
                    className={`w-full rounded-sm border bg-white px-4 py-4 text-base outline-none transition focus:border-saffron focus:ring-4 focus:ring-saffron/15 ${err.address ? "border-red-500" : "border-ink/15"}`} />
                  {err.address && <span className="mt-1 block text-xs text-red-600">{err.address}</span>}
                </label>
              </div>
              <button type="submit" className="btn-shine relative mt-8 w-full overflow-hidden rounded-sm bg-saffron px-9 py-4 text-base font-medium text-white hover:bg-saffron-deep sm:w-auto">{d.continue} →</button>
            </form>
          )}

          {step === 1 && (
            <div>
              <h2 className="font-display text-3xl leading-[1.25] md:text-4xl">{d.chooseTitle}</h2>
              <div role="radiogroup" className="mt-7 grid gap-3">
                {plans.map((k) => {
                  const on = plan === k, p = d.plans[k];
                  return (
                    <div key={k} className={`overflow-hidden rounded-md border-2 transition ${on ? "border-saffron bg-white shadow-[0_10px_40px_rgba(242,106,27,.15)]" : "border-ink/10 bg-white/60 hover:border-saffron/50"}`}>
                      <button type="button" role="radio" aria-checked={on} onClick={() => setPlan(k)} className="flex w-full items-start gap-4 p-5 text-left md:p-6">
                        <span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition ${on ? "border-saffron" : "border-ink/25"}`}>{on && <span className="h-3 w-3 rounded-full bg-saffron" />}</span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-3"><span className="font-display text-2xl leading-tight md:text-[1.7rem]">{p.name}</span><span className={`shrink-0 font-display text-2xl ${on ? "text-saffron-deep" : "text-clay"}`}>{p.price}</span></span>
                          <span className="mt-1.5 block text-[15px] leading-relaxed text-clay">{p.text}</span>
                        </span>
                      </button>
                      {k === "donate" && on && (
                        <div className="border-t border-ink/10 bg-parchment/60 p-5 md:p-6">
                          <p className="text-xs uppercase tracking-[0.2em] text-clay">{d.amountTitle}</p>
                          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                            {site.donation.presets.map((v) => (
                              <button type="button" key={v} onClick={() => { setAmt(v); setErr({}); }} className={`rounded-sm border px-2 py-3 font-display text-xl transition ${amt === v ? "border-saffron bg-saffron text-white" : "border-ink/15 bg-white hover:border-saffron"}`}>₹{v}</button>
                            ))}
                          </div>
                          <label className="mt-4 block"><span className="text-xs uppercase tracking-[0.2em] text-clay">{d.custom}</span>
                            <div className={`mt-2 flex items-center rounded-sm border bg-white px-4 focus-within:border-saffron ${err.amount ? "border-red-500" : "border-ink/15"}`}>
                              <span className="font-display text-2xl text-saffron-deep">₹</span>
                              <input inputMode="numeric" placeholder={d.enter} value={amt} onChange={(e) => { const n = e.target.value.replace(/\D/g, "").slice(0, 7); setAmt(n ? Number(n) : ""); setErr({}); }} className="w-full bg-transparent px-3 py-3.5 font-display text-3xl outline-none placeholder:font-sans placeholder:text-base placeholder:text-clay/50" />
                            </div>
                            <span className={`mt-1 block text-xs ${err.amount ? "text-red-600" : "text-clay"}`}>{err.amount || fill(d.min, { min })}</span>
                          </label>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              {err.form && <p className="mt-4 text-sm text-red-600">{err.form}</p>}
              <div className="mt-8 flex items-center gap-3">
                <button type="button" onClick={() => setStep(0)} className="rounded-sm border border-ink/20 px-6 py-4 text-sm transition hover:border-ink">← {d.back}</button>
                <button type="button" onClick={submit} disabled={busy} className="btn-shine relative flex-1 overflow-hidden rounded-sm bg-saffron px-8 py-4 text-base font-medium text-white hover:bg-saffron-deep disabled:opacity-60 sm:flex-none">
                  {busy ? d.saving : plan === "free" ? `${d.plans.free.cta} →` : `${fill(d.payNow, { amt: money || "" })} →`}
                </button>
              </div>
            </div>
          )}

          {step === 2 && !paid && (
            <div className="rounded-md bg-ink p-8 text-center text-ivory md:p-14">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-saffron text-4xl">✓</div>
              <h2 className="font-display mt-7 text-3xl text-gradient-gold md:text-5xl">{d.freeDoneTitle}</h2>
              <p className="mx-auto mt-4 max-w-md text-ivory/70">{d.freeDoneText}</p>
              <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">{d.ref}</p><p className="font-display text-3xl">{ref}</p>
              <Link href={home} className="mt-8 inline-block rounded-sm border border-ivory/30 px-7 py-3.5 text-sm transition hover:border-saffron hover:bg-saffron">{d.home}</Link>
            </div>
          )}

          {step === 2 && paid && (
            <div>
              <h2 className="font-display text-3xl leading-[1.25] md:text-4xl">{fill(d.payTitle, { amt: money })}</h2>
              <p className="mt-2 text-clay">{fill(d.payText, { amt: money })}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-md bg-ink p-6 text-ivory md:p-8">
                  <p className="text-xs uppercase tracking-[0.25em] text-gold">{d.ref}</p>
                  <p className="font-display text-3xl">{ref}</p>
                  <a href={upi} className="btn-shine relative mt-6 flex w-full items-center justify-center overflow-hidden rounded-sm bg-saffron px-6 py-4 text-base font-medium text-white hover:bg-saffron-deep">{d.openApp} · ₹{money} →</a>
                  <div className="mt-5 flex flex-wrap items-center gap-2 rounded-sm bg-white/10 px-4 py-3 text-sm"><span className="text-ivory/60">{d.upiId}</span><b className="break-all">{site.upi.id}</b>
                    <button type="button" onClick={() => { navigator.clipboard?.writeText(site.upi.id); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="ml-auto rounded-sm bg-saffron px-3 py-1 text-xs text-white">{copied ? d.copied : d.copy}</button></div>
                  <p className="mt-5 text-sm leading-relaxed text-ivory/65">{d.afterPay}</p>
                  <a href={wa} target="_blank" rel="noopener" className="mt-4 flex w-full items-center justify-center rounded-sm border border-ivory/30 px-6 py-3.5 text-sm transition hover:border-saffron hover:bg-saffron">{d.sendShot}</a>
                </div>
                <div className="rounded-md bg-parchment p-6 text-center md:p-8">
                  <p className="text-sm text-clay">{d.scan}</p>
                  <div className="mx-auto mt-4 max-w-[260px] overflow-hidden rounded-md ring-1 ring-ink/10"><Image src="/brand/upi-qr.jpg" alt="UPI QR" width={724} height={1024} className="h-auto w-full" /></div>
                  <p className="mt-4 text-xs text-clay">{d.razorpaySoon}</p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-clay/80">{d.legal}</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
