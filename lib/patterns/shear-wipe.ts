/* Pattern: shear-wipe (see PATTERNS.md). No dependencies.
   Editorial reveal for photos: a panel the colour of the page sits over each picture, sheared 13 degrees,
   and slides off to the right (translateX 100%, .65s cubic-bezier(.62,0,.16,1)) when the picture enters the
   viewport, so the photo is uncovered along a slanted edge. Pictures that enter together are staggered
   (55ms apart, capped at 270ms) in reading order. Only transforms on a plain coloured span: no clip-path
   tweening, no filters. Pictures already above the viewport (fast scroll, anchor jump) show at once.

   <figure style="position:relative; overflow:hidden">  <img/>  </figure>
   const kill = shearWipe([...figures], { color: "var(--paper)", step: 55 });

   Also exports rowStagger(): the same observer for any element (fade up, rule draw), adding a class with a
   --ad delay counted per visual row. Use it for lists whose rules draw in as they arrive. */

export type ShearWipeOpts = {
  /** panel colour (any CSS colour, var() welcome) */
  color?: string;
  /** shear angle in degrees */
  angle?: number;
  /** seconds */
  duration?: number;
  ease?: string;
  /** ms between pictures that arrive together */
  step?: number;
  /** max delay, ms */
  cap?: number;
  rootMargin?: string;
  threshold?: number;
};

export function shearWipe(els: HTMLElement[], o: ShearWipeOpts = {}) {
  const angle = o.angle ?? 13;
  const dur = o.duration ?? 0.65;
  const ease = o.ease ?? "cubic-bezier(.62,0,.16,1)";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !els.length) return () => {};
  const panels = new Map<HTMLElement, HTMLSpanElement>();
  els.forEach((el) => {
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    Object.assign(s.style, {
      position: "absolute", zIndex: "3", top: "-6%", bottom: "-6%", left: "-45%", width: "190%",
      background: o.color ?? "#fff", pointerEvents: "none",
      transform: `translate3d(0,0,0) skewX(${-angle}deg)`,
      transition: `transform ${dur}s ${ease}`,
      willChange: "transform",
    } as Partial<CSSStyleDeclaration>);
    el.appendChild(s);
    panels.set(el, s);
  });
  const open = (el: HTMLElement, delay: number) => {
    const s = panels.get(el);
    if (!s) return;
    s.style.transitionDelay = `${delay}ms`;
    s.style.transform = `translate3d(100%,0,0) skewX(${-angle}deg)`;
    const done = () => { s.style.willChange = "auto"; s.style.visibility = "hidden"; };
    s.addEventListener("transitionend", done, { once: true });
  };
  const kill = rowStagger(els, {
    step: o.step ?? 55, cap: o.cap ?? 270, rootMargin: o.rootMargin, threshold: o.threshold,
    onIn: (el, d) => open(el, d),
  });
  return () => { kill(); panels.forEach((s) => s.remove()); };
}

export type RowStaggerOpts = {
  step?: number;
  cap?: number;
  /** group by visual row (same top) instead of by position */
  byRow?: boolean;
  rootMargin?: string;
  threshold?: number;
  /** class added when in view (ignored if onIn is given) */
  className?: string;
  onIn?: (el: HTMLElement, delayMs: number) => void;
};

export function rowStagger(els: HTMLElement[], o: RowStaggerOpts = {}) {
  const cls = o.className ?? "is-in";
  const show = (el: HTMLElement, d: number) => {
    if (o.onIn) o.onIn(el, d);
    else { el.style.setProperty("--ad", `${d}ms`); el.classList.add(cls); }
  };
  const pending = new Set(els);
  const io = new IntersectionObserver((entries) => {
    const hits = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
    if (!hits.length) return;
    const rows = hits.map((e) => { const b = e.getBoundingClientRect(); return { e, t: Math.round(b.top), l: b.left }; })
      .sort((a, b) => a.t - b.t || a.l - b.l);
    let group = -1, lastTop: number | null = null;
    rows.forEach((x, i) => {
      let rank = i;
      if (o.byRow) { if (lastTop === null || Math.abs(x.t - lastTop) > 6) { group++; lastTop = x.t; } rank = group; }
      const d = Math.min(o.cap ?? 270, rank * (o.step ?? 55));
      io.unobserve(x.e);
      pending.delete(x.e);
      requestAnimationFrame(() => show(x.e, d));
    });
  }, { threshold: o.threshold ?? 0.15, rootMargin: o.rootMargin ?? "0px 0px -12% 0px" });
  els.forEach((e) => io.observe(e));
  // fast scroll or anchor jump: anything already above the viewport shows straight away
  const sweep = () => {
    pending.forEach((e) => {
      if (e.getBoundingClientRect().bottom < 0) { io.unobserve(e); pending.delete(e); show(e, 0); }
    });
  };
  addEventListener("scroll", sweep, { passive: true });
  return () => { io.disconnect(); removeEventListener("scroll", sweep); };
}
