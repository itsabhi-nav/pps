import MediaTabs from "@/components/MediaTabs";
import SectionHead from "@/components/SectionHead";
import { images } from "@/lib/gallery";
import { site } from "@/lib/site";
import type { Dict } from "@/i18n";

export default function MediaSection({ d }: { d: Dict }) {
  const m = d.media, it = m.items;
  const assets = [
    { title: it.sealT, desc: it.sealD, href: "/brand/seal.png", preview: "/brand/seal.png", file: "pps-seal.png" },
    { title: it.horT, desc: it.horD, href: "/brand/logo-horizontal.png", preview: "/brand/logo-horizontal.png", file: "pps-logo-horizontal.png" },
    { title: it.posterT, desc: it.posterD, href: "/mascot/aditya-poster.jpg", preview: "/mascot/aditya-poster.jpg", file: "pps-aditya.jpg" },
    { title: it.basketT, desc: it.basketD, href: "/brand/symbol-fruit-basket.png", preview: "/brand/symbol-fruit-basket.png", file: "pps-election-symbol.png" },
  ];
  return (
    <div className="bg-ivory text-ink">
      <SectionHead id="gallery" eyebrow={d.nav.media} title={m.title} lead={m.lead} />
      <MediaTabs tabs={m.tabs} images={images} assets={assets} video={{ src: site.aditya.video, poster: site.aditya.poster }} videoTitle={it.adityaVid} docsSoon={m.docsSoon} usage={m.usage} download={d.cta.download} />
    </div>
  );
}
