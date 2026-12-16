// Original marks for the Mesaline replica.

export function Arrow({ className }: { className?: string }) {
  // heavy right arrow: a fat shaft with a chevron head
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <path d="M0 40h70L46 16 62 0l50 50-50 50-16-16 24-24H0z" fill="currentColor" />
    </svg>
  );
}

export function SmallArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 12" aria-hidden="true">
      <path d="M0 5h11L7.5 1.5 9 0l6 6-6 6-1.5-1.5L11 7H0z" fill="currentColor" />
    </svg>
  );
}

/** A stamped circle with an M-for-mesa notch, used where the reference has its registered mark. */
export function Stamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" strokeWidth="14" />
      <path d="M38 80V42h12l10 16 10-16h12v38H70V62l-10 15-10-15v18z" fill="currentColor" />
    </svg>
  );
}

export function Eye({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 120" aria-hidden="true">
      <path d="M8 60C40 18 76 6 110 6s70 12 102 54c-32 42-68 54-102 54S40 102 8 60z" fill="none" stroke="currentColor" strokeWidth="14" strokeLinejoin="round" />
      <circle cx="110" cy="60" r="30" fill="currentColor" />
      <path d="M96 52a16 16 0 0 1 16-14" stroke="#eee3d1" strokeWidth="7" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Stacked two-line wordmark set in the condensed face. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`ml-mark ${className ?? ""}`} aria-label="Mesaline">
      <span>Mesa</span>
      <span>line</span>
    </span>
  );
}

export function Burger({ open }: { open: boolean }) {
  return (
    <span className={`ml-burger ${open ? "is-open" : ""}`} aria-hidden="true">
      <i /><i /><b /><b />
    </span>
  );
}

/** Fictional network marks drawn in type (sample partners). */
export function NetMark({ name, style, sub }: { name: string; style: string; sub?: string }) {
  return (
    <span className={`ml-net ml-net--${style}`}>
      {style === "round" && <span className="ml-net__dot" />}
      <span className="ml-net__name">{name}</span>
      {sub && <span className="ml-net__sub">{sub}</span>}
    </span>
  );
}
