/* Pattern: word-orbit (see PATTERNS.md). No deps.
   A slowly turning sphere of words (tags, commands, skills). Words are spread on a Fibonacci sphere
   and projected each frame: near words grow and darken, far ones shrink and fade. Hairlines link
   each word to its nearest neighbours, so the cloud reads like a constellation. Drag (or swipe) to
   spin it; it eases back to its idle speed. Pauses when off screen.

   <div class="orbit"><svg data-orbit-lines/> <span data-orbit-word>/gift-guide</span> ...</div>
   const kill = wordOrbit(container, { radius: 0.42, speed: 0.12, links: 2 });
   Words need `position:absolute; left:50%; top:50%` and the container a fixed height. */

export type OrbitOpts = {
  radius?: number; // of min(container w, h * aspect)
  aspect?: number; // horizontal stretch of the sphere
  speed?: number; // idle radians per second
  tilt?: number; // x-axis tilt in radians
  links?: number; // neighbours per word
  minScale?: number;
  lineColor?: string;
};

export function wordOrbit(box: HTMLElement, o: OrbitOpts = {}) {
  const words = [...box.querySelectorAll<HTMLElement>("[data-orbit-word]")];
  const svg = box.querySelector<SVGSVGElement>("[data-orbit-lines]");
  const n = words.length;
  const pts = words.map((_, i) => {
    const y = 1 - (i / Math.max(1, n - 1)) * 2, r = Math.sqrt(1 - y * y), t = i * 2.39996323;
    return [Math.cos(t) * r, y, Math.sin(t) * r] as [number, number, number];
  });
  // neighbour pairs, computed once on the sphere
  const pairs: [number, number][] = [];
  const k = o.links ?? 2;
  pts.forEach((p, i) => {
    pts.map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2] as [number, number])
      .filter(([j]) => j !== i).sort((a, b) => a[1] - b[1]).slice(0, k)
      .forEach(([j]) => { if (!pairs.some(([a, b]) => (a === j && b === i))) pairs.push([i, j]); });
  });
  const lines: SVGLineElement[] = [];
  if (svg) {
    svg.innerHTML = "";
    pairs.forEach(() => {
      const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("stroke", o.lineColor ?? "currentColor");
      svg.appendChild(l);
      lines.push(l);
    });
  }
  let ang = 0, vel = 0, raf = 0, last = 0, visible = true, drag = false, px = 0;
  const idle = o.speed ?? 0.12, tilt = o.tilt ?? 0.32, minS = o.minScale ?? 0.38;
  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
    if (!drag) vel += (idle - vel) * Math.min(1, dt * 1.5);
    ang += vel * dt;
    const W = box.clientWidth, H = box.clientHeight, R = Math.min(W / (o.aspect ?? 1.6), H) * (o.radius ?? 0.42), A = o.aspect ?? 1.6;
    if (svg) svg.setAttribute("viewBox", `${-W / 2} ${-H / 2} ${W} ${H}`);
    const ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(tilt), st = Math.sin(tilt);
    const proj = pts.map(([x, y, z]) => {
      const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
      const y2 = y * ct - z1 * st, z2 = y * st + z1 * ct;
      const d = (z2 + 1) / 2; // 0 far .. 1 near
      return [x1 * R * A, y2 * R, d] as [number, number, number];
    });
    words.forEach((w, i) => {
      const [x, y, d] = proj[i];
      const s = minS + (1 - minS) * d;
      w.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
      w.style.opacity = (0.25 + 0.75 * d * d).toFixed(3);
      w.style.zIndex = String(Math.round(d * 100));
    });
    pairs.forEach(([a, b], i) => {
      const l = lines[i]; if (!l) return;
      l.setAttribute("x1", proj[a][0].toFixed(1)); l.setAttribute("y1", proj[a][1].toFixed(1));
      l.setAttribute("x2", proj[b][0].toFixed(1)); l.setAttribute("y2", proj[b][1].toFixed(1));
      l.setAttribute("stroke-opacity", (0.05 + 0.22 * Math.min(proj[a][2], proj[b][2])).toFixed(3));
    });
    if (!visible) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = 0; raf = requestAnimationFrame(frame); } });
  io.observe(box);
  const down = (e: PointerEvent) => { drag = true; px = e.clientX; };
  const move = (e: PointerEvent) => { if (!drag) return; vel = ((e.clientX - px) / Math.max(1, box.clientWidth)) * 60; px = e.clientX; };
  const up = () => { drag = false; };
  box.addEventListener("pointerdown", down);
  addEventListener("pointermove", move);
  addEventListener("pointerup", up);
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf); io.disconnect();
    box.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up);
  };
}
