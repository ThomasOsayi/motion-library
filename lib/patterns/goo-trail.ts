/* Pattern: goo-trail (see PATTERNS.md). Needs gsap.
   A soft snake cursor: 20 dots (20px, each 5% smaller than the one before) chained to the pointer, each easing
   15% of the way toward the next dot every frame, all inside a layer with an SVG goo filter (blur 6, alpha
   matrix 35 -15) so they melt into one liquid trail. 100ms after the pointer stops, all but the first 6 dots lock
   and wobble on slow sine orbits around where they stopped. Over links and buttons the dots grow 1.5x; over
   "fill" targets (round arrows) the trail fades out dot by dot and a fill blob takes the target's exact box
   (.3s expo.out) with an inverted copy of its icon on top. Sections can retint the trail (data-theme).
   Hidden on touch and reduced motion.

   <svg width="0" height="0"><filter id="goo"><feGaussianBlur stdDeviation="6"/>
     <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 35 -15"/><feComposite in="SourceGraphic" operator="atop"/></filter></svg>
   <div class="cursor" style="position:fixed;inset:0;filter:url(#goo);pointer-events:none"><div class="fill"/><img class="proj"/></div>
   const kill = gooTrail(layer, { grow: "a, .button", fill: ".round-arrow", themes: [[".mint", "mint"]] }); */

import gsap from "gsap";

export type GooOpts = { count?: number; size?: number; follow?: number; free?: number; idleMs?: number; grow?: string; fill?: string; themes?: [string, string][]; dotClass?: string };

export function gooTrail(layer: HTMLElement, o: GooOpts = {}) {
  if (matchMedia("(hover: none)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const n = o.count ?? 20, free = o.free ?? Math.floor(n * 0.3), size = o.size ?? 20, follow = o.follow ?? 0.15, idleMs = o.idleMs ?? 100;
  const half = size / 2, speed = 0.02;
  const fill = layer.querySelector<HTMLElement>(".cursor-fill"), proj = layer.querySelector<HTMLImageElement>(".cursor-projection");
  const ptr = { x: innerWidth / 2, y: innerHeight / 2 };
  let idle = false, snapped = false, idleT: ReturnType<typeof setTimeout> | 0 = 0, raf = 0, current: Element | null = null;
  type Dot = { el: HTMLElement; scale: number; range: number; x: number; y: number; lx: number; ly: number; ax: number; ay: number };
  const dots: Dot[] = Array.from({ length: n }, (_, i) => {
    const el = document.createElement("span");
    el.className = o.dotClass ?? "cursor-dot";
    layer.appendChild(el);
    const scale = 1 - 0.05 * i;
    gsap.set(el, { scale, x: ptr.x, y: ptr.y, xPercent: -50, yPercent: -50 });
    return { el, scale, range: half - half * scale + 2, x: ptr.x, y: ptr.y, lx: ptr.x, ly: ptr.y, ax: Math.random() * Math.PI * 2, ay: Math.random() * Math.PI * 2 };
  });
  const wake = () => {
    if (idleT) clearTimeout(idleT);
    idle = false;
    idleT = setTimeout(() => { idle = true; dots.forEach((d) => { d.lx = d.x; d.ly = d.y; d.ax = Math.random() * Math.PI * 2; d.ay = Math.random() * Math.PI * 2; }); }, idleMs);
  };
  const move = (e: MouseEvent) => { if (snapped) return; ptr.x = e.clientX; ptr.y = e.clientY; layer.style.opacity = "1"; wake(); };
  addEventListener("mousemove", move, { passive: true });
  const frame = () => {
    if (!snapped) {
      let x = ptr.x, y = ptr.y;
      dots.forEach((d, i) => {
        const next = dots[i + 1] || dots[0];
        d.x = x; d.y = y;
        if (!idle || i <= free) gsap.set(d.el, { x: d.x, y: d.y });
        else { d.ax += speed; d.ay += speed; d.y = d.ly + Math.sin(d.ay) * d.range; d.x = d.lx + Math.sin(d.ax) * d.range; gsap.set(d.el, { x: d.x, y: d.y }); }
        if (!idle || i <= free) { x += (next.x - d.x) * follow; y += (next.y - d.y) * follow; }
      });
    }
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  const grow = () => { if (!snapped) dots.forEach((d) => gsap.to(d.el, { scale: d.scale * 1.5, duration: 0.2, ease: "power2.out", overwrite: "auto" })); };
  const shrink = () => { if (!snapped) dots.forEach((d) => gsap.to(d.el, { scale: d.scale, duration: 0.2, ease: "power2.out", overwrite: "auto" })); };
  const snap = (e: Event) => {
    const t = e.currentTarget as HTMLElement;
    const jump = snapped && current !== t;
    current = t; snapped = true; idle = false;
    const r = t.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    gsap.killTweensOf(dots.map((d) => d.el));
    dots.forEach((d, i) => (jump ? gsap.set(d.el, { opacity: 0 }) : gsap.to(d.el, { opacity: 0, duration: 0.18, ease: "power2.out", delay: i * 0.004 })));
    if (fill) (jump ? gsap.set : gsap.to)(fill, { opacity: 1, x: cx, y: cy, width: r.width, height: r.height, xPercent: -50, yPercent: -50, ...(jump ? {} : { duration: 0.3, ease: "expo.out", overwrite: "auto" }) });
    const icon = t.querySelector("svg");
    if (proj && icon) {
      const c = icon.cloneNode(true) as SVGElement; c.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      proj.src = "data:image/svg+xml;utf8," + encodeURIComponent(new XMLSerializer().serializeToString(c));
      const s = Math.min(r.width, r.height) * 0.45;
      (jump ? gsap.set : gsap.to)(proj, { opacity: 1, x: cx, y: cy, width: s, height: s, xPercent: -50, yPercent: -50, ...(jump ? {} : { duration: 0.35, ease: "expo.out", overwrite: "auto" }) });
    }
  };
  const release = () => {
    if (fill) gsap.to(fill, { opacity: 0, duration: 0.2, ease: "power2.out", overwrite: true });
    if (proj) gsap.to(proj, { opacity: 0, duration: 0.2, ease: "power2.out", overwrite: true });
    dots.forEach((d, i) => gsap.to(d.el, { opacity: 1, scale: d.scale, duration: 0.25, ease: "power2.out", delay: i * 0.003, overwrite: true }));
    snapped = false; current = null; wake();
  };
  const growEls = o.grow ? [...document.querySelectorAll<HTMLElement>(o.grow)] : [];
  const fillEls = o.fill ? [...document.querySelectorAll<HTMLElement>(o.fill)] : [];
  growEls.forEach((el) => { el.addEventListener("mouseenter", grow); el.addEventListener("mouseleave", shrink); });
  fillEls.forEach((el) => { el.addEventListener("mouseenter", snap); el.addEventListener("mouseleave", release); });
  const themed = (o.themes ?? []).flatMap(([sel, theme]) => [...document.querySelectorAll<HTMLElement>(sel)].map((el) => {
    const on = () => { layer.dataset.theme = theme; }, off = () => { delete layer.dataset.theme; };
    el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off);
    return () => { el.removeEventListener("mouseenter", on); el.removeEventListener("mouseleave", off); };
  }));
  return () => {
    cancelAnimationFrame(raf); if (idleT) clearTimeout(idleT);
    removeEventListener("mousemove", move);
    growEls.forEach((el) => { el.removeEventListener("mouseenter", grow); el.removeEventListener("mouseleave", shrink); });
    fillEls.forEach((el) => { el.removeEventListener("mouseenter", snap); el.removeEventListener("mouseleave", release); });
    themed.forEach((k) => k());
    dots.forEach((d) => d.el.remove());
  };
}
