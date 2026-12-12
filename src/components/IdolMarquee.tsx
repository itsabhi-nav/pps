const files = ["shivaji", "pratap", "savarkar", "bose", "chennamma", "chandragupta", "krishnadevaraya", "rajaraja", "sanga", "laxmibai"];

// Endless strip of portraits with names. Pure CSS (pauses on hover), so it costs nothing at runtime.
export default function IdolMarquee({ names }: { names: string[] }) {
  const row = names.map((n, i) => ({ n, f: files[i] }));
  return (
    <div className="group mt-8 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="flex w-max" style={{ animation: "idol-run 60s linear infinite" }}>
        {[...row, ...row].map((x, i) => (
          <figure key={i} aria-hidden={i >= row.length} className="group/c relative mr-3 h-[260px] w-[185px] shrink-0 overflow-hidden rounded-sm border border-gold/30 bg-ink md:mr-6 md:h-[400px] md:w-[290px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/idols/${x.f}.jpg`} alt={x.n} loading="lazy" className="h-full w-full object-cover object-top grayscale-[.6] transition duration-700 group-hover/c:scale-105 group-hover/c:grayscale-0" />
            <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron transition-transform duration-500 group-hover/c:scale-x-100" />
            <figcaption className="font-display absolute inset-x-0 bottom-0 p-4 text-xl leading-snug text-gold-soft md:p-5 md:text-2xl">{x.n}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
