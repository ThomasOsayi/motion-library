/* Pattern: orbit-photos (see PATTERNS.md). No dependencies.
   A heritage collage: snapshots and objects sit on two or three concentric ellipses around a centre
   piece and drift slowly round them (rings alternate direction), each staying upright with its own
   small tilt. The pointer leans the whole system a little; scrolling past speeds the drift up briefly.
   Hairline rings are drawn as SVG ellipses behind. Runs only while visible. Reduced motion: still.

   const kill = orbitPhotos(stage, { speed: 0.012, rings: [0.32, 0.46] });
   Markup: stage (position:relative) > [data-orbit] children with data-ring="0|1|..", data-angle="deg",
   data-tilt="deg". The stage needs a size; children are absolutely centred by this module. */

export type OrbitOpts = {
  rings?: number[];      // radii as a fraction of the stage width (y is squashed by `squash`)
  squash?: number;       // ellipse height / width
  speed?: number;        // radians per second for the inner ring
  lean?: number;         // px of pointer parallax at the outer ring
  lines?: boolean;       // draw hairline ellipses
  lineColor?: string;
};

export function orbitPhotos(stage: HTMLElement, o: OrbitOpts = {}) {
  const rings = o.rings ?? [0.3, 0.46], squash = o.squash ?? 0.72, speed = o.speed ?? 0.05, lean = o.lean ?? 22;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = [...stage.querySelectorAll<HTMLElement>("[data-orbit]")].map((el) => ({
    el, ring: +(el.dataset.ring || 0), a: ((+(el.dataset.angle || 0)) * Math.PI) / 180, tilt: +(el.dataset.tilt || 0),
  }));
  items.forEach(({ el }) => { el.style.position = "absolute"; el.style.left = "50%"; el.style.top = "50%"; el.style.willChange = "transform"; });

  let svg: SVGSVGElement | null = null;
  if (o.lines !== false) {
    svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    Object.assign(svg.style, { position: "absolute", inset: "0", width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" });
    stage.prepend(svg);
  }
  const drawLines = () => {
    if (!svg) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    svg.innerHTML = rings.map((r) => `<ellipse cx="${w / 2}" cy="${h / 2}" rx="${r * w}" ry="${r * w * squash}" fill="none" stroke="${o.lineColor ?? "currentColor"}" stroke-opacity=".18" stroke-width="1"/>`).join("");
  };

  let t = 0, boost = 0, px = 0, py = 0, tx = 0, ty = 0, raf = 0, visible = false, lastY = scrollY, prev = performance.now();
  const place = () => {
    const w = stage.clientWidth;
    items.forEach(({ el, ring, a, tilt }) => {
      const r = rings[Math.min(ring, rings.length - 1)] * w;
      const dir = ring % 2 ? -1 : 1, k = 1 - ring * 0.18;
      const ang = a + dir * t * k;
      const depth = (ring + 1) / rings.length;
      const x = Math.cos(ang) * r + px * lean * depth, y = Math.sin(ang) * r * squash + py * lean * depth;
      el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${tilt}deg)`;
    });
  };
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    const dy = Math.abs(scrollY - lastY); lastY = scrollY;
    boost += (Math.min(dy * 0.02, 1.5) - boost) * 0.08;
    t += dt * speed * (1 + boost * 4);
    px += (tx - px) * 0.06; py += (ty - py) * 0.06;
    place();
    if (visible) raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !RM) { prev = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  }, { rootMargin: "100px" });
  io.observe(stage);
  const onMove = (e: PointerEvent) => { const r = stage.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; };
  const onLeave = () => { tx = 0; ty = 0; };
  const onResize = () => { drawLines(); place(); };
  stage.addEventListener("pointermove", onMove); stage.addEventListener("pointerleave", onLeave);
  addEventListener("resize", onResize);
  drawLines(); place();

  return () => {
    io.disconnect(); cancelAnimationFrame(raf);
    stage.removeEventListener("pointermove", onMove); stage.removeEventListener("pointerleave", onLeave);
    removeEventListener("resize", onResize); svg?.remove();
  };
}
