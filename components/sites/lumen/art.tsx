// Generated art for Lumen: the Folio tablet (SVG), line drawings for its screen, icons and the grass field.

import type { CSSProperties } from "react";

/* ---------- screen drawings (original line art) ---------- */
function Flower() {
  const petals = (cx: number, cy: number, r: number, n: number, rot = 0) =>
    Array.from({ length: n }, (_, i) => {
      const a = rot + (i / n) * 360;
      return <ellipse key={i} cx={cx} cy={cy - r} rx={r * 0.42} ry={r} transform={`rotate(${a} ${cx} ${cy})`} />;
    });
  return (
    <g fill="none" stroke="var(--lm-ink, #3a3832)" strokeWidth="1.1" strokeLinecap="round">
      <path d="M150 360 C148 300 140 250 152 190 C160 150 150 120 140 96" />
      <path d="M151 300 C180 290 200 270 214 244 C190 250 168 268 151 300" />
      <path d="M150 262 C120 254 100 236 88 210 C112 214 134 232 150 262" />
      <path d="M152 222 C176 214 192 196 198 176" />
      <path d="M100 218 l12 6 M104 226 l14 4 M190 254 l-12 6 M196 246 l-14 6" opacity=".6" />
      <g>{petals(140, 96, 26, 6, 10)}</g>
      <circle cx="140" cy="96" r="9" />
      <circle cx="140" cy="96" r="4" />
      <g>{petals(198, 168, 16, 5, 30)}</g>
      <circle cx="198" cy="168" r="5" />
      <g opacity=".75">{petals(96, 150, 14, 5, -20)}</g>
      <path d="M96 150 C110 170 128 186 150 200" />
      <path d="M120 330 h60" opacity=".35" />
      <path d="M126 338 h48" opacity=".25" />
    </g>
  );
}

function Hatch() {
  // an engraved stone: concentric contour rings with hatching
  return (
    <g fill="none" stroke="var(--lm-ink, #2d2b26)" strokeWidth="1" strokeLinecap="round">
      {Array.from({ length: 14 }, (_, i) => {
        const k = 1 - i * 0.065;
        return <path key={i} d={`M${150 - 92 * k} ${200 - 10 * k} C${150 - 96 * k} ${120 - 40 * k} ${150 + 60 * k} ${110 - 60 * k} ${150 + 94 * k} ${190 - 20 * k} C${150 + 110 * k} ${260 + 20 * k} ${150 - 30 * k} ${320 + 40 * k} ${150 - 92 * k} ${200 - 10 * k}Z`} opacity={0.35 + i * 0.045} />;
      })}
      {Array.from({ length: 22 }, (_, i) => <path key={"h" + i} d={`M${70 + i * 8} ${290 - (i % 5) * 6} l10 -16`} opacity=".45" />)}
      <path d="M40 330 H260 M40 70 H260" opacity=".25" />
    </g>
  );
}

function Grasses() {
  return (
    <g fill="none" stroke="var(--lm-ink, #343228)" strokeWidth="1" strokeLinecap="round" opacity=".8">
      {Array.from({ length: 26 }, (_, i) => {
        const x = 40 + i * 9 + ((i * 37) % 11);
        const h = 120 + ((i * 53) % 130);
        const b = ((i * 29) % 40) - 20;
        return <path key={i} d={`M${x} 370 C${x + b * 0.3} ${370 - h * 0.5} ${x + b} ${370 - h * 0.8} ${x + b * 1.4} ${370 - h}`} />;
      })}
      {Array.from({ length: 9 }, (_, i) => <ellipse key={"s" + i} cx={60 + i * 24} cy={150 + ((i * 41) % 70)} rx="3" ry="9" transform={`rotate(${(i * 23) % 40 - 20} ${60 + i * 24} ${150 + ((i * 41) % 70)})`} />)}
    </g>
  );
}

export type DeviceProps = { drawing?: "flower" | "stone" | "grass" | "none"; land?: boolean; sleeve?: string; className?: string; style?: CSSProperties };

/** The Folio tablet: rounded matte body, paper-like screen. Colours come from CSS vars so scroll can tween them:
 *  --lm-body, --lm-screen, --lm-ink. */
export function Device({ drawing = "flower", land = false, sleeve, className = "", style }: DeviceProps) {
  const W = 300, H = 400;
  return (
    <div className={`lm-device ${land ? "is-land" : ""} ${className}`} style={style} aria-hidden="true">
      <svg viewBox={`${sleeve ? -14 : 0} ${sleeve ? -14 : 0} ${W + (sleeve ? 28 : 0)} ${H + (sleeve ? 28 : 0)}`} preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="lmBodyShade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".28" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".16" />
          </linearGradient>
          <radialGradient id="lmPaper" cx=".4" cy=".35" r=".9">
            <stop offset="0" stopColor="#fff" stopOpacity=".22" />
            <stop offset="1" stopColor="#000" stopOpacity=".06" />
          </radialGradient>
        </defs>
        {sleeve && <rect x="-14" y="-14" width={W + 28} height={H + 28} rx="48" fill={sleeve} />}
        <rect x="0" y="0" width={W} height={H} rx="36" fill="var(--lm-body, #e8e2d6)" />
        <rect x="0" y="0" width={W} height={H} rx="36" fill="url(#lmBodyShade)" />
        <rect x="1.5" y="1.5" width={W - 3} height={H - 3} rx="35" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
        <rect x="24" y="26" width={W - 48} height={H - 52} rx="5" fill="var(--lm-screen, #dcd6c9)" />
        <g style={{ mixBlendMode: "multiply" }}>
          {drawing === "flower" && <Flower />}
          {drawing === "stone" && <Hatch />}
          {drawing === "grass" && <Grasses />}
        </g>
        <rect x="24" y="26" width={W - 48} height={H - 52} rx="5" fill="url(#lmPaper)" />
      </svg>
    </div>
  );
}

/* ---------- icons (line, 24 grid) ---------- */
const P: Record<string, string> = {
  fps: "M4 4h16v16H4z M8 15V9h3 M8 12h2.5 M13 15V9h2a1.5 1.5 0 010 3h-2 M7 18h10",
  smile: "M12 3a9 9 0 110 18 9 9 0 010-18z M8.5 14.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2 M9 9.5v1.5 M15 9.5v1.5",
  heart: "M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z M4 4l2 2 M20 4l-2 2",
  eye: "M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z M12 9a3 3 0 110 6 3 3 0 010-6z M4 4l16 16",
  battery: "M3 8h15v8H3z M18 10.5h2v3h-2 M5.5 10v4 M8 10v4 M10.5 10v4",
  sun: "M12 8a4 4 0 110 8 4 4 0 010-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M4.9 4.9l2.1 2.1 M17 17l2.1 2.1 M4.9 19.1L7 17 M17 7l2.1-2.1",
  moon: "M15 4a8 8 0 108 10 6.5 6.5 0 01-8-10z M5 6h3l-3 3h3",
  flicker: "M12 7a5 5 0 110 10 5 5 0 010-10z M12 7v10 M12 2v2 M12 20v2 M2 12h2 M20 12h2",
  flame: "M12 3c2 3 5 5 5 9a5 5 0 01-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-7.5z M6 21h12",
  note: "M6 3h9l3 3v15H6z M9 9h6 M9 12h6 M9 15h4 M15 3v3h3",
  apps: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
  book: "M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z M12 6v14",
  wave: "M3 12c2-4 4-4 6 0s4 4 6 0 4-4 6 0 M3 17c2-4 4-4 6 0s4 4 6 0 4-4 6 0",
  mail: "M3 6h18v12H3z M3 6l9 7 9-7",
  globe: "M12 3a9 9 0 110 18 9 9 0 010-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18",
  calendar: "M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5 M8 14h3 M13 14h3 M8 17h3",
  pen: "M15 4l5 5L9 20H4v-5z M13 6l5 5",
  chat: "M4 5h16v11H9l-5 4z M8 9h8 M8 12h5",
  map: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z M9 4v14 M15 6v14",
  device: "M6 3h12a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2z M8 6h8v10H8z M2 9l1 1 M2 14l1-1 M22 9l-1 1 M22 14l-1-1 M12 0v1 M9 1l.5 1 M15 1l-.5 1",
  specs: "M5 3h10l4 4v14H5z M8 9h8 M8 12h8 M8 15h8 M8 18h5 M3 6a2 2 0 104 0 2 2 0 00-4 0z",
  faq: "M3 5h12v8H8l-3 3v-3H3z M10 15v2h6l3 3v-3h2V9h-4 M7 9h4",
  help: "M5 4h14v12h-5l-4 4v-4H5z M10 8.5a2 2 0 114 0c0 1.5-2 1.5-2 3 M12 13.5v.5",
};

export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={`lm-ico ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[name] ?? P.apps} />
    </svg>
  );
}

export function Phases({ className = "" }: { className?: string }) {
  return (
    <svg className={`lm-phases ${className}`} viewBox="0 0 48 12" aria-hidden="true">
      <circle cx="6" cy="6" r="5" fill="currentColor" />
      <path d="M24 1a5 5 0 010 10z" fill="currentColor" /><circle cx="24" cy="6" r="4.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M40 1.5a5 5 0 102.5 9.3 4 4 0 01-2.5-9.3z" fill="currentColor" />
    </svg>
  );
}

/** Logo mark: a sun half-set into a page fold */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="10.5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M5.5 17.5h21" stroke="currentColor" strokeWidth="3" />
      <path d="M8 17.5a8 8 0 0016 0z" fill="currentColor" />
    </svg>
  );
}

/** Sunburst made of dashed rays */
export function Burst({ className = "", dashed = true, color = "currentColor" }: { className?: string; dashed?: boolean; color?: string }) {
  const rays = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r0 = 22 + (i % 3) * 6, r1 = 80 + (i % 4) * 9;
    const f = (v: number) => Math.round(v * 100) / 100;
    return { x0: f(100 + Math.cos(a) * r0), y0: f(100 + Math.sin(a) * r0), x1: f(100 + Math.cos(a) * r1), y1: f(100 + Math.sin(a) * r1) };
  });
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden="true">
      <g stroke={color} strokeWidth={dashed ? 2.4 : 3} strokeLinecap="round" strokeDasharray={dashed ? "6 7" : "18 5"}>
        {rays.map((r, i) => <line key={i} x1={r.x0} y1={r.y0} x2={r.x1} y2={r.y1} />)}
      </g>
      <circle cx="100" cy="100" r={dashed ? 4 : 9} fill={color} />
      {!dashed && <circle cx="100" cy="100" r="15" fill="none" stroke={color} strokeWidth="2.5" />}
    </svg>
  );
}

/* ---------- grass field (generated once into a canvas) ---------- */
export function paintGrass(canvas: HTMLCanvasElement) {
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(1.5, devicePixelRatio || 1);
  const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  canvas.width = w; canvas.height = h;
  const c = canvas.getContext("2d")!;
  let s = 11;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  c.fillStyle = "#26250f";
  c.fillRect(0, 0, w, h);
  // soft patches of light and shade
  for (let i = 0; i < 26; i++) {
    const x = rnd() * w, y = rnd() * h, rr = (0.1 + rnd() * 0.25) * Math.max(w, h);
    const g = c.createRadialGradient(x, y, 0, x, y, rr);
    const light = rnd() > 0.5;
    g.addColorStop(0, light ? "rgba(120,110,40,.35)" : "rgba(10,12,4,.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  const pal = ["#3d3d17", "#4f4c1d", "#5e5822", "#6f6427", "#857632", "#9b8a3e", "#2e2f12", "#b7a24c", "#47501f"];
  const n = Math.round((w * h) / 34);
  c.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h;
    const len = (5 + rnd() * 14) * dpr, a = rnd() * Math.PI * 2;
    c.strokeStyle = pal[(rnd() * pal.length) | 0];
    c.globalAlpha = 0.55 + rnd() * 0.45;
    c.lineWidth = (0.7 + rnd() * 1.3) * dpr;
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(a + 0.4) * len * 0.5, y + Math.sin(a + 0.4) * len * 0.5, x + Math.cos(a) * len, y + Math.sin(a) * len);
    c.stroke();
  }
  c.globalAlpha = 1;
  const v = c.createRadialGradient(w * 0.55, h * 0.5, Math.min(w, h) * 0.2, w * 0.55, h * 0.5, Math.max(w, h) * 0.75);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,.55)");
  c.fillStyle = v; c.fillRect(0, 0, w, h);
}

export function Petal({ className = "", color = "#d9876a" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 90" aria-hidden="true">
      <path d="M30 2C52 20 58 52 40 80c-6 8-16 8-22 0C2 54 8 20 30 2z" fill={color} />
      <path d="M30 8C34 34 33 58 28 84" stroke="#00000022" strokeWidth="1.5" fill="none" />
    </svg>
  );
}
