"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import Lightbox from "./Lightbox";
import type { Img } from "@/lib/gallery";

export default function Gallery({ images }: { images: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="columns-2 gap-2.5 md:columns-3 md:gap-4 lg:columns-4 [&>*]:mb-2.5 md:[&>*]:mb-4">
        {images.map((im, i) => (
          <button key={im.src} onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1}`} className="group relative block w-full overflow-hidden rounded-sm bg-ink">
            <Image src={im.src} alt="" width={im.w} height={im.h} sizes="(min-width:1024px) 25vw, 50vw" className="h-auto w-full transition duration-700 group-hover:scale-105 group-hover:opacity-90" />
            <span className="absolute inset-0 grid place-items-center bg-saffron/0 text-3xl text-white opacity-0 transition group-hover:bg-saffron/30 group-hover:opacity-100">⤢</span>
          </button>
        ))}
      </div>
      {mounted && open !== null && <Lightbox images={images} index={open} onClose={close} onGo={setOpen} />}
    </>
  );
}
