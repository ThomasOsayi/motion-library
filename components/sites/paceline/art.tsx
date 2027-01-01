// Original artwork for the Paceline replica: the mark, icons, script lettering and two invented run routes.

export function Mark({ className = "" }: { className?: string }) {
  // two forward-leaning blades, like a pair of runners drafting
  return (
    <svg className={className} viewBox="0 0 40 58" fill="currentColor" aria-hidden="true">
      <path d="M8 2h14L12 27H-2z" transform="translate(6 0)" />
      <path d="M20 17h12L18 45H6z" transform="translate(4 0)" opacity=".92" />
      <path d="M26 35h9l-9 21h-9z" transform="translate(2 0)" opacity=".8" />
    </svg>
  );
}

export function Wordmark({ reg = true, className = "" }: { reg?: boolean; className?: string }) {
  return (
    <span className={`pl-word ${className}`}>
      paceline{reg && <sup>®</sup>}
    </span>
  );
}

export function Flag({ className = "" }: { className?: string }) {
  // checkered finish flag, 4 x 3 squares
  const sq = [];
  for (let y = 0; y < 3; y++) for (let x = 0; x < 4; x++) if ((x + y) % 2 === 0) sq.push(<rect key={`${x}${y}`} x={x * 5.5} y={y * 5} width="5.5" height="5" />);
  return (
    <svg className={className} viewBox="0 0 22 15" fill="currentColor" aria-hidden="true">
      {sq}
      <rect x="0" y="0" width="22" height="15" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Arrow({ dir = "right" }: { dir?: "left" | "right" }) {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" style={{ transform: dir === "left" ? "scaleX(-1)" : undefined }}>
      <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" strokeLinecap="square" />
    </svg>
  );
}

export function Camera({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="4.5" />
      <circle cx="10" cy="10" r="3.6" />
      <circle cx="14.6" cy="5.4" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** one line of script lettering as SVG text, ready for centerline-write */
export function Script({ text, w, h, size, x = 4, y, className = "", color = "currentColor", font = "var(--pl-script)" }: {
  text: string; w: number; h: number; size: number; x?: number; y?: number; className?: string; color?: string; font?: string;
}) {
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <text x={x} y={y ?? h * 0.72} fill={color} fontSize={size} style={{ fontFamily: font }}>{text}</text>
    </svg>
  );
}

// two invented routes through made-up streets, in a 396 x 156 box (drawn in red, 1.2px)
export const ROUTES = [
  "M4 118 L38 104 L52 112 L88 96 L96 76 L130 70 L142 88 L176 90 L184 112 L214 118 L232 104 L236 82 L262 74 L284 60 L300 66 L318 48 L346 44 L372 30 L392 34",
  "M12 66 L40 58 L70 60 L84 40 L110 18 L142 26 L164 22 L176 40 L208 46 L226 38 L248 52 L278 56 L306 62 L330 84 L360 92 L364 116 L334 128 L326 140 L296 134 L272 118 L246 122 L214 112 L190 118 L160 104 L134 110 L108 96 L80 100 L54 88 L30 96 L12 66",
];

export function Route({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 396 156" fill="none" aria-hidden="true">
      <path d={ROUTES[i % ROUTES.length]} stroke="#c75d5f" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** small running figure for the next-run bar */
export function Runner({ className = "" }: { className?: string }) {
  return <Flag className={className} />;
}
