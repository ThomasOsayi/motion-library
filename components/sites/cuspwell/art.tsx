/* Cuspwell artwork, all drawn for this replica: wordmark, crowns, the AI mesh tooth, the scan check, stat icons. */

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`cw-logo ${className}`} aria-label="Cuspwell">cuspwell</span>
);

export const Caret = () => (
  <svg className="cw-caret" viewBox="0 0 8 5" aria-hidden="true"><path d="M0 0h8L4 5Z" fill="currentColor" /></svg>
);
export const ArrowR = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M0 6h18M13 1l5 5-5 5" /></svg>
);
export const ArrowL = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M20 6H2M7 1 2 6l5 5" /></svg>
);
export const Play = () => (
  <span className="cw-play" aria-hidden="true">
    <svg viewBox="0 0 12 14"><path d="M0 0l12 7-12 7Z" fill="currentColor" /></svg>
  </span>
);
export const Burger = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
  </svg>
);
export const Plus = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M1 6h10" />{!open && <path d="M6 1v10" />}
  </svg>
);

/* A molar crown seen from above and a little in front: ivory body, soft cusps, wet highlights. */
export const Molar = ({ className = "", id = "m" }: { className?: string; id?: string }) => (
  <svg className={className} viewBox="0 0 320 300" aria-hidden="true">
    <defs>
      <radialGradient id={`${id}-b`} cx="46%" cy="40%" r="62%">
        <stop offset="0" stopColor="#f6ecd6" /><stop offset=".55" stopColor="#e9d6ae" /><stop offset=".85" stopColor="#c7a46f" /><stop offset="1" stopColor="#8f7045" />
      </radialGradient>
      <radialGradient id={`${id}-s`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#fffdf6" stopOpacity=".95" /><stop offset="1" stopColor="#fffdf6" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-f`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
      <filter id={`${id}-g`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2" /></filter>
    </defs>
    <path d="M60 70C82 30 140 22 170 34c26-14 74-10 96 18 30 38 30 96 14 140-14 40-48 76-104 80-58 4-104-20-124-62C34 168 38 110 60 70Z" fill={`url(#${id}-b)`} />
    <g filter={`url(#${id}-f)`} fill="none" stroke="#a57d48" strokeOpacity=".7" strokeWidth="9" strokeLinecap="round">
      <path d="M112 96c20 20 46 30 64 26 22-4 40 6 50 28" />
      <path d="M176 122c-4 30 2 56 20 76" />
      <path d="M176 122c-28 14-52 40-58 70" />
    </g>
    <g filter={`url(#${id}-g)`} fill="none" stroke="#7b5a31" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round">
      <path d="M118 100c18 16 40 24 58 22" /><path d="M178 126c0 22 6 44 18 60" />
    </g>
    <ellipse cx="128" cy="78" rx="34" ry="16" fill={`url(#${id}-s)`} transform="rotate(-18 128 78)" />
    <ellipse cx="236" cy="96" rx="20" ry="10" fill={`url(#${id}-s)`} transform="rotate(30 236 96)" />
    <ellipse cx="96" cy="178" rx="14" ry="26" fill={`url(#${id}-s)`} opacity=".7" />
    <ellipse cx="226" cy="210" rx="22" ry="9" fill={`url(#${id}-s)`} opacity=".6" transform="rotate(-24 226 210)" />
    <path d="M76 214c30 44 102 62 160 30" fill="none" stroke="#5c4426" strokeOpacity=".35" strokeWidth="10" filter={`url(#${id}-f)`} />
  </svg>
);

/* An anterior crown, tipped back: taller, glassy edge. */
export const Incisor = ({ className = "", id = "i" }: { className?: string; id?: string }) => (
  <svg className={className} viewBox="0 0 240 300" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2=".3" y2="1">
        <stop offset="0" stopColor="#fbf7ee" /><stop offset=".45" stopColor="#f1e4c6" /><stop offset=".8" stopColor="#ddc08c" /><stop offset="1" stopColor="#b69062" />
      </linearGradient>
      <radialGradient id={`${id}-s`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-f`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
    <path d="M40 40C64 14 150 8 190 26c26 12 30 40 28 80-2 46-10 100-26 140-14 34-48 48-86 42-38-6-60-30-70-72C24 168 18 70 40 40Z" fill={`url(#${id}-b)`} />
    <path d="M46 56c40-16 104-20 150-4" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="10" filter={`url(#${id}-f)`} />
    <ellipse cx="86" cy="96" rx="16" ry="44" fill={`url(#${id}-s)`} opacity=".8" transform="rotate(-8 86 96)" />
    <ellipse cx="176" cy="120" rx="10" ry="40" fill={`url(#${id}-s)`} opacity=".5" />
    <path d="M60 230c30 40 90 44 128 10" fill="none" stroke="#7b5a31" strokeOpacity=".3" strokeWidth="12" filter={`url(#${id}-f)`} />
  </svg>
);

/* The AI design engine: a wireframe molar in glowing green, drawn as a lathe of contour rings. */
export const MeshTooth = ({ className = "" }: { className?: string }) => {
  const rings = Array.from({ length: 16 }, (_, i) => i);
  const cols = Array.from({ length: 18 }, (_, i) => i);
  const r = (t: number) => 60 + 52 * Math.sin(Math.PI * Math.min(1, t * 1.15)) - (t > 0.82 ? (t - 0.82) * 180 : 0);
  return (
    <svg className={className} viewBox="0 0 300 300" aria-hidden="true">
      <defs>
        <radialGradient id="mesh-glow" cx="50%" cy="55%" r="50%"><stop offset="0" stopColor="#3dff8a" stopOpacity=".28" /><stop offset="1" stopColor="#3dff8a" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="150" cy="170" rx="140" ry="110" fill="url(#mesh-glow)" />
      <g fill="none" stroke="#39d97a" strokeWidth=".9" strokeOpacity=".85">
        {rings.map((i) => {
          const t = i / (rings.length - 1);
          const y = 60 + t * 190, rx = r(t), ry = rx * 0.32;
          return <ellipse key={i} cx="150" cy={y} rx={rx} ry={ry} />;
        })}
        {cols.map((j) => {
          const a = (j / cols.length) * Math.PI * 2;
          const pts = rings.map((i) => {
            const t = i / (rings.length - 1);
            const y = 60 + t * 190, rx = r(t), ry = rx * 0.32;
            return `${(150 + Math.cos(a) * rx).toFixed(1)},${(y + Math.sin(a) * ry).toFixed(1)}`;
          });
          return <polyline key={j} points={pts.join(" ")} strokeOpacity={Math.sin(a) > 0 ? 0.9 : 0.35} />;
        })}
      </g>
      <g fill="#a5ffc8">{[[118, 64], [182, 62], [150, 56], [96, 80], [204, 82]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.2" />)}</g>
    </svg>
  );
};

/* AI quality check: a crown under a scanning line with margin markers. */
export const ScanCheck = ({ className = "" }: { className?: string }) => (
  <div className={`cw-scan ${className}`} aria-hidden="true">
    <Molar className="cw-scan-tooth" id="sc" />
    <svg className="cw-scan-ui" viewBox="0 0 320 300">
      <g fill="none" stroke="#c7e738" strokeWidth="1.4">
        <path d="M20 40V20h20M300 40V20h-20M20 260v20h20M300 260v20h-20" />
      </g>
      <g fill="#c7e738">{[[70, 120], [150, 60], [260, 150], [190, 250], [80, 210]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="3.5" />)}</g>
      <g fill="none" stroke="#c7e738" strokeOpacity=".5" strokeDasharray="3 4"><path d="M70 120 150 60 260 150 190 250 80 210Z" /></g>
    </svg>
    <span className="cw-scan-line" />
    <span className="cw-scan-tag">Margin 0.04 mm <i>sample</i></span>
  </div>
);

/* Little stat icons in the reference's thin-line style. */
export const StatIcon = ({ kind }: { kind: string }) => {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const };
  switch (kind) {
    case "bars":
      return <svg viewBox="0 0 40 28" aria-hidden="true"><g {...p}><path d="M4 26v-6M13 26v-10M22 26V10M31 26V4" /><path d="M1 27h38" strokeOpacity=".4" /></g></svg>;
    case "people":
      return <svg viewBox="0 0 40 28" aria-hidden="true"><g {...p}><circle cx="10" cy="9" r="3" /><circle cx="20" cy="6" r="3" /><circle cx="30" cy="9" r="3" /><path d="M5 26v-6a5 5 0 0 1 10 0v6M15 24v-8a5 5 0 0 1 10 0v8M25 26v-6a5 5 0 0 1 10 0v6" /></g></svg>;
    case "curve":
      return <svg viewBox="0 0 40 28" aria-hidden="true"><g {...p}><path d="M2 3c8 0 10 6 14 12s10 10 22 10" /><path d="M2 26h36" strokeOpacity=".4" /><path d="M2 2v24" strokeOpacity=".4" /></g></svg>;
    case "cal":
      return (
        <svg viewBox="0 0 48 28" aria-hidden="true">
          <g fontFamily="inherit" fontSize="7" fill="currentColor" textAnchor="middle"><text x="6" y="20">7</text><text x="16" y="20">8</text><text x="40" y="20">10</text></g>
          <rect x="21" y="6" width="12" height="20" rx="2" fill="currentColor" />
          <text x="27" y="20" fontSize="8" fill="#fdfcfa" textAnchor="middle">9</text>
        </svg>
      );
    case "check":
      return <svg viewBox="0 0 32 32" aria-hidden="true"><g {...p}><circle cx="16" cy="16" r="14" /><path d="M10 16.5l4 4 8-9" /></g></svg>;
    default:
      return <svg viewBox="0 0 28 32" aria-hidden="true"><g {...p}><rect x="2" y="3" width="5" height="5" rx="1" /><rect x="2" y="13" width="5" height="5" rx="1" /><rect x="2" y="23" width="5" height="5" rx="1" /><path d="M12 5.5h14M12 15.5h10M12 25.5h12" strokeOpacity=".5" /></g></svg>;
  }
};

export const Social = ({ kind }: { kind: "f" | "i" | "l" }) => (
  <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
    {kind === "f" && <path d="M8 0a8 8 0 0 0-1.25 15.9V10.3H4.72V8h2.03V6.24c0-2 1.2-3.12 3.02-3.12.88 0 1.8.16 1.8.16v1.97h-1.01c-1 0-1.31.62-1.31 1.26V8h2.22l-.35 2.3H9.25v5.6A8 8 0 0 0 8 0Z" />}
    {kind === "i" && <path d="M8 1.4c2.15 0 2.4 0 3.25.05 2.2.1 3.2 1.14 3.3 3.3.05.84.05 1.1.05 3.25s0 2.4-.05 3.25c-.1 2.15-1.1 3.2-3.3 3.3-.85.04-1.1.05-3.25.05s-2.4 0-3.25-.05c-2.2-.1-3.2-1.15-3.3-3.3C1.4 10.4 1.4 10.15 1.4 8s0-2.4.05-3.25c.1-2.16 1.1-3.2 3.3-3.3C5.6 1.4 5.85 1.4 8 1.4ZM8 0C5.83 0 5.56 0 4.7.05 1.8.18.18 1.8.05 4.7 0 5.56 0 5.83 0 8s0 2.44.05 3.3c.13 2.9 1.75 4.52 4.65 4.65.86.04 1.13.05 3.3.05s2.44 0 3.3-.05c2.9-.13 4.52-1.75 4.65-4.65.04-.86.05-1.13.05-3.3s0-2.44-.05-3.3C15.82 1.8 14.2.18 11.3.05 10.44 0 10.17 0 8 0Zm0 3.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2Zm0 6.77a2.67 2.67 0 1 1 0-5.34 2.67 2.67 0 0 1 0 5.34Zm4.27-7.9a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92Z" />}
    {kind === "l" && <path d="M14.8 0H1.2C.53 0 0 .52 0 1.16v13.68C0 15.48.53 16 1.2 16h13.6c.66 0 1.2-.52 1.2-1.16V1.16C16 .52 15.46 0 14.8 0ZM4.75 13.63H2.37V6h2.38v7.63ZM3.56 4.96a1.38 1.38 0 1 1 0-2.76 1.38 1.38 0 0 1 0 2.76Zm10.07 8.67h-2.37V9.92c0-.89-.02-2.03-1.24-2.03-1.24 0-1.43.97-1.43 1.97v3.77H6.22V6H8.5v1.04h.03c.32-.6 1.09-1.24 2.25-1.24 2.4 0 2.85 1.58 2.85 3.64v4.19Z" />}
  </svg>
);
