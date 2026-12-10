// Original generated illustrations for the feature-card grounds (no reference artwork is used).
// Each ground is drawn taller than its card (the parallax layer is 140% of the frame) and sliced to fit.
import { F } from "./content";

const W = 1180, H = 680;
// round so server and browser maths print the same attribute strings (hydration)
const q = (n: number) => Math.round(n * 10) / 10;

/* ---------- Morrow: paper ground, rows of "Aa", two sunburst motifs of arrows round a dot ---------- */
function Burst({ cx, cy }: { cx: number; cy: number }) {
  const n = 12;
  return (
    <g>
      <circle cx={cx} cy={cy} r={64} fill="none" stroke="#111" strokeWidth={2} />
      <path d={`M${cx - 40} ${cy - 46} q 18 -30 44 -26 q 30 6 30 36`} fill="none" stroke="#111" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={19} fill="#111" />
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.13;
        const r0 = 24, r1 = 132 + (i % 3) * 14;
        const x0 = q(cx + Math.cos(a) * r0), y0 = q(cy + Math.sin(a) * r0), x1 = q(cx + Math.cos(a) * r1), y1 = q(cy + Math.sin(a) * r1);
        const ha = 0.42, hl = 15;
        const hx1 = q(x1 - Math.cos(a - ha) * hl), hy1 = q(y1 - Math.sin(a - ha) * hl), hx2 = q(x1 - Math.cos(a + ha) * hl), hy2 = q(y1 - Math.sin(a + ha) * hl);
        const tx = q(cx + Math.cos(a) * (r1 + 34)), ty = q(cy + Math.sin(a) * (r1 + 34) + 10);
        return (
          <g key={i}>
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#111" strokeWidth={2.2} />
            <path d={`M${hx1} ${hy1}L${x1} ${y1}L${hx2} ${hy2}Z`} fill="#111" />
            {i % 2 === 0 && <text x={tx} y={ty} textAnchor="middle" fontSize={28} fontWeight={600} style={{ fontFamily: F.morrow }} fill="#111">Aa</text>}
          </g>
        );
      })}
    </g>
  );
}
export function MorrowGround() {
  const rows = [70, 610];
  return (
    <svg className="kw-ground" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width={W} height={H} fill="#d4d1c8" />
      {rows.map((y, r) => Array.from({ length: 9 }, (_, i) => (
        <text key={`${r}-${i}`} x={40 + i * 140 + (r ? 60 : 0)} y={y + (i % 2) * 22} fontSize={30} fontWeight={600} style={{ fontFamily: F.morrow }} fill="#111">Aa</text>
      )))}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${120 + i * 150} ${130 + (i % 2) * 20} q ${-14} ${-30} ${8} ${-52} q ${20} ${-20} ${-4} ${-44}`} fill="none" stroke="#111" strokeWidth={2} />
      ))}
      <Burst cx={170} cy={345} />
      <Burst cx={1010} cy={345} />
    </svg>
  );
}

/* ---------- Bobbin: deep blue ground with spirograph loops in pale grey ---------- */
function spiro(cx: number, cy: number, R: number, r: number, d: number, s: number, turns: number, steps = 900) {
  let p = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2 * turns;
    const x = cx + s * ((R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t));
    const y = cy + s * ((R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t));
    p += `${i ? "L" : "M"}${Math.round(x)} ${Math.round(y)}`;
  }
  return p;
}
const SPIROS = [
  { d: spiro(590, 340, 100, 37, 80, 1.45, 37), w: 1.6 },
  { d: spiro(190, 150, 90, 30, 60, 1.25, 3), w: 1.5 },
  { d: spiro(1010, 150, 80, 48, 60, 1.25, 3), w: 1.5 },
  { d: spiro(190, 560, 70, 24, 50, 1.5, 1), w: 1.5 },
  { d: spiro(1020, 600, 100, 21, 30, 1.35, 7), w: 1.3 },
];
export function BobbinGround() {
  return (
    <svg className="kw-ground" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width={W} height={H} fill="#0a0ae0" />
      {SPIROS.map((s, i) => (
        <g key={i} fill="none" stroke="#e6e6ef" strokeOpacity={0.75}>
          <path d={s.d} strokeWidth={s.w} />
          <path d={s.d} strokeWidth={s.w * 0.6} transform="translate(3 2)" strokeOpacity={0.45} />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Brunt: red ground with chunky outlined arrows meeting at round knots ---------- */
function Arrow({ x, y, a }: { x: number; y: number; a: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M-26 0 L-26 -150 L-62 -150 L0 -230 L62 -150 L26 -150 L26 0 Z" fill="#6e3030" fillOpacity={0.7} stroke="#2b0505" strokeWidth={9} strokeLinejoin="round" />
      <circle cx={0} cy={-95} r={13} fill="#2b0505" fillOpacity={0.5} />
    </g>
  );
}
function Knot({ x, y }: { x: number; y: number }) {
  return (
    <g>
      {[0, 90, 180, 270].map((a) => <Arrow key={a} x={x} y={y} a={a + 45} />)}
      <circle cx={x} cy={y} r={42} fill="#6e3030" stroke="#2b0505" strokeWidth={9} />
      <text x={x} y={y + 13} textAnchor="middle" fontSize={38} fontWeight={800} style={{ fontFamily: F.brunt }} fill="#2b0505">B</text>
    </g>
  );
}
export function BruntGround() {
  return (
    <svg className="kw-ground" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width={W} height={H} fill="#fa0a0a" />
      <Knot x={140} y={170} />
      <Knot x={1040} y={170} />
      <Knot x={590} y={610} />
      <Knot x={140} y={720} />
      <Knot x={1040} y={720} />
    </svg>
  );
}

/* ---------- Microsite: olive ground, weight diagram of rings, ellipses and labelled stops ---------- */
const STOPS = ["Hairline", "Light", "Regular", "Medium", "Semibold", "Bold", "Black"];
function Rings({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle r={210} fill="#3e6a2e" />
      <ellipse rx={200} ry={46} fill="#b9b9b2" />
      <ellipse rx={104} ry={30} fill="#4f7598" stroke="#1a1a1a" strokeWidth={1} />
      <ellipse rx={46} ry={18} fill="#a8553c" stroke="#1a1a1a" strokeWidth={1} />
      <text y={6} textAnchor="middle" fontSize={17} fontWeight={600} style={{ fontFamily: F.morrow }} fill="#1a1a1a">Morrow</text>
      <path d="M-200 0 C -120 -160 120 -160 200 0" fill="none" stroke="#1a1a1a" strokeWidth={1} />
      <path d="M-120 -170 C -40 0 40 0 120 170" fill="none" stroke="#1a1a1a" strokeWidth={1} />
      <circle cx={-200} cy={0} r={4} fill="#1a1a1a" />
      <circle cx={200} cy={0} r={4} fill="#1a1a1a" />
      <circle cx={-120} cy={-170} r={4} fill="#1a1a1a" />
    </g>
  );
}
export function MicroGround() {
  const labels: [number, number, number][] = [[120, 120, 0], [330, 150, 1], [80, 300, 2], [470, 420, 3], [930, 120, 4], [1080, 300, 5], [760, 560, 6], [300, 590, 1], [1000, 470, 2], [620, 120, 5]];
  return (
    <svg className="kw-ground" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width={W} height={H} fill="#827b2c" />
      <Rings cx={150} cy={420} s={0.95} />
      <Rings cx={1040} cy={420} s={0.95} />
      <Rings cx={590} cy={170} s={1} />
      <Rings cx={590} cy={720} s={0.8} />
      {labels.map(([x, y, i], k) => (
        <g key={k}>
          <circle cx={x} cy={y + 12} r={4} fill="#111" />
          <text x={x + 10} y={y} fontSize={24} fontWeight={i > 3 ? 700 : i === 0 ? 200 : 400} style={{ fontFamily: F.morrow }} fill="#111">{STOPS[i]}</text>
        </g>
      ))}
    </svg>
  );
}


/* ---------- Monthly drop: a plaid coach jacket with a red emblem, flat on pale grey ---------- */
export function DropGround() {
  return (
    <svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <pattern id="kw-plaid" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="#3a3a30" />
          <rect width="26" height="9" y="8" fill="#55553f" fillOpacity="0.8" />
          <rect width="9" height="26" x="8" fill="#55553f" fillOpacity="0.8" />
          <path d="M0 12.5h26M12.5 0v26" stroke="#1c1c16" strokeWidth="1.6" />
          <path d="M0 3h26M3 0v26" stroke="#7a7a5c" strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="600" height="700" fill="#f0f1f5" />
      <g transform="translate(75 30) scale(0.75)">
        <path d="M224 70 Q300 92 376 70 L470 110 Q520 150 548 320 L560 405 Q540 416 512 412 L478 250 L470 430 Q300 452 130 430 L122 250 L88 412 Q60 416 40 405 L52 320 Q80 150 130 110 Z"
          fill="url(#kw-plaid)" stroke="#222" strokeWidth="2" strokeLinejoin="round" />
        <path d="M224 70 Q300 120 376 70" fill="none" stroke="#222" strokeWidth="3" />
        <path d="M130 410 Q300 432 470 410 L470 440 Q300 462 130 440 Z" fill="#2e2e26" />
        <g>
          <circle cx="300" cy="250" r="78" fill="none" stroke="#e8331c" strokeWidth="10" />
          <text x="300" y="290" textAnchor="middle" fontSize="118" fontWeight={700} style={{ fontFamily: F.morrow }} fill="#e8331c">K</text>
        </g>
      </g>
    </svg>
  );
}

export const GROUNDS = { morrow: MorrowGround, bobbin: BobbinGround, brunt: BruntGround, micro: MicroGround } as const;
