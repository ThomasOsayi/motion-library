"use client";
// Header pixel icons and the block reveal over case tiles.
import gsap from "gsap";
import type { blockOrder } from "@/lib/patterns/block-dither";

const ICONS: Record<string, string[]> = {
  mark: ["000000", "010000", "011100", "010010", "011100", "000000"],
  skull: ["011110", "111111", "100101", "111111", "011110", "010100"],
  bone: ["110000", "111000", "011100", "001110", "000111", "000011"],
};

/** Draw a 6x6 pixel icon; tiles fade out and in with a random stagger when it changes. */
export function drawIcon(c: HTMLCanvasElement, name: string, rgb: [number, number, number], animate: boolean) {
  const x = c.getContext("2d")!, N = 6, s = c.width / N;
  const rows = ICONS[name] ?? ICONS.mark;
  const prev: number[] = ((c as HTMLCanvasElement & { _a?: number[] })._a ?? new Array(N * N).fill(0)).slice();
  const target = rows.flatMap((r) => [...r].map((ch) => (ch === "1" ? 1 : 0)));
  const a = prev.slice();
  (c as HTMLCanvasElement & { _a?: number[] })._a = a;
  const paint = () => {
    x.clearRect(0, 0, c.width, c.height);
    for (let i = 0; i < N * N; i++) if (a[i] > 0.01) { x.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a[i]})`; x.fillRect((i % N) * s, Math.floor(i / N) * s, s, s); }
  };
  if (!animate) { target.forEach((v, i) => (a[i] = v)); paint(); return () => {}; }
  const st = a.map((v) => ({ v }));
  const tl = gsap.timeline({ onUpdate: () => { st.forEach((o, i) => (a[i] = o.v)); paint(); } });
  const order = [...Array(N * N).keys()].sort(() => Math.random() - 0.5);
  order.forEach((i, k) => {
    if (prev[i] > 0 && !target[i]) tl.to(st[i], { v: 0, duration: 0.08, ease: "power4.out" }, k * 0.006);
    if (target[i]) tl.fromTo(st[i], { v: 0 }, { v: 1, duration: 0.08, ease: "power4.out" }, 0.12 + k * 0.008);
  });
  return () => tl.kill();
}

/** Grey block cover that dissolves (in the brand block order) to uncover a tile. */
export function tileReveal(cv: HTMLCanvasElement, order: ReturnType<typeof blockOrder>, o: { delay?: number; color?: string } = {}) {
  const dpr = Math.min(2, devicePixelRatio || 1);
  const w = cv.offsetWidth || cv.parentElement!.offsetWidth, h = cv.offsetHeight || cv.parentElement!.offsetHeight;
  cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
  const x = cv.getContext("2d")!; x.scale(dpr, dpr);
  const cell = 8, sub = 2, cols = Math.ceil(w / cell), rows = Math.ceil(h / cell);
  const hash = (a: number, b: number) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };
  const noise = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const u = i / 9, v = j / 9, fi = Math.floor(u), fj = Math.floor(v), fu = u - fi, fv = v - fj;
    const sx = fu * fu * (3 - 2 * fu), sy = fv * fv * (3 - 2 * fv);
    const n = (hash(fi, fj) * (1 - sx) + hash(fi + 1, fj) * sx) * (1 - sy) + (hash(fi, fj + 1) * (1 - sx) + hash(fi + 1, fj + 1) * sx) * sy;
    noise[j * cols + i] = 0.6 * n * n + 0.25 * hash(i, j);
  }
  cv.style.background = "none";
  const st = { p: 0 };
  const paint = () => {
    x.clearRect(0, 0, w, h); x.fillStyle = o.color ?? "#2d2f2f";
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const n = noise[j * cols + i], p = st.p;
      const dis = 1 - smooth(1 - p + n * (1 - p));
      const op = 1 - dis;
      if (op <= 0) continue;
      for (let k = 0; k < 16; k++) {
        if ((order.rank[k] + 1) / 16 > op + 0.0001) continue;
        x.fillRect(i * cell + (k % 4) * sub, j * cell + Math.floor(k / 4) * sub, sub, sub);
      }
    }
  };
  paint();
  const tw = gsap.to(st, { p: 1, duration: 1.3, ease: "power2.inOut", delay: o.delay ?? 0, onUpdate: paint, onComplete: () => { cv.style.display = "none"; } });
  return () => tw.kill();
}
const smooth = (t: number) => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };
