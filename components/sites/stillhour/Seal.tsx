/* Original seal for Still Hour: eight slender petals round a small sun, dots between them. */
const PETAL = "M48 47 C43.5 39 43.6 27.5 48 19.5 C52.4 27.5 52.5 39 48 47 Z";

export function SealMark({ className = "" }: { className?: string }) {
  return (
    <g className={className}>
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} className="sh-s-ink-s" d={PETAL} transform={`rotate(${i * 45} 48 48)`} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={`d${i}`} className="sh-s-ink" cx="48" cy="15.5" r="1.25" transform={`rotate(${i * 45 + 22.5} 48 48)`} />
      ))}
      <circle className="sh-s-ink-s" cx="48" cy="48" r="5.2" />
      <circle className="sh-s-ink" cx="48" cy="48" r="1.9" />
    </g>
  );
}

export default function Seal({ className = "" }: { className?: string }) {
  return (
    <svg className={`sh-seal ${className}`} viewBox="0 0 96 96" aria-hidden>
      <circle className="sh-s-fill" cx="48" cy="48" r="46.5" />
      <circle className="sh-s-ring" cx="48" cy="48" r="47.25" />
      <SealMark />
    </svg>
  );
}
