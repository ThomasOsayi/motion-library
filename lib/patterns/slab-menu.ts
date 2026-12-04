/* Pattern: slab-menu (see PATTERNS.md). Needs gsap.
   A full-screen menu panel that arrives as an angled colour slab: a growing circle wipes it in from a
   corner (so the leading edge is a soft arc), and the slab's diagonal edge leans with the pointer while it
   is open. Both clip-paths are rebuilt from numbers every frame (circle radius, polygon points), never
   tweened as strings. Closing runs the circle back into the corner.

   Markup: <div panel (position fixed, inset 0)><div wipe (the coloured layer with the links)/></div>
   const menu = makeSlabMenu({ panel, wipe, corner: "tl", slab: (t) => [[0,0],[100,0],[100,100],[60+t,100],[0,4]] });
   menu.open(); menu.close(); menu.destroy(); */

import gsap from "gsap";

export type SlabMenuOpts = {
  panel: HTMLElement;              // receives the polygon clip
  wipe: HTMLElement;               // receives the circle clip
  corner?: "tl" | "tr" | "bl" | "br"; // where the circle grows from (default "tl")
  slab?: (tilt: number) => number[][]; // polygon in % for a pointer tilt; default full rectangle
  tilt?: number;                   // max lean in % (default 12)
  duration?: number;               // seconds (default 1)
  ease?: string;                   // default power3.inOut
  onChange?: (open: boolean) => void;
};

export function makeSlabMenu(o: SlabMenuOpts) {
  const { panel, wipe } = o;
  const st = { p: 0, t: 0 };
  let tgt = 0, isOpen = false, tw: gsap.core.Tween | null = null;
  const slab = o.slab ?? (() => [[0, 0], [100, 0], [100, 100], [0, 100]]);
  const corner = o.corner ?? "tl";

  const draw = () => {
    const w = innerWidth, h = innerHeight;
    const cx = corner.includes("l") ? 0 : w, cy = corner.includes("t") ? 0 : h;
    const R = st.p * Math.hypot(w, h) * 1.02;
    wipe.style.clipPath = `circle(${R.toFixed(1)}px at ${cx}px ${cy}px)`;
    panel.style.clipPath = `polygon(${slab(st.t).map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(", ")})`;
    panel.style.visibility = st.p > 0.001 ? "visible" : "hidden";
  };

  const onMove = (e: PointerEvent) => {
    const m = o.tilt ?? 12;
    const k = (e.clientX - 0.1 * innerWidth) / (0.8 * innerWidth);
    tgt = Math.max(-m, Math.min(m, -m + k * 2 * m));
  };
  const tick = () => {
    if (!isOpen && st.p === 0) return;
    st.t += (tgt - st.t) * 0.1;
    draw();
  };
  gsap.ticker.add(tick);
  window.addEventListener("pointermove", onMove);
  draw();

  const go = (p: number) => {
    tw?.kill();
    tw = gsap.to(st, { p, duration: o.duration ?? 1, ease: o.ease ?? "power3.inOut", onUpdate: draw });
  };
  const api = {
    get isOpen() { return isOpen; },
    open() { if (isOpen) return; isOpen = true; go(1); o.onChange?.(true); },
    close() { if (!isOpen) return; isOpen = false; go(0); o.onChange?.(false); },
    toggle() { isOpen ? api.close() : api.open(); },
    destroy() {
      tw?.kill(); gsap.ticker.remove(tick); window.removeEventListener("pointermove", onMove);
      panel.style.clipPath = ""; wipe.style.clipPath = ""; panel.style.visibility = "";
    },
  };
  return api;
}
