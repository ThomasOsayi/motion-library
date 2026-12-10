// Zumi Mate sticker scenes: original flat illustrations drawn in SVG for this replica (flowers, leaves,
// sun bursts, citrus, clouds, fruit and a little mascot). Each flavour has a left and a right half, both on a
// 640 x 800 artboard that matches half of a 1280 x 800 screen. Groups carry an idle class (sw, bob, spin,
// pulse) that only runs on the step that is on screen.
import type { ReactNode } from "react";

const INK = "#0e0e0e";
// trig rounded so server and browser render identical path strings
const C = (t: number) => Math.round(Math.cos(t) * 1e4) / 1e4;
const S = (t: number) => Math.round(Math.sin(t) * 1e4) / 1e4;
type G = { x: number; y: number; s?: number; r?: number; cls?: string; children: ReactNode };
const At = ({ x, y, s = 1, r = 0, cls, children }: G) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g className={cls}>{children}</g>
  </g>
);

/* ---------- primitives (drawn around 0,0) ---------- */

function Flower({ id, a = "#ffd372", b = "#f15b40", petals = 5, r = 60, eye = "#fff" }: { id: string; a?: string; b?: string; petals?: number; r?: number; eye?: string }) {
  const pr = r * 0.5;
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="50%" cy="50%" r="60%">
          <stop offset="0.2" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      </defs>
      {Array.from({ length: petals }, (_, i) => {
        const t = (i / petals) * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={C(t) * r * 0.52} cy={S(t) * r * 0.52} r={pr} fill={`url(#${id})`} />;
      })}
      <circle r={r * 0.42} fill={`url(#${id})`} />
      <circle r={r * 0.2} fill={eye} />
    </g>
  );
}

function Leaf({ c = "#2f7d32", v = "#cfe8b8", w = 60, h = 150, veins = 5 }: { c?: string; v?: string; w?: number; h?: number; veins?: number }) {
  const d = `M0 ${h / 2} C ${w * 0.9} ${h * 0.25}, ${w * 0.8} ${-h * 0.3}, 0 ${-h / 2} C ${-w * 0.8} ${-h * 0.3}, ${-w * 0.9} ${h * 0.25}, 0 ${h / 2} Z`;
  return (
    <g>
      <path d={d} fill={c} />
      <path d={`M0 ${h / 2 + 12} L0 ${-h / 2 + 10}`} stroke={v} strokeWidth={3} strokeLinecap="round" />
      {Array.from({ length: veins }, (_, i) => {
        const y = h / 2 - ((i + 1) * h) / (veins + 1.4);
        const k = 1 - Math.abs(y) / (h / 2);
        return (
          <g key={i} stroke={v} strokeWidth={2.4} fill="none" strokeLinecap="round">
            <path d={`M0 ${y} q ${w * 0.32 * k + 6} ${-10} ${w * 0.55 * k + 8} ${-26}`} />
            <path d={`M0 ${y} q ${-(w * 0.32 * k + 6)} ${-10} ${-(w * 0.55 * k + 8)} ${-26}`} />
          </g>
        );
      })}
    </g>
  );
}

function Burst({ c = "#ffd372", r = 140, n = 12, inner = 0.55 }: { c?: string; r?: number; n?: number; inner?: number }) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const t = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r * inner : r * (i % 4 === 0 ? 1 : 0.86);
    pts.push(`${(C(t) * rr).toFixed(1)},${(S(t) * rr).toFixed(1)}`);
  }
  return <polygon points={pts.join(" ")} fill={c} strokeLinejoin="round" />;
}

function Sparkle({ c = "#fff", r = 18 }: { c?: string; r?: number }) {
  const k = r * 0.22;
  return <path d={`M0 ${-r} Q ${k} ${-k} ${r} 0 Q ${k} ${k} 0 ${r} Q ${-k} ${k} ${-r} 0 Q ${-k} ${-k} 0 ${-r} Z`} fill={c} />;
}

function Lime({ r = 52, c = "#3f8f2f", line = "#cfe8b8" }: { r?: number; c?: string; line?: string }) {
  return (
    <g>
      <circle r={r} fill={c} />
      <path d={`M${-r * 0.9} ${-r * 0.2} Q 0 ${-r * 0.55} ${r * 0.92} ${-r * 0.05}`} stroke={line} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${-r * 0.55} ${r * 0.8} Q ${-r * 0.1} ${0} ${r * 0.1} ${-r * 0.95}`} stroke={line} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M${r * 0.3} ${r * 0.92} Q ${r * 0.45} ${r * 0.2} ${r * 0.95} ${r * 0.25}`} stroke={line} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
}

function Wedge({ r = 80, rind = "#2f7d32", flesh = "#9bd36a", pith = "#eaf6d2", seg = 4 }: { r?: number; rind?: string; flesh?: string; pith?: string; seg?: number }) {
  const arc = (rr: number) => `M${-rr} 0 A ${rr} ${rr} 0 0 0 ${rr} 0 Z`;
  return (
    <g>
      <path d={arc(r)} fill={rind} />
      <path d={arc(r * 0.88)} fill={pith} />
      <path d={arc(r * 0.8)} fill={flesh} />
      {Array.from({ length: seg - 1 }, (_, i) => {
        const t = Math.PI - ((i + 1) / seg) * Math.PI;
        return <path key={i} d={`M0 0 L ${C(t) * r * 0.8} ${S(t) * r * 0.8}`} stroke={pith} strokeWidth={5} />;
      })}
      <circle r={6} fill={pith} />
    </g>
  );
}

function Slice({ r = 80, rind = "#f15b40", flesh = "#e72f63", pith = "#ffe9c9", seg = 8 }: { r?: number; rind?: string; flesh?: string; pith?: string; seg?: number }) {
  return (
    <g>
      <circle r={r} fill={rind} />
      <circle r={r * 0.88} fill={pith} />
      {Array.from({ length: seg }, (_, i) => {
        const a0 = (i / seg) * Math.PI * 2 + 0.05, a1 = ((i + 1) / seg) * Math.PI * 2 - 0.05, rr = r * 0.8;
        return <path key={i} d={`M${C(a0) * 8} ${S(a0) * 8} L ${C(a0) * rr} ${S(a0) * rr} A ${rr} ${rr} 0 0 1 ${C(a1) * rr} ${S(a1) * rr} Z`} fill={flesh} />;
      })}
    </g>
  );
}

function CloudOval({ rx = 72, ry = 152, sky = "#88c1f8", cloud = "#fff", id }: { rx?: number; ry?: number; sky?: string; cloud?: string; id: string }) {
  return (
    <g>
      <defs><clipPath id={id}><ellipse rx={rx} ry={ry} /></clipPath></defs>
      <ellipse rx={rx} ry={ry} fill={sky} />
      <g clipPath={`url(#${id})`} fill={cloud}>
        <g className="zm-drift"><circle cx={30} cy={-80} r={22} /><circle cx={58} cy={-72} r={18} /><rect x={10} y={-72} width={90} height={22} /></g>
        <g className="zm-drift zm-drift-2"><circle cx={-20} cy={0} r={26} /><circle cx={14} cy={-8} r={30} /><circle cx={48} cy={4} r={22} /><rect x={-60} y={2} width={140} height={26} /></g>
        <g className="zm-drift"><circle cx={-6} cy={80} r={30} /><circle cx={36} cy={70} r={36} /><circle cx={74} cy={88} r={24} /><rect x={-80} y={88} width={170} height={60} /></g>
      </g>
    </g>
  );
}

function Stem({ d, c = "#2f7d32", w = 9 }: { d: string; c?: string; w?: number }) {
  return <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />;
}

/** Original mascot: a round sprout buddy with a leaf on top, dotty cheeks and a wave. */
function Buddy({ body = "#f15b40", face = "#ffd372", leaf = "#2f7d32", ink = INK, deco = "#ffd372" }: { body?: string; face?: string; leaf?: string; ink?: string; deco?: string }) {
  return (
    <g>
      <path d="M-150 120 C -190 10, -150 -150, 0 -160 C 150 -168, 205 -40, 165 90 C 140 170, 60 200, -10 196 C -90 192, -135 170, -150 120 Z" fill={body} />
      <g className="zm-wave">
        <path d="M120 -40 C 170 -80, 190 -130, 176 -170" stroke={body} strokeWidth={34} strokeLinecap="round" fill="none" />
        <circle cx={176} cy={-176} r={26} fill={body} />
      </g>
      <path d="M-140 60 C -190 70, -205 110, -190 140" stroke={body} strokeWidth={30} strokeLinecap="round" fill="none" />
      <ellipse cx={-6} cy={-40} rx={112} ry={84} fill={face} />
      <g className="zm-blink">
        <ellipse cx={-48} cy={-52} rx={11} ry={16} fill={ink} />
        <ellipse cx={34} cy={-52} rx={11} ry={16} fill={ink} />
      </g>
      <circle cx={-78} cy={-14} r={15} fill="#f6b1cf" />
      <circle cx={68} cy={-14} r={15} fill="#f6b1cf" />
      <path d="M-30 -10 Q -6 22 20 -10" stroke={ink} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M0 -160 C -10 -200, -40 -230, -80 -228 C -70 -190, -40 -170, 0 -160 Z" fill={leaf} />
      <path d="M0 -160 C 20 -210, 60 -224, 96 -214 C 84 -178, 44 -160, 0 -160 Z" fill={leaf} />
      <g fill="none" stroke={deco} strokeWidth={6} strokeLinecap="round">
        <path d="M-110 80 l 22 18 l 18 -22 l 22 18 l 18 -22" />
        <path d="M30 120 q 20 -30 40 0 t 40 0" />
      </g>
      <g fill={deco}><circle cx={-40} cy={140} r={9} /><circle cx={110} cy={40} r={7} /><circle cx={-120} cy={20} r={6} /></g>
      <path d="M60 70 c -12 -16 -36 -6 -30 12 c 4 14 30 26 30 26 c 0 0 26 -12 30 -26 c 6 -18 -18 -28 -30 -12 z" fill="#e72f63" />
    </g>
  );
}

function SunShades({ r = 90 }: { r?: number }) {
  return (
    <g>
      <g className="zm-spin"><Burst c="#f15b40" r={r * 1.45} n={14} inner={0.72} /></g>
      <circle r={r} fill="#ffd372" />
      <path d={`M${-r * 0.8} ${-r * 0.12} h ${r * 1.6}`} stroke={INK} strokeWidth={8} />
      <rect x={-r * 0.74} y={-r * 0.24} width={r * 0.62} height={r * 0.42} rx={r * 0.18} fill={INK} />
      <rect x={r * 0.12} y={-r * 0.24} width={r * 0.62} height={r * 0.42} rx={r * 0.18} fill={INK} />
      <path d={`M${-r * 0.6} ${-r * 0.12} l ${r * 0.16} ${-r * 0.06}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      <path d={`M${-r * 0.34} ${r * 0.36} Q 0 ${r * 0.7} ${r * 0.34} ${r * 0.36}`} stroke={INK} strokeWidth={9} fill="#e72f63" strokeLinecap="round" />
    </g>
  );
}

function Planet({ r = 70, c = "#88c1f8", ring = "#ffd372", land = "#2b3d73" }: { r?: number; c?: string; ring?: string; land?: string }) {
  return (
    <g>
      <ellipse rx={r * 1.7} ry={r * 0.42} fill="none" stroke={ring} strokeWidth={r * 0.16} transform="rotate(-18)" />
      <circle r={r} fill={c} />
      <path d={`M${-r * 0.7} ${-r * 0.3} q ${r * 0.3} ${-r * 0.4} ${r * 0.6} ${-r * 0.1} t ${r * 0.5} ${r * 0.2} q ${-r * 0.2} ${r * 0.3} ${-r * 0.6} ${r * 0.15} z`} fill={land} />
      <path d={`M${-r * 0.2} ${r * 0.45} q ${r * 0.3} ${-r * 0.25} ${r * 0.7} ${-r * 0.05}`} stroke={land} strokeWidth={r * 0.14} fill="none" strokeLinecap="round" />
      <path d={`M${-r * 1.62} ${r * 0.3} A ${r * 1.7} ${r * 0.42} 0 0 0 ${r * 1.62} ${-r * 0.3}`} transform="rotate(-18)" fill="none" stroke={ring} strokeWidth={r * 0.16} />
    </g>
  );
}

function Moon({ r = 80 }: { r?: number }) {
  return (
    <g>
      <path d={`M${r * 0.2} ${-r} A ${r} ${r} 0 1 0 ${r * 0.9} ${r * 0.5} A ${r * 0.78} ${r * 0.78} 0 1 1 ${r * 0.2} ${-r} Z`} fill="#ffd372" />
      <circle cx={-r * 0.45} cy={-r * 0.05} r={r * 0.08} fill={INK} />
      <path d={`M${-r * 0.55} ${r * 0.3} q ${r * 0.2} ${r * 0.14} ${r * 0.36} 0`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={-r * 0.7} cy={r * 0.15} r={r * 0.09} fill="#f6b1cf" />
    </g>
  );
}

function Plum({ r = 46, c = "#2b3d73", hi = "#88c1f8" }: { r?: number; c?: string; hi?: string }) {
  return (
    <g>
      <path d={`M0 ${-r * 0.9} C ${r * 1.2} ${-r * 1.1}, ${r * 1.15} ${r}, 0 ${r} C ${-r * 1.15} ${r}, ${-r * 1.2} ${-r * 1.1}, 0 ${-r * 0.9} Z`} fill={c} />
      <path d={`M0 ${-r * 0.8} Q ${r * 0.18} 0 0 ${r * 0.9}`} stroke="#1a2650" strokeWidth={4} fill="none" />
      <ellipse cx={-r * 0.45} cy={-r * 0.3} rx={r * 0.14} ry={r * 0.3} fill={hi} opacity={0.8} transform={`rotate(18 ${-r * 0.45} ${-r * 0.3})`} />
      <path d={`M0 ${-r * 0.9} q 4 -20 14 -30`} stroke="#5b3a1e" strokeWidth={6} strokeLinecap="round" fill="none" />
    </g>
  );
}

function Rose({ r = 110, a = "#f6b1cf", b = "#e72f63" }: { r?: number; a?: string; b?: string }) {
  return (
    <g>
      {Array.from({ length: 5 }, (_, i) => {
        const t = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return <ellipse key={i} cx={C(t) * r * 0.5} cy={S(t) * r * 0.5} rx={r * 0.56} ry={r * 0.5} transform={`rotate(${(t * 180) / Math.PI + 90} ${C(t) * r * 0.5} ${S(t) * r * 0.5})`} fill={a} />;
      })}
      <circle r={r * 0.46} fill={b} />
      <path d={`M0 0 m ${-r * 0.06} 0 a ${r * 0.06} ${r * 0.06} 0 1 1 ${r * 0.12} 0 a ${r * 0.14} ${r * 0.14} 0 1 1 ${-r * 0.26} 0 a ${r * 0.24} ${r * 0.24} 0 1 1 ${r * 0.46} 0`} stroke={a} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={r * 0.62} cy={-r * 0.55} rx={r * 0.06} ry={r * 0.16} fill="#fff" opacity={0.9} transform={`rotate(35 ${r * 0.62} ${-r * 0.55})`} />
    </g>
  );
}

function Palm({ c = "#2f7d32", len = 240 }: { c?: string; len?: number }) {
  return (
    <g>
      <path d={`M0 0 Q ${len * 0.5} ${-len * 0.18} ${len} 0`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const x = (len * (i + 1)) / 10, y = -len * 0.18 * 4 * (x / len) * (1 - x / len), l = len * 0.3 * (1 - i / 12);
        return (
          <g key={i} fill={c}>
            <path d={`M${x} ${y} q ${l * 0.2} ${-l * 0.9} ${l * 0.6} ${-l} q ${-l * 0.1} ${l * 0.6} ${-l * 0.5} ${l}`} />
            <path d={`M${x} ${y} q ${l * 0.3} ${l * 0.8} ${l * 0.7} ${l * 0.9} q ${-l * 0.2} ${-l * 0.6} ${-l * 0.6} ${-l * 0.9}`} />
          </g>
        );
      })}
    </g>
  );
}

function Guava({ r = 90 }: { r?: number }) {
  return (
    <g>
      <circle r={r} fill="#7cbf4a" />
      <circle r={r * 0.88} fill="#eef7d6" />
      <circle r={r * 0.78} fill="#f47a9c" />
      <circle r={r * 0.4} fill="#e72f63" />
      {Array.from({ length: 10 }, (_, i) => {
        const t = (i / 10) * Math.PI * 2;
        return <ellipse key={i} cx={C(t) * r * 0.28} cy={S(t) * r * 0.28} rx={5} ry={8} transform={`rotate(${(t * 180) / Math.PI + 90} ${C(t) * r * 0.28} ${S(t) * r * 0.28})`} fill="#ffe9c9" />;
      })}
    </g>
  );
}

function Parasol({ r = 130 }: { r?: number }) {
  const cols = ["#e72f63", "#fff", "#ffd372", "#fff", "#88c1f8", "#fff"];
  return (
    <g>
      <path d={`M0 0 L ${r * 0.1} ${r * 1.5}`} stroke="#2b3d73" strokeWidth={9} strokeLinecap="round" />
      {cols.map((c, i) => {
        const a0 = Math.PI + (i / cols.length) * Math.PI, a1 = Math.PI + ((i + 1) / cols.length) * Math.PI;
        return <path key={i} d={`M0 0 L ${C(a0) * r} ${S(a0) * r} Q ${C((a0 + a1) / 2) * r * 0.86} ${S((a0 + a1) / 2) * r * 0.86 + 14} ${C(a1) * r} ${S(a1) * r} Z`} fill={c} />;
      })}
      <circle cy={-r * 0.02} r={8} fill="#2b3d73" />
    </g>
  );
}

function Bubbles({ c = "#fff", n = 6, spread = 120 }: { c?: string; n?: number; spread?: number }) {
  return (
    <g fill="none" stroke={c} strokeWidth={4}>
      {Array.from({ length: n }, (_, i) => <circle key={i} cx={((i * 53) % spread) - spread / 2} cy={-i * (spread / n)} r={6 + ((i * 7) % 12)} />)}
    </g>
  );
}

function Confetti({ cols = ["#e72f63", "#2b3d73", "#fff"], n = 9, w = 180 }: { cols?: string[]; n?: number; w?: number }) {
  return (
    <g strokeLinecap="round" strokeWidth={10}>
      {Array.from({ length: n }, (_, i) => <path key={i} d={`M${(i * 37) % w} ${((i * 61) % 140) - 70} l ${16 + (i % 3) * 8} ${-6}`} stroke={cols[i % cols.length]} />)}
    </g>
  );
}

/* ---------- scenes ---------- */

type Half = { left: ReactNode; right: ReactNode };

function Lime_Basil(k: string): Half {
  return {
    left: (
      <>
        <At x={400} y={68} cls="zm-spin"><Burst c="#ffd372" r={148} n={11} /></At>
        <At x={428} y={160} cls="zm-bob"><Lime r={54} /></At>
        <At x={112} y={170} r={-38} cls="zm-sw"><Leaf w={44} h={92} veins={0} c="#2f7d32" /></At>
        <Stem d="M250 470 C 230 560, 300 600, 260 700" />
        <Stem d="M262 560 C 320 560, 340 600, 360 640" />
        <At x={300} y={560} r={60} cls="zm-sw"><Leaf w={32} h={80} veins={2} /></At>
        <At x={214} y={612} r={-70} cls="zm-sw"><Leaf w={30} h={74} veins={2} /></At>
        <At x={230} y={355} s={0.98} r={-6} cls="zm-bob"><Buddy /></At>
        <At x={205} y={713} cls="zm-pulse"><Flower id={`${k}f1`} r={72} /></At>
        <At x={367} y={652} r={20} cls="zm-pulse"><Flower id={`${k}f2`} r={78} /></At>
        <At x={60} y={420} cls="zm-tw"><Sparkle c="#ffd372" r={14} /></At>
      </>
    ),
    right: (
      <>
        <Stem d="M420 150 C 400 230, 440 280, 380 330" />
        <Stem d="M380 330 C 420 360, 440 380, 452 420" />
        <At x={425} y={240} r={70} cls="zm-sw"><Leaf w={30} h={70} veins={2} /></At>
        <At x={360} y={250} r={-60} cls="zm-sw"><Leaf w={28} h={66} veins={2} /></At>
        <At x={497} y={303} cls="zm-bob"><CloudOval id={`${k}c`} /></At>
        <At x={415} y={135} cls="zm-pulse"><Flower id={`${k}f3`} r={60} /></At>
        <At x={322} y={308} r={14} cls="zm-pulse"><Flower id={`${k}f4`} r={62} /></At>
        <At x={292} y={570} cls="zm-spin"><Burst c="#ffd372" r={102} n={10} /></At>
        <At x={312} y={566} r={-28} cls="zm-bob"><Wedge r={70} /></At>
        <At x={330} y={680} r={-60} cls="zm-sw"><Leaf w={70} h={170} veins={6} /></At>
        <At x={485} y={760} r={-75} cls="zm-sw"><Leaf w={78} h={190} veins={6} /></At>
      </>
    ),
  };
}

function Blood_Orange(k: string): Half {
  return {
    left: (
      <>
        <At x={420} y={300} cls="zm-tw"><Sparkle c="#fff" r={16} /></At>
        <At x={110} y={560} s={1}><circle r={7} fill="none" stroke={INK} strokeWidth={3} /></At>
        <At x={84} y={530} s={1}><circle r={14} fill="none" stroke={INK} strokeWidth={3} /></At>
        <At x={210} y={330} r={-12} cls="zm-bob"><Slice r={150} /></At>
        <At x={410} y={150} r={30} cls="zm-sw"><Leaf w={48} h={120} veins={4} c="#2f7d32" /></At>
        <At x={160} y={640} cls="zm-spin"><Burst c="#f15b40" r={120} n={9} inner={0.6} /></At>
        <At x={160} y={640} r={-20} cls="zm-bob"><Wedge r={86} rind="#f15b40" flesh="#e72f63" pith="#ffe9c9" seg={5} /></At>
        <At x={360} y={520} cls="zm-bob"><Bubbles c="#fff" n={7} spread={140} /></At>
        <At x={400} y={720} r={-25} cls="zm-sw"><Confetti /></At>
        <At x={60} y={470} cls="zm-tw"><Sparkle c="#f15b40" r={20} /></At>
      </>
    ),
    right: (
      <>
        <At x={330} y={140} r={12} cls="zm-bob"><SunShades r={88} /></At>
        <At x={480} y={330} cls="zm-pulse"><Flower id={`${k}f1`} a="#fff" b="#f6b1cf" r={70} eye="#e72f63" /></At>
        <At x={250} y={460} r={-20} cls="zm-sw"><Confetti cols={["#2b3d73", "#f15b40", "#fff"]} /></At>
        <At x={470} y={620} r={18} cls="zm-bob"><Slice r={118} rind="#ffd372" flesh="#f15b40" /></At>
        <At x={290} y={700} r={-50} cls="zm-sw"><Leaf w={60} h={150} veins={5} /></At>
        <At x={580} y={110} cls="zm-tw"><Sparkle c="#fff" r={18} /></At>
      </>
    ),
  };
}

function Plum_Rose(k: string): Half {
  return {
    left: (
      <>
        <At x={170} y={180} r={-10} cls="zm-pulse"><Rose r={120} /></At>
        <At x={360} y={90} cls="zm-tw"><Sparkle c="#fff" r={22} /></At>
        <At x={170} y={520} r={-20} cls="zm-sw"><Leaf w={56} h={140} veins={5} c="#2b3d73" v="#88c1f8" /></At>
        <At x={140} y={600} r={-8} cls="zm-bob"><Plum r={58} /></At>
        <At x={230} y={630} r={14} cls="zm-bob"><Plum r={50} /></At>
        <At x={190} y={690} r={4} cls="zm-bob"><Plum r={46} /></At>
        <At x={400} y={420} cls="zm-tw"><Sparkle c="#ffd372" r={16} /></At>
        <At x={60} y={350} cls="zm-tw"><Sparkle c="#fff" r={12} /></At>
      </>
    ),
    right: (
      <>
        <At x={420} y={190} r={-10} cls="zm-bob"><Moon r={96} /></At>
        <At x={230} y={110} cls="zm-tw"><Sparkle c="#fff" r={18} /></At>
        <At x={560} y={330} cls="zm-tw"><Sparkle c="#fff" r={14} /></At>
        <Stem d="M160 760 C 220 640, 300 560, 420 520" c="#e72f63" w={34} />
        <Stem d="M190 780 C 250 660, 330 590, 440 560" c="#ffd372" w={22} />
        <At x={520} y={560} cls="zm-spin"><Planet r={86} /></At>
        <At x={320} y={430} r={30} cls="zm-pulse"><Flower id={`${k}f1`} a="#f6b1cf" b="#e72f63" r={56} /></At>
      </>
    ),
  };
}

function Guava_Punch(k: string): Half {
  return {
    left: (
      <>
        <At x={-10} y={250} r={-28} cls="zm-sw"><Palm len={300} /></At>
        <At x={20} y={520} r={-8} cls="zm-sw"><Palm len={260} c="#195e1c" /></At>
        <At x={230} y={380} r={-14} cls="zm-bob"><Guava r={120} /></At>
        <At x={420} y={140} cls="zm-tw"><Sparkle c="#fff" r={20} /></At>
        <At x={330} y={650} r={10} cls="zm-pulse"><Flower id={`${k}f1`} a="#ffd372" b="#e72f63" r={68} /></At>
        <At x={120} y={720} cls="zm-bob"><Bubbles c="#fff" n={6} spread={110} /></At>
      </>
    ),
    right: (
      <>
        <At x={420} y={230} r={16} cls="zm-sw"><Parasol r={150} /></At>
        <At x={250} y={110} cls="zm-tw"><Sparkle c="#fff" r={16} /></At>
        <At x={300} y={560} r={22} cls="zm-bob"><Guava r={80} /></At>
        <At x={500} y={640} r={-30} cls="zm-sw"><Leaf w={70} h={180} veins={6} c="#195e1c" /></At>
        <At x={560} y={470} cls="zm-tw"><Sparkle c="#ffd372" r={18} /></At>
        <At x={260} y={700} r={-15} cls="zm-sw"><Confetti cols={["#e72f63", "#ffd372", "#88c1f8"]} /></At>
      </>
    ),
  };
}

// index = flavour index (0 Blood Orange, 1 Plum & Rose, 2 Guava Punch, 3 Lime & Basil)
const SCENES = [Blood_Orange, Plum_Rose, Guava_Punch, Lime_Basil];

export function StepArt({ flavor, step }: { flavor: number; step: number }) {
  const s = SCENES[flavor](`zs${step}`);
  return (
    <>
      <div className="zm-half zm-left">
        <div className="zm-intro zm-intro-l">
          <svg viewBox="0 0 640 800" aria-hidden>{s.left}</svg>
        </div>
      </div>
      <div className="zm-half zm-right">
        <div className="zm-intro zm-intro-r">
          <svg viewBox="0 0 640 800" aria-hidden>{s.right}</svg>
        </div>
      </div>
    </>
  );
}

/* ---------- other drawings used on the page ---------- */

export function Rocket() {
  return (
    <svg viewBox="0 0 400 360" aria-hidden className="zm-rocket">
      <path d="M-20 330 C 60 300, 120 250, 170 200 L 230 250 C 180 300, 110 350, -20 360 Z" fill="#f6b1cf" />
      <path d="M-20 300 C 60 270, 120 220, 170 180 L 210 220 C 160 270, 90 320, -20 330 Z" fill="#ffd372" />
      <path d="M-20 270 C 50 245, 110 200, 160 165 L 185 192 C 130 240, 70 285, -20 300 Z" fill="#e72f63" />
      <g className="zm-rocket-body">
        <path d="M170 210 L 120 190 L 150 140 L 205 150 Z" fill="#ffd372" stroke={INK} strokeWidth={3} />
        <path d="M240 280 L 260 330 L 300 290 L 280 236 Z" fill="#ffd372" stroke={INK} strokeWidth={3} />
        <path d="M160 230 C 180 140, 260 60, 370 40 C 360 150, 290 230, 200 270 Z" fill="#2b3d73" stroke={INK} strokeWidth={3} />
        <circle cx={292} cy={134} r={34} fill="#fff" stroke={INK} strokeWidth={4} />
        <path d="M266 130 q 14 -20 30 -4 t 26 -2 q -6 30 -32 34 q -20 -4 -24 -28 z" fill="#88c1f8" />
        <path d="M230 120 l 22 -26 M214 144 l 8 -10" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function FlowerBadge({ text }: { text: string[] }) {
  return (
    <div className="zm-badge">
      <svg viewBox="-110 -110 220 220" aria-hidden>
        <g transform="translate(8 10)" fill="#2b3d73">
          {Array.from({ length: 5 }, (_, i) => { const t = (i / 5) * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={C(t) * 52} cy={S(t) * 52} r={50} />; })}
          <circle r={56} />
        </g>
        <g fill="#f6b1cf" stroke={INK} strokeWidth={1.5}>
          {Array.from({ length: 5 }, (_, i) => { const t = (i / 5) * Math.PI * 2 - Math.PI / 2; return <circle key={i} cx={C(t) * 52} cy={S(t) * 52} r={50} />; })}
        </g>
        <circle r={58} fill="#f6b1cf" />
        <path d="M66 -36 l 10 -22" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      </svg>
      <p>{text.map((t, i) => <span key={i}>{t}</span>)}</p>
    </div>
  );
}

/** Line-art cloud for the footer landscape. */
export function LineCloud() {
  return (
    <svg viewBox="0 0 192 96" aria-hidden className="zm-lcloud">
      <path d="M20 80 C 0 80, 0 52, 24 52 C 22 30, 52 22, 64 40 C 70 10, 118 8, 124 38 C 140 24, 170 34, 166 56 C 190 56, 192 80, 170 80 Z" fill="#fef7e6" stroke={INK} strokeWidth={2} />
      <path d="M30 70 h 130" stroke={INK} strokeWidth={1.5} strokeDasharray="2 5" />
    </svg>
  );
}

/** Footer mascot: same buddy, with legs for the runner game. */
export function Walker() {
  return (
    <svg viewBox="-230 -260 460 560" aria-hidden className="zm-walker">
      <g className="zm-leg zm-leg-a"><path d="M-40 170 L -60 270" stroke="#2b3d73" strokeWidth={36} strokeLinecap="round" /><ellipse cx={-48} cy={276} rx={40} ry={18} fill={INK} /></g>
      <g className="zm-leg zm-leg-b"><path d="M50 170 L 70 270" stroke="#2b3d73" strokeWidth={36} strokeLinecap="round" /><ellipse cx={82} cy={276} rx={40} ry={18} fill={INK} /></g>
      <g className="zm-walker-body"><Buddy body="#88c1f8" face="#fef7e6" deco="#2b3d73" /></g>
      <g className="zm-face-sad" opacity={0}><path d="M-30 6 Q -6 -22 20 6" stroke={INK} strokeWidth={8} fill="#fef7e6" strokeLinecap="round" /></g>
    </svg>
  );
}

export function GoodItem() {
  return (
    <svg viewBox="-40 -60 80 120" aria-hidden>
      <rect x={-26} y={-50} width={52} height={100} rx={10} fill="#acd084" stroke={INK} strokeWidth={3} />
      <rect x={-22} y={-56} width={44} height={10} rx={4} fill="#d9d9d9" stroke={INK} strokeWidth={2} />
      <text x={0} y={8} textAnchor="middle" fontSize={20} fontWeight={700} fill="#fff" transform="rotate(-90)">zumi</text>
    </svg>
  );
}

export function BadItem() {
  return (
    <svg viewBox="-60 -60 120 120" aria-hidden>
      <path d="M-50 50 L -30 -20 L -10 10 L 10 -46 L 30 6 L 50 50 Z" fill="#fef7e6" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M-20 30 l 10 -10 M 10 34 l 8 -14" stroke={INK} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

/** Small outlined sparkle used around big titles. */
export function Star({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-20 -20 40 40" aria-hidden className={className}>
      <path d="M0 -18 Q 4 -4 18 0 Q 4 4 0 18 Q -4 4 -18 0 Q -4 -4 0 -18 Z" fill="none" stroke={INK} strokeWidth={1.5} />
    </svg>
  );
}

/** Benefit card icons, stroked in the flavour colour. */
export function BenefitIcon({ i }: { i: number }) {
  const s = { fill: "none", stroke: "var(--zm-deep)", strokeWidth: 16, strokeLinecap: "round" as const };
  if (i === 0) return <svg viewBox="0 0 200 200" aria-hidden><path className="zm-ic-wave" d="M20 120 C 60 40, 90 40, 100 100 S 150 160, 180 80" {...s} /></svg>;
  if (i === 1) return <svg viewBox="0 0 200 200" aria-hidden><g className="zm-ic-spin"><path d="M100 30 C 150 30, 150 90, 100 100 C 50 90, 50 30, 100 30 Z M100 100 C 160 100, 170 160, 120 170 C 100 140, 100 120, 100 100 Z M100 100 C 40 100, 30 160, 80 170 C 100 140, 100 120, 100 100 Z" {...s} strokeWidth={12} /></g></svg>;
  if (i === 2) return <svg viewBox="0 0 200 200" aria-hidden><g className="zm-ic-spin" fill="var(--zm-deep)">{Array.from({ length: 7 }, (_, k) => { const t = (k / 7) * Math.PI * 2; return <circle key={k} cx={100 + C(t) * 60} cy={100 + S(t) * 60} r={20} />; })}</g></svg>;
  return <svg viewBox="0 0 200 200" aria-hidden><path className="zm-ic-sway" d="M100 180 L 100 70 M100 70 C 60 60, 50 20, 60 10 C 100 10, 110 50, 100 70 Z M100 110 C 140 100, 160 70, 150 50 C 110 50, 100 80, 100 110 Z" {...s} strokeWidth={12} /></svg>;
}
