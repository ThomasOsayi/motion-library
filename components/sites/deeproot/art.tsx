// Original marks for the Deeproot Gardens replica (drawn for the Motion Library, not taken from the reference).

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 168 30" role="img" aria-label="Deeproot Gardens">
      {/* a sprout over three root strokes */}
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 15V5" />
        <path d="M13 9c-4 0-7-2.5-7.5-6.5C9.5 2.5 12.5 5 13 9z" fill="currentColor" stroke="none" />
        <path d="M13 7c3.2 0 5.8-2 6.3-5.3C16 1.8 13.6 3.9 13 7z" fill="currentColor" stroke="none" />
        <path d="M3 15h20" />
        <path d="M13 15v7.5M13 18l-5 5M13 18l5 5M8 23l-2.5 4M18 23l2.5 4" strokeWidth="1.6" />
      </g>
      <text x="32" y="16" fill="currentColor" fontFamily="-apple-system,BlinkMacSystemFont,'Segoe UI','Helvetica Neue',Arial,sans-serif" fontWeight="700" fontSize="15" letterSpacing="-0.4">DEEPROOT</text>
      <text x="32.5" y="26.5" fill="currentColor" opacity=".72" fontFamily="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace" fontSize="6.2" letterSpacing="1.1">GARDENS · IRRIGATION</text>
    </svg>
  );
}

export function Arrow() {
  return <i className="dr-arr" aria-hidden="true" />;
}

// invented supplier wordmarks, set in type (sample marks)
export function Partner({ name, i }: { name: string; i: number }) {
  const styles = [
    { fontStyle: "italic", fontWeight: 800, letterSpacing: "-.02em" },
    { fontWeight: 500, letterSpacing: "-.01em" },
    { fontWeight: 900, letterSpacing: ".02em", fontStyle: "italic" },
    { fontWeight: 700, letterSpacing: "-.03em" },
  ][i % 4] as React.CSSProperties;
  return <span className="dr-partner" style={styles}>{i === 3 && <b aria-hidden="true">▦</b>}{name}</span>;
}
