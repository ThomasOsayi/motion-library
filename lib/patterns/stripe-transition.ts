/* Pattern: stripe-transition (see PATTERNS.md). No dependencies.
   Page transition made of vertical stripes in two alternating colours. Stripe widths grow from the left
   edge to the right (minW to maxW px, e.g. 5 to 100, 40 on phones), each scales in from its left edge
   (scaleX 0 to a slight overlap, 600ms cubic-bezier(.65,0,.35,1)) with a stagger of 5% of the duration
   per stripe; reveal scales them away toward their right edges in the same order. Use it around in-page
   jumps or route changes:

   const wipe = stripeTransition({ colors: ["#0d1a0f", "#101d11"] });
   await wipe.cover(); jump(); await wipe.reveal();
   wipe.destroy(); */

export type StripeTransitionOpts = {
  colors?: [string, string];
  duration?: number;
  /** stagger per stripe as a share of duration */
  staggerRatio?: number;
  minW?: number;
  maxW?: number;
  /** maxW at or under phoneBreak */
  phoneMaxW?: number;
  phoneBreak?: number;
  zIndex?: number;
  reduced?: boolean;
};

export function stripeTransition(o: StripeTransitionOpts = {}) {
  const [a, b] = o.colors ?? ["#0d1a0f", "#101d11"];
  const dur = o.duration ?? 600, stag = dur * (o.staggerRatio ?? 0.05);
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, { position: "fixed", inset: "0", zIndex: String(o.zIndex ?? 10000), pointerEvents: "none", visibility: "hidden", display: "flex", overflow: "hidden" });
  document.body.appendChild(el);
  let spans: HTMLSpanElement[] = [];
  const build = () => {
    const minW = o.minW ?? 5, maxW = innerWidth <= (o.phoneBreak ?? 767) ? (o.phoneMaxW ?? 40) : (o.maxW ?? 100);
    const n = Math.max(4, Math.round(innerWidth / ((minW + maxW) / 2)));
    el.textContent = "";
    spans = Array.from({ length: n }, (_, i) => {
      const s = document.createElement("span");
      const w = minW + ((maxW - minW) * i) / (n - 1);
      const c = i % 2 ? b : a;
      Object.assign(s.style, {
        flex: `${w} 1 0`, minWidth: "0", height: "100%", marginInlineEnd: "-2px", transformOrigin: "0 50%",
        transform: "scaleX(0)", background: c, boxShadow: `2px 0 ${c}`,
        transition: `transform ${dur}ms cubic-bezier(.65,0,.35,1) ${i * stag}ms`,
      });
      s.dataset.over = String(Math.max(1.05, (w + 2) / w));
      el.appendChild(s);
      return s;
    });
  };
  const total = () => dur + stag * Math.max(0, spans.length - 1) + 40;
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
  const frame = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
  return {
    async cover() {
      if (o.reduced) return;
      build();
      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";
      await frame();
      spans.forEach((s) => { s.style.transform = `scaleX(${s.dataset.over})`; });
      await wait(total());
    },
    async reveal() {
      if (o.reduced) return;
      spans.forEach((s) => { s.style.transformOrigin = "100% 50%"; });
      await frame();
      spans.forEach((s) => { s.style.transform = "scaleX(0)"; });
      await wait(total());
      el.style.visibility = "hidden";
      el.style.pointerEvents = "none";
    },
    destroy() { el.remove(); },
  };
}
