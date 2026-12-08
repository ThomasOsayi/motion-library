/* Pattern: stick-ring (see PATTERNS.md). No dependencies.
   A small solid dot that sits exactly on the pointer plus a thin outline ring that trails it (lerp .2 per
   frame). Over a "sticky" target the ring leaves the pointer, docks on the target (its centre, or the middle
   of its left or right edge) and swells frame by frame (x1.08 per frame) up to `max` px; when the pointer
   leaves it shrinks back (x0.92 per frame) to `size` and follows the pointer again. Reads as a calm, precise
   cursor for editorial studios, clinics and boutique services.

   const kill = stickRing({ color: "rgba(220,64,51,.7)", dot: "#dc3545" });
   <a data-stick>centre</a>  <h2 data-stick="left">dock on the left edge</h2>  <a data-stick="right">...</a>

   Fine pointers only: returns a no-op on touch devices. The native cursor stays visible unless you hide it. */

export type StickRingOpts = {
  /** ring stroke colour */
  color?: string;
  /** dot colour (null for no dot) */
  dot?: string | null;
  /** resting ring diameter in px (default 30) */
  size?: number;
  /** docked ring diameter in px (default 80) */
  max?: number;
  /** follow smoothing per 60fps frame (default .2) */
  lerp?: number;
  /** growth factor per frame while docked (default 1.08), shrink factor is its inverse-ish 0.92 */
  grow?: number;
  selector?: string;
  zIndex?: number;
  parent?: HTMLElement;
};

export function stickRing(o: StickRingOpts = {}) {
  if (typeof window === "undefined" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const size = o.size ?? 30, max = o.max ?? 80, k = o.lerp ?? 0.2, g = o.grow ?? 1.08, shrink = 2 - g;
  const sel = o.selector ?? "[data-stick]";
  const parent = o.parent ?? document.body;
  const z = String(o.zIndex ?? 11000);

  const ring = document.createElement("div");
  ring.setAttribute("aria-hidden", "true");
  Object.assign(ring.style, {
    position: "fixed", left: "0", top: "0", width: `${size}px`, height: `${size}px`, borderRadius: "50%",
    border: `1px solid ${o.color ?? "rgba(220,64,51,.7)"}`, pointerEvents: "none", zIndex: z, opacity: "0",
    transition: "opacity .3s ease", willChange: "transform",
  } as CSSStyleDeclaration);
  parent.appendChild(ring);

  let dot: HTMLDivElement | null = null;
  if (o.dot !== null) {
    dot = document.createElement("div");
    dot.setAttribute("aria-hidden", "true");
    Object.assign(dot.style, {
      position: "fixed", left: "-2.5px", top: "-2.5px", width: "5px", height: "5px", borderRadius: "50%",
      background: o.dot ?? "#dc3545", pointerEvents: "none", zIndex: z, opacity: "0", transition: "opacity .3s ease",
    } as CSSStyleDeclaration);
    parent.appendChild(dot);
  }

  let mx = -100, my = -100, x = mx, y = my, d = size, target: HTMLElement | null = null;
  let raf = 0, last = performance.now();

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    if (ring.style.opacity !== "1") { ring.style.opacity = "1"; if (dot) dot.style.opacity = "1"; x = mx; y = my; }
    target = ((e.target as Element | null)?.closest?.(sel) as HTMLElement | null) ?? null;
  };
  const onLeave = () => { ring.style.opacity = "0"; if (dot) dot.style.opacity = "0"; target = null; };

  const tick = (now: number) => {
    const dt = Math.min(64, now - last) / 16.67; last = now;
    const a = 1 - Math.pow(1 - k, dt);
    let tx = mx, ty = my;
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      const mode = target.dataset.stick;
      tx = mode === "left" ? r.left : mode === "right" ? r.right : r.left + r.width / 2;
      ty = r.top + r.height / 2;
      if (d < max) d = Math.min(max, d * Math.pow(g, dt));
    } else if (d > size) d = Math.max(size, d * Math.pow(shrink, dt));
    x += (tx - x) * a; y += (ty - y) * a;
    ring.style.width = ring.style.height = `${d}px`;
    ring.style.transform = `translate3d(${x - d / 2}px, ${y - d / 2}px, 0)`;
    if (dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);
  addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onLeave);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("mouseleave", onLeave);
    ring.remove(); dot?.remove();
  };
}
