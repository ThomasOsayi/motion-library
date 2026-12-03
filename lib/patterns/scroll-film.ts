/* Pattern: scroll-film (see PATTERNS.md). Self-contained, no deps.
   A full-screen "film" drawn on a <canvas> and scrubbed by a 0..1 progress value (feed it from a
   ScrollTrigger over a tall pinned/sticky section). Two kinds of source:
   - true image sequences (hundreds of frames): pass mode "sequence"; the nearest loaded frame is drawn
   - a few stills (keyframes): mode "stills"; each still holds with a slow push-in and drifts toward
     its focus point, then crossfades into the next, so a handful of photos reads like one camera move.
   Frames load progressively (first frame first, then every Nth, then the gaps), the canvas is
   cover-fitted at a capped DPR, and drawing only happens when the progress or size changes.
   An optional `overlay(ctx, p, w, h)` hook paints procedural layers on top (grids, scan lines...). */

export type FilmKey = { src: string; focus?: [number, number]; zoom?: [number, number] };
export type FilmOpts = {
  frames: (string | FilmKey)[];
  mode?: "stills" | "sequence";
  xfade?: number; // stills: share of each segment spent crossfading into the next (0..1)
  zoom?: [number, number]; // stills: default scale at the start / end of a still
  span?: number; // stills: share of the progress the stills play over (the last still holds after it)
  dpr?: number; // max device pixel ratio for the canvas
  overlay?: (ctx: CanvasRenderingContext2D, p: number, w: number, h: number) => void;
  onLoad?: (share: number) => void;
};

export function makeScrollFilm(canvas: HTMLCanvasElement, o: FilmOpts) {
  const keys: FilmKey[] = o.frames.map((f) => (typeof f === "string" ? { src: f } : f));
  const n = keys.length, mode = o.mode ?? "stills", xf = o.xfade ?? 0.35, dz = o.zoom ?? [1, 1.12];
  const ctx = canvas.getContext("2d", { alpha: false })!;
  const imgs: (HTMLImageElement | null)[] = new Array(n).fill(null);
  let p = 0, w = 0, h = 0, raf = 0, dead = false, loaded = 0;

  const load = (i: number) => new Promise<void>((res) => {
    if (imgs[i] || dead) return res();
    const im = new Image(); im.decoding = "async"; im.src = keys[i].src;
    const done = () => { if (!dead) { imgs[i] = im; loaded++; o.onLoad?.(loaded / n); draw(); } res(); };
    (im.decode ? im.decode() : Promise.reject()).then(done, () => { im.onload = done; im.onerror = () => res(); if (im.complete) done(); });
  });
  // first frame, then a coarse pass (every 8th), then everything else
  const ready = load(0).then(async () => {
    const order = [...Array(n).keys()].slice(1);
    const coarse = order.filter((i) => i % 8 === 0), rest = order.filter((i) => i % 8 !== 0);
    for (const batch of [coarse, rest]) for (let k = 0; k < batch.length; k += 6) await Promise.all(batch.slice(k, k + 6).map(load));
  });

  function cover(im: HTMLImageElement, s: number, fx: number, fy: number, t: number) {
    const iw = im.naturalWidth, ih = im.naturalHeight;
    const base = Math.max(w / iw, h / ih), sc = base * s, dw = iw * sc, dh = ih * sc;
    // centred at t=0, drifting toward the focus point as the still plays
    const cx = (w - dw) / 2 + (0.5 - fx) * (dw - w) * t, cy = (h - dh) / 2 + (0.5 - fy) * (dh - h) * t;
    ctx.drawImage(im, Math.min(0, Math.max(w - dw, cx)), Math.min(0, Math.max(h - dh, cy)), dw, dh);
  }
  const nearest = (i: number) => { for (let d = 0; d < n; d++) { if (imgs[i - d]) return imgs[i - d]; if (imgs[i + d]) return imgs[i + d]; } return null; };

  function paint() {
    raf = 0;
    if (!w || !h) return;
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    if (mode === "sequence") {
      const im = nearest(Math.round(p * (n - 1)));
      if (im) cover(im, 1, 0.5, 0.5, 0);
    } else {
      const seg = Math.min(1, p / (o.span ?? 1)) * n, i = Math.min(n - 1, Math.floor(seg)), t = Math.min(1, seg - i);
      const k = keys[i], z = k.zoom ?? dz, f = k.focus ?? [0.5, 0.5];
      const a = imgs[i] ?? nearest(i);
      if (a) cover(a, z[0] + (z[1] - z[0]) * t, f[0], f[1], t);
      const x0 = 1 - xf;
      if (i < n - 1 && t > x0) {
        const b = imgs[i + 1], k2 = keys[i + 1], z2 = k2.zoom ?? dz, f2 = k2.focus ?? [0.5, 0.5];
        if (b) { const u = (t - x0) / xf; ctx.globalAlpha = u * u * (3 - 2 * u); cover(b, z2[0], f2[0], f2[1], 0); ctx.globalAlpha = 1; }
      }
    }
    o.overlay?.(ctx, p, w, h);
  }
  function draw() { if (!raf && !dead) raf = requestAnimationFrame(paint); }

  function resize() {
    const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, o.dpr ?? 1.5);
    w = Math.max(1, Math.round(r.width * d)); h = Math.max(1, Math.round(r.height * d));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    draw();
  }
  resize();

  return {
    ready,
    set(v: number) { const c = Math.min(1, Math.max(0, v)); if (c !== p) { p = c; draw(); } },
    get progress() { return p; },
    resize,
    destroy() { dead = true; cancelAnimationFrame(raf); imgs.forEach((im) => im && (im.src = "")); },
  };
}
