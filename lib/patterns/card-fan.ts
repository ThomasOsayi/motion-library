/* Pattern: card-fan (see PATTERNS.md). No dependencies.
   Two (or more) tilted cards that sit stacked on top of each other until the stage scrolls into view,
   then slide apart and fan out once: by default the panel starts shifted 50% right at -2deg and the photo
   50% left at +2deg, and both travel to -4deg / +4deg over 1.25s cubic-bezier(.22,1,.36,1), the second
   card 70ms later. Transforms are per-card strings or functions (re-read on resize, so phones can
   use a vertical stack-pull instead of a side shift). Reduced motion lands on the fanned state.

   const kill = cardFan(stage, {
     cards: [panel, photo],
     from: [() => "translate(50%) rotate(-2deg)", () => "translate(-50%) rotate(2deg)"],
     to: [() => "rotate(-4deg)", () => "rotate(4deg)"],
   }); */

type T = string | (() => string);
export type CardFanOpts = {
  cards: HTMLElement[];
  from: T[];
  to: T[];
  duration?: number;
  ease?: string;
  /** ms between cards */
  stagger?: number;
  threshold?: number;
  rootMargin?: string;
  reduced?: boolean;
  onFan?: () => void;
};

export function cardFan(stage: HTMLElement, o: CardFanOpts) {
  const val = (t: T) => (typeof t === "function" ? t() : t);
  let fanned = false, raf = 0;
  const apply = () => o.cards.forEach((c, i) => { c.style.transform = val((fanned ? o.to : o.from)[i] ?? "none"); });
  const go = () => {
    fanned = true;
    o.cards.forEach((c, i) => {
      c.style.transition = `transform ${o.duration ?? 1.25}s ${o.ease ?? "cubic-bezier(.22,1,.36,1)"} ${(o.stagger ?? 70) * i}ms`;
    });
    raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => { apply(); o.onFan?.(); }); });
  };
  if (o.reduced) { fanned = true; apply(); }
  else apply();
  const io = o.reduced ? null : new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io!.disconnect(); go(); }
  }, { threshold: o.threshold ?? 0.28, rootMargin: o.rootMargin ?? "0px 0px -10% 0px" });
  io?.observe(stage);
  const onResize = () => { o.cards.forEach((c) => { c.style.transition = "none"; }); apply(); };
  addEventListener("resize", onResize);
  return () => { io?.disconnect(); cancelAnimationFrame(raf); removeEventListener("resize", onResize); };
}
