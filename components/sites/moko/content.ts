/* Moko Mania: copy (EN / FR), chapters, album covers and the comic boards.
   Every name, line and track title here is fictional sample content. */
import {
  C, CREAM, INK, PAPER, blob, bubble, burstLines, bushes, caption, cloud, cloudBand, crowd, frogHeadPath, fxText, grub, heart, moko,
  mokoBadge, moon, noteGlyph, palm, pepa, rays, rng, smoothClosed, sparkle, speakerBox, speakerStage, stars, svgDoc, towers, tramFront, type Fonts,
} from "./art";

export type Lang = "en" | "fr";
export type T = { en: string; fr: string };

export const UI = {
  tag: { en: "an interactive comic by the Moko crew", fr: "une BD interactive par la bande à Moko" },
  chapters: { en: "chapters", fr: "chapitres" },
  about: { en: "about", fr: "à propos" },
  read: { en: "read now", fr: "lire" },
  cookie: { en: "Hey you ✨ This replica pretends to count visits. It does not.", fr: "Coucou ✨ Cette réplique fait semblant de compter les visites. Elle ne le fait pas." },
  accept: { en: "accept", fr: "accepter" },
  decline: { en: "decline", fr: "refuser" },
  vol: { en: "MokoMania Vol. I", fr: "MokoMania Vol. I" },
  next: { en: "next track", fr: "piste suivante" },
  loading: { en: "Next track is loading...", fr: "La piste suivante arrive..." },
  support: { en: "support us", fr: "nous soutenir" },
  locked: { en: "dropping soon", fr: "bientôt dispo" },
  legal: { en: "Design replica of ponpon-mania.com for study. Moko Mania is fictional; all names, prices and copy are sample content.", fr: "Réplique de design de ponpon-mania.com pour l'étude. Moko Mania est fictif ; noms et textes sont des exemples." },
  tipDrag: { en: "drag, scroll or use the arrows", fr: "glisse, scrolle ou utilise les flèches" },
  aboutTitle: { en: "the interactive adventure of a tiny frog who wants the whole city to sing.", fr: "l'aventure interactive d'une petite grenouille qui veut faire chanter toute la ville." },
  aboutText: {
    en: "Moko is a small frog with a very large voice. With Grub, a gentle bear who cooks for everyone, and Pepa, a pigeon courier who never takes her headphones off, he chases one dream: a city where everybody sings along.",
    fr: "Moko est une petite grenouille avec une très grande voix. Avec Grub, un ours tendre qui cuisine pour tout le monde, et Pepa, une pigeonne coursière qui ne quitte jamais son casque, il poursuit un rêve : une ville où tout le monde chante.",
  },
};

export const CHAPTERS: { n: number; title: T; time: string; locked?: boolean; color: string }[] = [
  { n: 1, title: { en: "welcome to Lilyton", fr: "bienvenue à Lilyton" }, time: "01:12", color: C.green },
  { n: 2, title: { en: "open mic night", fr: "scène ouverte" }, time: "00:48", color: C.yellow },
  { n: 3, title: { en: "frogs never nap", fr: "les grenouilles ne dorment pas" }, time: "--:--", locked: true, color: C.purple },
  { n: 4, title: { en: "remix that !", fr: "remixe-moi ça !" }, time: "--:--", locked: true, color: C.orange },
  { n: 5, title: { en: "whoa ...", fr: "ouah ..." }, time: "--:--", locked: true, color: C.teal },
];

/* ---------------------------------------------------------------- layer model */
export type Anim = { t: "bob" | "sway" | "pulse" | "spin" | "shake" | "slide" | "flash" | "float"; a?: number; s?: number; ph?: number };
export type Layer = {
  x?: number; y?: number; w?: number; h?: number; // box in panel units (0..1, may overscan)
  svg?: (W: number, H: number) => string;
  draw?: (ctx: CanvasRenderingContext2D, W: number, H: number, fonts: Fonts, lang: Lang) => void;
  anim?: Anim; depth?: number; lang?: boolean;
};
export type Bubble = { x: number; y: number; w: number; h: number; text: T; tail?: "bl" | "br" | "bc" | "none"; box?: boolean; cap?: boolean; d?: number };
export type Panel = { x: number; y: number; w: number; h: number; bg: string; layers: Layer[]; bubbles?: Bubble[]; frame?: "rect" | "wavy" | "polaroid"; rot?: number; ink?: boolean };
export type Board = { panels: Panel[]; cover?: number; tint?: [string, string] };

const svgL = (fn: (W: number, H: number) => string, o: Partial<Layer> = {}): Layer => ({ svg: (W, H) => svgDoc(W, H, fn(W, H)), ...o });
const cvL = (fn: Layer["draw"], o: Partial<Layer> = {}): Layer => ({ draw: fn, ...o });
const fx = (text: string, fill: string, rot = -0.08, shadow = INK) => (ctx: CanvasRenderingContext2D, W: number, H: number, fonts: Fonts) => fxText(ctx, W, H, text, fonts, fill, rot, shadow);

/* ---------------------------------------------------------------- album covers (square) */
export function coverSVG(n: number, S = 1000): string {
  const R = rng(n * 77), k = S / 1000;
  const sticker = (cx: number, cy: number, r: number, c: string) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${INK}" stroke-width="${6 * k}"/>` +
    `<g opacity=".9">${[0, 1, 2].map((i) => `<rect x="${cx - r * 0.55}" y="${cy + r * (0.18 + i * 0.12)}" width="${r * (1.1 - i * 0.25)}" height="${r * 0.05}" fill="${INK}"/>`).join("")}</g>`;
  switch (n) {
    case 1: return svgDoc(S, S, `${rays(S / 2, S / 2, 18, S, C.greenHi, C.green)}<circle cx="${S / 2}" cy="${S * 0.56}" r="${S * 0.36}" fill="${C.pink}" stroke="${INK}" stroke-width="8"/>` +
      moko(S * 0.52, S * 1.0, 2.0 * k, { shades: true, mouth: "grin", armL: -30, armR: 160 }) + sticker(S * 0.2, S * 0.2, S * 0.15, C.red) + stars(S, S, 30, 5, "#fff", 4));
    case 2: return svgDoc(S, S, `<rect width="${S}" height="${S}" fill="${C.yellow}"/>${rays(S / 2, S * 0.62, 24, S, C.yellow, "#ffc21a")}` +
      moko(S * 0.5, S * 1.36, 3.0 * k, { phones: true, eyes: "closed", mouth: "o" }) + `<circle cx="${S * 0.5}" cy="${S * 0.84}" r="${S * 0.13}" fill="${C.pink}" stroke="${INK}" stroke-width="8"/><circle cx="${S * 0.46}" cy="${S * 0.8}" r="${S * 0.03}" fill="#fff" opacity=".8"/>` + sticker(S * 0.8, S * 0.78, S * 0.14, C.blue));
    case 3: return svgDoc(S, S, `<rect width="${S}" height="${S}" fill="${C.purple}"/>${stars(S, S, 90, 33, "#fff", 4)}${moon(S * 0.72, S * 0.26, S * 0.12)}` +
      grub(S * 0.48, S * 1.04, 1.5 * k, { eyes: "closed", mouth: "o", armL: -40, armR: 40 }) + sticker(S * 0.2, S * 0.78, S * 0.13, C.yellow));
    case 4: return svgDoc(S, S, `<rect width="${S}" height="${S}" fill="${C.orange}"/>${burstLines(S / 2, S / 2, 40, S * 0.3, S * 0.8, 9, "#ffb36b", 18)}` +
      pepa(S * 0.5, S * 0.98, 2.2 * k, { armL: -120, armR: 130, eyes: "happy" }) + sticker(S * 0.78, S * 0.2, S * 0.13, C.pink));
    default: return svgDoc(S, S, `<rect width="${S}" height="${S}" fill="${C.teal}"/>${[0, 1, 2, 3, 4].map((i) => `<circle cx="${S / 2}" cy="${S / 2}" r="${S * (0.12 + i * 0.12)}" fill="none" stroke="${C.tealLo}" stroke-width="18"/>`).join("")}` +
      moko(S * 0.5, S * 0.98, 2.3 * k, { eyes: "wide", mouth: "o", armL: -150, armR: 150 }) + [0, 1, 2, 3, 4, 5].map(() => sparkle(R() * S, R() * S * 0.5, (20 + R() * 30) * k)).join("") + sticker(S * 0.2, S * 0.2, S * 0.13, C.red));
  }
}
/* lettering on the covers (canvas pass, needs the web fonts) */
export function coverLetters(ctx: CanvasRenderingContext2D, S: number, n: number, fonts: Fonts, lang: Lang) {
  const ch = CHAPTERS[n - 1];
  const pos: Record<number, [number, number, number]> = { 1: [0.2, 0.18, 0.15], 2: [0.8, 0.76, 0.14], 3: [0.2, 0.76, 0.13], 4: [0.78, 0.18, 0.13], 5: [0.2, 0.18, 0.13] };
  const [x, y, r] = pos[n];
  ctx.save(); ctx.translate(x * S, y * S); ctx.rotate(-0.18);
  const words = ch.title[lang].split(" ");
  const size = (S * r * 0.9) / Math.max(3, Math.max(...words.map((w) => w.length)) * 0.55);
  ctx.font = `400 ${size}px ${fonts.fx}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = size * 0.12; ctx.strokeStyle = INK; ctx.lineJoin = "round";
  words.slice(0, 3).forEach((w, i) => { const yy = (i - (Math.min(3, words.length) - 1) / 2) * size * 0.86 - r * S * 0.22; ctx.strokeText(w, 0, yy); ctx.fillStyle = "#fff"; ctx.fillText(w, 0, yy); });
  ctx.restore();
  ctx.font = `700 ${S * 0.03}px ${fonts.ui}`; ctx.fillStyle = INK; ctx.textAlign = "left";
  ctx.fillText(`MOKOMANIA . ${String(n).padStart(2, "0")}`, S * 0.04, S * 0.965);
}

/* ---------------------------------------------------------------- set dressing helpers */
const wobbleBorder = (W: number, H: number, seed: number) => {
  const R = rng(seed), pts: [number, number][] = [], m = Math.min(W, H) * 0.05, n = 9;
  for (let i = 0; i < n; i++) pts.push([m + (W - 2 * m) * (i / n), m + (R() - 0.5) * m * 0.6]);
  for (let i = 0; i < n; i++) pts.push([W - m + (R() - 0.5) * m * 0.6, m + (H - 2 * m) * (i / n)]);
  for (let i = 0; i < n; i++) pts.push([W - m - (W - 2 * m) * (i / n), H - m + (R() - 0.5) * m * 0.6]);
  for (let i = 0; i < n; i++) pts.push([m + (R() - 0.5) * m * 0.6, H - m - (H - 2 * m) * (i / n)]);
  return pts;
};
export const wavyPath = (W: number, H: number, seed: number) => {
  return smoothClosed(wobbleBorder(W, H, seed));
};
const waves = (W: number, y: number, n: number, c = INK) => {
  let s = "";
  for (let r = 0; r < n; r++) {
    const yy = y + r * 26;
    let d = `M-40,${yy}`;
    for (let x = -40; x < W * 2 + 40; x += 40) d += `q10,-10 20,0t20,0`;
    s += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${5 - r * 0.6}" opacity="${1 - r * 0.12}"/>`;
  }
  return s;
};
const discoBall = (x: number, y: number, r: number) => `<line x1="${x}" y1="0" x2="${x}" y2="${y - r}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r}" fill="#eee" stroke="${INK}" stroke-width="5"/>` +
  [-0.5, 0, 0.5].map((k) => `<path d="M${x - r},${y + k * r}Q${x},${y + k * r + r * 0.18} ${x + r},${y + k * r}" fill="none" stroke="${INK}" stroke-width="2.5"/>`).join("") +
  [-0.5, 0, 0.5].map((k) => `<path d="M${x + k * r},${y - r}Q${x + k * r + r * 0.18},${y} ${x + k * r},${y + r}" fill="none" stroke="${INK}" stroke-width="2.5"/>`).join("");
const curtains = (W: number, H: number, c = C.red) => `<path d="M0,0L${W * 0.2},0Q${W * 0.16},${H * 0.5} ${W * 0.22},${H}L0,${H}Z" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M${W},0L${W * 0.8},0Q${W * 0.84},${H * 0.5} ${W * 0.78},${H}L${W},${H}Z" fill="${c}" stroke="${INK}" stroke-width="6"/>` +
  [0.06, 0.12, 0.88, 0.94].map((k) => `<path d="M${W * k},0Q${W * (k - 0.01)},${H * 0.5} ${W * k},${H}" fill="none" stroke="${INK}" stroke-width="3" opacity=".5"/>`).join("");
const hatch = (x: number, y: number, w: number, h: number, gap = 14) => {
  let s = "";
  for (let i = -h; i < w; i += gap) s += `<path d="M${x + i},${y + h}L${x + i + h},${y}" stroke="${INK}" stroke-width="3"/>`;
  return `<g clip-path="none">${s}</g>`;
};

/* ---------------------------------------------------------------- chapter 1: welcome to Lilyton */
const ch1: Board[] = [
  { tint: [C.pink, C.orange], panels: [
    { x: 0.035, y: 0.035, w: 0.455, h: 0.455, bg: C.pink, layers: [
      svgL((W, H) => rays(W / 2, H / 2, 22, W * 0.75, C.pink, "#f7b3d8"), { x: -0.25, y: -0.25, w: 1.5, h: 1.5, anim: { t: "spin", s: 0.05 } }),
      svgL((W, H) => burstLines(W / 2, H * 0.55, 30, W * 0.34, W * 0.7, 3, INK, 7), { anim: { t: "pulse", a: 0.04, s: 1.4 } }),
      svgL((W, H) => moko(W / 2, H * 1.02, H / 380, { bw: true, eyes: "closed", mouth: "smile", armL: -170, armR: 170 }), { anim: { t: "bob", a: 0.012, s: 1.1 }, depth: 1 }),
      svgL((W, H) => sparkle(W * 0.2, H * 0.22, W * 0.05) + sparkle(W * 0.82, H * 0.3, W * 0.035) + sparkle(W * 0.74, H * 0.12, W * 0.025), { anim: { t: "flash", s: 2.2 } }),
    ] },
    { x: 0.51, y: 0.035, w: 0.455, h: 0.455, bg: "#f6c1dc", layers: [
      svgL((W, H) => `<rect x="${W * 0.18}" y="0" width="${W * 0.64}" height="${H * 0.62}" fill="${C.red}" stroke="${INK}" stroke-width="6"/>`),
      cvL(fx("MOKO!", "#fff", -0.06, C.red), { x: 0.1, y: 0.02, w: 0.8, h: 0.26, anim: { t: "pulse", a: 0.05, s: 2 } }),
      svgL((W, H) => moko(W / 2, H * 1.12, H / 330, { shades: true, mic: true, armL: -20, armR: 150, mouth: "sing" }), { anim: { t: "sway", a: 2.5, s: 1.3 }, depth: 1 }),
      svgL((W, H) => noteGlyph(W * 0.12, H * 0.5, W / 300) + noteGlyph(W * 0.86, H * 0.36, W / 380), { anim: { t: "float", a: 0.03, s: 1.5 } }),
    ] },
    { x: 0.035, y: 0.51, w: 0.455, h: 0.455, bg: C.purple, layers: [
      svgL((W, H) => `<rect x="${W * 0.06}" y="${H * 0.12}" width="${W * 0.88}" height="${H * 0.46}" fill="${C.yellow}" stroke="${INK}" stroke-width="6"/><rect x="${W * 0.06}" y="${H * 0.5}" width="${W * 0.88}" height="${H * 0.1}" fill="${C.red}" stroke="${INK}" stroke-width="5"/>` +
        Array.from({ length: 12 }, (_, i) => `<circle cx="${W * (0.1 + i * 0.073)}" cy="${H * 0.15}" r="${W * 0.014}" fill="#fff" stroke="${INK}" stroke-width="3"/>`).join("") +
        `<rect x="${W * 0.3}" y="${H * 0.22}" width="${W * 0.4}" height="${H * 0.22}" fill="${C.pink}" stroke="${INK}" stroke-width="5"/>` + mokoBadge(W * 0.16, H * 0.32, W * 0.07) + mokoBadge(W * 0.84, H * 0.32, W * 0.07)),
      cvL(fx("MO-KO", C.pink, -0.05), { x: 0.3, y: 0.2, w: 0.4, h: 0.26, anim: { t: "flash", s: 1.6 } }),
      svgL((W, H) => discoBall(W * 0.12, H * 0.12, W * 0.07) + discoBall(W * 0.88, H * 0.1, W * 0.07), { anim: { t: "sway", a: 3, s: 0.9 } }),
      svgL((W, H) => crowd(W, H * 0.8, 3, 41), { y: 0.02, anim: { t: "bob", a: 0.018, s: 3.2 }, depth: 1.4 }),
    ] },
    { x: 0.51, y: 0.51, w: 0.455, h: 0.455, bg: "#f7d0e2", layers: [
      svgL((W, H) => curtains(W, H) + discoBall(W * 0.3, H * 0.1, W * 0.06) + discoBall(W * 0.7, H * 0.1, W * 0.06)),
      cvL(fx("LA LA!", C.pink, 0.06), { x: 0.16, y: 0.02, w: 0.68, h: 0.24, anim: { t: "shake", a: 0.01, s: 8 } }),
      svgL((W, H) => moko(W / 2, H * 0.9, H / 420, { shades: true, mouth: "open", armL: -150, armR: 150 }), { anim: { t: "bob", a: 0.02, s: 2.4 }, depth: 1 }),
      svgL((W, H) => `<rect x="${W * 0.08}" y="${H * 0.66}" width="${W * 0.84}" height="${H * 0.36}" fill="${C.yellow}" stroke="${INK}" stroke-width="6"/>` +
        `<ellipse cx="${W * 0.3}" cy="${H * 0.69}" rx="${W * 0.11}" ry="${H * 0.03}" fill="${C.blue}" stroke="${INK}" stroke-width="4"/><ellipse cx="${W * 0.7}" cy="${H * 0.69}" rx="${W * 0.11}" ry="${H * 0.03}" fill="${C.blue}" stroke="${INK}" stroke-width="4"/>` +
        mokoBadge(W / 2, H * 0.84, W * 0.07, C.pink, C.yellow) + heart(W * 0.86, H * 0.8, W * 0.025)),
    ] },
  ] },
  { tint: [C.pink, C.orange], panels: [
    { x: 0.035, y: 0.035, w: 0.455, h: 0.44, bg: "#f6c1dc", layers: [
      svgL((W, H) => burstLines(W * 0.5, H * 0.55, 12, W * 0.42, W * 0.6, 7, C.yellow, 12), { anim: { t: "pulse", a: 0.06, s: 3 } }),
      svgL((W, H) => moko(W * 0.46, H * 1.18, H / 300, { shades: true, mic: true, armL: -30, armR: 60, mouth: "open" }, -6), { anim: { t: "sway", a: 2, s: 1.6 }, depth: 1 }),
    ], bubbles: [{ x: 0.08, y: 0.02, w: 0.62, h: 0.26, text: { en: "are you ready ?!", fr: "vous êtes prêts ?!" }, tail: "br", box: true }] },
    { x: 0.51, y: 0.035, w: 0.455, h: 0.44, bg: "#f6c1dc", layers: [
      svgL((W, H) => `<path d="M${W * 0.3},0L${W * 0.05},${H}L${W * 0.4},${H}Z" fill="${C.yellow}" opacity=".9"/><path d="M${W * 0.7},0L${W * 0.6},${H}L${W * 0.95},${H}Z" fill="${C.yellow}" opacity=".9"/>`, { anim: { t: "sway", a: 4, s: 0.8 } }),
      svgL((W, H) => moko(W / 2, H * 1.02, H / 380, { phones: true, eyes: "closed", mouth: "smile", armL: -150, armR: 150 }), { anim: { t: "bob", a: 0.015, s: 2.2 }, depth: 1 }),
      svgL((W, H) => `<rect x="${W * 0.1}" y="${H * 0.78}" width="${W * 0.8}" height="${H * 0.24}" fill="${C.yellow}" stroke="${INK}" stroke-width="6"/><ellipse cx="${W * 0.32}" cy="${H * 0.8}" rx="${W * 0.12}" ry="${H * 0.035}" fill="${C.red}" stroke="${INK}" stroke-width="4"/><ellipse cx="${W * 0.68}" cy="${H * 0.8}" rx="${W * 0.12}" ry="${H * 0.035}" fill="${C.blue}" stroke="${INK}" stroke-width="4"/>`, { depth: 1.3 }),
    ] },
    { x: 0.035, y: 0.495, w: 0.93, h: 0.47, bg: C.red, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H * 0.5}" fill="#c51f3f"/>${moon(W * 0.08, H * 0.16, H * 0.07, "#fff")}${cloud(W * 0.3, H * 0.2, W * 0.16, H * 0.1, 3, "#fff")}${cloud(W * 0.62, H * 0.14, W * 0.12, H * 0.08, 4, "#fff")}${stars(W, H * 0.4, 18, 8, "#fff", 2)}`, { anim: { t: "slide", a: 0.02, s: 0.2 } }),
      svgL((W, H) => `<path d="${blob(W * 0.06, H * 0.5, H * 0.3, 10, 0.4, 2)}" fill="${C.orange}" stroke="${INK}" stroke-width="5"/><path d="${blob(W * 0.95, H * 0.48, H * 0.34, 10, 0.4, 5)}" fill="${C.orange}" stroke="${INK}" stroke-width="5"/>` +
        `<rect x="${W * 0.18}" y="${H * 0.3}" width="${W * 0.64}" height="${H * 0.36}" fill="${C.yellow}" stroke="${INK}" stroke-width="6"/>` +
        [0.24, 0.4, 0.56, 0.72].map((k) => `<rect x="${W * k}" y="${H * 0.36}" width="${W * 0.1}" height="${H * 0.18}" fill="${C.pink}" stroke="${INK}" stroke-width="4"/>` + moko(W * (k + 0.05), H * 0.54, H / 2400, { shades: true, mouth: "open" })).join("")),
      svgL((W, H) => crowd(W, H * 0.8, 3, 9), { anim: { t: "bob", a: 0.02, s: 3.4 }, depth: 1.4 }),
    ], bubbles: [{ x: 0.36, y: 0.04, w: 0.3, h: 0.22, text: { en: "one more song!", fr: "encore une !" }, tail: "bc" }] },
  ] },
  { tint: [C.orange, C.pink], panels: [
    { x: 0.035, y: 0.035, w: 0.455, h: 0.455, bg: PAPER, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/><rect x="${W * 0.62}" y="${H * 0.08}" width="${W * 0.3}" height="${H * 0.36}" fill="${PAPER}" stroke="${PAPER}" stroke-width="4"/><path d="M${W * 0.77},${H * 0.08}L${W * 0.77},${H * 0.44}M${W * 0.62},${H * 0.26}L${W * 0.92},${H * 0.26}" stroke="${INK}" stroke-width="6"/>` +
        `<path d="M0,${H * 0.72}L${W},${H * 0.66}L${W},${H}L0,${H}Z" fill="${PAPER}" stroke="${INK}" stroke-width="6"/>${hatch(0, H * 0.8, W, H * 0.2)}`),
      svgL((W, H) => moko(W * 0.42, H * 1.04, H / 400, { bw: true, eyes: "closed", mouth: "flat", armL: -100, armR: 120 }, -8), { anim: { t: "bob", a: 0.006, s: 0.8 }, depth: 1 }),
      svgL((W, H) => `<g transform="translate(${W * 0.18},${H * 0.42})"><circle r="${W * 0.08}" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><path d="M0,0L0,-${W * 0.05}M0,0L${W * 0.035},0" stroke="${INK}" stroke-width="5"/><circle cx="-${W * 0.06}" cy="-${W * 0.08}" r="${W * 0.028}" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><circle cx="${W * 0.06}" cy="-${W * 0.08}" r="${W * 0.028}" fill="${PAPER}" stroke="${INK}" stroke-width="5"/></g>`, { anim: { t: "shake", a: 0.01, s: 30 } }),
    ], bubbles: [{ x: 0.04, y: 0.03, w: 0.74, h: 0.28, text: { en: "ok... not quite a star yet.", fr: "bon... pas encore une star." }, tail: "br", box: true }] },
    { x: 0.51, y: 0.035, w: 0.455, h: 0.455, bg: INK, ink: true, layers: [
      svgL((W, H) => `<rect x="${W * 0.18}" y="${H * 0.1}" width="${W * 0.6}" height="${H}" rx="${W * 0.04}" fill="${PAPER}" stroke="${PAPER}" stroke-width="4"/><path d="M${W * 0.18},${H * 0.44}L${W * 0.78},${H * 0.44}" stroke="${INK}" stroke-width="7"/><rect x="${W * 0.68}" y="${H * 0.2}" width="${W * 0.04}" height="${H * 0.16}" rx="6" fill="${INK}"/>` +
        `<rect x="${W * 0.26}" y="${H * 0.16}" width="${W * 0.16}" height="${W * 0.18}" fill="#fff" stroke="${INK}" stroke-width="4" transform="rotate(-8 ${W * 0.34} ${H * 0.25})"/>` + heart(W * 0.52, H * 0.24, W * 0.03, INK) + sparkle(W * 0.6, H * 0.34, W * 0.03, INK, PAPER)),
      svgL((W, H) => `<g transform="translate(${W * 0.98},${H * 0.98}) rotate(-35)">${`<path d="M0,0L-${W * 0.5},0" stroke="${INK}" stroke-width="${W * 0.2}" stroke-linecap="round"/><path d="M0,0L-${W * 0.5},0" stroke="${PAPER}" stroke-width="${W * 0.17}" stroke-linecap="round"/>`}<circle cx="-${W * 0.52}" cy="0" r="${W * 0.1}" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><path d="M-${W * 0.6},-${W * 0.02}L-${W * 0.78},-${W * 0.12}L-${W * 0.62},${W * 0.06}Z" fill="${PAPER}" stroke="${INK}" stroke-width="5"/></g>`, { anim: { t: "sway", a: 2, s: 1 }, depth: 1.2 }),
    ], bubbles: [{ x: 0.06, y: 0.5, w: 0.62, h: 0.3, text: { en: "breakfast is ready, rockstar!", fr: "petit-déj servi, la star !" }, tail: "br" }] },
    { x: 0.035, y: 0.51, w: 0.455, h: 0.455, bg: INK, ink: true, layers: [
      svgL((W, H) => [[0.08, 0.08, -8], [0.5, 0.12, 6], [0.12, 0.52, 4], [0.52, 0.56, -6]].map(([x, y, r], i) =>
        `<g transform="rotate(${r} ${W * (x + 0.19)} ${H * (y + 0.2)})"><rect x="${W * x}" y="${H * y}" width="${W * 0.38}" height="${H * 0.38}" fill="#fff" stroke="${PAPER}" stroke-width="4"/><rect x="${W * (x + 0.03)}" y="${H * (y + 0.03)}" width="${W * 0.32}" height="${H * 0.26}" fill="${i % 2 ? PAPER : "#ddd"}" stroke="${INK}" stroke-width="3"/>` +
        (i === 0 ? moko(W * (x + 0.19), H * (y + 0.29), H / 1500, { bw: true, mouth: "grin" }) : i === 1 ? grub(W * (x + 0.19), H * (y + 0.3), H / 2200, { bw: true }) : i === 2 ? pepa(W * (x + 0.19), H * (y + 0.29), H / 1700, { bw: true }) : heart(W * (x + 0.19), H * (y + 0.16), W * 0.06, INK)) + `</g>`).join("")),
      svgL((W, H) => sparkle(W * 0.9, H * 0.9, W * 0.05, INK, PAPER) + `<rect x="${W * 0.4}" y="${H * 0.44}" width="${W * 0.2}" height="${W * 0.05}" fill="${C.yellow}" opacity=".85" transform="rotate(-20 ${W / 2} ${H / 2})"/>`, { anim: { t: "flash", s: 1.2 } }),
    ] },
    { x: 0.47, y: 0.47, w: 0.5, h: 0.5, rot: 4, frame: "polaroid", bg: "#fff", ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/>${stars(W, H * 0.4, 16, 21, PAPER, 2)}<path d="M0,${H * 0.2}Q${W / 2},${H * 0.35} ${W},${H * 0.2}" fill="none" stroke="${PAPER}" stroke-width="3" stroke-dasharray="2 14"/>` +
        Array.from({ length: 7 }, (_, i) => `<circle cx="${W * (0.08 + i * 0.14)}" cy="${H * (0.24 + Math.sin(i) * 0.02)}" r="${W * 0.02}" fill="${PAPER}"/>`).join("")),
      svgL((W, H) => grub(W * 0.7, H * 1.08, H / 560, { bw: true, armL: -100, armR: 170, mouth: "grin", blush: true }) + pepa(W * 0.24, H * 1.02, H / 520, { bw: true, armR: 120, eyes: "happy" }) + moko(W * 0.5, H * 1.04, H / 560, { bw: true, mouth: "grin", armL: -150, armR: 140 }), { anim: { t: "bob", a: 0.006, s: 1 }, depth: 1 }),
    ], bubbles: [{ x: 0.05, y: -0.08, w: 0.9, h: 0.26, text: { en: "i live with two weirdos. the best ones.", fr: "je vis avec deux zinzins. les meilleurs." }, tail: "none", box: true }] },
  ] },
  { tint: [C.pink, C.orange], panels: [
    { x: 0.045, y: 0.045, w: 0.91, h: 0.91, frame: "wavy", bg: INK, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/>${stars(W, H * 0.45, 40, 12, PAPER, 3)}${moon(W * 0.8, H * 0.14, W * 0.05, PAPER)}${cloud(W * 0.2, H * 0.2, W * 0.22, H * 0.07, 6, PAPER, INK, 4)}`, { anim: { t: "slide", a: 0.015, s: 0.15 } }),
      svgL((W, H) => `<rect y="${H * 0.5}" width="${W * 2}" height="${H * 0.25}" fill="${INK}"/>${waves(W, H * 0.54, 6, PAPER)}`, { w: 2, anim: { t: "slide", a: 0.5, s: 0.05 } }),
      svgL((W, H) => `<path d="M0,${H * 0.72}L${W},${H * 0.68}L${W},${H}L0,${H}Z" fill="${PAPER}" stroke="${INK}" stroke-width="6"/>` +
        `<rect x="${W * 0.3}" y="${H * 0.36}" width="${W * 0.44}" height="${H * 0.34}" fill="none" stroke="${PAPER}" stroke-width="8"/><path d="M${W * 0.3},${H * 0.36}L${W * 0.74},${H * 0.36}" stroke="${PAPER}" stroke-width="16"/>` +
        [0.36, 0.48, 0.6].map((k) => `<path d="M${W * k},${H * 0.4}L${W * k},${H * 0.68}" stroke="${PAPER}" stroke-width="3"/>`).join("") +
        `<rect x="${W * 0.22}" y="${H * 0.4}" width="${W * 0.08}" height="${H * 0.09}" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><path d="M${W * 0.26},${H * 0.49}L${W * 0.26},${H * 0.71}" stroke="${PAPER}" stroke-width="6"/>` +
        `<path d="M${W * 0.88},${H * 0.7}L${W * 0.88},${H * 0.26}Q${W * 0.88},${H * 0.22} ${W * 0.84},${H * 0.22}" fill="none" stroke="${PAPER}" stroke-width="7"/><path d="M${W * 0.8},${H * 0.22}L${W * 0.88},${H * 0.22}L${W * 0.84},${H * 0.26}Z" fill="${PAPER}"/>` + hatch(0, H * 0.84, W, H * 0.16, 18)),
      svgL((W, H) => `<path d="M${W * 0.84},${H * 0.26}L${W * 0.74},${H * 0.5}L${W * 0.94},${H * 0.5}Z" fill="${PAPER}" opacity=".18"/>`, { anim: { t: "flash", s: 0.7 } }),
      svgL((W, H) => moko(W * 0.42, H * 0.72, H / 1700, { bw: true, eyes: "side", mouth: "flat", armL: -200, armR: 200 }), { anim: { t: "bob", a: 0.004, s: 0.6 }, depth: 1.2 }),
      cvL((ctx, W, H, fonts, lang) => caption(ctx, W, H, lang === "fr" ? "un peu plus tard" : "a while later", fonts), { x: 0.06, y: 0.07, w: 0.36, h: 0.09, lang: true }),
    ] },
  ] },
  { tint: [C.orange, C.pink], panels: [
    { x: 0.035, y: 0.035, w: 0.455, h: 0.455, bg: PAPER, ink: true, layers: [
      cvL(fx("TOOT", PAPER, -0.12), { x: -0.02, y: 0.12, w: 0.6, h: 0.3, anim: { t: "shake", a: 0.012, s: 14 } }),
      cvL(fx("TOOT!", PAPER, 0.1), { x: 0.4, y: 0.02, w: 0.56, h: 0.26, anim: { t: "shake", a: 0.012, s: 12, ph: 1 } }),
      svgL((W, H) => moko(W * 0.6, H * 1.1, H / 360, { bw: true, eyes: "closed", mouth: "o", armL: -40, armR: 160 }, 8) + `<g transform="translate(${W * 0.42},${H * 0.62}) rotate(-20)"><rect x="-${W * 0.05}" y="-${H * 0.1}" width="${W * 0.1}" height="${H * 0.16}" rx="6" fill="${PAPER}" stroke="${INK}" stroke-width="5"/><path d="M0,-${H * 0.1}L${W * 0.03},-${H * 0.2}" stroke="${INK}" stroke-width="5"/></g>`, { anim: { t: "sway", a: 1.5, s: 1 }, depth: 1 }),
    ], bubbles: [{ x: 0.04, y: 0.02, w: 0.42, h: 0.1, text: { en: "4 minutes later", fr: "4 minutes plus tard" }, tail: "none", cap: true }] },
    { x: 0.51, y: 0.035, w: 0.455, h: 0.455, bg: INK, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/>${burstLines(W / 2, H * 0.6, 18, W * 0.42, W * 0.8, 31, PAPER, 6)}`),
      svgL((W, H) => tramFront(W / 2, H * 1.0, H / 420, "TRAM 7"), { anim: { t: "pulse", a: 0.02, s: 1 }, depth: 1 }),
      svgL((W, H) => pepa(W * 0.5, H * 0.92, H / 1500, { bw: true, armR: 60 }), { anim: { t: "bob", a: 0.004, s: 2 }, depth: 1 }),
    ] },
    { x: 0.035, y: 0.51, w: 0.455, h: 0.455, bg: PAPER, ink: true, layers: [
      svgL((W, H) => `<path d="M${W * 0.05},${H}C${W * 0.1},${H * 0.6} ${W * -0.05},${H * 0.3} ${W * 0.2},${H * 0.1}" fill="none" stroke="${INK}" stroke-width="12"/><path d="M${W * 0.05},${H}C${W * 0.1},${H * 0.6} ${W * -0.05},${H * 0.3} ${W * 0.2},${H * 0.1}" fill="none" stroke="${PAPER}" stroke-width="5"/>`),
      svgL((W, H) => `<g transform="translate(${W * 0.55},${H * 0.6}) rotate(-12)"><path d="M-${W * 0.4},${H * 0.4}Q-${W * 0.42},-${H * 0.05} -${W * 0.1},-${H * 0.06}L${W * 0.3},-${H * 0.1}Q${W * 0.44},-${H * 0.06} ${W * 0.36},${H * 0.4}Z" fill="${PAPER}" stroke="${INK}" stroke-width="7"/>` +
        `<rect x="-${W * 0.3}" y="-${H * 0.34}" width="${W * 0.6}" height="${H * 0.36}" rx="10" fill="${INK}" stroke="${INK}" stroke-width="5"/><rect x="-${W * 0.24}" y="-${H * 0.28}" width="${W * 0.48}" height="${H * 0.14}" rx="6" fill="${PAPER}"/><circle cx="-${W * 0.1}" cy="-${H * 0.21}" r="${W * 0.04}" fill="${INK}"/><circle cx="${W * 0.1}" cy="-${H * 0.21}" r="${W * 0.04}" fill="${INK}"/>` +
        `<text x="0" y="-${H * 0.05}" font-family="Arial Black,Arial,sans-serif" font-size="${W * 0.06}" font-weight="900" fill="${PAPER}" text-anchor="middle">MOKO DEMO</text></g>` + heart(W * 0.3, H * 0.16, W * 0.04, INK) + sparkle(W * 0.82, H * 0.18, W * 0.05, INK, PAPER), { anim: { t: "bob", a: 0.01, s: 1.4 }, depth: 1 }),
    ], bubbles: [{ x: 0.3, y: 0.74, w: 0.66, h: 0.24, text: { en: "your demo. don't lose it.", fr: "ta démo. la perds pas." }, tail: "none", box: true }] },
    { x: 0.51, y: 0.51, w: 0.455, h: 0.455, bg: INK, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/>` + [[0.02, 0.2], [0.62, 0.16]].map(([x, y]) => `<rect x="${W * x}" y="${H * y}" width="${W * 0.36}" height="${H * 0.5}" rx="20" fill="${PAPER}" stroke="${PAPER}"/>` +
        [0, 1, 2].map((i) => `<path d="${blob(W * (x + 0.1 + i * 0.1), H * (y + 0.12 + (i % 2) * 0.2), W * 0.05, 7, 0.5, i + 3)}" fill="${INK}"/>`).join("")).join("")),
      svgL((W, H) => moko(W * 0.5, H * 1.02, H / 380, { bw: true, phones: true, eyes: "closed", mouth: "smile", armL: -140, armR: 140 }), { anim: { t: "bob", a: 0.01, s: 2.2 }, depth: 1 }),
      svgL((W, H) => heart(W * 0.2, H * 0.2, W * 0.035, PAPER) + heart(W * 0.8, H * 0.12, W * 0.03, PAPER) + noteGlyph(W * 0.85, H * 0.4, W / 400, PAPER), { anim: { t: "float", a: 0.04, s: 1.2 } }),
    ] },
  ] },
  { tint: [C.orange, C.pink], panels: [
    { x: 0.035, y: 0.035, w: 0.3, h: 0.455, bg: INK, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/><rect x="${W * 0.18}" y="${H * 0.04}" width="${W * 0.64}" height="${H * 0.9}" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><rect x="${W * 0.26}" y="${H * 0.08}" width="${W * 0.48}" height="${H * 0.82}" fill="none" stroke="${INK}" stroke-width="4"/>`),
      cvL((ctx, W, H, fonts) => { ctx.font = `400 ${W * 0.46}px ${fonts.fx}`; ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.textBaseline = "middle"; "LILY".split("").forEach((c, i) => ctx.fillText(c, W / 2, H * (0.2 + i * 0.2))); }, { anim: { t: "flash", s: 0.9 } }),
    ] },
    { x: 0.355, y: 0.035, w: 0.61, h: 0.455, bg: PAPER, ink: true, layers: [
      svgL((W, H) => burstLines(W / 2, H * 0.5, 24, W * 0.3, W * 0.7, 51, INK, 6), { anim: { t: "pulse", a: 0.05, s: 2.6 } }),
      svgL((W, H) => moko(W * 0.5, H * 1.08, H / 340, { bw: true, eyes: "happy", mouth: "open", armL: -150, armR: 160 }), { anim: { t: "bob", a: 0.02, s: 3 }, depth: 1 }),
      svgL((W, H) => sparkle(W * 0.15, H * 0.3, W * 0.04, INK, PAPER) + sparkle(W * 0.86, H * 0.6, W * 0.03, INK, PAPER) + sparkle(W * 0.8, H * 0.2, W * 0.025, INK, PAPER), { anim: { t: "flash", s: 2 } }),
    ], bubbles: [{ x: 0.03, y: 0.03, w: 0.46, h: 0.3, text: { en: "here i come, big city!", fr: "j'arrive, grande ville !" }, tail: "br" }] },
    { x: 0.035, y: 0.51, w: 0.93, h: 0.455, bg: PAPER, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H * 0.62}" fill="${PAPER}"/>${cloud(W * 0.08, H * 0.16, W * 0.12, H * 0.08, 2, PAPER)}${cloud(W * 0.78, H * 0.12, W * 0.12, H * 0.07, 9, PAPER)}`, { anim: { t: "slide", a: 0.02, s: 0.2 } }),
      svgL((W, H) => `<rect x="${W * 0.2}" y="${H * 0.2}" width="${W * 0.46}" height="${H * 0.56}" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><path d="M${W * 0.16},${H * 0.2}L${W * 0.7},${H * 0.2}L${W * 0.66},${H * 0.3}L${W * 0.2},${H * 0.3}Z" fill="${INK}"/>` +
        [0.24, 0.36, 0.48].map((k) => `<path d="M${W * k},${H * 0.66}L${W * k},${H * 0.44}Q${W * (k + 0.04)},${H * 0.36} ${W * (k + 0.08)},${H * 0.44}L${W * (k + 0.08)},${H * 0.66}Z" fill="${INK}"/>`).join("") +
        `<text x="${W * 0.43}" y="${H * 0.275}" font-family="Georgia,serif" font-style="italic" font-size="${H * 0.07}" fill="${PAPER}" text-anchor="middle">Chez Lulu</text>` +
        Array.from({ length: 8 }, (_, i) => `<rect x="${W * (0.7 + i * 0.02)}" y="${H * (0.76 - i * 0.07)}" width="${W * 0.2}" height="${H * 0.07}" fill="${PAPER}" stroke="${INK}" stroke-width="4"/>`).join("") +
        `<path d="M0,${H * 0.76}L${W},${H * 0.76}" stroke="${INK}" stroke-width="6"/>${hatch(0, H * 0.78, W, H * 0.22, 16)}` +
        [0.1, 0.56].map((k) => `<ellipse cx="${W * k}" cy="${H * 0.7}" rx="${W * 0.04}" ry="${H * 0.02}" fill="${PAPER}" stroke="${INK}" stroke-width="4"/><path d="M${W * k},${H * 0.7}L${W * k},${H * 0.77}" stroke="${INK}" stroke-width="4"/>`).join("")),
      svgL((W, H) => moko(W * 0.12, H * 0.8, H / 1200, { bw: true, eyes: "happy", armL: -40, armR: 40 }), { anim: { t: "slide", a: 0.6, s: 0.06 }, depth: 1.2 }),
    ] },
  ] },
  { cover: 2, tint: [C.orange, C.pink], panels: [] },
];
const ch2: Board[] = [
  { tint: [C.yellow, C.pink], panels: [
    { x: 0.035, y: 0.035, w: 0.455, h: 0.455, bg: C.blue, layers: [
      svgL((W, H) => `<rect x="${W * 0.2}" y="${H * 0.1}" width="${W * 0.6}" height="${H}" fill="${C.orange}" stroke="${INK}" stroke-width="6"/><rect x="${W * 0.32}" y="${H * 0.3}" width="${W * 0.36}" height="${H}" fill="${INK}"/>` +
        `<rect x="${W * 0.05}" y="${H * 0.4}" width="${W * 0.26}" height="${H * 0.3}" fill="${CREAM}" stroke="${INK}" stroke-width="5" transform="rotate(-6 ${W * 0.18} ${H * 0.55})"/>` + noteGlyph(W * 0.18, H * 0.6, W / 700)),
      svgL((W, H) => moko(W * 0.6, H * 1.02, H / 480, { eyes: "wide", mouth: "o", armL: -160, armR: 30 }), { anim: { t: "bob", a: 0.01, s: 1.5 }, depth: 1 }),
    ], bubbles: [{ x: 0.04, y: 0.04, w: 0.6, h: 0.2, text: { en: "open mic tonight", fr: "scène ouverte ce soir" }, tail: "none", box: true }] },
    { x: 0.51, y: 0.035, w: 0.455, h: 0.455, bg: C.yellow, layers: [
      svgL((W, H) => rays(W / 2, H / 2, 16, W * 0.75, C.yellow, "#ffe27a"), { x: -0.25, y: -0.25, w: 1.5, h: 1.5, anim: { t: "spin", s: -0.08 } }),
      svgL((W, H) => moko(W * 0.5, H * 1.2, H / 300, { eyes: "wide", mouth: "flat", sweat: true, armL: -170, armR: 170 }), { anim: { t: "shake", a: 0.006, s: 20 }, depth: 1 }),
    ], bubbles: [{ x: 0.5, y: 0.03, w: 0.46, h: 0.26, text: { en: "gulp.", fr: "glups." }, tail: "bl" }] },
    { x: 0.035, y: 0.51, w: 0.93, h: 0.455, bg: C.pink, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${C.pink}"/>${rays(W / 2, H * 1.2, 30, W, C.pink, "#f7b3d8")}`),
      svgL((W, H) => grub(W * 0.3, H * 1.25, H / 480, { armL: -150, armR: 160, mouth: "open", blush: true }) + pepa(W * 0.72, H * 1.08, H / 420, { armL: -160, armR: 150, eyes: "happy" }), { anim: { t: "bob", a: 0.02, s: 2.8 }, depth: 1 }),
      cvL(fx("GO MOKO!", C.yellow, -0.06), { x: 0.3, y: 0.04, w: 0.4, h: 0.3, anim: { t: "pulse", a: 0.06, s: 2.5 } }),
    ] },
  ] },
  { tint: [C.pink, C.yellow], panels: [
    { x: 0.045, y: 0.045, w: 0.91, h: 0.91, frame: "wavy", bg: INK, ink: true, layers: [
      svgL((W, H) => `<rect width="${W}" height="${H}" fill="${INK}"/><path d="M${W * 0.4},0L${W * 0.2},${H}L${W * 0.8},${H}L${W * 0.6},0Z" fill="${PAPER}" opacity=".16"/>`, { anim: { t: "flash", s: 0.5 } }),
      svgL((W, H) => `<ellipse cx="${W / 2}" cy="${H * 0.86}" rx="${W * 0.3}" ry="${H * 0.06}" fill="${PAPER}" opacity=".3"/>` + moko(W / 2, H * 0.88, H / 520, { bw: true, mic: true, eyes: "closed", mouth: "sing", armL: -20, armR: 160 }), { anim: { t: "sway", a: 2, s: 1.2 }, depth: 1 }),
      svgL((W, H) => noteGlyph(W * 0.2, H * 0.3, W / 500, PAPER) + noteGlyph(W * 0.78, H * 0.22, W / 600, PAPER) + noteGlyph(W * 0.7, H * 0.5, W / 700, PAPER) + sparkle(W * 0.3, H * 0.12, W * 0.02, INK, PAPER), { anim: { t: "float", a: 0.04, s: 1 } }),
    ], bubbles: [{ x: 0.06, y: 0.06, w: 0.4, h: 0.16, text: { en: "and then... silence.", fr: "et puis... silence." }, tail: "none", box: true }] },
  ] },
  { cover: 3, tint: [C.pink, C.purple], panels: [] },
];
export const BOARDS: Board[][] = [ch1, ch2];

/* ---------------------------------------------------------------- home scene layers (portal) */
/* a swirly cloud mass: stacked bands, pink over orange, thinning toward the centre of the sky */
function cloudMass(cx: number, cy: number, w: number, h: number, seed: number, near = false) {
  const R = rng(seed);
  let s = "";
  for (let i = 0; i < 7; i++) {
    const k = i / 6, bw = w * (1 - k * 0.45) * (0.7 + R() * 0.4), bh = h * (near ? 0.3 : 0.24) * (1 - k * 0.3);
    const x = cx - bw / 2 + (R() - 0.5) * w * 0.3, y = cy - h / 2 + k * h;
    s += cloudBand(x, y, bw, bh, seed * 10 + i, i % 2 ? C.pink : C.orange, INK, near ? 5 : 4);
  }
  return s;
}
export type HomeLayer = { z: number; w: number; h: number; y?: number; x?: number; svg: (W: number, H: number) => string; anim?: Anim; key?: string };
export const HOME: HomeLayer[] = [
  { z: -9, w: 30, h: 18, y: 2, svg: (W, H) => svgDoc(W, H, `<defs><radialGradient id="g" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="${C.skyHi}"/><stop offset=".55" stop-color="${C.sky}"/><stop offset="1" stop-color="#ff9a12"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/>${stars(W, H * 0.7, 160, 4, "#fff6dc", 3)}`) },
  { z: -8, w: 24, h: 10, y: 3.3, svg: (W, H) => svgDoc(W, H, cloudMass(W * 0.2, H * 0.36, W * 0.36, H * 0.3, 3) + cloudMass(W * 0.8, H * 0.32, W * 0.36, H * 0.3, 8) + Array.from({ length: 5 }, (_, i) => cloudBand(W * (0.36 + i * 0.06), H * (0.12 + i * 0.05), W * 0.08, H * 0.03, i + 40, i % 2 ? C.orange : C.pink, INK, 3)).join("") + moon(W * 0.6, H * 0.3, H * 0.045, "#fff0bf")), anim: { t: "slide", a: 0.15, s: 0.03 } },
  { z: -6.5, w: 20, h: 8, y: 1.7, svg: (W, H) => svgDoc(W, H, cloudMass(W * 0.12, H * 0.52, W * 0.3, H * 0.24, 13, true) + cloudMass(W * 0.9, H * 0.48, W * 0.3, H * 0.24, 17, true)), anim: { t: "slide", a: -0.2, s: 0.04 } },
  { z: -5.2, w: 9, h: 4.4, y: 1.2, svg: (W, H) => svgDoc(W, H, towers(W * 0.36, H * 0.98, H / 640, 3) + towers(W * 0.66, H * 0.98, H / 560, 8)) },
  { z: -4.2, w: 14, h: 3, y: -0.6, svg: (W, H) => svgDoc(W, H, bushes(0, H * 0.72, W, H * 0.3, 7, C.greenLo, "#2f3d2a") + palm(W * 0.3, H * 0.66, H / 200) + palm(W * 0.66, H * 0.64, H / 220) + palm(W * 0.18, H * 0.74, H / 260) + speakerBox(W * 0.3, H * 0.94, H / 380) + speakerBox(W * 0.7, H * 0.94, H / 380)) },
  { z: -3.6, w: 16, h: 6, y: -3.7, svg: (W, H) => svgDoc(W, H, `<ellipse cx="${W / 2}" cy="${H * 0.62}" rx="${W * 0.5}" ry="${H * 0.5}" fill="${C.red}" stroke="${INK}" stroke-width="6"/>`) },
  { z: -3, w: 3.4, h: 2.15, y: -1.3, svg: (W, H) => svgDoc(W, H, speakerStage(W / 2, H * 0.9, H / 300)), key: "stage" },
  { z: -1.6, w: 3.1, h: 4, x: -2.15, y: -1.45, svg: (W, H) => svgDoc(W, H, grub(W * 0.5, H * 0.99, H / 540, { armL: -40, armR: 150, mouth: "grin", blush: true }) +
    `<g transform="translate(${W * 0.15},${H * 0.36})"><ellipse rx="${W * 0.2}" ry="${H * 0.03}" fill="${C.blue}" stroke="${INK}" stroke-width="5"/>${[-0.1, 0, 0.1].map((k, i) => `<rect x="${W * (k - 0.04)}" y="-${H * 0.11}" width="${W * 0.08}" height="${H * 0.1}" rx="6" fill="${[C.red, C.orange, C.red][i]}" stroke="${INK}" stroke-width="5"/>`).join("")}</g>`), anim: { t: "bob", a: 0.04, s: 1.2 }, key: "left" },
  { z: -1.4, w: 2.8, h: 3.6, x: 2.2, y: -1.45, svg: (W, H) => svgDoc(W, H, pepa(W * 0.5, H * 0.98, H / 430, { armL: -60, armR: 30, eyes: "happy" }) +
    `<g transform="translate(${W * 0.26},${H * 0.44}) rotate(-14)"><rect x="-${W * 0.06}" y="-${H * 0.08}" width="${W * 0.12}" height="${H * 0.16}" rx="10" fill="${C.orange}" stroke="${INK}" stroke-width="6"/><rect x="-${W * 0.04}" y="-${H * 0.06}" width="${W * 0.08}" height="${H * 0.1}" rx="5" fill="${INK}"/></g>`), anim: { t: "bob", a: 0.035, s: 1.5, ph: 1 }, key: "right" },
  { z: -0.6, w: 12, h: 2.6, y: -2.7, svg: (W, H) => svgDoc(W, H, [0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="${blob(W * (i / 6), H * (0.6 + (i % 2) * 0.15), H * (0.3 + (i % 3) * 0.08), 9, 0.3, i + 40)}" fill="${C.pink}" stroke="${INK}" stroke-width="6"/>`).join("")) },
];
export const FROG_PATH = frogHeadPath;
export { CREAM, INK, PAPER };
