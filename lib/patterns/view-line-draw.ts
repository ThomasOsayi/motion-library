/* Pattern: view-line-draw (see PATTERNS.md). No dependencies.
   A decorative SVG line (a thick brand-colour stroke that runs behind photos and around sections) that draws
   itself once: on load (`onLoad: true`) or the first time the top of `section` comes into the viewport
   (a plain scroll listener, as on liver.ca). The stroke is hidden with stroke-dasharray / stroke-dashoffset
   equal to the path length and animated to 0 with a CSS transition; `reverse: true` starts the offset at
   minus the length so the line grows from its other end.

   const kill = viewLineDraw(section, svg, { duration: 4000, delay: 500, ease: "ease", reverse: true });

   Reduced motion: the line is shown fully drawn. */

export type LineDrawOpts = {
  duration?: number; delay?: number; ease?: string; reverse?: boolean; onLoad?: boolean;
  /** fixed dash length instead of the measured path length */ length?: number; reduced?: boolean;
};

export function viewLineDraw(section: Element, svg: SVGElement | Element, o: LineDrawOpts = {}) {
  const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, line, polyline, circle, ellipse"));
  const dur = o.duration ?? 4000, delay = o.delay ?? 500, ease = o.ease ?? "ease";
  if (o.reduced) { paths.forEach((p) => { p.style.strokeDasharray = "none"; p.style.strokeDashoffset = "0"; }); return () => {}; }
  paths.forEach((p) => {
    const L = o.length ?? Math.ceil(p.getTotalLength ? p.getTotalLength() : 2000) + 2;
    p.style.strokeDasharray = `${L}`;
    p.style.strokeDashoffset = `${o.reverse ? -L : L}`;
    p.style.transition = "none";
  });
  let done = false, raf = 0;
  const draw = () => {
    if (done) return;
    done = true;
    removeEventListener("scroll", check);
    paths.forEach((p) => {
      p.getBoundingClientRect();
      p.style.transition = `stroke-dashoffset ${dur}ms ${ease} ${delay}ms`;
      p.style.strokeDashoffset = "0";
    });
  };
  const check = () => { if (section.getBoundingClientRect().top < innerHeight) draw(); };
  if (o.onLoad) raf = requestAnimationFrame(() => requestAnimationFrame(draw));
  else { addEventListener("scroll", check, { passive: true }); raf = requestAnimationFrame(check); }
  return () => { cancelAnimationFrame(raf); removeEventListener("scroll", check); };
}
