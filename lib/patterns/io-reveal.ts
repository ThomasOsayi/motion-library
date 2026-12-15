/* Pattern: io-reveal (see PATTERNS.md). No dependencies (Web Animations API + IntersectionObserver).
   Quiet one-shot entrances for a group of items, the way a calm fashion store does it:
   - "rise": opacity 0 and translate3d(0, 32px, 0) to rest, .76s
   - "clip": the item's [data-reveal-content] child wipes open with clip-path inset from the left (or from the right
     with data-reveal-from="right"), 1s
   Easing cubic-bezier(.22,1,.36,1); items that enter together are sorted by DOM order and staggered (100ms default).
   Observer threshold .08 and rootMargin 0 0 -48px 0. Clip-path keyframes are WAAPI, not GSAP string tweens, so the
   browser interpolates each inset value itself (README Lessons). Reduced motion: everything shows at once.
   CSS hook to avoid a flash before JS: [data-reveal-state="pending"] (opacity 0 / clip inset(0 100% 0 0)).

   const kill = ioReveal(sectionEl, { variant: "clip", selector: "[data-reveal-item]", stagger: 100 }); */

export type IoRevealOpts = { variant?: "rise" | "clip"; selector?: string; stagger?: number; duration?: number; easing?: string; rise?: number };

export function ioReveal(root: HTMLElement, o: IoRevealOpts = {}) {
  const variant = o.variant ?? "rise";
  const items = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-reveal-item]")];
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (rm || !("IntersectionObserver" in window) || !items.length) { items.forEach((e) => (e.dataset.revealState = "revealed")); return () => {}; }
  const dur = o.duration ?? (variant === "clip" ? 1000 : 760);
  const easing = o.easing ?? "cubic-bezier(0.22, 1, 0.36, 1)";
  const lift = o.rise ?? 32;
  const anims = new Map<HTMLElement, Animation>();
  const frames = (el: HTMLElement): Keyframe[] => {
    if (variant === "rise") return [{ opacity: 0, transform: `translate3d(0, ${lift}px, 0)` }, { opacity: 1, transform: "translate3d(0, 0, 0)" }];
    return el.dataset.revealFrom === "right"
      ? [{ clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)" }]
      : [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }];
  };
  const io = new IntersectionObserver((entries) => {
    entries
      .filter((e) => e.isIntersecting && (e.target as HTMLElement).dataset.revealState === "pending")
      .sort((a, b) => items.indexOf(a.target as HTMLElement) - items.indexOf(b.target as HTMLElement))
      .forEach(({ target }, i) => {
        const el = target as HTMLElement;
        io.unobserve(el);
        el.dataset.revealState = "revealing";
        const node = variant === "clip" ? el.querySelector<HTMLElement>("[data-reveal-content]") ?? el : el;
        const a = node.animate(frames(el), { duration: dur, delay: i * (o.stagger ?? 100), easing, fill: "both" });
        anims.set(el, a);
        a.onfinish = () => { el.dataset.revealState = "revealed"; a.cancel(); anims.delete(el); };
      });
  }, { threshold: 0.08, rootMargin: "0px 0px -48px 0px" });
  items.forEach((e) => { e.dataset.revealState = "pending"; io.observe(e); });
  return () => {
    io.disconnect();
    anims.forEach((a) => { a.onfinish = null; a.cancel(); });
    items.forEach((e) => (e.dataset.revealState = "revealed"));
  };
}
