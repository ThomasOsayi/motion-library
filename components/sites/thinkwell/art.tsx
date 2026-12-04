import { C } from "./person";

/* Original Thinkwell artwork: mark, timeline ribbon, hills, clouds, doodles and icons. */

export const MARK_D = "M30 40C14 40 6 31 6 21.5C6 11 15 4 27 4C40 4 50 11.5 50 22C50 32.5 41 40 29 40L23 40L13 49L15.5 39";
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`tw-mark ${className}`} viewBox="0 0 56 54" fill="none" aria-hidden="true">
      <path d={MARK_D} stroke={C.g} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={20} cy={22} r={4} fill={C.g} />
      <circle cx={36} cy={22} r={4} fill={C.g} />
    </svg>
  );
}
export function Logo() {
  return (
    <span className="tw-logo">
      <Mark />
      <span className="tw-logo_word">Think<span>well</span></span>
    </span>
  );
}

/* preloader mark: line draws, the two dots pop in, the spark springs up */
export function PreMark() {
  return (
    <svg className="pre-svg" viewBox="0 0 56 64" fill="none" aria-hidden="true">
      <g transform="translate(0 10)">
        <path data-pre-line="" d={MARK_D} stroke={C.g} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <circle data-pre-dot="" cx={20} cy={22} r={4} fill={C.g} />
        <circle data-pre-dot="" cx={36} cy={22} r={4} fill={C.g} />
      </g>
      <ellipse data-pre-spark="" cx={46} cy={6} rx={4} ry={4.5} fill={C.g} />
    </svg>
  );
}

/* ---------- the timeline ribbon (desktop and phone routes) ---------- */
export const SNAKE = {
  d: { vb: [1000, 3200], w: 250, path: "M560 40C330 110 210 300 330 470S760 640 720 900S290 1180 330 1440S770 1730 650 1960S200 2160 300 2420S770 2700 610 2960S500 3140 500 3260" },
  m: { vb: [1000, 11600], w: 470, path: "M620 120C200 600 120 1500 520 1900S1050 3000 760 3700S-50 4500 160 5300S1100 6300 820 7000S-80 7800 200 8600S1080 9600 700 10300S500 11200 500 11700" },
};
export function Snake({ k }: { k: "d" | "m" }) {
  const s = SNAKE[k];
  return (
    <svg className={`snake snake-${k}`} viewBox={`0 0 ${s.vb[0]} ${s.vb[1]}`} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`sh-${k}`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6FB948" /><stop offset="1" stopColor={C.g} /></linearGradient>
      </defs>
      <path data-snake="" d={s.path} fill="none" stroke={C.g} strokeWidth={s.w} strokeLinecap="round" />
    </svg>
  );
}

/* ---------- hills at the end of the timeline ---------- */
export function Hills({ layer }: { layer: "back" | "mid" | "front" }) {
  if (layer === "back")
    return (
      <svg className="hill hill-back" viewBox="0 0 1500 420" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 220Q160 120 320 180T640 150T980 170T1300 120T1500 160V420H0Z" fill="#77C64E" />
        {[[180, 170], [520, 150], [880, 160], [1240, 128]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={34} fill="#62B23D" /><circle cx={30} cy={8} r={26} fill="#62B23D" /><circle cx={-28} cy={10} r={24} fill="#62B23D" /></g>)}
      </svg>
    );
  if (layer === "mid")
    return (
      <svg className="hill hill-mid" viewBox="0 0 1500 220" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 110Q200 30 420 90T840 70T1220 60T1500 90V220H0Z" fill="#84CF5A" />
        {[[120, 84], [460, 82], [760, 70], [1100, 58], [1400, 80]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M0 0v-30" stroke="#3E9A3A" strokeWidth={4} /><circle cy={-34} r={11} fill={[C.r, C.y, C.p, C.b, C.r][i]} /><circle cy={-34} r={4} fill={C.y} /></g>)}
      </svg>
    );
  return (
    <svg className="hill hill-front" viewBox="0 0 1500 280" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 120Q140 60 300 96T620 80T940 96T1260 66T1500 96V280H0Z" fill={C.g} />
      {[[60, 106], [340, 92], [700, 90], [1010, 90], [1330, 76]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M-14 0q4 -30 14 -36q10 6 14 36" fill="#5FB03A" /><path d="M10 0q10 -22 26 -24q-2 14 -14 24" fill="#5FB03A" /></g>)}
      {[[230, 96], [880, 92], [1180, 76]].map(([x, y], i) => <g key={"f" + i} transform={`translate(${x} ${y})`}><path d="M0 0v-24" stroke="#3E9A3A" strokeWidth={3} />{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-34} rx={5} ry={9} fill={C.w} transform={`rotate(${a} 0 -24)`} />)}<circle cy={-24} r={5} fill={C.y} /></g>)}
    </svg>
  );
}

export function Cloud({ className = "", w = 220 }: { className?: string; w?: number }) {
  return (
    <svg className={`cloud ${className}`} viewBox="0 0 220 70" width={w} aria-hidden="true">
      <path d="M14 62Q-2 62 6 48Q14 36 32 42Q34 18 62 22Q74 2 102 10Q126 0 138 24Q166 14 176 38Q204 32 210 52Q216 64 196 64Z" fill={C.w} />
      <path d="M40 56q30 -6 60 0" stroke="#E7E3D6" strokeWidth={4} fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- doodles scattered along the ribbon ---------- */
export const Doodle = {
  bubble: <svg viewBox="0 0 120 100" aria-hidden="true"><path d="M20 10h80q14 0 14 14v34q0 14 -14 14h-46l-22 20l4 -20h-16q-14 0 -14 -14v-34q0 -14 14 -14z" fill={C.w} stroke={C.ink} strokeWidth={3} /><circle cx={40} cy={42} r={6} fill={C.ink} /><circle cx={60} cy={42} r={6} fill={C.ink} /><circle cx={80} cy={42} r={6} fill={C.ink} /></svg>,
  chart: <svg viewBox="0 0 120 110" aria-hidden="true"><rect x={6} y={6} width={108} height={98} rx={10} fill={C.w} stroke={C.ink} strokeWidth={3} /><rect x={24} y={60} width={16} height={30} fill={C.r} /><rect x={52} y={40} width={16} height={50} fill={C.y} /><rect x={80} y={24} width={16} height={66} fill={C.b} /></svg>,
  squiggle: <svg viewBox="0 0 120 40" aria-hidden="true"><path d="M6 20q12 -16 24 0t24 0t24 0t24 0" fill="none" stroke={C.y} strokeWidth={9} strokeLinecap="round" /></svg>,
  squiggleB: <svg viewBox="0 0 120 40" aria-hidden="true"><path d="M6 20q12 -16 24 0t24 0t24 0t24 0" fill="none" stroke={C.b} strokeWidth={8} strokeLinecap="round" /></svg>,
  star: <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2L36 22L58 30L36 38L30 58L24 38L2 30L24 22Z" fill={C.p} /></svg>,
  starY: <svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2L36 22L58 30L36 38L30 58L24 38L2 30L24 22Z" fill={C.y} /></svg>,
  question: <svg viewBox="0 0 70 100" aria-hidden="true"><path d="M14 30Q14 8 36 8Q58 8 58 28Q58 42 42 50Q36 54 36 66" fill="none" stroke={C.r} strokeWidth={12} strokeLinecap="round" /><circle cx={36} cy={88} r={8} fill={C.r} /></svg>,
  sheet: <svg viewBox="0 0 90 110" aria-hidden="true"><path d="M8 8h56l18 18v76h-74z" fill={C.w} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" /><path d="M22 40h46M22 56h46M22 72h30" stroke={C.ink} strokeWidth={3} strokeLinecap="round" /></svg>,
  cup: <svg viewBox="0 0 90 100" aria-hidden="true"><path d="M14 30h52l-6 62h-40z" fill={C.r} /><path d="M10 22h60v10h-60z" fill={C.ink} /><path d="M66 46q20 0 16 18t-20 12" fill="none" stroke={C.ink} strokeWidth={5} /><path d="M30 14q-6 -8 0 -12M44 14q-6 -8 0 -12" stroke={C.ink} strokeWidth={3} fill="none" strokeLinecap="round" /></svg>,
  dots: <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx={12} cy={12} r={7} fill={C.b} /><circle cx={44} cy={20} r={5} fill={C.r} /><circle cx={24} cy={46} r={6} fill={C.y} /></svg>,
  trace: <svg viewBox="0 0 200 120" aria-hidden="true"><path d="M6 110C40 40 80 120 110 60S170 20 194 8" fill="none" stroke={C.ink} strokeWidth={2} strokeDasharray="7 8" strokeLinecap="round" /></svg>,
  heart: <svg viewBox="0 0 60 56" aria-hidden="true"><path d="M30 52C4 34 4 14 16 8Q26 4 30 16Q34 4 44 8Q56 14 30 52Z" fill={C.r} /></svg>,
};

/* ---------- icons ---------- */
export const Ico = {
  arrow: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6.5 4 10.5 8l-4 4" /></svg>,
  chev: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4" /></svg>,
  burger: <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 8.5h10M6 13.5h10" /></svg>,
  up: <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6.5 9 4.5 4.5 4.5-4.5" /></svg>,
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" /></svg>,
  check: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 20C4 14.5 3 9.5 6 6.5c2.2-2.2 5-1.4 6 1 1-2.4 3.8-3.2 6-1 3 3 2 8-6 13.5Z" /></svg>,
};

/* fictional client monograms: a coloured shape and initials */
export function Monogram({ name, i }: { name: string; i: number }) {
  const cols = [C.r, C.b, C.y, C.g, C.p, C.o];
  const c = cols[i % cols.length];
  const ini = name.split(/[\s&]+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
  const shape = i % 3;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      {shape === 0 && <circle cx={20} cy={20} r={18} fill={c} />}
      {shape === 1 && <rect x={3} y={3} width={34} height={34} rx={9} fill={c} />}
      {shape === 2 && <path d="M20 2L38 20L20 38L2 20Z" fill={c} />}
      <text x={20} y={25} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink} fontFamily="inherit">{ini}</text>
    </svg>
  );
}
