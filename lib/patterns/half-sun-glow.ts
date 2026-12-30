/* Pattern: half-sun-glow (see PATTERNS.md). No dependencies.
   Pointer light for flat half-disc "suns" (domes sitting on an edge, or bowls hanging from one) and for flat colour
   panels:
   - hitHalfDisc(el, e, "bottom" | "top") tests the pointer against the real half disc of a box (flat edge at its
     bottom for a dome, at its top for a bowl, 4% slack) and returns the pointer in % of the box, or null.
   - makeSun(el, look) gives on(x%, y%) / off(): the disc's fill becomes a radial gradient centred under the pointer,
     it scales up a touch and gains a soft halo; off() restores the flat fill. Pair two suns by calling the other's on()
     with a mirrored y (a dome above lit from its bottom edge when the bowl below is touched, and the reverse).
   - pointerGlowLayer(layers) paints a 420px radial light at the pointer on one or more absolutely placed layers
     (each measured in its own box, so a fixed header and the hero under it light up as one surface), fading out .35s
     after the pointer leaves (CSS transition on the layer's opacity).
   - glowPanels(selector) adds the same light as a background-image on panels while the pointer is inside them.
   The caller wires the events, so each piece works with plain listeners or React handlers. Fine pointers only. */

type Pt = { clientX: number; clientY: number };

export function hitHalfDisc(el: HTMLElement, e: Pt, flat: "bottom" | "top" = "bottom", slack = 1.04) {
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2, rad = r.width / 2;
  const cy = flat === "bottom" ? r.bottom : r.top;
  const dx = e.clientX - cx, dy = flat === "bottom" ? cy - e.clientY : e.clientY - cy;
  if (dy < 0 || Math.hypot(dx, dy) > rad * slack) return null;
  return { x: +(((e.clientX - r.left) / r.width) * 100).toFixed(1), y: +(((e.clientY - r.top) / r.height) * 100).toFixed(1) };
}

export type SunLook = {
  stops: [string, string, string];   // centre, mid, outer
  at?: [number, number, number];     // stop positions in %
  base: string;                      // flat fill when off
  transform?: string;                // resting transform (e.g. "translateX(-50%)")
  scale?: number;                    // lit scale
  shadow: string;                    // lit box-shadow
  filter?: string;                   // lit filter
};

export function makeSun(el: HTMLElement | null, look: SunLook) {
  const { stops, at = [0, 28, 60], base, transform = "", scale = 1.03, shadow, filter = "" } = look;
  return {
    on(x: number, y: number) {
      if (!el) return;
      el.style.background = `radial-gradient(circle at ${x}% ${y}%, ${stops[0]} ${at[0]}%, ${stops[1]} ${at[1]}%, ${stops[2]} ${at[2]}%)`;
      el.style.transform = `${transform} scale(${scale})`.trim();
      el.style.boxShadow = shadow;
      if (filter) el.style.filter = filter;
    },
    off() {
      if (!el) return;
      el.style.background = base;
      el.style.transform = transform;
      el.style.boxShadow = "";
      el.style.filter = "";
    },
  };
}

export function pointerGlowLayer(layers: (HTMLElement | null)[], opts: { radius?: number; inner?: string; mid?: string; outer?: string; offDelay?: number } = {}) {
  const { radius = 420, inner = "#ffe79a", mid = "#f9cb55", outer = "rgba(247,188,53,0)", offDelay = 60 } = opts;
  let t = 0;
  return {
    move(e: Pt) {
      clearTimeout(t);
      for (const el of layers) {
        if (!el) continue;
        const r = el.getBoundingClientRect();
        el.style.background = `radial-gradient(circle ${radius}px at ${(e.clientX - r.left).toFixed(0)}px ${(e.clientY - r.top).toFixed(0)}px, ${inner} 0%, ${mid} 40%, ${outer} 100%)`;
        el.style.opacity = "1";
      }
    },
    leave() {
      clearTimeout(t);
      t = window.setTimeout(() => layers.forEach((el) => { if (el) el.style.opacity = "0"; }), offDelay);
    },
  };
}

export function glowPanels(root: ParentNode, selector = "[data-glow]", opts: { radius?: number; inner?: string; mid?: string; outer?: string } = {}) {
  const { radius = 380, inner = "rgba(255,231,154,.95)", mid = "rgba(249,203,85,.7)", outer = "rgba(247,188,53,0)" } = opts;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const move = (e: PointerEvent) => {
    root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const r = el.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (inside) el.style.backgroundImage = `radial-gradient(circle ${radius}px at ${(e.clientX - r.left).toFixed(0)}px ${(e.clientY - r.top).toFixed(0)}px, ${inner} 0%, ${mid} 40%, ${outer} 100%)`;
      else if (el.style.backgroundImage) el.style.backgroundImage = "";
    });
  };
  document.addEventListener("pointermove", move, { passive: true });
  return () => document.removeEventListener("pointermove", move);
}
