// The hero "showreel": a generated film of hard cuts drawn into one canvas (no video files).
// Clips: macro eye push-in, a fire bloom, a growing reaction-diffusion pattern, the x-ray skeleton,
// red ink smoke, cold mist and a colour-ink drift. The canvas feeds the WebGL backdrop as a texture.
import { makeXraySkeleton } from "@/lib/patterns/xray-skeleton";

export type FilmImages = Record<"eye" | "ink" | "water" | "ink2", HTMLImageElement>;
type Clip = { id: string; d: number };
export const CLIPS: Clip[] = [
  { id: "eye", d: 2.2 }, { id: "fire", d: 2.1 }, { id: "pattern", d: 2.5 }, { id: "skeleton", d: 4.2 },
  { id: "smoke", d: 2.2 }, { id: "mist", d: 2.8 }, { id: "ink", d: 2 },
];
export const FILM_LEN = CLIPS.reduce((a, c) => a + c.d, 0);

export function makeFilm(W: number, H: number, img: FilmImages, opts: { hold?: string } = {}) {
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const xr = makeXraySkeleton(W, H);

  // ---- reaction diffusion (Gray-Scott), grown a little every frame ----
  const GW = 200, GH = 112;
  let A = new Float32Array(GW * GH).fill(1), B = new Float32Array(GW * GH);
  let A2 = new Float32Array(GW * GH), B2 = new Float32Array(GW * GH);
  for (let s = 0; s < 70; s++) {
    const cx = (Math.random() * GW) | 0, cy = (Math.random() * GH) | 0;
    for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) { const i = ((cy + y + GH) % GH) * GW + ((cx + x + GW) % GW); B[i] = 1; }
  }
  let steps = 0;
  const grow = (n: number) => {
    const f = 0.037, k = 0.06, dA = 1, dB = 0.5;
    for (let it = 0; it < n; it++) {
      for (let y = 0; y < GH; y++) {
        const ym = ((y - 1 + GH) % GH) * GW, yp = ((y + 1) % GH) * GW, y0 = y * GW;
        for (let x = 0; x < GW; x++) {
          const xm = (x - 1 + GW) % GW, xp = (x + 1) % GW, i = y0 + x;
          const a = A[i], b = B[i];
          const la = A[y0 + xm] + A[y0 + xp] + A[ym + x] + A[yp + x] - 4 * a;
          const lb = B[y0 + xm] + B[y0 + xp] + B[ym + x] + B[yp + x] - 4 * b;
          const abb = a * b * b;
          A2[i] = a + (dA * la * 0.2 - abb + f * (1 - a));
          B2[i] = b + (dB * lb * 0.2 + abb - (k + f) * b);
        }
      }
      [A, A2] = [A2, A]; [B, B2] = [B2, B];
    }
    steps += n;
  };
  const pat = document.createElement("canvas"); pat.width = GW; pat.height = GH;
  const pctx = pat.getContext("2d")!, pdata = pctx.createImageData(GW, GH);
  const paintPattern = () => {
    const d = pdata.data;
    for (let i = 0; i < GW * GH; i++) {
      const b = Math.min(1, B[i] * 3.2), e = Math.max(0, 1 - Math.abs(b - 0.45) * 4);
      d[i * 4] = 214 * (1 - b) + 150 * e + 6 * b;
      d[i * 4 + 1] = 228 * (1 - b) + 70 * e + 6 * b;
      d[i * 4 + 2] = 238 * (1 - b) + 20 * e + 10 * b;
      d[i * 4 + 3] = 255;
    }
    pctx.putImageData(pdata, 0, 0);
  };

  // ---- fire particles ----
  type Pt = { x: number; y: number; vx: number; vy: number; r: number; life: number; age: number };
  const fire: Pt[] = [];
  const spawn = () => fire.push({ x: W * 0.5 + (Math.random() - 0.5) * W * 0.06, y: H * 0.62, vx: (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 90, r: H * (0.05 + Math.random() * 0.07), life: 0.9 + Math.random() * 0.9, age: 0 });
  const specks = Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), s: Math.random() }));

  const cover = (im: HTMLImageElement, fx: number, fy: number, zoom: number, filter = "none") => {
    if (!im.complete || !im.naturalWidth) { ctx.fillStyle = "#222"; ctx.fillRect(0, 0, W, H); return; }
    const iw = im.naturalWidth, ih = im.naturalHeight, s = Math.max(W / iw, H / ih) * zoom;
    const dw = iw * s, dh = ih * s;
    let dx = W / 2 - fx * dw, dy = H / 2 - fy * dh;
    dx = Math.min(0, Math.max(W - dw, dx)); dy = Math.min(0, Math.max(H - dh, dy));
    ctx.filter = filter; ctx.drawImage(im, dx, dy, dw, dh); ctx.filter = "none";
  };

  let lastT = 0, clipIdx = 0;
  const update = (t: number) => {
    const dt = Math.min(0.1, Math.max(0, t - lastT)); lastT = t;
    let local = t % FILM_LEN, idx = 0;
    if (opts.hold) { idx = Math.max(0, CLIPS.findIndex((c) => c.id === opts.hold)); local = t % CLIPS[idx].d + 0.001; }
    else while (local > CLIPS[idx].d) { local -= CLIPS[idx].d; idx++; }
    clipIdx = idx;
    const p = local / CLIPS[idx].d;
    if (steps < 5000) grow(steps < 600 ? 60 : 30);
    ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    switch (CLIPS[idx].id) {
      case "eye":
        cover(img.eye, 0.43, 0.365, 4.6 + p * 0.9, "sepia(0.45) saturate(1.5) contrast(1.15) brightness(1.05) hue-rotate(-12deg)");
        break;
      case "fire": {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, "#0f2a33"); g.addColorStop(0.6, "#10191c"); g.addColorStop(1, "#3a2410");
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        for (let i = 0; i < 9; i++) spawn();
        ctx.globalCompositeOperation = "lighter";
        for (let i = fire.length - 1; i >= 0; i--) {
          const q = fire[i]; q.age += dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy -= 30 * dt; q.vx *= 0.98;
          const k = q.age / q.life;
          if (k >= 1) { fire.splice(i, 1); continue; }
          const r = q.r * (1 - k * 0.6) * (0.6 + p * 0.8);
          const gr = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, r);
          const a = (1 - k) * 0.55;
          gr.addColorStop(0, `rgba(255,${230 - k * 120},${150 - k * 140},${a})`); gr.addColorStop(0.5, `rgba(255,${120 - k * 80},20,${a * 0.6})`); gr.addColorStop(1, "rgba(120,20,0,0)");
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, Math.PI * 2); ctx.fill();
        }
        break;
      }
      case "pattern": {
        paintPattern();
        ctx.imageSmoothingEnabled = true;
        ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(p * 0.06); const z = 1.1 + p * 0.25; ctx.scale(z, z);
        ctx.filter = "blur(0.6px) contrast(1.6)"; ctx.drawImage(pat, -W / 2, -H / 2, W, H); ctx.filter = "none"; ctx.restore();
        break;
      }
      case "skeleton":
        xr.draw(ctx, local, { glitch: 0.55, x: 0.12 });
        break;
      case "smoke":
        cover(img.ink, 0.5 + p * 0.06, 0.45, 1.25 + p * 0.15, "grayscale(1) sepia(1) hue-rotate(-40deg) saturate(3.2) brightness(0.55) contrast(1.3)");
        break;
      case "mist": {
        cover(img.water, 0.5, 0.4, 1.4 + p * 0.12, "grayscale(0.7) brightness(0.75) contrast(1.2) hue-rotate(10deg)");
        ctx.globalCompositeOperation = "screen";
        specks.forEach((s) => {
          const x = ((s.x + local * 0.02 * (0.5 + s.z)) % 1) * W, y = ((s.y - local * 0.03 * s.z + 1) % 1) * H;
          ctx.fillStyle = `rgba(220,235,255,${0.15 + s.s * 0.35})`; ctx.fillRect(x, y, 1 + s.z * 2.5, 1 + s.z * 2.5);
        });
        break;
      }
      case "ink":
        cover(img.ink2, 0.55 - p * 0.08, 0.5, 1.3 + p * 0.2, "saturate(1.2)");
        break;
    }
    ctx.globalCompositeOperation = "source-over";
  };
  return { canvas, update, get clip() { return CLIPS[clipIdx].id; } };
}
