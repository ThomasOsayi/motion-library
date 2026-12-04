// Original SVG art for the Brava Pizza replica: "Sole", a grinning sun-chef with a handlebar moustache,
// drawn in a hand-inked, engraved line style. The flames around his head are generated from a seeded
// random walk so three slightly different frames can be flipped like a boiling hand-drawn loop.

/* ---------- tiny seeded RNG so server and client render the same paths ---------- */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => n.toFixed(1);

const CX = 250, CY = 300;

/* smooth closed/open path through points (Catmull-Rom to cubic Bezier) */
function smooth(pts: number[][], closed = false) {
  const n = pts.length;
  const at = (i: number) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? "Z" : "");
}

/* one ring of flame tongues around the head, upper ~260 degrees only (hands and slice sit below).
   Each tongue follows a curling centreline; its outline bulges then tapers to a hooked tip. */
function flames(seed: number) {
  const r = rng(seed);
  const outer: string[] = [], inner: string[] = [];
  const n = 12;
  const a0 = (-212 * Math.PI) / 180, a1 = (32 * Math.PI) / 180;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const a = a0 + (a1 - a0) * t + (r() - 0.5) * 0.05;
    const base = 112 + r() * 6;
    const len = 56 + r() * 30 + 30 * Math.sin(Math.PI * t);
    const dir = Math.cos(a) < 0 ? 1 : -1;
        const W = 58 + r() * 18;
    const ox = Math.cos(a), oy = Math.sin(a);
    const lift = 0.42 + r() * 0.2;
    const C = (s: number) => {
      const rad = base + len * s;
      const x = CX + ox * rad + Math.sin(s * 5 + i) * 3;
      const y = CY + oy * rad - len * lift * s * s;
      const dx = ox * len, dy = oy * len - 2 * len * lift * s;
      return { x, y, ang: Math.atan2(dy, dx) };
    };
    const left: number[][] = [], right: number[][] = [];
    const steps = 6;
    for (let k = 0; k <= steps; k++) {
      const s = k / steps;
      const c = C(s);
      const w = W * Math.pow(1 - s, 0.7) * (0.75 + 0.7 * Math.sin(Math.PI * Math.min(1, s * 1.6 + 0.15)));
      const nx = -Math.sin(c.ang), ny = Math.cos(c.ang);
      left.push([c.x + nx * w * 0.5, c.y + ny * w * 0.5]);
      right.push([c.x - nx * w * 0.5, c.y - ny * w * 0.5]);
    }
    const tip = C(1.08);
    const hook = C(0.93);
    const hk = [hook.x + Math.cos(hook.ang + dir * 1.4) * 16, hook.y + Math.sin(hook.ang + dir * 1.4) * 16];
    const pts = [...left.slice(0, -1), [tip.x, tip.y], hk, ...right.slice(0, -1).reverse()];
    outer.push(smooth(pts));
    const cl: number[][] = [];
    for (let k = 1; k <= 4; k++) { const c = C(0.12 + k * 0.12); cl.push([c.x, c.y]); }
    inner.push(smooth(cl));
  }
  /* loose sparks above the head */
  const sparks: [number, number, number][] = [];
  for (let i = 0; i < 7; i++) sparks.push([CX - 140 + r() * 280, 18 + r() * 60, 2.5 + r() * 3.5]);
  return { outer, inner, sparks };
}

const FRAMES = [11, 23, 37].map(flames);

/* engraved hatching: short parallel strokes clipped by the caller's shape */
function hatch(x0: number, y0: number, x1: number, y1: number, gap: number, ang = -0.6) {
  const out: string[] = [];
  const dx = Math.cos(ang), dy = Math.sin(ang);
  for (let x = x0 - (y1 - y0); x < x1; x += gap) out.push(`M${f(x)} ${f(y1)} l${f(dx * -400)} ${f(dy * -400)}`);
  return out.join(" ");
}

export function Mascot({ className = "" }: { className?: string }) {
  return (
    <svg className={`mascot ${className}`} viewBox="0 0 500 600" fill="none" aria-hidden="true">
      <defs>
        <filter id="bv-ink" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
        </filter>
        <clipPath id="bv-face"><circle cx={CX} cy={CY} r="118" /></clipPath>
        <clipPath id="bv-hat"><path d="M168 168 C150 120 190 92 220 108 C230 70 290 68 300 108 C330 88 368 122 334 170 Z" /></clipPath>
      </defs>
      <g filter="url(#bv-ink)" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* flames: three frames, flipped by CSS */}
        {FRAMES.map((fr, k) => (
          <g key={k} className={`mascot_fr mascot_fr-${k}`}>
            {fr.outer.map((d, i) => <path key={i} d={d} strokeWidth="6" fill="var(--bv-cr)" />)}
            <path d={fr.inner.join(" ")} strokeWidth="3.5" />
            {fr.sparks.map(([x, y, s], i) => (
              <path key={i} d={`M${f(x)} ${f(y - s * 1.6)} Q${f(x + s)} ${f(y)} ${f(x)} ${f(y + s)} Q${f(x - s)} ${f(y)} ${f(x)} ${f(y - s * 1.6)}Z`} fill="currentColor" strokeWidth="1" />
            ))}
          </g>
        ))}

        {/* face */}
        <circle cx={CX} cy={CY} r="118" fill="var(--bv-cr)" strokeWidth="7" />
        <g clipPath="url(#bv-face)" strokeWidth="2.2" opacity=".85">
          <path d={hatch(140, 330, 210, 420, 9, -0.9)} />
          <path d={hatch(300, 330, 380, 420, 9, -0.9)} />
        </g>
        {/* inner rim of the sun, slightly broken like a pen line */}
        <path d="M150 262 C162 214 206 188 250 188" strokeWidth="3" />
        <path d="M352 338 C342 386 300 414 250 414" strokeWidth="3" />

        {/* chef toque */}
        <path d="M168 168 C150 120 190 92 220 108 C230 70 290 68 300 108 C330 88 368 122 334 170 Z" fill="var(--bv-cr)" strokeWidth="7" />
        <g clipPath="url(#bv-hat)" strokeWidth="2.2"><path d={hatch(170, 70, 340, 170, 10, -0.5)} opacity=".55" /></g>
        <path d="M222 110 C226 126 230 140 228 158 M292 108 C286 126 284 144 288 160" strokeWidth="3.5" />
        <path d="M162 166 C210 182 290 182 340 166 L346 196 C292 214 208 214 156 196 Z" fill="var(--bv-cr)" strokeWidth="7" />
        <path d="M184 186 v14 M206 190 v16 M228 192 v16 M250 193 v16 M272 192 v16 M294 190 v16 M316 186 v14" strokeWidth="3" />

        {/* brows and eyes */}
        <path d="M184 248 C196 230 222 228 236 242" strokeWidth="8" />
        <path d="M266 242 C280 228 306 230 318 248" strokeWidth="8" />
        <path d="M190 268 C200 258 222 258 230 270 C220 280 200 280 190 268 Z" fill="var(--bv-cr)" strokeWidth="5" />
        <path d="M272 270 C280 258 302 258 312 268 C302 280 282 280 272 270 Z" fill="var(--bv-cr)" strokeWidth="5" />
        <circle cx="214" cy="269" r="6" fill="currentColor" stroke="none" />
        <circle cx="290" cy="269" r="6" fill="currentColor" stroke="none" />
        <path d="M186 284 C196 290 212 292 224 288 M278 288 C290 292 306 290 316 284" strokeWidth="2.5" />

        {/* nose */}
        <path d="M244 262 C238 286 228 300 236 310 C244 318 262 318 268 308 C274 298 262 286 258 264" fill="var(--bv-cr)" strokeWidth="5.5" />
        <path d="M242 302 C246 306 252 306 256 302" strokeWidth="2.5" />

        {/* handlebar moustache */}
        <path d="M250 316 C228 304 196 308 178 328 C164 344 150 344 140 332 C136 352 158 370 186 360 C212 352 232 340 250 338 C268 340 288 352 314 360 C342 370 364 352 360 332 C350 344 336 344 322 328 C304 308 272 304 250 316 Z" fill="var(--bv-cr)" strokeWidth="6.5" />
        <path d="M240 322 C222 318 202 324 188 340 M232 332 C214 330 198 338 182 350 M260 322 C278 318 298 324 312 340 M268 332 C286 330 302 338 318 350" strokeWidth="2.5" />
        <path d="M140 332 C134 322 138 312 148 314 M360 332 C366 322 362 312 352 314" strokeWidth="4" />

        {/* grin */}
        <path d="M206 364 C226 392 274 392 294 364 C276 372 224 372 206 364 Z" fill="currentColor" strokeWidth="4" />
        <path d="M216 370 C236 378 264 378 284 370" stroke="var(--bv-cr)" strokeWidth="3" />
        <path d="M196 360 C200 356 204 356 208 360 M292 360 C296 356 300 356 304 360" strokeWidth="3" />

        {/* cheeks: little spirals */}
        <path d="M172 306 c-6 -2 -10 4 -6 8 c5 5 13 0 11 -7 c-2 -8 -14 -9 -18 0" strokeWidth="3" />
        <path d="M328 306 c6 -2 10 4 6 8 c-5 5 -13 0 -11 -7 c2 -8 14 -9 18 0" strokeWidth="3" />

        {/* slice of pizza held under the chin */}
        <path d="M188 420 C228 410 272 410 312 420 L262 560 C256 574 244 574 238 560 Z" fill="var(--bv-cr)" strokeWidth="7" />
        <path d="M188 420 C228 410 272 410 312 420 L306 440 C268 430 232 430 194 440 Z" fill="var(--bv-cr)" strokeWidth="6" />
        <path d="M204 430 c6 -3 10 -3 14 1 M236 426 c6 -3 10 -3 14 1 M270 427 c6 -3 10 -3 14 1" strokeWidth="2.5" />
        <circle cx="232" cy="466" r="13" fill="var(--bv-cr)" strokeWidth="4.5" />
        <circle cx="272" cy="482" r="11" fill="var(--bv-cr)" strokeWidth="4.5" />
        <circle cx="248" cy="522" r="9" fill="var(--bv-cr)" strokeWidth="4.5" />
        <path d="M228 462 l6 6 M268 478 l5 5 M245 519 l4 4" strokeWidth="2.5" />
        <path d="M212 452 c4 6 10 6 12 0 M284 456 c-4 6 -10 6 -12 0 M262 506 c3 5 8 5 10 0 M226 496 c2 6 8 7 11 2" strokeWidth="2.5" />
        <path d="M258 560 C260 574 262 580 256 586 C250 580 252 572 254 566" fill="currentColor" strokeWidth="2.5" />

        {/* hands: mitts gripping the crust */}
        <path d="M188 420 C170 412 150 424 152 446 C154 470 176 484 198 476 C206 470 208 456 204 440" fill="var(--bv-cr)" strokeWidth="6.5" />
        <path d="M160 438 c10 -4 22 -2 30 6 M158 454 c10 -3 22 0 30 8 M166 470 c8 -2 18 0 26 6" strokeWidth="3" />
        <path d="M312 420 C330 412 350 424 348 446 C346 470 324 484 302 476 C294 470 292 456 296 440" fill="var(--bv-cr)" strokeWidth="6.5" />
        <path d="M340 438 c-10 -4 -22 -2 -30 6 M342 454 c-10 -3 -22 0 -30 8 M334 470 c-8 -2 -18 0 -26 6" strokeWidth="3" />
      </g>
    </svg>
  );
}

/* the wordmark: condensed caps with a stepped, slightly bitten edge */
export function Wordmark({ text, className = "" }: { text: string; className?: string }) {
  return (
    <svg className={`wordmark ${className}`} viewBox="0 0 1452 320" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id="bv-rough" x="-2%" y="-5%" width="104%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="1" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" />
        </filter>
      </defs>
      <text x="0" y="300" textLength="1452" lengthAdjust="spacingAndGlyphs" filter="url(#bv-rough)">{text}</text>
    </svg>
  );
}

/* the floating "my pizzeria" badge: a tiny shopfront and two lines of chunky outlined type */
export function Badge({ l1, l2 }: { l1: string; l2: string }) {
  return (
    <svg className="badge" viewBox="0 0 280 172" aria-hidden="true">
      <g stroke="var(--bv-dk)" strokeLinejoin="round" strokeLinecap="round">
        <rect x="18" y="34" width="58" height="76" rx="3" fill="var(--bv-lt)" strokeWidth="5" />
        <rect x="14" y="22" width="66" height="16" rx="2" fill="var(--bv-dk)" strokeWidth="3" />
        <text x="47" y="34.5" textAnchor="middle" className="badge_sign" fill="var(--bv-lt)" stroke="none">BRAVA</text>
        <rect x="27" y="48" width="16" height="18" fill="var(--bv-cr)" strokeWidth="3" />
        <rect x="51" y="48" width="16" height="18" fill="var(--bv-cr)" strokeWidth="3" />
        <path d="M35 48 v18 M27 57 h16 M59 48 v18 M51 57 h16" strokeWidth="2" />
        <path d="M34 110 V80 h26 v30" fill="var(--bv-cr)" strokeWidth="3.5" />
        <circle cx="54" cy="96" r="2" fill="var(--bv-dk)" />
      </g>
      <text x="96" y="104" className="badge_t" fill="var(--bv-lt)" stroke="var(--bv-dk)" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round">{l1}</text>
      <text x="8" y="160" className="badge_t" fill="var(--bv-lt)" stroke="var(--bv-dk)" strokeWidth="9" paintOrder="stroke" strokeLinejoin="round" textLength="264" lengthAdjust="spacingAndGlyphs">{l2}</text>
    </svg>
  );
}

/* sunburst of uneven pen strokes around an empty middle (the badge docks here) */
const BURST = (() => {
  const r = rng(91);
  const out: string[] = [];
  for (let i = 0; i < 84; i++) {
    const a = (i / 84) * Math.PI * 2 + (r() - 0.5) * 0.03;
    const r0 = 92 + r() * 22, r1 = r0 + 26 + r() * 46;
    out.push(`M${f(150 + Math.cos(a) * r0)} ${f(150 + Math.sin(a) * r0)} L${f(150 + Math.cos(a) * r1)} ${f(150 + Math.sin(a) * r1)}`);
  }
  return out.join(" ");
})();
export function Burst() {
  return (
    <svg className="burst" viewBox="0 0 300 300" aria-hidden="true">
      <path d={BURST} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export const Chev = ({ className = "" }: { className?: string }) => (
  <svg className={`chev ${className}`} viewBox={className ? "7 3.5 10 17" : "0 0 24 24"} preserveAspectRatio={className ? "none" : undefined} fill="none" aria-hidden="true">
    <path d="M8.5 4.5 16 12l-7.5 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect={className ? "non-scaling-stroke" : undefined} />
  </svg>
);

export const Turn = () => (
  <svg className="turn" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 3v11h13m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* generic social glyphs in rounded squares (not brand logos) */
export const Social = ({ kind }: { kind: "cam" | "note" | "at" }) => (
  <svg className="soc" viewBox="0 0 32 32" aria-hidden="true">
    <rect x="1" y="1" width="30" height="30" rx="8" fill="currentColor" />
    {kind === "cam" && (<g fill="none" stroke="var(--bv-cr)" strokeWidth="2.4"><rect x="7.5" y="7.5" width="17" height="17" rx="5" /><circle cx="16" cy="16" r="4" /><circle cx="21" cy="11" r=".6" fill="var(--bv-cr)" /></g>)}
    {kind === "note" && (<g fill="none" stroke="var(--bv-cr)" strokeWidth="2.4" strokeLinecap="round"><path d="M14 21.5V8.5c3 2.5 5.5 3 8 3" /><circle cx="11" cy="21.5" r="3.2" /></g>)}
    {kind === "at" && (<g fill="none" stroke="var(--bv-cr)" strokeWidth="2.4" strokeLinecap="round"><circle cx="16" cy="16" r="3.6" /><path d="M19.6 16v1.6c0 2.2 3.4 2.2 3.4-.6v-1A7 7 0 1 0 19 22.3" /></g>)}
  </svg>
);

export const Cursor = ({ label }: { label: string }) => (
  <svg className="mcursor_svg" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="48" fill="var(--bv-cr)" />
    <text x="50" y="57" textAnchor="middle" className="mcursor_t" fill="var(--bv-dk)">{label}</text>
  </svg>
);
