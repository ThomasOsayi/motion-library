/* Pattern: photo-revolver (see PATTERNS.md). Self-contained, no deps.
   A ring of small polaroid / postcard tiles standing on a circle like the chambers of a revolver,
   each one upright along its radius. A 0..1 progress (from a scroll scrub) turns the whole ring,
   grows it and shrinks the tiles, while an optional idle spin keeps it alive when the page rests.
   Put it behind (or between the lines of) a giant headline so the photos orbit through the words.

   Markup: ring (square, absolutely centred where you want it) > n wrappers > one tile each.
   The module writes the inline transforms; style the tile (white card, padding, image) in CSS.

   const rev = makeRevolver(ring, { size: .32, turn: -180, scale: [.8, 1.2], tileScale: [1.25, .75], spin: 4 });
   rev.set(progress)   // from ScrollTrigger onUpdate
   rev.kill() */

export type RevolverOpts = {
  size?: number; // tile wrapper width as a share of the ring width
  turn?: number; // degrees the ring turns over progress 0..1
  scale?: [number, number]; // ring scale at progress 0 / 1
  tileScale?: [number, number]; // tile scale at progress 0 / 1
  spin?: number; // idle spin in degrees per second (0 = none)
  start?: number; // starting angle offset
};

export function makeRevolver(ring: HTMLElement, o: RevolverOpts = {}) {
  const wraps = [...ring.children] as HTMLElement[];
  const tiles = wraps.map((w) => w.firstElementChild as HTMLElement);
  const n = wraps.length, step = 360 / n;
  const size = o.size ?? 0.3, turn = o.turn ?? -180, sc = o.scale ?? [0.8, 1.2], ts = o.tileScale ?? [1.25, 0.75];
  let p = 0, idle = 0, raf = 0, last = 0, on = true, dead = false;
  wraps.forEach((w, i) => {
    Object.assign(w.style, { position: "absolute", top: "0", left: "50%", height: "100%", width: `${size * 100}%`, transform: `translate3d(-50%,0,0) rotate(${i * step}deg)` });
  });
  tiles.forEach((t) => { t.style.transformOrigin = "50% 100%"; });

  function apply() {
    const a = (o.start ?? 0) + turn * p + idle, s = sc[0] + (sc[1] - sc[0]) * p, k = ts[0] + (ts[1] - ts[0]) * p;
    ring.style.transform = `translate3d(-50%,-50%,0) rotate(${a}deg) scale(${s})`;
    const tt = `translate3d(0,-100%,0) scale(${k})`;
    tiles.forEach((t) => (t.style.transform = tt));
  }
  function tick(now: number) {
    raf = 0; if (dead || !on) return;
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
    idle += (o.spin ?? 0) * dt; apply();
    raf = requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && o.spin && !raf) { last = 0; raf = requestAnimationFrame(tick); }
  });
  io.observe(ring.parentElement ?? ring);
  apply();

  return {
    set(v: number) { p = Math.max(0, Math.min(1, v)); if (!raf) apply(); },
    kill() { dead = true; if (raf) cancelAnimationFrame(raf); io.disconnect(); },
  };
}
