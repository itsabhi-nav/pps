import type { Metadata, Viewport } from "next";
import { Tiro_Devanagari_Hindi, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDict } from "@/i18n";
import { isLang, langs, site } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import { OG_IMAGE } from "@/lib/meta";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import NavLoader from "@/components/NavLoader";
import BackToTop from "@/components/BackToTop";
import WhatsAppButton from "@/components/WhatsAppButton";
import StickyJoin from "@/components/StickyJoin";
import ScrollProgress from "@/components/ScrollProgress";

const deva = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["devanagari", "latin"], variable: "--font-deva", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const devaSans = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva-sans", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#0a0504" };

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = getDict(lang);
  return {
    metadataBase: new URL(siteUrl),
    applicationName: d.brand.name,
    title: { default: d.meta.title, template: `%s | ${d.brand.name}` },
    description: d.meta.description,
    keywords: ["Prajashakti Party Samdarshi", "PPS", "प्रजाशक्ति पार्टी समदर्शी", "Hindutva ka Buland Aawaz", "Vasudhaiva Kutumbakam agenda", "Indian political party"],
    authors: [{ name: d.brand.name }],
    creator: "Lokdrishti",
    formatDetection: { telephone: false },
    robots: { index: true, follow: true },
    // Fallbacks for pages that do not set their own (each page builds full Open Graph + Twitter via lib/meta)
    openGraph: { type: "website", siteName: d.brand.name, title: d.meta.title, description: d.meta.description, images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: d.brand.name }] },
    twitter: { card: "summary_large_image", title: d.meta.title, description: d.meta.description, images: [OG_IMAGE] },
    icons: { icon: "/brand/favicon.png", apple: "/brand/favicon.png" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dict = getDict(lang);
  return (
    <html lang={lang} suppressHydrationWarning className={`${deva.variable} ${inter.variable} ${devaSans.variable}`}>
      <head>
        {/* hide the first-visit intro before first paint on repeat visits in the same session */}
        <script dangerouslySetInnerHTML={{ __html: 'try{if(sessionStorage.getItem("pps-seen")==="1")document.documentElement.classList.add("no-intro")}catch(e){}' }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization", name: dict.brand.name, alternateName: "PPS", url: siteUrl,
          logo: `${siteUrl}/brand/seal.png`, image: `${siteUrl}${OG_IMAGE}`, email: site.email, telephone: site.phone,
          description: dict.meta.description, sameAs: Object.values(site.social).filter((u) => u && !u.includes("wa.me")),
        }) }} />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <Preloader name={dict.brand.name} />
        <ScrollProgress />
        <NavLoader name={dict.brand.name} />
        <BackToTop />
        <WhatsAppButton label={dict.nav.chat} text={dict.nav.chatText} />
        <StickyJoin lang={lang} label={dict.cta.join} text={dict.support.homeTitle} sub={dict.support.chips[0]} close={dict.nav.close} />
        <SmoothScroll />
        <Navbar lang={lang} nav={dict.nav} cta={dict.cta} brand={dict.brand.name} />
        <main>{children}</main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
