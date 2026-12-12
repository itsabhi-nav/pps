"use client";
import { useEffect, useState } from "react";

// Sticky in-page switcher for pages that now hold several former pages. Smooth-scrolls to each part and
// highlights the one in view.
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0].id);
  useEffect(() => {
    const els = items.map((x) => document.getElementById(x.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); }, { rootMargin: "-35% 0px -55% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Sections" className="sticky top-[60px] z-30 border-b border-ivory/10 bg-ink/90 backdrop-blur-md md:top-[68px]">
      <ul className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-3 hide-scrollbar md:gap-2 md:px-8">
        {items.map((x) => (
          <li key={x.id} className="shrink-0">
            <a href={`#${x.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(x.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); history.replaceState(null, "", `#${x.id}`); }}
              className={`relative block px-3 py-3.5 text-[13px] transition-colors md:px-4 md:text-sm ${active === x.id ? "text-ivory" : "text-ivory/55 hover:text-ivory"}`}>
              {x.label}
              <span className={`absolute inset-x-3 bottom-0 h-[2px] origin-left bg-saffron transition-transform duration-300 md:inset-x-4 ${active === x.id ? "scale-x-100" : "scale-x-0"}`} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
