// Non-translatable facts. Source of truth: PPS_files/PPS Website Questionnaire.docx
// Items marked REF come from the old site (reference only) and need client confirmation.
export const site = {
  domain: "https://ppsbharat.com",
  phone: "+919969009213",
  // Floating WhatsApp button (country code + number, no +)
  chatNumber: "919769464875",
  phoneDisplay: "+91 99690 09213",
  email: "samdarshiprajashaktiparty@gmail.com",
  registrationNo: "56/41/2012/pps-1, dt. 14-01-2013",
  member: { fee: 50 },
  donation: { presets: [100, 200, 500, 1000, 1500, 2000], min: 10 },
  // Pending: client to provide. Empty values hide the matching UI.
  social: { instagram: "", facebook: "", youtube: "", x: "", whatsapp: "https://wa.me/919969009213" },
  // Aditya reel. Swap `src` for the Instagram embed/reel when available.
  aditya: { video: "/mascot/aditya.mp4", poster: "/mascot/aditya-poster.jpg", instagram: "" },
  // REF: UPI QR from old site's donate page. Razorpay account is not created yet.
  upi: { id: "7518763356@sbi", name: "PRAJASHAKTI PARTY SAMDARSHI" },
  mapQuery: "Maholi Tiraha, Hargaon, Sitapur, Uttar Pradesh 261121",
};

export const offices = [
  { key: "hq", mapQ: "Hargaon Sitapur 261121" },
  { key: "wb" }, // REF
  { key: "mumbai" }, // REF
] as const;

export const langs = ["hi", "en", "mr"] as const;
export type Lang = (typeof langs)[number];
export const langLabels: Record<Lang, string> = { hi: "हिन्दी", en: "English", mr: "मराठी" };
export const isLang = (x: string): x is Lang => (langs as readonly string[]).includes(x);

export const routes = [
  "about", "ideology", "agenda", "views", "media", "join", "contact",
] as const;
export type Route = (typeof routes)[number];
