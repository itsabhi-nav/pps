// Fine-line sacred-geometry motif used as texture (never as clip-art).
export default function Mandala({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  const petals = Array.from({ length: 24 });
  return (
    <svg viewBox="-200 -200 400 400" className={className} fill="none" stroke={stroke} strokeWidth="0.6" aria-hidden>
      {[190, 170, 120, 70, 30].map((r) => <circle key={r} r={r} />)}
      {petals.map((_, i) => (
        <g key={i} transform={`rotate(${(360 / 24) * i})`}>
          <path d="M0 -70 C 14 -100, 14 -140, 0 -170 C -14 -140, -14 -100, 0 -70Z" />
          <path d="M0 -120 L 0 -190" />
          <circle cy="-178" r="3" />
        </g>
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} transform={`rotate(${30 * i})`} d="M0 -30 L 10 -50 L 0 -70 L -10 -50Z" />
      ))}
    </svg>
  );
}
