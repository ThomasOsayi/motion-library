/* Pattern: pole-flag (see PATTERNS.md). No dependencies.
   A fixed corner button drawn as a golf pin: a pennant on a pole planted in a little cup. On hover or focus
   the pole grows taller from the cup (grow units over 420ms expo-out, back down the same way), so the flag
   rises above the corner; the button keeps its bottom anchor so it grows upward. Pair it with a dialog
   (newsletter, booking, tee times). The SVG is generated from numbers, colours are options.

   const kill = poleFlag(button, { fill: "#f3eada", stroke: "#213f30", grow: 15, reduced }); */

export type PoleFlagOpts = { fill?: string; stroke?: string; grow?: number; duration?: number; reduced?: boolean; width?: number };

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function poleFlag(btn: HTMLElement, o: PoleFlagOpts = {}) {
  const fill = o.fill ?? "#f3eada", stroke = o.stroke ?? "#213f30";
  const W = 56, H0 = 81;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.style.display = "block";
  svg.style.overflow = "visible";
  svg.style.width = "100%";
  const cloth = document.createElementNS(NS, "path");
  // a swallow-tailed pennant flying from the pole top
  cloth.setAttribute("d", "M15.5 4.5 C24 9 31 7.5 38 6.5 C44 5.8 49 7 54 10.5 C50 13 47.5 15.5 46.5 18.5 C48.5 21 51 23 54 24.5 C47 28 40 27.5 33 28.5 C26 29.5 20.5 31 15.5 33 Z");
  const pole = document.createElementNS(NS, "path");
  [cloth, pole].forEach((p) => { p.setAttribute("fill", fill); p.setAttribute("stroke", stroke); p.setAttribute("stroke-linejoin", "round"); svg.appendChild(p); });
  btn.textContent = "";
  btn.appendChild(svg);
  let g = 0, raf = 0;
  const draw = (grow: number) => {
    const b = 70 + grow; // cup top
    pole.setAttribute("d",
      `M10.6 3 a2.4 2.4 0 0 1 4.8 0 V${b} c5.6 .5 9.6 1.9 9.6 3.6 c0 2.3 -5.4 4 -12 4 s-12 -1.7 -12 -4 c0 -1.7 4 -3.1 9.6 -3.6 Z M7 ${b + 3.6} c1.6 .7 4 1 6 1 s4.4 -.3 6 -1`);
    const h = H0 + grow, scale = btn.offsetWidth / W || 1;
    svg.setAttribute("viewBox", `0 0 ${W} ${h}`);
    svg.style.height = `${h * scale}px`;
    btn.style.height = `${h * scale}px`;
  };
  const to = (target: number) => {
    cancelAnimationFrame(raf);
    if (o.reduced) { g = target; draw(g); return; }
    const from = g, t0 = performance.now(), d = o.duration ?? 420;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / d);
      g = from + (target - from) * easeOutExpo(k);
      draw(g);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  draw(0);
  const up = () => to(o.grow ?? 15), down = () => to(0);
  const onResize = () => draw(g);
  btn.addEventListener("pointerenter", up); btn.addEventListener("pointerleave", down);
  btn.addEventListener("focus", up); btn.addEventListener("blur", down);
  addEventListener("resize", onResize);
  return () => {
    cancelAnimationFrame(raf);
    btn.removeEventListener("pointerenter", up); btn.removeEventListener("pointerleave", down);
    btn.removeEventListener("focus", up); btn.removeEventListener("blur", down);
    removeEventListener("resize", onResize);
  };
}
