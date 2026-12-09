import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/PageHero";
import MediaTabs from "@/components/MediaTabs";
import { load } from "@/lib/page";
import { site } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang, d } = await load(params);
  return pageMetadata(lang, "/media", d.media.title, d.media.lead);
}

const images = [
  { src: "/gallery/jai-jawan-kisan.png", w: 1024, h: 559 }, { src: "/gallery/prog_A.jpg", w: 1040, h: 585 }, { src: "/gallery/media_IMG-20200323-WA0000.jpg", w: 780, h: 1040 },
  { src: "/gallery/prog_e.jpg", w: 1040, h: 585 }, { src: "/gallery/prog_C.jpg", w: 1040, h: 585 }, { src: "/gallery/media_IMG-20200323-WA0001.jpg", w: 780, h: 1040 },
  { src: "/gallery/prog_f.jpg", w: 1040, h: 585 }, { src: "/gallery/prog_D.jpg", w: 1040, h: 585 }, { src: "/gallery/media_IMG-20200323-WA0002.jpg", w: 780, h: 1040 },
  { src: "/gallery/prog_g.jpg", w: 1040, h: 585 }, { src: "/gallery/prog_x.jpg", w: 1040, h: 585 }, { src: "/gallery/media_WhatsApp-Image-2020-08-03-at-11.11.31-AM.jpg", w: 780, h: 1040 },
];

export default async function Media({ params }: { params: Promise<{ lang: string }> }) {
  const { d } = await load(params);
  const m = d.media, it = m.items;
  const assets = [
    { title: it.sealT, desc: it.sealD, href: "/brand/seal.png", preview: "/brand/seal.png", file: "pps-seal.png" },
    { title: it.horT, desc: it.horD, href: "/brand/logo-horizontal.png", preview: "/brand/logo-horizontal.png", file: "pps-logo-horizontal.png" },
    { title: it.posterT, desc: it.posterD, href: "/mascot/aditya-poster.jpg", preview: "/mascot/aditya-poster.jpg", file: "pps-aditya.jpg" },
    { title: it.basketT, desc: it.basketD, href: "/brand/symbol-fruit-basket.png", preview: "/brand/symbol-fruit-basket.png", file: "pps-election-symbol.png" },
  ];
  return (
    <>
      <PageHero eyebrow={d.nav.media} title={m.title} lead={m.lead} />
      <div className="bg-ivory text-ink">
        <MediaTabs tabs={m.tabs} images={images} assets={assets} video={{ src: site.aditya.video, poster: site.aditya.poster }} videoTitle={it.adityaVid} docsSoon={m.docsSoon} usage={m.usage} download={d.cta.download} />
      </div>
    </>
  );
}
