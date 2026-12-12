// Scroll-reveal with no JavaScript: a CSS scroll-driven animation (see .reveal in globals.css). Browsers
// without support (older Firefox) simply show the content immediately. `delay` is accepted for the existing
// call sites but not needed, the stagger comes from each block entering the viewport in turn.
export default function Reveal({ y = 18, className = "", children, delay: _delay, ...rest }: { delay?: number; y?: number } & React.HTMLAttributes<HTMLDivElement>) {
  void _delay;
  return <div {...rest} className={`reveal ${className}`} style={{ ...rest.style, ["--y" as string]: `${y}px` }}>{children}</div>;
}
