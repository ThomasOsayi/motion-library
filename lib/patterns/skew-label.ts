/* Pattern: skew-label (see PATTERNS.md). No dependencies (Web Animations API).
   Button hover where the label leaves upward with a skew and comes straight back in from below, like a
   type-foundry store button: out to translateY(-50%) skewY(10deg) while fading (.2s), then in from
   translateY(50%) skewY(10deg) to rest, starting 70% of the way through the exit. Both legs use a bumpy
   overshoot curve, so the word lands with a tiny wobble. Colour changes stay in CSS (:hover).

   const kill = skewLabel(root.querySelectorAll("[data-skew]"), { duration: 200 });
   Markup: <a data-skew class="btn"><span>Explore font</span></a>   (the first child is what moves; give it display:block)
   Fine pointers only; nothing happens with prefers-reduced-motion. */

export type SkewLabelOpts = {
  duration?: number; // ms per leg (200)
  overlap?: number; // the entry starts at this share of the exit (0.7)
  skew?: number; // degrees (10)
  ease?: string; // "cubic-bezier(.5, 1.8, .62, 1)"
  reduced?: boolean;
};

export function skewLabel(targets: Iterable<HTMLElement> | ArrayLike<HTMLElement>, o: SkewLabelOpts = {}) {
  const els = Array.from(targets as ArrayLike<HTMLElement>);
  const fine = typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (o.reduced || !fine || !els.length) return () => {};
  const d = o.duration ?? 200, ease = o.ease ?? "cubic-bezier(.5, 1.8, .62, 1)", sk = o.skew ?? 10;
  const delay = d * (o.overlap ?? 0.7);
  const running = new WeakMap<HTMLElement, Animation[]>();

  const play = (el: HTMLElement) => {
    const label = el.firstElementChild as HTMLElement | null;
    if (!label) return;
    running.get(label)?.forEach((a) => a.cancel());
    const out = label.animate(
      [{ opacity: 1, transform: "translateY(0) skewY(0deg)" }, { opacity: 0, transform: `translateY(-50%) skewY(${sk}deg)` }],
      { duration: d, easing: ease, fill: "forwards" },
    );
    const back = label.animate(
      [{ opacity: 0, transform: `translateY(50%) skewY(${sk}deg)` }, { opacity: 1, transform: "translateY(0) skewY(0deg)" }],
      { duration: d, delay, easing: ease, fill: "forwards" },
    );
    running.set(label, [out, back]);
    back.onfinish = () => { out.cancel(); back.cancel(); running.delete(label); };
  };

  const handlers = els.map((el) => {
    const h = () => play(el);
    el.addEventListener("pointerenter", h);
    return () => el.removeEventListener("pointerenter", h);
  });
  return () => handlers.forEach((k) => k());
}
