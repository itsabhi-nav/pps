// Reading-progress bar driven by the browser's scroll timeline (no JS per scroll frame). Hidden where unsupported.
export default function ScrollProgress() {
  return <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[90] h-[2px] origin-left scale-x-0 bg-saffron" />;
}
