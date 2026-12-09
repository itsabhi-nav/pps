export default function CircularText({ text, className = "" }: { text: string; className?: string }) {
  const t = `${text} • ${text} • `;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <g className="spin-badge" style={{ transformOrigin: "100px 100px" }}>
        <text fill="currentColor" fontSize="14" letterSpacing="3.2" className="keep-tracking uppercase"><textPath href="#circ">{t}</textPath></text>
      </g>
    </svg>
  );
}
