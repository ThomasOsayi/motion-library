/* Pattern: window-shade (see PATTERNS.md). No dependencies (Canvas 2D).
   Dappled window light: soft shadows of blind slats, a window bar and a branch of leaves fall across the
   page and sway slowly, as if a breeze moved the tree outside. The shadow is painted once into small
   offscreen canvases (slats and leaves separately, blurred by drawing at low resolution and by ctx.filter
   where supported) and each frame only re-composites them with a few pixels of sway, so it costs about as
   much as drawing two images. Put the canvas in a fixed full-screen layer with `mix-blend-mode: multiply`
   above light sections (photos get the shadows too) and tint the page colour underneath it.

   const shade = windowShade(canvas, { angle: -32, slats: 9, strength: .16 });
   shade.setOpacity(.4);  // fade it out over dark sections
   shade.kill(); */

export type WindowShadeOpts = {
  angle?: number;     // slat angle in degrees (default -32)
  slats?: number;     // number of slat shadows across the screen diagonal (default 9)
  strength?: number;  // shadow darkness 0..1 (default .16)
  leaves?: number;    // leaves in the branch (default 34)
  sway?: number;      // max sway in px of the leaves (default 14)
  speed?: number;     // breeze speed multiplier (default 1)
  res?: number;       // offscreen resolution as a share of the viewport (default .2)
  reduced?: boolean;  // paint one still frame
  shadow?: string;    // shadow colour (default a warm grey)
};

export function windowShade(canvas: HTMLCanvasElement, o: WindowShadeOpts = {}) {
  const ctx = canvas.getContext("2d")!;
  const slatsC = document.createElement("canvas");
  const leavesC = document.createElement("canvas");
  const res = o.res ?? 0.2;
  const col = o.shadow ?? "rgb(92, 80, 70)";
  let w = 0, h = 0, raf = 0, alive = true, opacity = 1, t0 = performance.now();

  // deterministic random so resizes keep the same tree
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  const paintSlats = () => {
    const sw = Math.max(64, Math.round(w * res)), sh = Math.max(40, Math.round(h * res));
    slatsC.width = sw; slatsC.height = sh;
    const c = slatsC.getContext("2d")!;
    c.clearRect(0, 0, sw, sh);
    c.save();
    if ("filter" in c) c.filter = `blur(${Math.round(sw * 0.012)}px)`;
    c.fillStyle = col;
    c.translate(sw * 0.62, sh * 0.5);
    c.rotate(((o.angle ?? -32) * Math.PI) / 180);
    const n = o.slats ?? 9, diag = Math.hypot(sw, sh), gap = diag / n;
    for (let i = -n; i <= n; i++) {
      // slats fade toward the left, like light falling off from the window
      c.globalAlpha = Math.max(0, 0.85 - Math.abs(i) * 0.06);
      c.fillRect(-diag, i * gap, diag * 2, gap * 0.42);
    }
    // the window bar: a wide soft band across the slats
    c.globalAlpha = 0.55;
    c.fillRect(-gap * 0.35 + gap * 1.3, -diag, gap * 0.5, diag * 2);
    c.restore();
  };

  const paintLeaves = () => {
    const sw = Math.max(64, Math.round(w * res)), sh = Math.max(40, Math.round(h * res));
    leavesC.width = sw; leavesC.height = sh;
    const c = leavesC.getContext("2d")!;
    c.clearRect(0, 0, sw, sh);
    seed = 7;
    c.save();
    if ("filter" in c) c.filter = `blur(${Math.round(sw * 0.008)}px)`;
    c.fillStyle = col;
    // a branch entering from the right edge, leaves in small clusters along it
    const n = o.leaves ?? 34;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const bx = sw * (1.02 - t * 0.42), by = sh * (0.12 + t * 0.5 + Math.sin(t * 6) * 0.04);
      const x = bx + (rnd() - 0.5) * sw * 0.12, y = by + (rnd() - 0.5) * sh * 0.16;
      const r = sw * (0.012 + rnd() * 0.016);
      c.globalAlpha = 0.45 + rnd() * 0.45;
      c.beginPath();
      c.ellipse(x, y, r * 1.9, r, rnd() * Math.PI, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  };

  const draw = (time: number) => {
    const s = (o.speed ?? 1) * (time - t0) / 1000;
    const sway = (o.sway ?? 14) * res;
    const k = o.strength ?? 0.16;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const sx = canvas.width / slatsC.width, sy = canvas.height / slatsC.height;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    // slats barely move (the blind breathes), leaves sway on two slow sines
    ctx.globalAlpha = k;
    ctx.setTransform(sx, 0, 0, sy, Math.sin(s * 0.21) * sway * 0.25 * sx, 0);
    ctx.drawImage(slatsC, 0, 0);
    ctx.globalAlpha = k * 1.15;
    const lx = (Math.sin(s * 0.6) * 0.7 + Math.sin(s * 1.37) * 0.3) * sway;
    const ly = Math.sin(s * 0.45 + 1) * sway * 0.5;
    ctx.setTransform(sx, 0, 0, sy, lx * sx, ly * sy);
    ctx.drawImage(leavesC, 0, 0);
    ctx.globalAlpha = 1;
  };

  const loop = (time: number) => {
    if (!alive) return;
    if (opacity > 0.01 && !document.hidden) draw(time);
    raf = requestAnimationFrame(loop);
  };

  const resize = () => {
    w = innerWidth; h = innerHeight;
    // the visible canvas is half resolution; it is blurry by design
    canvas.width = Math.round(w * 0.5); canvas.height = Math.round(h * 0.5);
    paintSlats(); paintLeaves();
    draw(performance.now());
  };
  resize();
  addEventListener("resize", resize);
  if (!o.reduced) raf = requestAnimationFrame(loop);

  return {
    setOpacity(v: number) { opacity = v; canvas.style.opacity = String(v); },
    kill() { alive = false; cancelAnimationFrame(raf); removeEventListener("resize", resize); },
  };
}
