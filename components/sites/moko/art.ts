/* Moko Mania art kit: every picture on the site is drawn here as flat, bold SVG (or canvas 2D for
   lettering, which needs the page's web fonts). Nothing is traced from the reference: the cast is
   Moko (a small frog who wants the whole city to sing), Grub (a big bear, roommate, cook) and
   Pepa (a pigeon courier who never takes her headphones off). */

export const INK = "#171717";
export const CREAM = "#feece3";
export const PAPER = "#fbf1e6";
export const C = {
  peri: "#8183ff", sky: "#ffb11f", skyHi: "#ffd15c", orange: "#ff7a12", pink: "#f08fc4", pinkLo: "#e273b2",
  red: "#ec2833", teal: "#86d3b8", tealLo: "#4f9e8a", green: "#5cc95a", greenHi: "#9be36f", greenLo: "#2f8f45",
  frog: "#8fe07c", frogLo: "#5dbb5b", belly: "#fff4c9", cheek: "#ff8fae", bear: "#b9784a", bearLo: "#8d5532",
  bearHi: "#e8b98d", lilac: "#b3a6f2", lilacLo: "#8c7fd8", beak: "#ffb020", yellow: "#ffd23f", blue: "#4f63ff",
  purple: "#6b4bd6", night: "#232338", dark: "#2a2a2a", white: "#ffffff",
};

const f = (n: number) => +n.toFixed(1);
export const svgDoc = (w: number, h: number, body: string, bg?: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}${body}</svg>`;

/* seeded random so the art is identical on every load */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
}

const st = (w = 6, c = INK) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------------------------------------------------------------- primitives */
export function blob(cx: number, cy: number, r: number, n: number, jit: number, seed: number) {
  const R = rng(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, rr = r * (1 - jit / 2 + R() * jit);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.8]);
  }
  return smoothClosed(pts);
}
export function smoothClosed(p: [number, number][]) {
  const n = p.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    if (i === 0) d += `M${f(p1[0])},${f(p1[1])}`;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + "Z";
}
/* puffy cloud band: a row of bumps along a baseline */
export function cloud(x: number, y: number, w: number, h: number, seed: number, fill: string, stroke = INK, sw = 4) {
  const R = rng(seed);
  const n = Math.max(3, Math.round(w / (h * 0.9)));
  let d = `M${f(x)},${f(y)}`;
  for (let i = 0; i < n; i++) {
    const x0 = x + (w * i) / n, x1 = x + (w * (i + 1)) / n, bh = h * (0.6 + R() * 0.6);
    d += `C${f(x0)},${f(y - bh)} ${f(x1)},${f(y - bh)} ${f(x1)},${f(y)}`;
  }
  d += `C${f(x + w * 0.7)},${f(y + h * 0.35)} ${f(x + w * 0.3)},${f(y + h * 0.35)} ${f(x)},${f(y)}Z`;
  return `<path d="${d}" fill="${fill}" ${st(sw, stroke)}/>`;
}
/* long flat cloud band with small puffs on top and a curl line inside (sky decks, home scene) */
export function cloudBand(x: number, y: number, w: number, h: number, seed: number, fill: string, stroke = INK, sw = 4) {
  const R = rng(seed);
  const n = Math.max(3, Math.round(w / (h * 1.1)));
  let d = `M${f(x)},${f(y)}`;
  for (let i = 0; i < n; i++) {
    const x0 = x + (w * i) / n, x1 = x + (w * (i + 1)) / n;
    const bh = h * (0.45 + R() * 0.75) * (1 - Math.abs(i / (n - 1) - 0.5) * 0.9);
    d += `C${f(x0 + (x1 - x0) * 0.1)},${f(y - bh)} ${f(x1 - (x1 - x0) * 0.1)},${f(y - bh)} ${f(x1)},${f(y - bh * 0.15)}`;
  }
  d += `Q${f(x + w * 1.02)},${f(y + h * 0.18)} ${f(x + w * 0.86)},${f(y + h * 0.22)}L${f(x + w * 0.14)},${f(y + h * 0.22)}Q${f(x - w * 0.02)},${f(y + h * 0.18)} ${f(x)},${f(y)}Z`;
  const cx = x + w * (0.3 + R() * 0.3);
  const curl = `<path d="M${f(cx - w * 0.12)},${f(y)}Q${f(cx)},${f(y - h * 0.5)} ${f(cx + w * 0.1)},${f(y - h * 0.1)}" fill="none" stroke="${stroke}" stroke-width="${sw * 0.7}" stroke-linecap="round" opacity=".55"/>`;
  return `<path d="${d}" fill="${fill}" ${st(sw, stroke)}/>${curl}`;
}
export function rays(cx: number, cy: number, n: number, r: number, c1: string, c2: string, rot = 0) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const a0 = rot + (i / n) * Math.PI * 2, a1 = rot + ((i + 0.5) / n) * Math.PI * 2;
    s += `<path d="M${f(cx)},${f(cy)}L${f(cx + Math.cos(a0) * r)},${f(cy + Math.sin(a0) * r)}L${f(cx + Math.cos(a1) * r)},${f(cy + Math.sin(a1) * r)}Z" fill="${c2}"/>`;
  }
  return `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" fill="${c1}"/>${s}`;
}
/* speed / action lines converging on a point */
export function burstLines(cx: number, cy: number, n: number, r0: number, r1: number, seed: number, c = INK, w = 5) {
  const R = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R() * 0.2, a0 = r0 * (0.9 + R() * 0.4), a1 = r1 * (0.8 + R() * 0.4);
    s += `<path d="M${f(cx + Math.cos(a) * a0)},${f(cy + Math.sin(a) * a0)}L${f(cx + Math.cos(a) * a1)},${f(cy + Math.sin(a) * a1)}" ${st(w * (0.6 + R()), c)}/>`;
  }
  return s;
}
export function stars(w: number, h: number, n: number, seed: number, c = "#fff8e0", max = 3) {
  const R = rng(seed);
  let s = "";
  for (let i = 0; i < n; i++) {
    const x = R() * w, y = R() * h, r = 0.8 + R() * max;
    s += R() > 0.8
      ? `<path d="M${f(x - r * 2)},${f(y)}L${f(x + r * 2)},${f(y)}M${f(x)},${f(y - r * 2)}L${f(x)},${f(y + r * 2)}" stroke="${c}" stroke-width="${f(r * 0.6)}" stroke-linecap="round"/>`
      : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.6)}" fill="${c}"/>`;
  }
  return s;
}
export function sparkle(x: number, y: number, r: number, c = INK, fill = C.yellow) {
  const k = r * 0.28;
  return `<path d="M${x},${y - r}Q${x + k},${y - k} ${x + r},${y}Q${x + k},${y + k} ${x},${y + r}Q${x - k},${y + k} ${x - r},${y}Q${x - k},${y - k} ${x},${y - r}Z" fill="${fill}" ${st(Math.max(2, r * 0.12), c)}/>`;
}
export function heart(x: number, y: number, r: number, fill = C.red) {
  return `<path d="M${x},${y + r}C${x - r * 1.6},${y - r * 0.2} ${x - r * 0.8},${y - r * 1.3} ${x},${y - r * 0.4}C${x + r * 0.8},${y - r * 1.3} ${x + r * 1.6},${y - r * 0.2} ${x},${y + r}Z" fill="${fill}" ${st(r * 0.18)}/>`;
}
export function noteGlyph(x: number, y: number, s: number, c = INK) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0L0,-36L22,-42L22,-8" fill="none" ${st(5, c)}/><ellipse cx="-6" cy="2" rx="9" ry="7" fill="${c}"/><ellipse cx="16" cy="-6" rx="9" ry="7" fill="${c}"/></g>`;
}

/* ---------------------------------------------------------------- the cast */
export type Pose = {
  armL?: number; armR?: number; mouth?: "smile" | "open" | "o" | "flat" | "grin" | "sing"; eyes?: "open" | "closed" | "happy" | "wide" | "side";
  mic?: boolean; phones?: boolean; shades?: boolean; blush?: boolean; bw?: boolean; sweat?: boolean; hand?: "wave" | "point" | "fist";
};

function arm(x: number, y: number, ang: number, len: number, fill: string, sw: number, item = "") {
  const a = (ang * Math.PI) / 180, ex = x + Math.sin(a) * len, ey = y - Math.cos(a) * len;
  return `<path d="M${f(x)},${f(y)}L${f(ex)},${f(ey)}" ${st(sw + 22, INK)}/><path d="M${f(x)},${f(y)}L${f(ex)},${f(ey)}" ${st(22, fill)}/>` +
    `<circle cx="${f(ex)}" cy="${f(ey)}" r="16" fill="${fill}" ${st(sw)}/>${item ? `<g transform="translate(${f(ex)},${f(ey)}) rotate(${ang})">${item}</g>` : ""}`;
}
const mic = `<g><rect x="-6" y="-4" width="12" height="40" rx="5" fill="${INK}"/><circle cx="0" cy="-16" r="15" fill="#d9d9d9" stroke="${INK}" stroke-width="5"/><path d="M-10,-20L10,-12M-10,-12L10,-20" stroke="${INK}" stroke-width="2"/></g>`;

function eyesFor(kind: Pose["eyes"], ex: number, ey: number, er: number) {
  if (kind === "closed") return `<path d="M${ex - er * 0.7},${ey + 2}Q${ex},${ey + er * 0.7} ${ex + er * 0.7},${ey + 2}" fill="none" ${st(6)}/>`;
  if (kind === "happy") return `<path d="M${ex - er * 0.7},${ey + 6}Q${ex},${ey - er * 0.8} ${ex + er * 0.7},${ey + 6}" fill="none" ${st(6)}/>`;
  const pr = kind === "wide" ? er * 0.32 : er * 0.45, dx = kind === "side" ? er * 0.35 : 0;
  return `<circle cx="${ex}" cy="${ey}" r="${er}" fill="#fff" ${st(5)}/><circle cx="${ex + dx}" cy="${ey + 2}" r="${pr}" fill="${INK}"/><circle cx="${ex + dx + pr * 0.35}" cy="${ey - pr * 0.3}" r="${pr * 0.3}" fill="#fff"/>`;
}
function mouthFor(kind: Pose["mouth"], cx: number, cy: number, w: number) {
  switch (kind) {
    case "open": case "sing":
      return `<path d="M${cx - w},${cy - 6}Q${cx},${cy - 12} ${cx + w},${cy - 6}Q${cx + w * 0.6},${cy + w * 1.1} ${cx},${cy + w * 1.1}Q${cx - w * 0.6},${cy + w * 1.1} ${cx - w},${cy - 6}Z" fill="#7a1f2b" ${st(6)}/><path d="M${cx - w * 0.45},${cy + w * 0.85}Q${cx},${cy + w * 0.45} ${cx + w * 0.45},${cy + w * 0.85}" fill="#ff6f86"/>`;
    case "o": return `<ellipse cx="${cx}" cy="${cy + 6}" rx="${w * 0.32}" ry="${w * 0.42}" fill="#7a1f2b" ${st(6)}/>`;
    case "flat": return `<path d="M${cx - w * 0.6},${cy}L${cx + w * 0.6},${cy + 3}" ${st(6)}/>`;
    case "grin": return `<path d="M${cx - w},${cy - 4}Q${cx},${cy + w * 0.9} ${cx + w},${cy - 4}Z" fill="#fff" ${st(6)}/><path d="M${cx - w * 0.75},${cy + 6}L${cx + w * 0.75},${cy + 6}" ${st(3)}/>`;
    default: return `<path d="M${cx - w},${cy - 4}Q${cx},${cy + w * 0.7} ${cx + w},${cy - 4}" fill="none" ${st(6)}/>`;
  }
}

/* Moko: origin at the feet centre, about 300 units tall at scale 1 */
export function moko(x: number, y: number, s = 1, p: Pose = {}, rot = 0) {
  const bw = !!p.bw;
  const skin = bw ? PAPER : C.frog, lo = bw ? "#e9dccf" : C.frogLo, belly = bw ? "#fff" : C.belly, cheek = bw ? "#f3cfc2" : C.cheek;
  const item = p.mic ? mic : "";
  const g = [
    `<ellipse cx="-46" cy="-8" rx="40" ry="20" fill="${skin}" ${st(6)}/><ellipse cx="46" cy="-8" rx="40" ry="20" fill="${skin}" ${st(6)}/>`,
    arm(-74, -96, p.armL ?? -150, 62, skin, 6, p.mic && (p.armL ?? -150) > -90 ? item : ""),
    `<path d="M-84,-60C-96,-130 -60,-170 0,-170C60,-170 96,-130 84,-60C78,-14 44,-4 0,-4C-44,-4 -78,-14 -84,-60Z" fill="${skin}" ${st(6)}/>`,
    `<path d="M-52,-48C-48,-96 48,-96 52,-48C50,-18 26,-12 0,-12C-26,-12 -50,-18 -52,-48Z" fill="${belly}" ${st(4)}/>`,
    arm(74, -96, p.armR ?? 150, 62, skin, 6, p.mic && (p.armL ?? -150) <= -90 ? item : ""),
    /* head: wide, with two eye bumps */
    `<path d="M-118,-200C-128,-250 -96,-290 -60,-296C-62,-330 -30,-350 -10,-330C0,-322 0,-322 10,-330C30,-350 62,-330 60,-296C96,-290 128,-250 118,-200C110,-160 60,-150 0,-150C-60,-150 -110,-160 -118,-200Z" fill="${skin}" ${st(6)}/>`,
    `<path d="M-100,-196C-80,-170 80,-170 100,-196" fill="none" stroke="${lo}" stroke-width="8" stroke-linecap="round"/>`,
    eyesFor(p.eyes ?? "open", -38, -300, 24), eyesFor(p.eyes ?? "open", 38, -300, 24),
    `<ellipse cx="-74" cy="-222" rx="18" ry="11" fill="${cheek}"/><ellipse cx="74" cy="-222" rx="18" ry="11" fill="${cheek}"/>`,
    mouthFor(p.mouth ?? "smile", 0, -230, 34),
  ];
  if (p.shades) g.push(`<path d="M-80,-318L-4,-312L-12,-276Q-44,-262 -72,-282Z" fill="${C.red}" ${st(6)}/><path d="M80,-318L4,-312L12,-276Q44,-262 72,-282Z" fill="${C.red}" ${st(6)}/><path d="M-4,-308L4,-308" ${st(6)}/><path d="M-60,-306L-36,-302" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
  if (p.phones) g.push(`<path d="M-112,-246C-130,-360 130,-360 112,-246" fill="none" ${st(16)}/><path d="M-112,-246C-130,-360 130,-360 112,-246" fill="none" stroke="${bw ? "#fff" : C.orange}" stroke-width="8"/><rect x="-140" y="-270" width="36" height="58" rx="16" fill="${bw ? INK : C.orange}" ${st(6)}/><rect x="104" y="-270" width="36" height="58" rx="16" fill="${bw ? INK : C.orange}" ${st(6)}/>`);
  if (p.sweat) g.push(`<path d="M110,-300Q122,-280 112,-270Q100,-276 110,-300Z" fill="#9fdcff" ${st(4)}/>`);
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${rot}) scale(${s})">${g.join("")}</g>`;
}

/* Grub: a big soft bear. origin at feet centre, about 520 tall at scale 1 */
export function grub(x: number, y: number, s = 1, p: Pose = {}, rot = 0) {
  const bw = !!p.bw, fur = bw ? PAPER : C.bear, lo = bw ? "#eadfd2" : C.bearLo, hi = bw ? "#fff" : C.bearHi;
  const g = [
    `<ellipse cx="-70" cy="-14" rx="62" ry="26" fill="${fur}" ${st(6)}/><ellipse cx="70" cy="-14" rx="62" ry="26" fill="${fur}" ${st(6)}/>`,
    arm(-128, -250, p.armL ?? -160, 120, fur, 6),
    `<path d="M-150,-120C-170,-260 -110,-330 0,-330C110,-330 170,-260 150,-120C140,-40 80,-20 0,-20C-80,-20 -140,-40 -150,-120Z" fill="${fur}" ${st(6)}/>`,
    `<path d="M-90,-110C-96,-210 96,-210 90,-110C86,-60 50,-50 0,-50C-50,-50 -86,-60 -90,-110Z" fill="${hi}" ${st(4)}/>`,
    arm(128, -250, p.armR ?? 160, 120, fur, 6),
    `<circle cx="-92" cy="-470" r="34" fill="${fur}" ${st(6)}/><circle cx="-92" cy="-470" r="16" fill="${lo}"/><circle cx="92" cy="-470" r="34" fill="${fur}" ${st(6)}/><circle cx="92" cy="-470" r="16" fill="${lo}"/>`,
    `<path d="M-120,-380C-130,-460 -70,-500 0,-500C70,-500 130,-460 120,-380C112,-320 60,-300 0,-300C-60,-300 -112,-320 -120,-380Z" fill="${fur}" ${st(6)}/>`,
    `<ellipse cx="0" cy="-362" rx="56" ry="40" fill="${hi}" ${st(5)}/><ellipse cx="0" cy="-384" rx="20" ry="13" fill="${INK}"/>`,
    eyesFor(p.eyes ?? "open", -48, -420, 12), eyesFor(p.eyes ?? "open", 48, -420, 12),
    mouthFor(p.mouth ?? "smile", 0, -350, 22),
  ];
  if (p.blush) g.push(`<ellipse cx="-80" cy="-380" rx="14" ry="8" fill="${C.cheek}"/><ellipse cx="80" cy="-380" rx="14" ry="8" fill="${C.cheek}"/>`);
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${rot}) scale(${s})">${g.join("")}</g>`;
}

/* Pepa: a pigeon courier with big headphones. origin at feet, about 380 tall */
export function pepa(x: number, y: number, s = 1, p: Pose = {}, rot = 0) {
  const bw = !!p.bw, body = bw ? PAPER : C.lilac, lo = bw ? "#e8dbcf" : C.lilacLo;
  const g = [
    `<path d="M-30,-60L-34,0M30,-60L34,0" ${st(8, bw ? INK : C.beak)}/><path d="M-60,0L-8,0M8,0L60,0" ${st(14, INK)}/>`,
    `<path d="M-100,-150C-110,-240 -40,-270 10,-262C90,-250 120,-180 96,-110C80,-66 40,-50 0,-50C-60,-50 -94,-90 -100,-150Z" fill="${body}" ${st(6)}/>`,
    `<path d="M-50,-200C-40,-150 -10,-120 40,-110" fill="none" stroke="${lo}" stroke-width="10" stroke-linecap="round"/>`,
    arm(-86, -170, p.armL ?? -150, 70, lo, 6),
    arm(86, -170, p.armR ?? 150, 70, lo, 6),
    `<path d="M-70,-300C-80,-370 -20,-390 20,-380C70,-370 84,-320 70,-280C58,-250 20,-240 -10,-244C-50,-250 -66,-270 -70,-300Z" fill="${body}" ${st(6)}/>`,
    `<path d="M60,-310L110,-296L62,-282Z" fill="${C.beak}" ${st(5)}/>`,
    `<path d="M-60,-262C-30,-240 40,-240 66,-268C60,-236 20,-226 -10,-228C-40,-232 -56,-244 -60,-262Z" fill="${bw ? INK : C.teal}"/>`,
    eyesFor(p.eyes ?? "open", 22, -326, 16),
  ];
  if (p.phones !== false) g.push(`<path d="M-80,-300C-90,-410 70,-420 66,-312" fill="none" ${st(14)}/><rect x="-104" y="-326" width="34" height="54" rx="14" fill="${bw ? INK : C.yellow}" ${st(6)}/>`);
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${rot}) scale(${s})">${g.join("")}</g>`;
}

/* Moko's face as a round logo badge */
export function mokoBadge(x: number, y: number, r: number, ring = C.red, face = C.pink) {
  return `<g transform="translate(${x},${y})"><circle r="${r}" fill="${ring}" ${st(r * 0.06)}/><g transform="scale(${(r / 330) * 1.0}) translate(0,250)"><path d="M-118,-200C-128,-250 -96,-290 -60,-296C-62,-330 -30,-350 -10,-330C0,-322 0,-322 10,-330C30,-350 62,-330 60,-296C96,-290 128,-250 118,-200C110,-160 60,-150 0,-150C-60,-150 -110,-160 -118,-200Z" fill="${face}" stroke="${INK}" stroke-width="10"/><circle cx="-38" cy="-300" r="12" fill="${INK}"/><circle cx="38" cy="-300" r="12" fill="${INK}"/><path d="M-30,-226Q0,-200 30,-226" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g></g>`;
}

/* the frog-head silhouette used as the home window and the loader icon (unit box -1..1) */
export function frogHeadPath(cx: number, cy: number, w: number, h: number) {
  const P = (x: number, y: number) => `${f(cx + x * w / 2)},${f(cy + y * h / 2)}`;
  return `M${P(-1, 0.2)}C${P(-1, -0.12)} ${P(-0.96, -0.36)} ${P(-0.88, -0.47)}` +
    `C${P(-0.96, -0.76)} ${P(-0.8, -0.99)} ${P(-0.52, -0.99)}C${P(-0.26, -0.99)} ${P(-0.12, -0.8)} ${P(-0.15, -0.62)}` +
    `C${P(-0.06, -0.57)} ${P(0.06, -0.57)} ${P(0.15, -0.62)}` +
    `C${P(0.12, -0.8)} ${P(0.26, -0.99)} ${P(0.52, -0.99)}C${P(0.8, -0.99)} ${P(0.96, -0.76)} ${P(0.88, -0.47)}` +
    `C${P(0.96, -0.36)} ${P(1, -0.12)} ${P(1, 0.2)}C${P(1, 0.74)} ${P(0.54, 1)} ${P(0, 1)}C${P(-0.54, 1)} ${P(-1, 0.74)} ${P(-1, 0.2)}Z`;
}

/* ---------------------------------------------------------------- set pieces */
export function towers(x: number, y: number, s: number, seed: number, fill = C.teal, lo = C.tealLo, bw = false) {
  const R = rng(seed);
  let out = "";
  const specs = [[-170, 300, 80], [-80, 470, 96], [10, 360, 70], [110, 520, 104], [210, 330, 76]];
  for (const [dx, h, w] of specs) {
    const bx = dx - w / 2, by = -h;
    out += `<rect x="${bx}" y="${by}" width="${w}" height="${h}" fill="${bw ? PAPER : fill}" ${st(5)}/>`;
    out += `<rect x="${bx + w * 0.62}" y="${by}" width="${w * 0.38}" height="${h}" fill="${bw ? "#e6d8ca" : lo}" ${st(5)}/>`;
    out += `<rect x="${bx + w * 0.2}" y="${by - 30}" width="${w * 0.6}" height="30" fill="${bw ? PAPER : fill}" ${st(5)}/>`;
    if (R() > 0.4) out += `<path d="M${dx},${by - 30}L${dx},${by - 70}" ${st(4)}/>`;
    for (let yy = by + 20; yy < -20; yy += 26) out += `<path d="M${bx + 8},${yy}L${bx + w * 0.55},${yy}" stroke="${bw ? INK : lo}" stroke-width="3" opacity=".7"/>`;
  }
  return `<g transform="translate(${x},${y}) scale(${s})">${out}</g>`;
}
export function palm(x: number, y: number, s: number, c = C.greenLo) {
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0Q6,-60 -4,-120" fill="none" ${st(10)}/><path d="M0,0Q6,-60 -4,-120" fill="none" stroke="${C.bearLo}" stroke-width="5"/>` +
    [-160, -120, -70, -30, 10].map((a) => `<path d="M-4,-120q${f(Math.cos((a * Math.PI) / 180) * 30)},${f(Math.sin((a * Math.PI) / 180) * 30 - 18)} ${f(Math.cos((a * Math.PI) / 180) * 62)},${f(Math.sin((a * Math.PI) / 180) * 62 + 8)}" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`).join("") + `</g>`;
}
export function bushes(x: number, y: number, w: number, h: number, seed: number, fill = C.greenLo, fill2 = "#244c33") {
  const R = rng(seed);
  let s = "";
  for (let i = 0; i < Math.ceil(w / (h * 0.9)); i++) {
    const cx = x + i * h * 0.9 + R() * 20, r = h * (0.5 + R() * 0.4);
    s += `<path d="${blob(cx, y, r, 9, 0.35, seed + i)}" fill="${i % 2 ? fill : fill2}" ${st(4)}/>`;
  }
  return s;
}
/* big karaoke speaker stage with Moko's badge on the front */
export function speakerStage(x: number, y: number, s: number, bw = false) {
  const body = bw ? PAPER : C.orange, top = bw ? "#eee1d4" : "#ff9a3c", side = bw ? "#e2d4c6" : "#e8650c";
  return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="0" cy="20" rx="250" ry="34" fill="${bw ? "#ddd" : "#f2b7c8"}" ${st(5)}/>
  <path d="M-210,-200L210,-200L230,10L-230,10Z" fill="${body}" ${st(6)}/>
  <path d="M-210,-200L-170,-250L170,-250L210,-200Z" fill="${top}" ${st(6)}/>
  <path d="M-180,-170L180,-170L196,-14L-196,-14Z" fill="${side}" ${st(4)}/>
  ${mokoBadge(0, -92, 58, bw ? INK : C.red, bw ? PAPER : C.pink)}
  <circle cx="-130" cy="-92" r="38" fill="${INK}"/><circle cx="-130" cy="-92" r="16" fill="${bw ? "#666" : C.yellow}"/>
  <circle cx="130" cy="-92" r="38" fill="${INK}"/><circle cx="130" cy="-92" r="16" fill="${bw ? "#666" : C.yellow}"/></g>`;
}
export function speakerBox(x: number, y: number, s: number, bw = false) {
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-180" width="120" height="180" rx="8" fill="${bw ? PAPER : "#3a3a44"}" ${st(5)}/>
  <circle cx="0" cy="-120" r="30" fill="${INK}" stroke="${bw ? INK : "#7a7a88"}" stroke-width="6"/><circle cx="0" cy="-48" r="40" fill="${INK}" stroke="${bw ? INK : "#7a7a88"}" stroke-width="6"/><circle cx="0" cy="-48" r="12" fill="${bw ? "#888" : "#9a9aa8"}"/></g>`;
}
export function moon(x: number, y: number, r: number, c = "#ffe9a8") {
  return `<path d="M${x + r * 0.2},${y - r}A${r},${r} 0 1 0 ${x + r * 0.2},${y + r}A${r * 0.78},${r * 0.78} 0 1 1 ${x + r * 0.2},${y - r}Z" fill="${c}" ${st(4)}/>`;
}
/* crowd of heads and raised hands (black silhouettes on light, or reverse) */
export function crowd(w: number, y: number, rows: number, seed: number, c = INK, hl = "#fff") {
  const R = rng(seed);
  let s = "";
  for (let r = 0; r < rows; r++) {
    const yy = y + r * 34, step = 40 - r * 2;
    for (let x = -20 + (r % 2) * 18; x < w + 40; x += step) {
      const hr = 16 + R() * 6;
      if (R() > 0.65) s += `<path d="M${f(x + 8)},${f(yy - 6)}L${f(x + 18 + R() * 10)},${f(yy - 60 - R() * 20)}" ${st(9, c)}/><circle cx="${f(x + 20)}" cy="${f(yy - 66)}" r="8" fill="${c}"/>`;
      s += `<circle cx="${f(x)}" cy="${f(yy)}" r="${f(hr)}" fill="${c}" stroke="${hl}" stroke-width="2"/><rect x="${f(x - hr)}" y="${f(yy + 6)}" width="${f(hr * 2)}" height="40" fill="${c}"/>`;
    }
  }
  return s;
}
/* tram (side or front) */
export function tramFront(x: number, y: number, s: number, label = "TRAM 7", bw = true) {
  const b = bw ? PAPER : C.yellow;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,40L-200,-300Q-200,-360 -140,-360L140,-360Q200,-360 200,-300L200,40Z" fill="${b}" ${st(8)}/>
  <rect x="-170" y="-330" width="340" height="56" rx="10" fill="${INK}"/><text x="0" y="-288" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="40" text-anchor="middle" fill="${PAPER}">${label}</text>
  <rect x="-170" y="-260" width="340" height="170" rx="16" fill="${INK}"/><path d="M-150,-240L-60,-240L-120,-110" fill="none" stroke="#fff" stroke-width="10" opacity=".7"/>
  <circle cx="-130" cy="-40" r="26" fill="#fff" ${st(6)}/><circle cx="130" cy="-40" r="26" fill="#fff" ${st(6)}/><rect x="-60" y="-60" width="120" height="40" fill="${INK}"/></g>`;
}

/* ---------------------------------------------------------------- canvas lettering */
export type Fonts = { comic: string; fx: string; ui: string; logo: string };

export function bubble(ctx: CanvasRenderingContext2D, W: number, H: number, text: string, fonts: Fonts, o: { tail?: "bl" | "br" | "bc" | "none"; size?: number; box?: boolean; dark?: boolean } = {}) {
  const pad = W * 0.06, tail = o.tail ?? "bl";
  const maxH = (tail === "none" ? H * 0.9 : H * 0.74);
  const innerW = (W - pad * 2) * (o.box ? 0.9 : 0.74);
  let size = o.size ?? H * 0.34, lines: string[] = [];
  for (let k = 0; k < 40; k++) {
    ctx.font = `400 ${size}px ${fonts.comic}`;
    lines = wrap(ctx, text.toUpperCase(), innerW);
    const wide = Math.max(...lines.map((l) => ctx.measureText(l).width));
    if (lines.length * size * 1.08 + pad * (o.box ? 1.2 : 2) <= maxH && wide <= innerW) break;
    size *= 0.92;
  }
  const th = lines.length * size * 1.08;
  const bh = Math.min(maxH, th + pad * (o.box ? 1.4 : 2.2)), by = tail === "none" ? (H - bh) / 2 : (H * 0.8 - bh) / 2 + 4;
  ctx.lineWidth = Math.max(3, W * 0.012); ctx.strokeStyle = INK; ctx.fillStyle = o.dark ? INK : "#fff"; ctx.lineJoin = "round";
  ctx.beginPath();
  if (o.box) roundRect(ctx, pad, by, W - pad * 2, bh, W * 0.02);
  else ctx.ellipse(W / 2, by + bh / 2, W / 2 - pad, bh / 2, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  if (tail !== "none") {
    const tx = tail === "bl" ? W * 0.3 : tail === "br" ? W * 0.7 : W * 0.5, ty = by + bh - 2;
    ctx.beginPath(); ctx.moveTo(tx - W * 0.05, ty - 6); ctx.lineTo(tx + (tail === "bl" ? -W * 0.1 : tail === "br" ? W * 0.1 : 0), H * 0.97); ctx.lineTo(tx + W * 0.05, ty - 6);
    ctx.fill(); ctx.stroke();
    ctx.fillRect(tx - W * 0.05 + 3, ty - 10, W * 0.1 - 6, 10);
  }
  ctx.fillStyle = o.dark ? "#fff" : INK; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  lines.forEach((l, i) => ctx.fillText(l, W / 2, by + bh / 2 + (i - (lines.length - 1) / 2) * size * 1.08 + size * 0.06));
}
export function caption(ctx: CanvasRenderingContext2D, W: number, H: number, text: string, fonts: Fonts, dark = true) {
  const size = Math.round(H * 0.42);
  ctx.font = `400 ${size}px ${fonts.comic}`;
  ctx.fillStyle = dark ? INK : "#fff"; ctx.strokeStyle = dark ? "#fff" : INK; ctx.lineWidth = 3;
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.04);
  ctx.beginPath(); roundRect(ctx, -W / 2 + 6, -H / 2 + 6, W - 12, H - 12, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = dark ? "#fff" : INK; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(text.toUpperCase(), 0, size * 0.05);
  ctx.restore();
}
/* big sound-effect lettering: fat fill, thick outline, drop shadow */
export function fxText(ctx: CanvasRenderingContext2D, W: number, H: number, text: string, fonts: Fonts, fill = C.pink, rot = -0.08, shadow = INK) {
  let size = H * 0.8;
  ctx.font = `400 ${size}px ${fonts.fx}`;
  const mw = ctx.measureText(text).width;
  if (mw > W * 0.86) { size *= (W * 0.86) / mw; ctx.font = `400 ${size}px ${fonts.fx}`; }
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(rot); ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.lineJoin = "round"; ctx.lineWidth = size * 0.14; ctx.strokeStyle = INK;
  ctx.fillStyle = shadow; ctx.fillText(text, size * 0.06, size * 0.08); ctx.strokeText(text, size * 0.06, size * 0.08);
  ctx.strokeText(text, 0, 0); ctx.fillStyle = fill; ctx.fillText(text, 0, 0);
  ctx.restore();
}
function wrap(ctx: CanvasRenderingContext2D, t: string, max: number) {
  const words = t.split(" "), out: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > max && line) { out.push(line); line = w; } else line = test;
  }
  if (line) out.push(line);
  return out;
}
export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
