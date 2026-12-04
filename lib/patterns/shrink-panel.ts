/* Pattern: shrink-panel (see PATTERNS.md). Needs GSAP.
   Opening a drawer (bag, menu, filters) shrinks the live page itself into a small rounded card inside
   the panel, keeping exactly what was on screen, instead of covering it. The page element is
   transformed (translate + scale from its top-left) and clipped to the current viewport with a
   clip-path that is rebuilt from numbers every frame (never tweened as a string). Click the card to close.

   const sp = makeShrinkPanel(main, { box: () => ({ x: 50, y: 176, w: innerWidth * 0.615 }), radius: 4 });
   sp.open(); sp.close(); sp.kill();
   The page must be in normal flow (not fixed). Scroll should be locked while open (onOpen/onClose hooks). */

import gsap from "gsap";

export type ShrinkBox = { x: number; y: number; w: number };
export type ShrinkPanelOpts = {
  /** target card in viewport px; height follows the viewport ratio */
  box: () => ShrinkBox;
  radius?: number;
  duration?: number;
  ease?: string;
  onOpen?: () => void;
  onClose?: () => void;
  /** called every frame with progress 0..1 */
  onUpdate?: (k: number) => void;
};

export function makeShrinkPanel(page: HTMLElement, o: ShrinkPanelOpts) {
  const st = { k: 0 };
  let sY = 0, tw: gsap.core.Tween | null = null, isOpen = false;
  const apply = () => {
    const k = st.k;
    if (k <= 0.0001) {
      page.style.transform = ""; page.style.clipPath = ""; page.style.transformOrigin = ""; page.style.willChange = "";
      o.onUpdate?.(0); return;
    }
    const b = o.box(), vw = innerWidth, vh = innerHeight, H = page.scrollHeight;
    const s = 1 - k * (1 - b.w / vw);
    const L = k * b.x, T = k * b.y;
    const top = sY - page.offsetTop; // viewport top in the page's own coordinates
    const ty = T + top * (1 - s);
    page.style.transformOrigin = "0 0";
    page.style.transform = `translate3d(${L}px, ${ty}px, 0) scale(${s})`;
    const r = (o.radius ?? 4) * k / s;
    page.style.clipPath = `inset(${top}px 0px ${Math.max(0, H - top - vh)}px 0px round ${r}px)`;
    o.onUpdate?.(k);
  };
  const go = (to: number) => {
    tw?.kill();
    tw = gsap.to(st, { k: to, duration: o.duration ?? 0.9, ease: o.ease ?? "power3.inOut", onUpdate: apply, onComplete: apply });
  };
  const onResize = () => { if (isOpen) apply(); };
  window.addEventListener("resize", onResize);
  return {
    get open() { return isOpen; },
    show() { if (isOpen) return; isOpen = true; sY = window.scrollY; page.style.willChange = "transform"; o.onOpen?.(); go(1); },
    hide() { if (!isOpen) return; isOpen = false; o.onClose?.(); go(0); },
    toggle() { (isOpen ? this.hide() : this.show()); },
    kill() { tw?.kill(); window.removeEventListener("resize", onResize); st.k = 0; apply(); },
  };
}
