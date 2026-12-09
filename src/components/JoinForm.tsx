"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Dict } from "@/i18n";
import { site } from "@/lib/site";

type Form = Record<string, string>;
const empty: Form = {
  fullName: "", fatherName: "", dob: "", mobile: "", whatsapp: "", email: "", village: "", ward: "", tehsil: "", district: "", state: "", pin: "",
  assembly: "", lok: "", qualification: "", occupation: "", level: "", area: "", time: "", experience: "", why: "", ready: "", website: "",
};

export default function JoinForm({ d, initialType, submitLabel }: { d: Dict["join"]; initialType: "general" | "active"; submitLabel: string }) {
  const [type, setType] = useState(initialType);
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(empty);
  const [c, setC] = useState([false, false, false]);
  const [err, setErr] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const active = type === "active";
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const stepsAll = active ? [0, 1, 2, 3] : [0, 1, 3];
  const stepKey = stepsAll[step];
  const req: Record<number, string[]> = { 0: ["fullName", "mobile"], 1: ["village", "district", "state"], 2: ["level", "area"], 3: [] };

  const next = () => {
    const miss = req[stepKey].filter((k) => !f[k].trim());
    setErr(miss);
    if (!miss.length) setStep(step + 1);
  };
  const submit = async () => {
    if (!c.every(Boolean)) { setErr(["consent"]); return; }
    setBusy(true);
    const r = await fetch("/api/join", { method: "POST", body: JSON.stringify({ ...f, type, fee: site.fees[type] }) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) setDone(j.ref); else setErr([j.field ?? "form"]);
  };

  const L = ({ k, label, type: t = "text", opt, wide }: { k: string; label: string; type?: string; opt?: boolean; wide?: boolean }) => (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-clay">{label}{!opt && req[stepKey].includes(k) && " *"}</span>
      <input type={t} value={f[k]} onChange={set(k)} inputMode={t === "tel" ? "tel" : undefined}
        className={`w-full rounded-sm border bg-white px-4 py-3.5 text-[15px] outline-none transition focus:border-saffron focus:ring-4 focus:ring-saffron/15 ${err.includes(k) ? "border-red-500" : "border-ink/15"}`} />
      {err.includes(k) && <span className="mt-1 block text-xs text-red-600">{d.required}</span>}
    </label>
  );
  const S = ({ k, label, options }: { k: string; label: string; options: string[] }) => (
    <label className="block sm:col-span-2">
      <span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-clay">{label} {req[stepKey].includes(k) && "*"}</span>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button type="button" key={o} onClick={() => setF({ ...f, [k]: o })} className={`rounded-sm border px-4 py-2.5 text-sm transition ${f[k] === o ? "border-saffron bg-saffron text-white" : err.includes(k) ? "border-red-400" : "border-ink/15 bg-white hover:border-saffron/60"}`}>{o}</button>
        ))}
      </div>
      {err.includes(k) && <span className="mt-1 block text-xs text-red-600">{d.required}</span>}
    </label>
  );

  if (done) return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="rounded-md bg-ink p-10 text-center text-ivory md:p-16">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-sm bg-saffron text-4xl ">✓</div>
      <h2 className="font-display mt-8 text-4xl text-gradient-gold md:text-5xl">{d.ok}</h2>
      <p className="mx-auto mt-4 max-w-md text-ivory/70">{d.okText}</p>
      <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold">{d.ref}</p><p className="font-display text-3xl">{done}</p>
    </motion.div>
  );

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-10 grid grid-cols-2 gap-2 rounded-md bg-ink/5 p-1.5">
        {(["general", "active"] as const).map((k) => (
          <button key={k} onClick={() => { setType(k); setStep(0); setErr([]); }} className={`rounded-sm px-4 py-4 text-left transition ${type === k ? "bg-ink text-ivory" : "hover:bg-ink/5"}`}>
            <span className="font-display block text-xl md:text-2xl">{d[k]}</span>
            <span className={`text-sm ${type === k ? "text-gold" : "text-clay"}`}>₹{site.fees[k]}</span>
          </button>
        ))}
      </div>

      <ol className="mb-8 flex items-center gap-2">
        {stepsAll.map((s, i) => (
          <li key={s} className="flex flex-1 items-center gap-2">
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs transition ${i <= step ? "bg-saffron text-white" : "bg-ink/10 text-clay"}`}>{i + 1}</span>
            <span className={`hidden text-xs sm:block ${i === step ? "text-ink" : "text-clay"}`}>{d.steps[s]}</span>
            {i < stepsAll.length - 1 && <span className={`h-px flex-1 ${i < step ? "bg-saffron" : "bg-ink/15"}`} />}
          </li>
        ))}
      </ol>

      <form onSubmit={(e) => e.preventDefault()}>
        <input className="hidden" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} aria-hidden />
        <AnimatePresence mode="wait">
          <motion.div key={stepKey} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }} className="grid gap-5 sm:grid-cols-2">
            {stepKey === 0 && <>
              <L k="fullName" label={d.f.fullName} wide /><L k="fatherName" label={d.f.fatherName} wide />
              <L k="dob" label={d.f.dob} type="date" opt /><L k="mobile" label={d.f.mobile} type="tel" />
              <L k="whatsapp" label={d.f.whatsapp} type="tel" opt /><L k="email" label={d.f.email} type="email" opt />
            </>}
            {stepKey === 1 && <>
              <L k="village" label={d.f.village} /><L k="ward" label={d.f.ward} opt /><L k="tehsil" label={d.f.tehsil} opt /><L k="district" label={d.f.district} />
              <L k="state" label={d.f.state} /><L k="pin" label={d.f.pin} type="tel" opt /><L k="assembly" label={d.f.assembly} opt /><L k="lok" label={d.f.lok} opt />
            </>}
            {stepKey === 2 && <>
              <S k="level" label={d.f.level} options={d.levels} /><S k="area" label={d.f.area} options={d.areas} /><S k="time" label={d.f.time} options={d.times} />
              <L k="qualification" label={d.f.qualification} opt /><L k="occupation" label={d.f.occupation} opt />
              <label className="block sm:col-span-2"><span className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-clay">{d.f.why}</span>
                <textarea rows={4} value={f.why} onChange={set("why")} className="w-full rounded-sm border border-ink/15 bg-white px-4 py-3.5 outline-none focus:border-saffron focus:ring-4 focus:ring-saffron/15" /></label>
            </>}
            {stepKey === 3 && <div className="space-y-4 sm:col-span-2">
              {[d.consent1, d.consent2, d.consent3].map((t, i) => (
                <label key={i} className="flex cursor-pointer items-start gap-3 rounded-md border border-ink/10 bg-white p-5 text-[15px] leading-relaxed">
                  <input type="checkbox" checked={c[i]} onChange={() => setC(c.map((x, k) => (k === i ? !x : x)))} className="mt-1 h-4 w-4 accent-[#ff6a13]" />{t}
                </label>
              ))}
              {err.includes("consent") && <p className="text-sm text-red-600">{d.required}</p>}
              <p className="rounded-md bg-saffron/10 p-5 text-sm text-saffron-deep">{d.review}, {d.fee}: ₹{site.fees[type]}</p>
            </div>}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex items-center justify-between">
          <button type="button" onClick={() => { setErr([]); setStep(Math.max(0, step - 1)); }} disabled={step === 0} className="rounded-sm border border-ink/20 px-7 py-3.5 text-sm transition hover:border-ink disabled:opacity-30">← </button>
          {step < stepsAll.length - 1
            ? <button type="button" onClick={next} className="btn-shine relative overflow-hidden rounded-sm bg-saffron px-9 py-3.5 text-sm font-medium text-white  hover:bg-saffron-deep">{d.steps[stepsAll[step + 1]]} →</button>
            : <button type="button" onClick={submit} disabled={busy} className="btn-shine relative overflow-hidden rounded-sm bg-saffron px-9 py-3.5 text-sm font-medium text-white  hover:bg-saffron-deep disabled:opacity-60">{busy ? "…" : submitLabel} ✓</button>}
        </div>
      </form>
    </div>
  );
}
