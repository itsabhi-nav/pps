import type { Metadata, Viewport } from "next";
import { Tiro_Devanagari_Hindi, Inter, Noto_Sans_Devanagari } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { getDict } from "@/i18n";
import { isLang, langs, site } from "@/lib/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import NavLoader from "@/components/NavLoader";
import BackToTop from "@/components/BackToTop";
import ScrollProgress from "@/components/ScrollProgress";

const deva = Tiro_Devanagari_Hindi({ weight: "400", subsets: ["devanagari", "latin"], variable: "--font-deva", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const devaSans = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva-sans", display: "swap" });

export const viewport: Viewport = { themeColor: "#0a0504" };

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = getDict(lang);
  return {
    metadataBase: new URL(site.domain),
    title: { default: d.meta.title, template: `%s | ${d.brand.name}` },
    description: d.meta.description,
    alternates: { languages: Object.fromEntries(langs.map((l) => [l, `/${l}`])) },
    openGraph: { title: d.meta.title, description: d.meta.description, type: "website", images: ["/brand/seal.png"] },
    icons: { icon: "/brand/seal.png" },
  };
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const dict = getDict(lang);
  return (
    <html lang={lang} className={`${deva.variable} ${inter.variable} ${devaSans.variable}`}>
      <body className="relative min-h-screen overflow-x-hidden">
        <Preloader name={dict.brand.name} />
        <ScrollProgress />
        <NavLoader />
        <BackToTop />
        <SmoothScroll />
        <Navbar lang={lang} nav={dict.nav} cta={dict.cta} brand={dict.brand.name} />
        <main>{children}</main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
