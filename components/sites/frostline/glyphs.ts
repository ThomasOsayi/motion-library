"use client";
// Small iridescent line sculptures drawn with Canvas 2D (product icons, menu thumbnails, the audit
// score wave). Each form is a set of 3D polylines, rotated, projected and stroked additively under one
// moving gradient, so it shimmers like the WebGL hero forms at a fraction of the cost.

export type GlyphKind = "mobius" | "print" | "torus" | "bolt" | "wave";
type Line = Float32Array; // x,y,z triples

const TAU = Math.PI * 2;

function build(kind: GlyphKind): Line[] {
  const out: Line[] = [];
  const push = (n: number, f: (t: number) => [number, number, number]) => {
    const a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const p = f(i / (n - 1)); a[i * 3] = p[0]; a[i * 3 + 1] = p[1]; a[i * 3 + 2] = p[2]; }
    out.push(a);
  };
  if (kind === "mobius") {
    for (let k = 0; k < 34; k++) {
      const w = (k / 33 - 0.5) * 0.62;
      push(90, (t) => {
        const a = t * TAU, h = a / 2;
        const r = 0.62 + w * Math.cos(h);
        return [r * Math.cos(a), w * Math.sin(h) * 1.25 + 0.1 * Math.sin(a * 2), r * Math.sin(a) * 0.8];
      });
    }
  } else if (kind === "print") {
    for (let k = 0; k < 22; k++) {
      const r = 0.12 + k * 0.034, gap = 0.5 + 0.35 * Math.sin(k * 1.7), z = (k - 11) * 0.025;
      push(70, (t) => {
        const a = gap + t * (TAU - gap * 1.4) + k * 0.12;
        return [Math.cos(a) * r * 0.82, Math.sin(a) * r * 1.12 + 0.04 * Math.sin(a * 3 + k), z + 0.08 * Math.sin(a * 2)];
      });
    }
  } else if (kind === "torus") {
    for (let k = 0; k < 40; k++) {
      const b = (k / 40) * TAU;
      push(90, (t) => {
        const a = t * TAU, R = 0.6, rr = 0.24 + 0.04 * Math.sin(a * 3);
        return [(R + rr * Math.cos(b + a * 0.5)) * Math.cos(a), rr * Math.sin(b + a * 0.5) * 1.1, (R + rr * Math.cos(b + a * 0.5)) * Math.sin(a)];
      });
    }
  } else if (kind === "bolt") {
    const pts: [number, number][] = [[0.18, -0.92], [-0.32, -0.12], [0.18, 0.02], [-0.22, 0.92]];
    for (let k = 0; k < 30; k++) {
      const w = (k / 29 - 0.5) * 0.24;
      push(110, (t) => {
        const s = t * 3, i = Math.min(2, Math.floor(s)), f = s - i;
        const e = f * f * (3 - 2 * f);
        const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * e, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
        return [x + w * 0.6, y, w * 1.4 + 0.08 * Math.sin(t * 9 + k * 0.2)];
      });
    }
  } else {
    for (let k = 0; k < 46; k++) {
      const z = (k / 45 - 0.5) * 1.1;
      push(120, (t) => {
        const x = (t - 0.5) * 2.6;
        return [x, 0.32 * Math.sin(x * 2.1 + z * 2.2) * Math.cos(z * 1.4) + 0.12 * Math.sin(x * 4.4 - z * 3), z];
      });
    }
  }
  return out;
}

export type GlyphOpts = { kind: GlyphKind; palette?: string[]; alpha?: number; width?: number; spin?: number; tilt?: number; still?: boolean; zoom?: number };

const PAL = ["#fff7a7", "#f48445", "#ff98ff", "#5a66ee", "#91bdff", "#dc36c3"];

export function makeGlyph(canvas: HTMLCanvasElement, o: GlyphOpts) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const lines = build(o.kind);
  const pal = o.palette ?? PAL;
  let w = 0, h = 0, raf = 0, vis = false, dead = false, t = Math.random() * 10, last = performance.now();
  const size = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.max(1, w * d); canvas.height = Math.max(1, h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = () => {
    raf = 0;
    if (dead) return;
    const now = performance.now();
    t += Math.min(0.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    const ang = t * 0.25;
    const g = ctx.createLinearGradient(w * (0.5 - Math.cos(ang) * 0.6), h * (0.5 - Math.sin(ang) * 0.6), w * (0.5 + Math.cos(ang) * 0.6), h * (0.5 + Math.sin(ang) * 0.6));
    pal.forEach((c, i) => g.addColorStop(i / (pal.length - 1), c));
    ctx.strokeStyle = g;
    ctx.lineWidth = o.width ?? 1;
    const ry = (o.spin ?? 0.35) * t + 0.4, rx = (o.tilt ?? 0.35) + 0.12 * Math.sin(t * 0.6);
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
    const S = Math.min(w, h) * 0.46 * (o.zoom ?? 1);
    lines.forEach((L, li) => {
      ctx.globalAlpha = (o.alpha ?? 0.8) * (0.55 + 0.45 * Math.sin(li * 0.7 + t * 1.4));
      ctx.beginPath();
      for (let i = 0; i < L.length; i += 3) {
        let x = L[i], y = L[i + 1], z = L[i + 2];
        const x1 = x * cy + z * sy; z = -x * sy + z * cy; x = x1;
        const y1 = y * cx - z * sx; z = y * sx + z * cx; y = y1;
        const p = 2.6 / (2.6 + z);
        const X = w / 2 + x * S * p, Y = h / 2 + y * S * p;
        if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;
    if (vis && !o.still) raf = requestAnimationFrame(draw);
  };
  size();
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(draw); } });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { size(); if (!raf) draw(); });
  ro.observe(canvas);
  draw();
  return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
}
