import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

// Stores submissions as JSON lines in .data/. Swap for a database/CMS when the admin panel is built.
const required: Record<string, string[]> = {
  join: ["fullName", "mobile", "address", "plan"],
  contact: ["name", "mobile", "message"],
  newsletter: ["email"],
};

export async function POST(req: Request, { params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (!(kind in required)) return NextResponse.json({ ok: false }, { status: 404 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (body.website) return NextResponse.json({ ok: true }); // honeypot
  for (const k of required[kind]) {
    if (typeof body[k] !== "string" || !(body[k] as string).trim()) return NextResponse.json({ ok: false, field: k }, { status: 422 });
  }
  if (kind === "join") {
    if (!/^\d{10}$/.test(String(body.mobile).replace(/\D/g, "").slice(-10)) ) return NextResponse.json({ ok: false, field: "mobile" }, { status: 422 });
    if (!["free", "member", "donate"].includes(String(body.plan))) return NextResponse.json({ ok: false, field: "plan" }, { status: 422 });
    const amt = Number(body.amount ?? 0);
    if (body.plan === "donate" && !(amt >= 10 && amt <= 1000000)) return NextResponse.json({ ok: false, field: "amount" }, { status: 422 });
    body.amount = body.plan === "free" ? 0 : body.plan === "member" ? 50 : amt; // server decides the fee, never the browser
  }
  const clean = Object.fromEntries(Object.entries(body).map(([k, v]) => [k, typeof v === "string" ? v.slice(0, 2000) : v]));
  const ref = "PPS-" + crypto.randomBytes(3).toString("hex").toUpperCase();
  try {
    const dir = path.join(process.cwd(), ".data");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(path.join(dir, `${kind}.jsonl`), JSON.stringify({ ref, at: new Date().toISOString(), ...clean }) + "\n");
  } catch { /* read-only hosting: accept anyway; wire a real store before launch */ }
  return NextResponse.json({ ok: true, ref });
}
