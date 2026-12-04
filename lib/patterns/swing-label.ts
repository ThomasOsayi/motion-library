/* Pattern: swing-label (see PATTERNS.md). Needs gsap.
   Button labels that swing on hover like a dial: the button holds two (or three) stacked copies of its
   label, each rotated a few degrees further around a pivot far below the button. On pointer enter every
   copy turns by one step, so the visible label swings out to the side and the next copy swings in from
   the other side; then the rotations reset invisibly. The pivot distance grows with the label length so
   long and short labels travel the same arc.

   Markup:  <button data-swing><span data-swing-wrap><span data-swing-l>Join</span><span data-swing-l aria-hidden>Join</span></span></button>
   const kill = swingLabels(root, { step: 20, duration: 0.5, ease: "power3.inOut" }); */

import gsap from "gsap";

export type SwingOpts = {
  selector?: string;   // buttons (default [data-swing])
  step?: number;       // degrees per copy (default 20; a button can override with data-swing-step)
  duration?: number;   // seconds (default 0.5)
  ease?: string;
  stagger?: number;    // between copies (default 0.075)
};

export function swingLabels(root: ParentNode, o: SwingOpts = {}) {
  const sel = o.selector ?? "[data-swing]";
  const kills: (() => void)[] = [];
  const btns = [...root.querySelectorAll<HTMLElement>(sel)];
  const calc = (b: HTMLElement, labels: HTMLElement[]) => {
    const len = Math.max(...labels.map((l) => (l.textContent ?? "").trim().length), 1);
    let y = Math.round(100 + 30 * (12 + 6 * len));
    if (b.dataset.swingFull !== undefined) y *= 3;
    y = Math.max(100, Math.min(y, 10000));
    labels.forEach((l) => (l.style.transformOrigin = `50% ${y}%`));
  };
  btns.forEach((b) => {
    const wrap = b.querySelector<HTMLElement>("[data-swing-wrap]") ?? b;
    const labels = [...wrap.querySelectorAll<HTMLElement>("[data-swing-l]")];
    if (!labels.length) return;
    const step = parseFloat(b.dataset.swingStep ?? "") || o.step || 20;
    Object.assign(wrap.style, { position: "relative", display: "grid", overflow: "hidden" });
    labels.forEach((l, i) => {
      l.style.display = "block";
      l.style.gridArea = "1 / 1";
      gsap.set(l, { rotation: -step * i });
    });
    calc(b, labels);
    let last = 0, tl: gsap.core.Tween | null = null;
    const enter = () => {
      const t = performance.now();
      if (t - last < 100) return;
      last = t;
      if (tl) { tl.kill(); labels.forEach((l, i) => gsap.set(l, { rotation: -step * i })); }
      tl = gsap.to(labels, {
        rotation: `+=${step}`, duration: o.duration ?? 0.5, ease: o.ease ?? "power3.inOut", stagger: o.stagger ?? 0.075,
        overwrite: "auto",
        onComplete: () => { labels.forEach((l, i) => gsap.set(l, { rotation: -step * i })); tl = null; },
      });
    };
    b.addEventListener("pointerenter", enter);
    kills.push(() => { b.removeEventListener("pointerenter", enter); tl?.kill(); });
  });
  return () => kills.forEach((k) => k());
}
