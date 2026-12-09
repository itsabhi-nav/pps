export default function Marquee({ label, items }: { label: string; items: string[] }) {
  const row = [...items, ...items];
  return (
    <div aria-label={label} className="relative overflow-hidden border-y hairline bg-ink py-5">
      <div className="marquee flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-xl text-ivory/75 md:text-2xl">{t}<span aria-hidden className="h-1 w-1 rotate-45 bg-saffron" /></span>
        ))}
      </div>
    </div>
  );
}
