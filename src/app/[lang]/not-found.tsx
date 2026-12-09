import Link from "next/link";
export default function NotFound() {
  return (
    <section className="grid min-h-screen place-items-center bg-ink px-6 text-center">
      <div><p className="font-display text-[28vw] leading-none text-gradient-fire md:text-[16rem]">404</p><Link href="/" className="rounded-sm bg-saffron px-8 py-4 text-sm text-white">←</Link></div>
    </section>
  );
}
