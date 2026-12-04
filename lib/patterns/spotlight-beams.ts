/* Pattern: spotlight-beams (see PATTERNS.md). Needs gsap.
   Two flat colour planes that meet near the centre of a box like crossing stage spotlights: a narrow beam
   one way, a wide fan the other. On intro the pair scales up from nothing, the fan opens and the whole
   rig swings round (-145deg to 40deg by default); afterwards it sways with the pointer (small shift plus
   up to +-PI degrees of turn). Drawn as one SVG whose polygon points are recomputed from numbers each frame
   (no clip-path string tweening); corners are softened with a round stroke join instead of a goo filter, so
   nothing filters a full-viewport layer.

   const beams = makeSpotlightBeams(hostEl, { color: "#9c93e8", delay: 0.5 });
   beams.setSwing(deg)  // optional extra rotation, e.g. from scroll
   beams.destroy() */

import gsap from "gsap";

export type BeamOpts = {
  color?: string;        // plane colour (default lilac #9c93e8)
  round?: number;        // corner rounding as a share of the half size (default 0.045)
  from?: number;         // start rotation, degrees (default -145)
  to?: number;           // resting rotation, degrees (default 40)
  spread?: [number, number]; // resting far corners of the fan, as shares of the box (default [1.8, -1])
  delay?: number;        // intro delay, seconds (default 0.5)
  duration?: number;     // each intro leg (default 1.2)
  ease?: string;         // default power3.inOut
  pointer?: boolean;     // sway with the pointer (default true on fine pointers)
  reduced?: boolean;     // skip the intro and pointer, draw the resting state
};

const NS = "http://www.w3.org/2000/svg";

export function makeSpotlightBeams(host: HTMLElement, o: BeamOpts = {}) {
  const color = o.color ?? "#9c93e8";
  const st = { scale: 0, l: 0.75, r: 0.25, rot: o.from ?? -145, swing: 0, px: 0, py: 0, pr: 0 };
  const tgt = { px: 0, py: 0, pr: 0 };
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  Object.assign(svg.style, { position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" });
  const g = document.createElementNS(NS, "g");
  const a = document.createElementNS(NS, "polygon");
  const b = document.createElementNS(NS, "polygon");
  [a, b].forEach((p) => {
    p.setAttribute("fill", color); p.setAttribute("stroke", color); p.setAttribute("stroke-linejoin", "round");
    g.appendChild(p);
  });
  svg.appendChild(g); host.appendChild(svg);

  let W = 1, H = 1, M = 1, dirty = true;
  const size = () => { W = host.clientWidth || 1; H = host.clientHeight || 1; M = Math.max(W, H) / 2; svg.setAttribute("viewBox", `0 0 ${W} ${H}`); dirty = true; };
  size();
  const ro = new ResizeObserver(size); ro.observe(host);

  const pts = (arr: number[][]) => arr.map(([x, y]) => `${(x * M).toFixed(1)},${(y * M).toFixed(1)}`).join(" ");
  const draw = () => {
    // geometry in half-size units, centre at origin; the narrow beam points "up" before rotation
    const xl = st.l * 2.2 - 1.1, xr = st.r * 2.2 - 1.1;
    a.setAttribute("points", pts([[-0.55, -2.1], [0.55, -2.1], [0.022, 0.1], [-0.022, 0.1]]));
    b.setAttribute("points", pts([[-0.022, -0.1], [0.022, -0.1], [xl, 2.1], [xr, 2.1]]));
    const sw = (o.round ?? 0.045) * M;
    a.setAttribute("stroke-width", sw.toFixed(1)); b.setAttribute("stroke-width", sw.toFixed(1));
    g.setAttribute("transform", `translate(${W / 2 + st.px} ${H / 2 + st.py}) rotate(${st.rot + st.swing + st.pr}) scale(${st.scale})`);
  };

  const tl = gsap.timeline({ onUpdate: () => { dirty = true; } });
  const [sl, sr] = o.spread ?? [1.8, -1];
  if (o.reduced) { st.scale = 1; st.l = sl; st.r = sr; st.rot = o.to ?? 40; }
  else {
    const d = o.delay ?? 0.5, dur = o.duration ?? 1.2, ease = o.ease ?? "power3.inOut";
    tl.to(st, { scale: 1, duration: dur, ease }, d)
      .to(st, { l: sl, r: sr, duration: dur, ease }, d + 0.3)
      .to(st, { rot: o.to ?? 40, duration: dur, ease }, d + 1);
  }

  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const usePointer = !o.reduced && (o.pointer ?? fine);
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    tgt.px = 0.02 * dx; tgt.py = 0.02 * dy; tgt.pr = (dx / (r.width / 2)) * Math.PI;
  };
  if (usePointer) window.addEventListener("pointermove", onMove);

  const tick = () => {
    if (usePointer) {
      const k = 0.12;
      const ddx = tgt.px - st.px, ddy = tgt.py - st.py, ddr = tgt.pr - st.pr;
      if (Math.abs(ddx) + Math.abs(ddy) + Math.abs(ddr) > 0.01) { st.px += ddx * k; st.py += ddy * k; st.pr += ddr * k; dirty = true; }
    }
    if (dirty) { dirty = false; draw(); }
  };
  gsap.ticker.add(tick);
  draw();

  return {
    el: svg,
    setSwing(deg: number) { if (deg !== st.swing) { st.swing = deg; dirty = true; } },
    destroy() {
      tl.kill(); gsap.ticker.remove(tick); ro.disconnect();
      window.removeEventListener("pointermove", onMove); svg.remove();
    },
  };
}
