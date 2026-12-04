/* Pattern: goo-pills (see PATTERNS.md). No dependencies.
   A row of pill links that sit fused together as one white bar. Hovering a pill pushes it apart from its
   neighbours with a springy margin, and an SVG goo filter keeps a soft neck of "liquid" between them while
   they separate; a small glow follows the pointer inside the hovered pill. The text stays crisp because
   only a mirrored blob layer behind the links is filtered. Mark the container and pass the links.
   Fine pointers get the hover; touch shows the plain fused bar. */

export type GooPillsOpts = {
  color?: string;     // blob colour (default #fff)
  blur?: number;      // goo softness in px (default 6)
  spread?: number;    // margin added each side of the hovered pill in px (default 10)
  ease?: string;      // CSS easing of the push (default springy back-out)
  duration?: number;  // seconds (default .5)
  glow?: string;      // CSS colour of the pointer glow, "" for none (default rgba(233,231,120,.55))
};

let uid = 0;

export function gooPills(container: HTMLElement, links: HTMLElement[], o: GooPillsOpts = {}) {
  const color = o.color ?? "#fff", blur = o.blur ?? 6, spread = o.spread ?? 10;
  const ease = o.ease ?? "cubic-bezier(0.175, 0.885, 0.32, 1.275)", dur = o.duration ?? 0.5;
  const id = `goo-${++uid}`;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // filter definition
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  Object.assign(svg.style, { position: "absolute", width: "0", height: "0", overflow: "hidden" });
  svg.innerHTML = `<defs><filter id="${id}" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 32 -12"/></filter></defs>`;
  container.appendChild(svg);

  // blob layer behind the links
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  Object.assign(layer.style, { position: "absolute", inset: "0", pointerEvents: "none", filter: `url(#${id})`, zIndex: "0" });
  const cs = getComputedStyle(container);
  if (cs.position === "static") container.style.position = "relative";
  container.insertBefore(layer, container.firstChild);
  const blobs = links.map(() => {
    const b = document.createElement("div");
    Object.assign(b.style, { position: "absolute", top: "0", left: "0", background: color, borderRadius: "999px" });
    layer.appendChild(b); return b;
  });

  links.forEach((l) => {
    Object.assign(l.style, { position: "relative", zIndex: "1", transition: `margin ${dur}s ${ease}`, overflow: "hidden" });
  });

  const sync = () => {
    const cr = container.getBoundingClientRect();
    links.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      Object.assign(blobs[i].style, { width: `${r.width}px`, height: `${r.height}px`, transform: `translate(${r.left - cr.left}px, ${r.top - cr.top}px)`, borderRadius: getComputedStyle(l).borderRadius });
    });
  };
  let raf = 0, until = 0;
  const run = () => { sync(); if (performance.now() < until) raf = requestAnimationFrame(run); else raf = 0; };
  const animate = () => { until = performance.now() + dur * 1000 + 120; if (!raf) raf = requestAnimationFrame(run); };
  sync();
  const ro = new ResizeObserver(sync); ro.observe(container);

  const glows: HTMLSpanElement[] = [];
  const offs: (() => void)[] = [];
  if (fine) links.forEach((l, i) => {
    let g: HTMLSpanElement | null = null;
    if (o.glow !== "") {
      g = document.createElement("span");
      g.setAttribute("aria-hidden", "true");
      Object.assign(g.style, {
        position: "absolute", left: "0", top: "0", width: "60px", height: "60px", marginLeft: "-30px", marginTop: "-30px",
        borderRadius: "50%", pointerEvents: "none", zIndex: "-1", opacity: "0", transition: "opacity .3s ease",
        background: `radial-gradient(circle, ${o.glow ?? "rgba(233,231,120,.55)"} 0%, transparent 70%)`,
      });
      l.appendChild(g); glows.push(g);
    }
    const enter = () => {
      links.forEach((x, j) => { x.style.margin = j === i ? `0 ${spread}px` : "0"; });
      if (g) g.style.opacity = "1";
      animate();
    };
    const move = (e: PointerEvent) => { if (!g) return; const r = l.getBoundingClientRect(); g.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`; };
    const leave = () => { if (g) g.style.opacity = "0"; };
    l.addEventListener("pointerenter", enter); l.addEventListener("pointermove", move); l.addEventListener("pointerleave", leave);
    offs.push(() => { l.removeEventListener("pointerenter", enter); l.removeEventListener("pointermove", move); l.removeEventListener("pointerleave", leave); });
  });
  const out = () => { links.forEach((x) => { x.style.margin = "0"; }); animate(); };
  if (fine) container.addEventListener("pointerleave", out);

  return {
    sync,
    kill() {
      cancelAnimationFrame(raf); ro.disconnect(); offs.forEach((f) => f());
      container.removeEventListener("pointerleave", out);
      glows.forEach((g) => g.remove()); layer.remove(); svg.remove();
      links.forEach((l) => { l.style.margin = ""; l.style.transition = ""; l.style.position = ""; l.style.zIndex = ""; l.style.overflow = ""; });
    },
  };
}
