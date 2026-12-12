// Eight promises as small boxes: 2 per row on mobile, 4 per row on desktop.
export default function PledgeList({ items }: { items: { t: string; d: string }[] }) {
  return (
    <ol className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-4">
      {items.map((p, i) => (
        <li key={i} className="group relative flex flex-col gap-4 md:aspect-[4/3.2] md:justify-between md:gap-0 overflow-hidden rounded-sm border border-ink/10 bg-white/70 p-4 pb-5 transition-colors duration-500 active:bg-ink md:aspect-[4/3.2] md:p-6 hover:border-ink hover:bg-ink">
          <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron transition-transform duration-500 group-hover:scale-x-100" />
          <span className="font-display text-3xl leading-none text-saffron md:text-5xl">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="font-display text-[1.02rem] leading-[1.3] text-ink transition-colors duration-500 group-hover:text-ivory md:text-[1.4rem]">{p.t}</h3>
            <p className="mt-1.5 line-clamp-3 text-[12px] leading-snug text-clay transition-colors duration-500 group-hover:text-ivory/70 md:mt-2.5 md:text-[14px] md:leading-relaxed">{p.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
