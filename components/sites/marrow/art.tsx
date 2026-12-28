// Original marks and icons for Haunted Marrow Flats. The Hollow Pint logo is an invented taproom mark
// (a pint glass with a little ghost of foam above a hand-lettered name), not a real brand.

export function Star({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" fill="currentColor">
      {[0, 30, 60, 90, 120, 150].map((r) => (
        <rect key={r} x="45" y="2" width="10" height="96" rx="5" transform={`rotate(${r} 50 50)`} />
      ))}
    </svg>
  );
}

export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M6 18 18 6M8 6h10v10" />
    </svg>
  );
}

export function ArrowDown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 4v16M5 13l7 7 7-7" />
    </svg>
  );
}

export function Plus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 4v16M4 12h16" />
    </svg>
  );
}

export function HollowPint({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 150" role="img" aria-label="Hollow Pint">
      <g fill="currentColor">
        {/* glass */}
        <path d="M18 46h44l-6 92H24z" opacity=".95" />
        <path d="M26 56h28l-4 70H30z" fill="#000" opacity=".35" />
        {/* foam ghost */}
        <path d="M14 46c0-14 8-24 26-24 6-12 26-12 30 2 10 2 12 12 6 22z" />
        <circle cx="34" cy="36" r="3.2" fill="#000" opacity=".55" />
        <circle cx="48" cy="36" r="3.2" fill="#000" opacity=".55" />
        <path d="M37 44c3 3 8 3 11 0" stroke="#000" strokeOpacity=".55" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      <text x="84" y="76" fontFamily="var(--mf-brush), cursive" fontSize="58" fill="currentColor" transform="rotate(-6 84 76)">
        Hollow
      </text>
      <text x="112" y="132" fontFamily="var(--mf-brush), cursive" fontSize="58" fill="currentColor" transform="rotate(-6 112 132)">
        Pint
      </text>
    </svg>
  );
}

export function MediaMark({ name, i }: { name: string; i: number }) {
  // Invented sample marks in generic type, one simple frame style each.
  const w = [150, 128, 90, 140, 132][i] ?? 120;
  return (
    <svg viewBox={`0 0 ${w} 40`} role="img" aria-label={`${name} (sample mark)`} style={{ width: w * 0.9 }}>
      {i === 2 && <rect x="1" y="4" width={w - 2} height="32" fill="none" stroke="currentColor" strokeWidth="2" />}
      {i === 4 && <circle cx="14" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="2" />}
      <text
        x={i === 4 ? 32 : w / 2}
        y="26"
        textAnchor={i === 4 ? "start" : "middle"}
        fontFamily={i % 2 ? "var(--mf-display), sans-serif" : "var(--mf-mono), monospace"}
        fontSize={i % 2 ? 20 : 15}
        letterSpacing={i % 2 ? 1 : 2}
        fill="currentColor"
      >
        {name}
      </text>
    </svg>
  );
}
