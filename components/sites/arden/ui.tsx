// Small drawn pieces for the Arden replica: arrows, chevron, laurel, film perforations, icons.

export const Arrow = ({ dir = "right" }: { dir?: "right" | "left" | "down" }) => (
  <svg viewBox="0 0 14 13" width="14" height="13" aria-hidden="true" style={{ transform: dir === "left" ? "scaleX(-1)" : dir === "down" ? "rotate(90deg)" : undefined }}>
    <path d="M0 6.5h12.2M7 1.2l5.3 5.3L7 11.8" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
);

export const Chevron = () => (
  <svg viewBox="0 0 14 8" width="14" height="8" aria-hidden="true"><path d="M1 1l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);

/** split button: label cell + arrow cell, the arrow swaps on hover */
export function SplitBtn({ label, cls = "", attrs = {} }: { label: string; cls?: string; attrs?: Record<string, string | number> }) {
  return (
    <button type="button" className={`ar-btn ${cls}`} data-cursor="hide" data-sfx="tick" {...attrs}>
      <span className="ar-btn_l"><span className="ar-btn_t">{label}</span></span>
      <span className="ar-btn_r">
        <span className="ar-btn_a"><Arrow /></span>
        <span className="ar-btn_a ar-btn_a--2"><Arrow /></span>
      </span>
    </button>
  );
}

/** a laurel wreath drawn from leaves along two arcs, with three tiny lines of text inside */
export function Wreath({ lines }: { lines: [string, string, string] }) {
  const leaves = (side: 1 | -1) =>
    Array.from({ length: 9 }, (_, i) => {
      const a = (-80 + i * 19) * (Math.PI / 180);
      const r = 40, cx = 50 + side * Math.cos(a) * r * 1.08, cy = 34 - Math.sin(a) * r * 0.78;
      const rot = (side === 1 ? -a : Math.PI + a) * (180 / Math.PI) + side * 62;
      return <ellipse key={i} cx={cx} cy={cy} rx="7.4" ry="3.1" transform={`rotate(${rot} ${cx} ${cy})`} />;
    });
  return (
    <svg className="ar-wreath" viewBox="0 0 100 66" aria-hidden="true">
      <g fill="currentColor">{leaves(1)}{leaves(-1)}</g>
      <path d="M44 63c3-2 9-2 12 0" fill="none" stroke="currentColor" strokeWidth="1" />
      <g fill="currentColor" textAnchor="middle" fontFamily="var(--ar-sans), sans-serif">
        <text x="50" y="26" fontSize="4.6" letterSpacing=".4">{lines[0].toUpperCase()}</text>
        <text x="50" y="35" fontSize="6.4" fontWeight="700">{lines[1]}</text>
        <text x="50" y="43" fontSize="4.6">{lines[2]}</text>
      </g>
    </svg>
  );
}

/** five film-gate perforations, used where a review site would show stars */
export const Perf = () => (
  <span className="ar-perf" aria-hidden="true"><i /><i /><i /><i /><i /></span>
);

export const Social = ({ k }: { k: "ig" | "fb" | "in" }) =>
  k === "ig" ? (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="8" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="12" cy="4" r=".9" fill="currentColor" /></svg>
  ) : k === "fb" ? (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M9.2 15V8.6h2.1l.3-2.5H9.2V4.6c0-.7.2-1.2 1.2-1.2h1.3V1.2A17 17 0 0 0 9.8 1C8 1 6.7 2.1 6.7 4.2v1.9H4.6v2.5h2.1V15z" fill="currentColor" /></svg>
  ) : (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><path d="M1.5 5.5h3V15h-3zM3 1a1.7 1.7 0 1 1 0 3.4A1.7 1.7 0 0 1 3 1zm3.4 4.5h2.9v1.3c.4-.8 1.4-1.5 2.9-1.5 3 0 3.5 2 3.5 4.5V15h-3v-4.6c0-1.1 0-2.5-1.5-2.5S9.4 9 9.4 10.3V15h-3z" fill="currentColor" /></svg>
  );
