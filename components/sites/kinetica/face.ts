/* The lens face: a 2D canvas mapped onto the front of the 3D lens. Bezel ticks, the coloured progress ring,
   copper arcs, the glass glint and one live demo per feature, all drawn per frame. */
import { C, SEGMENTS, FEATURES } from "./content";

export type FaceState = {
  t: number;         // seconds
  ring: number;      // 0..1 ring drawn in (intro)
  hero: number;      // 1 = hero look (all segments bright, red ticks), 0 = feature look
  inner: number;     // 0..1 opacity of the hero demo
  demo: number;      // float index into FEATURES (-1 none)
  demoA: number;     // global demo alpha
  lit: number;       // 0..8 segments lit in feature look
  dim: number;       // 0..1 whole face dimmed (empty lens between chapters)
  heart: number;     // 0..1 sponsors heart
  scrollP: number;   // 0..1 progress inside the scroll feature
  dots: number;      // 0..1 central dot grid
};

const S = 1024, CX = S / 2, U = S / 2 / 1.12; // px per model unit
const R = .78 * U;                            // demo radius
const TAU = Math.PI * 2;
const rgba = (hex: string, a: number) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`; };
const ang = (deg: number) => (deg - 90) * Math.PI / 180; // 0 = 12 o'clock, clockwise
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const io3 = (t: number) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* deterministic noise for scattered things */
const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const SHAPES = Array.from({ length: 150 }, () => ({ th: rnd() * TAU, ph: Math.acos(2 * rnd() - 1), k: rnd(), type: Math.floor(rnd() * 4), sz: 8 + rnd() * 10, rot: rnd() * TAU, far: .55 + rnd() * .45 }));
const CONTOURS = Array.from({ length: 9 }, (_, i) => ({ r: .1 + i * .085, a: [rnd(), rnd(), rnd(), rnd()].map((x) => x * .22), p: [rnd(), rnd(), rnd(), rnd()].map((x) => x * TAU), ox: (rnd() - .5) * .12, oy: (rnd() - .5) * .1 }));
const WORDS = "KINETICA MOTION SCRAMBLE ";

const EASES: ((x: number) => number)[] = [
  (x) => io3(x),
  (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  (x) => (x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - .75) * (TAU / 3)) + 1),
  (x) => (x < .5 ? (1 - Math.sqrt(1 - Math.pow(2 * x, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * x + 2, 2)) + 1) / 2),
  (x) => { const n1 = 7.5625, d1 = 2.75; if (x < 1 / d1) return n1 * x * x; if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + .75; if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + .9375; return n1 * (x -= 2.625 / d1) * x + .984375; },
];

export function makeFace() {
  const cv = document.createElement("canvas");
  cv.width = cv.height = S;
  const g = cv.getContext("2d")!;

  function bezel(st: FaceState) {
    const segA = 45, gap = 1.2;
    const fd = 1 - st.dim * .85;
    // dense tick ring
    const tickCol = st.hero > .5 ? C.red : (FEATURES[Math.round(clamp(st.demo, 0, 7))]?.color ?? "#888");
    const r0 = .885 * U, r1 = .95 * U;
    g.lineWidth = 2;
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * TAU;
      const long = i % 15 === 0, mid = i % 5 === 0;
      const show = clamp(st.ring * 180 - i * .5);
      if (show <= 0) continue;
      g.strokeStyle = rgba(st.demoA > .05 && st.hero < .5 ? tickCol : (st.hero > .5 ? C.red : "#8a8580"), (long ? .55 : mid ? .38 : .22) * show * fd * (st.hero > .5 ? .8 : .35 + .5 * st.demoA));
      const ri = long ? r0 - 8 : mid ? r0 : r0 + 8;
      g.beginPath(); g.moveTo(CX + Math.cos(a) * ri, CX + Math.sin(a) * ri); g.lineTo(CX + Math.cos(a) * r1, CX + Math.sin(a) * r1); g.stroke();
    }
    // inner hairline rings
    g.strokeStyle = rgba("#ffffff", .07 * fd); g.lineWidth = 2;
    [.86, .975, 1.02].forEach((k) => { g.beginPath(); g.arc(CX, CX, k * U, 0, TAU); g.stroke(); });
    // coloured segments
    const rr = 1.065 * U;
    for (let i = 0; i < 8; i++) {
      const col = SEGMENTS[i];
      const drawn = clamp(st.ring * 8 - i * .6);
      if (drawn <= 0) continue;
      const litK = clamp(st.lit - i);
      const cur = st.hero < .5 && Math.round(st.demo) === i && st.demoA > .3 ? 1 : 0;
      const bright = st.hero + (1 - st.hero) * (.22 + .78 * litK);
      const a0 = ang(i * segA + gap), a1 = ang(i * segA + gap + (segA - 2 * gap) * drawn);
      const w = 10 + 6 * cur * (1 - st.hero);
      // glow
      g.strokeStyle = rgba(col, .16 * bright * fd); g.lineWidth = w + 18;
      g.beginPath(); g.arc(CX, CX, rr, a0, a1); g.stroke();
      g.strokeStyle = rgba(col, .3 * bright * fd); g.lineWidth = w + 7;
      g.beginPath(); g.arc(CX, CX, rr, a0, a1); g.stroke();
      g.strokeStyle = rgba(col, (.35 + .65 * bright) * fd * (st.hero > .5 ? 1 : .4 + .6 * bright)); g.lineWidth = w;
      g.beginPath(); g.arc(CX, CX, rr, a0, a1); g.stroke();
    }
    // copper arcs lower right
    const cA = clamp(st.ring * 1.5 - .5) * fd;
    g.lineCap = "round";
    [[.83, 98, 150], [.81, 104, 156], [.79, 112, 150], [.77, 120, 146]].forEach(([k, s, e], i) => {
      g.strokeStyle = rgba("#f6b89a", (.85 - i * .12) * cA); g.lineWidth = 5 - i * .6;
      g.beginPath(); g.arc(CX, CX, k * U, ang(s), ang(e)); g.stroke();
    });
    g.lineCap = "butt";
    // glass glint upper left
    g.strokeStyle = rgba("#ffffff", .1 * cA); g.lineWidth = 34;
    g.beginPath(); g.arc(CX, CX, .74 * U, ang(262), ang(330)); g.stroke();
    g.strokeStyle = rgba("#ffffff", .05 * cA); g.lineWidth = 14;
    g.beginPath(); g.arc(CX, CX, .79 * U, ang(300), ang(346)); g.stroke();
  }

  function dotGrid(a: number) {
    if (a <= 0) return;
    g.fillStyle = rgba(C.red, .5 * a);
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
      if (x * x + y * y > 18) continue;
      g.beginPath(); g.arc(CX + x * 22, CX + y * 22, 2.4, 0, TAU); g.fill();
    }
  }

  /* hero: an easing visualiser, red rules and a dotted curve morphing between eases */
  function hero(t: number, a: number) {
    if (a <= 0) return;
    const per = 2.6, k = Math.floor(t / per), f = io3(clamp(((t % per) / per) * 1.6));
    const e0 = EASES[k % EASES.length], e1 = EASES[(k + 1) % EASES.length];
    const rows = 46, h = R * 1.15, top = CX - h / 2;
    g.lineWidth = 2.5;
    for (let i = 0; i < rows; i++) {
      const v = i / (rows - 1);
      const y = top + v * h;
      const s0 = Math.abs(e0(v) - v), s1 = Math.abs(e1(v) - v);
      const w = (.16 + 1.5 * ((s0 * (1 - f) + s1 * f))) * R * (1 - Math.pow(Math.abs(v - .5) * 2, 3) * .65);
      const ww = Math.min(R * .95, w);
      g.strokeStyle = rgba(C.red, (.38 + .2 * Math.sin(i * .7 + t * 2)) * a);
      g.beginPath(); g.moveTo(CX - ww, y); g.lineTo(CX + ww, y); g.stroke();
    }
    g.strokeStyle = rgba(C.red, .8 * a); g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(CX - R * .78, CX); g.lineTo(CX + R * .78, CX); g.stroke();
    g.fillStyle = rgba(C.red, a);
    const n = 34;
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1);
      const lf = io3(clamp(f * 1.4 - u * .4));
      const yv = e0(u) * (1 - lf) + e1(u) * lf;
      const x = CX - R * .8 + u * R * 1.6, y = CX + R * .55 - yv * R * 1.1;
      g.beginPath(); g.arc(x, y, 7.5, 0, TAU); g.fill();
    }
  }

  function clockwork(t: number, col: string, a: number) {
    const rt = R * .98;
    g.lineWidth = 2;
    for (let i = 0; i < 120; i++) {
      const an = (i / 120) * TAU - Math.PI / 2;
      const bump = Math.max(0, Math.sin((t * 1.2 - i / 120) * TAU * 1)) ** 30 * 12;
      const L = i % 10 === 0 ? 26 : i % 5 === 0 ? 18 : 10;
      g.strokeStyle = rgba(col, (i % 10 === 0 ? .8 : .45) * a);
      g.beginPath(); g.moveTo(CX + Math.cos(an) * (rt - L - bump), CX + Math.sin(an) * (rt - L - bump)); g.lineTo(CX + Math.cos(an) * (rt - bump), CX + Math.sin(an) * (rt - bump)); g.stroke();
    }
    // faint dot field
    g.fillStyle = rgba(col, .18 * a);
    for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) { if (x * x + y * y > 30) continue; g.beginPath(); g.arc(CX + x * 30, CX + y * 30, 1.6, 0, TAU); g.fill(); }
    const dials: [number, number, number][] = [[-.5, 0, 1.6], [.5, 0, -1.1], [0, .5, .4]];
    dials.forEach(([dx, dy, sp], j) => {
      const x = CX + dx * R, y = CX + dy * R, r = R * .26;
      for (let i = 0; i < 48; i++) {
        const an = (i / 48) * TAU;
        g.strokeStyle = rgba(col, (i % 4 === 0 ? .6 : .3) * a); g.lineWidth = i % 4 === 0 ? 2.5 : 1.5;
        const l = i % 4 === 0 ? 12 : 6;
        g.beginPath(); g.moveTo(x + Math.cos(an) * (r - l), y + Math.sin(an) * (r - l)); g.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); g.stroke();
      }
      const ha = t * sp + j - Math.PI / 2;
      g.strokeStyle = rgba(col, a); g.lineWidth = 3;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(ha) * r * .8, y + Math.sin(ha) * r * .8); g.stroke();
      g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, 8, 0, TAU); g.fill();
    });
    // main hands: ticking seconds, sweeping minutes
    const sec = Math.floor(t * 2) / 2, tick = io3(clamp((t * 2 % 1) * 5));
    const hands: [number, number, number][] = [[(-Math.PI / 2) + (sec + tick * .5) * TAU / 30, R * .95, 4], [t * .25 - 2.4, R * .82, 9], [t * .03 - 1.6, R * .65, 10]];
    hands.forEach(([an, len, w], i) => {
      g.fillStyle = rgba(col, (i === 0 ? 1 : .72) * a);
      const px = Math.cos(an), py = Math.sin(an), nx = -py, ny = px;
      g.beginPath();
      g.moveTo(CX - px * 30, CX - py * 30);
      g.lineTo(CX + nx * w + px * len * .7, CX + ny * w + py * len * .7);
      g.lineTo(CX + px * len, CX + py * len);
      g.lineTo(CX - nx * w + px * len * .7, CX - ny * w + py * len * .7);
      g.closePath(); g.fill();
    });
    g.fillStyle = rgba(col, a); g.beginPath(); g.arc(CX, CX, 16, 0, TAU); g.fill();
  }

  function stagger(t: number, col: string, a: number) {
    const n = 25, sp = R * .042;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const dx = x - (n - 1) / 2, dy = y - (n - 1) / 2, d = Math.hypot(dx, dy);
      if (d > (n - 1) / 2 + .2) continue;
      // sphere-ish bulge
      const z = Math.sqrt(Math.max(0, 1 - (d / ((n - 1) / 2)) ** 2));
      const w = .5 + .5 * Math.sin(t * 3.2 - d * .55);
      const px = CX + dx * sp * (.75 + .25 * z), py = CX + dy * sp * (.75 + .25 * z);
      g.fillStyle = rgba(col, (.35 + .65 * w) * (.4 + .6 * z) * a);
      g.beginPath(); g.arc(px, py, 1.5 + 4.2 * w * (.5 + .5 * z), 0, TAU); g.fill();
    }
    g.fillStyle = rgba(col, .16 * a);
    for (let i = 0; i < 160; i++) { const an = i * 2.399, r = R * (.62 + .3 * ((i * 37) % 100) / 100); g.beginPath(); g.arc(CX + Math.cos(an) * r, CX + Math.sin(an) * r, 1.5, 0, TAU); g.fill(); }
  }

  function scrollSphere(t: number, p: number, col: string, a: number) {
    const r = R * .78, rot = p * Math.PI * 1.4 + t * .1;
    g.lineWidth = 2.2;
    const draw = (k: number) => clamp(p * 2.2 - k * .9) - clamp(p * 2.2 - 1.3 - k * .9 * .4);
    for (let i = 0; i < 10; i++) {
      const lon = rot + (i / 10) * Math.PI;
      const rx = Math.abs(Math.cos(lon)) * r;
      const d = draw(i / 10);
      if (d <= 0) continue;
      g.strokeStyle = rgba(col, .8 * a);
      g.beginPath(); g.ellipse(CX, CX, Math.max(1, rx), r, .45, -Math.PI / 2, -Math.PI / 2 + TAU * d); g.stroke();
    }
    for (let j = 1; j < 8; j++) {
      const la = -Math.PI / 2 + (j / 8) * Math.PI, y = Math.sin(la) * r, rr = Math.cos(la) * r;
      const d = draw(.3 + j / 16);
      if (d <= 0) continue;
      g.save(); g.translate(CX, CX); g.rotate(.45);
      g.strokeStyle = rgba(col, .55 * a);
      g.beginPath(); g.ellipse(0, y, rr, rr * .22, 0, 0, TAU * d); g.stroke();
      g.restore();
    }
  }

  function layout(t: number, col: string, a: number) {
    const per = 3.2, ph = (t % (per * 2)) / per, k = io3(clamp(ph < 1 ? ph * 1.6 : (ph - 1) * 1.6));
    const list = ph < 1 ? k : 1 - k;
    const W = R * .9, H = R * .9, x0 = CX - W / 2, y0 = CX - H / 2;
    g.strokeStyle = rgba(col, .4 * a); g.lineWidth = 2;
    // hatched container
    g.strokeRect(x0, y0, W, H);
    g.save(); g.beginPath(); g.rect(x0, y0, W, H); g.clip();
    g.strokeStyle = rgba(col, .08 * a);
    for (let i = -20; i < 40; i++) { g.beginPath(); g.moveTo(x0 + i * 16, y0); g.lineTo(x0 + i * 16 + H, y0 + H); g.stroke(); }
    g.restore();
    const n = 6;
    for (let i = 0; i < n; i++) {
      // grid: 3x2 cards, list: 6 rows
      const gx = x0 + 20 + (i % 3) * ((W - 40) / 3), gy = y0 + 40 + Math.floor(i / 3) * (H / 2 - 20), gw = (W - 40) / 3 - 14, gh = H / 2 - 60;
      const lx = x0 + 30, ly = y0 + 30 + i * ((H - 60) / n), lw = W - 60, lh = (H - 60) / n - 14;
      const x = gx + (lx - gx) * list, y = gy + (ly - gy) * list, w = gw + (lw - gw) * list, h = gh + (lh - gh) * list;
      g.fillStyle = rgba("#1d1d1b", .9 * a); g.fillRect(x, y, w, h);
      g.strokeStyle = rgba(col, .55 * a); g.strokeRect(x, y, w, h);
      g.fillStyle = rgba(col, a);
      g.fillRect(x + 10, y + 10, w * (.5 + .3 * ((i * 7) % 3) / 2), 6);
      g.fillStyle = rgba(col, .4 * a);
      if (h > 40) for (let l = 0; l < 3; l++) g.fillRect(x + 10, y + 26 + l * 12, w * (.7 - l * .15), 3);
    }
  }

  function text(t: number, col: string, a: number) {
    g.font = "600 25px ui-monospace, Menlo, monospace";
    g.textAlign = "center"; g.textBaseline = "middle";
    const cw = 21, rh = 27, rows = 22, glyphs = "░▒▓█";
    for (let r = 0; r < rows; r++) {
      const y = CX + (r - (rows - 1) / 2) * rh;
      const half = Math.sqrt(Math.max(0, (R * .95) ** 2 - (y - CX) ** 2));
      const cols = Math.floor((half * 2) / cw);
      for (let c = 0; c < cols; c++) {
        const x = CX - (cols - 1) * cw / 2 + c * cw;
        const ch = WORDS[(c + r * 7) % WORDS.length];
        if (ch === " ") continue;
        const band = Math.sin(t * 1.3 + r * .45 - c * .12) + Math.sin(t * .7 + c * .3);
        let out = ch, al = .55;
        if (band > 1.45) { out = glyphs[(c + r + Math.floor(t * 12)) % 4]; al = .9; }
        else if (band > 1.2) { out = String.fromCharCode(65 + ((c * 7 + r * 3 + Math.floor(t * 10)) % 26)); al = .85; }
        if (r === 11 && c > 3 && c < cols - 3) al = 1;
        g.fillStyle = rgba(col, al * a);
        g.fillText(out, x, y);
      }
    }
  }

  function svg(t: number, col: string, a: number) {
    g.strokeStyle = rgba(col, .12 * a); g.lineWidth = 1.5;
    for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(CX + i * 60, CX - R); g.lineTo(CX + i * 60, CX + R); g.stroke(); g.beginPath(); g.moveTo(CX - R, CX + i * 60); g.lineTo(CX + R, CX + i * 60); g.stroke(); }
    CONTOURS.forEach((c, i) => {
      g.strokeStyle = rgba(col, (.22 + (i % 3 === 0 ? .2 : 0)) * a); g.lineWidth = i % 3 === 0 ? 2.2 : 1.6;
      g.beginPath();
      for (let s = 0; s <= 120; s++) {
        const th = (s / 120) * TAU;
        const rr = c.r * R * 2 * (1 + c.a[0] * Math.sin(th * 2 + c.p[0] + t * .2) + c.a[1] * Math.sin(th * 3 + c.p[1]) + c.a[2] * Math.sin(th * 5 + c.p[2]) * .5);
        const x = CX + c.ox * R + Math.cos(th) * rr * 1.25, y = CX + c.oy * R + Math.sin(th) * rr * .8;
        if (s === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    });
    // dotted orbit and the probe
    const rot = -.35, ox = R * .62, oy = R * .26, morph = .5 + .5 * Math.sin(t * .8);
    g.save(); g.translate(CX, CX); g.rotate(rot);
    g.setLineDash([4, 10]); g.strokeStyle = rgba(col, .7 * a); g.lineWidth = 2.5;
    g.beginPath(); g.ellipse(0, 0, ox, oy * (1 + morph * .5), 0, 0, TAU); g.stroke();
    g.setLineDash([]);
    const pa = t * 1.1;
    g.strokeStyle = rgba(col, a); g.lineWidth = 3.5;
    g.beginPath(); g.ellipse(0, 0, ox, oy * (1 + morph * .5), 0, pa - 1.6, pa); g.stroke();
    const px = Math.cos(pa) * ox, py = Math.sin(pa) * oy * (1 + morph * .5);
    g.fillStyle = rgba(C.citrus, a); g.beginPath(); g.arc(px, py, 9, 0, TAU); g.fill();
    g.fillStyle = rgba(col, a);
    [pa + 2.2, pa + 3.6].forEach((q) => { g.beginPath(); g.arc(Math.cos(q) * ox, Math.sin(q) * oy * (1 + morph * .5), 7, 0, TAU); g.fill(); });
    g.strokeStyle = rgba(C.citrus, a); g.lineWidth = 2.5;
    const b = 22; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { g.beginPath(); g.moveTo(px + sx * b, py + sy * b * .5); g.lineTo(px + sx * b, py + sy * b); g.lineTo(px + sx * b * .5, py + sy * b); g.stroke(); });
    g.restore();
  }

  function adapter(t: number, col: string, a: number) {
    const cyc = 5, ph = (t % cyc) / cyc;
    const gather = io3(clamp(ph < .5 ? ph * 2.4 : 1 - (ph - .5) * 2.4));
    g.strokeStyle = rgba(col, .85 * a); g.lineWidth = 1.8;
    const ry = t * .4;
    SHAPES.forEach((s, i) => {
      const rad = R * (s.far * .95 * (1 - gather) + .34 * gather * (.6 + .4 * s.k));
      const x3 = Math.sin(s.ph) * Math.cos(s.th + ry), y3 = Math.cos(s.ph), z3 = Math.sin(s.ph) * Math.sin(s.th + ry);
      const sc = .75 + .25 * (z3 + 1) / 2;
      const x = CX + x3 * rad, y = CX + y3 * rad, sz = s.sz * sc * (1 - gather * .25);
      const r = s.rot + t * (i % 2 ? 1 : -1) * .8;
      g.globalAlpha = .5 + .5 * (z3 + 1) / 2;
      g.save(); g.translate(x, y); g.rotate(r); g.beginPath();
      if (s.type === 0) g.rect(-sz, -sz, sz * 2, sz * 2);
      else if (s.type === 1) { g.moveTo(0, -sz * 1.2); g.lineTo(sz, sz * .8); g.lineTo(-sz, sz * .8); g.closePath(); }
      else if (s.type === 2) g.arc(0, 0, sz, 0, TAU);
      else { g.rect(-sz, -sz, sz * 1.6, sz * 1.6); g.moveTo(-sz, -sz); g.lineTo(-sz * .5, -sz * 1.5); g.lineTo(sz * 1.1, -sz * 1.5); g.lineTo(sz * .6, -sz); g.moveTo(sz * 1.1, -sz * 1.5); g.lineTo(sz * 1.1, 0); g.lineTo(sz * .6, sz * .6); }
      g.stroke(); g.restore();
    });
    g.globalAlpha = 1;
  }

  function responsive(t: number, col: string, a: number) {
    const per = 4, ph = (t % (per * 2)) / per, k = io3(clamp(ph < 1 ? ph * 2 : (ph - 1) * 2));
    const tall = ph < 1 ? k : 1 - k;
    const W = R * (1.25 - .55 * tall), H = R * (.9 + .35 * tall);
    const x0 = CX - W / 2, y0 = CX - H / 2;
    g.strokeStyle = rgba(col, .5 * a); g.lineWidth = 2; g.strokeRect(x0, y0, W, H);
    g.fillStyle = rgba(col, a);
    [[x0, y0], [x0 + W, y0], [x0 + W, y0 + H], [x0, y0 + H]].forEach(([x, y]) => g.fillRect(x - 6, y - 6, 12, 12));
    g.fillStyle = rgba(col, .14 * a);
    for (let y = -4; y <= 4; y++) for (let x = -6; x <= 6; x++) { const px = CX + x * 34, py = CX + y * 34; if (px < x0 || px > x0 + W || py < y0 || py > y0 + H) continue; g.beginPath(); g.arc(px, py, 3, 0, TAU); g.fill(); }
    const n = 10;
    for (let i = 0; i < n; i++) {
      const u = (i - (n - 1) / 2) / (n - 1);
      const wv = Math.sin(t * 2.6 - i * .45) * .3;
      const hx = CX + u * W * .78, hy = CX + wv * H;
      const vx = CX + wv * W, vy = CX + u * H * .78;
      const x = hx + (vx - hx) * tall, y = hy + (vy - hy) * tall;
      g.fillStyle = rgba(col, a); g.beginPath(); g.arc(x, y, 13, 0, TAU); g.fill();
      g.fillStyle = rgba(col, .2 * a); g.beginPath(); g.arc(x, y, 22, 0, TAU); g.fill();
    }
  }

  function heart(t: number, a: number) {
    if (a <= 0) return;
    const beat = Math.pow(Math.max(0, Math.sin(t * 5)), 6) * .5 + Math.pow(Math.max(0, Math.sin(t * 5 - .9)), 8) * .3;
    const sp = 26, n = 15;
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) {
      const x = i / (n * .62), y = -j / (n * .62) + .15;
      const f = Math.pow(x * x + y * y - 1, 3) - x * x * y * y * y;
      if (f > 0) continue;
      const d = Math.hypot(i, j) / n;
      const s = (.6 + .35 * Math.sin(t * 2 - d * 5) * .3 + beat * (1 - d)) * clamp(a * 2 - d);
      const px = CX + i * sp, py = CX + j * sp * .95;
      g.fillStyle = rgba(j < -3 ? "#ff6a6a" : C.red, (.55 + .45 * (1 - d)) * a);
      g.beginPath(); g.arc(px, py, Math.max(0, sp * .5 * s), 0, TAU); g.fill();
    }
  }

  const DEMOS = [clockwork, stagger, null, layout, text, svg, adapter, responsive];

  return {
    canvas: cv,
    draw(st: FaceState) {
      g.clearRect(0, 0, S, S);
      bezel(st);
      g.save(); g.beginPath(); g.arc(CX, CX, .84 * U, 0, TAU); g.clip();
      dotGrid(st.dots * (1 - st.dim));
      hero(st.t, st.inner * (1 - st.dim));
      heart(st.t, st.heart);
      if (st.demoA > 0 && st.demo > -0.6) {
        for (let i = 0; i < 8; i++) {
          const a = clamp(1 - Math.abs(st.demo - i) * 2.2) * st.demoA;
          if (a <= .01) continue;
          const col = FEATURES[i].color;
          if (i === 2) scrollSphere(st.t, st.scrollP, col, a);
          else DEMOS[i]!(st.t, col, a);
        }
      }
      g.restore();
    },
  };
}
