/* Pattern: magic-cursor (see PATTERNS.md). No dependencies.
   A thin outline ring that trails the pointer and reads on any background through mix-blend-mode
   (white ring + difference = dark on light, light on dark). Over elements matching `selector` it is
   pulled toward the element centre (magnetic), takes the element's size and fills solid, so a round
   button looks "inked" by the cursor (set data-magic="ring" to snap and resize without the fill, e.g. on
   saturated buttons where the blend would clash); `scaleSelector` targets only grow the ring a little.
   Fine pointers only: returns a no-op on touch devices. The native cursor stays visible. */

export type MagicCursorOpts = {
  size?: number;            // ring diameter in px (default 100)
  color?: string;           // ring + fill colour before blending (default #fff)
  blend?: string;           // mix-blend-mode (default difference)
  selector?: string;        // magnetic targets (default [data-magic])
  scaleSelector?: string;   // grow-only targets (default [data-magic-scale])
  pull?: number;            // 0..1 how far the ring sticks to the target centre (default .75)
  lerp?: number;            // follow smoothing per frame at 60fps (default .2)
  zIndex?: number;
  parent?: HTMLElement;
};

export function makeMagicCursor(o: MagicCursorOpts = {}) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return { el: null as HTMLDivElement | null, kill() {} };
  const size = o.size ?? 100, color = o.color ?? "#fff", pull = o.pull ?? 0.75, k = o.lerp ?? 0.2;
  const sel = o.selector ?? "[data-magic]", scaleSel = o.scaleSelector ?? "[data-magic-scale]";
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, {
    position: "fixed", left: "0", top: "0", width: `${size}px`, height: `${size}px`, borderRadius: "50%",
    border: `1px solid ${color}`, background: "transparent", mixBlendMode: o.blend ?? "difference",
    pointerEvents: "none", zIndex: String(o.zIndex ?? 9000), opacity: "0",
    transition: "background-color .25s ease, opacity .3s ease", willChange: "transform",
  } as CSSStyleDeclaration);
  (o.parent ?? document.body).appendChild(el);

  let mx = innerWidth / 2, my = innerHeight / 2, x = mx, y = my, s = 1, ts = 1;
  let target: HTMLElement | null = null, grow = false, raf = 0, last = performance.now();
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY; el.style.opacity = "1";
    const t = e.target as Element | null;
    target = (t?.closest?.(sel) as HTMLElement | null) ?? null;
    grow = !target && !!t?.closest?.(scaleSel);
  };
  const leave = () => { el.style.opacity = "0"; };
  const tick = (now: number) => {
    const dt = Math.min(64, now - last) / 16.67; last = now;
    let tx = mx, ty = my; ts = grow ? 0.6 : 1;
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      tx = cx + (mx - cx) * (1 - pull); ty = cy + (my - cy) * (1 - pull);
      ts = Math.max(r.width, r.height) / size;
      el.style.backgroundColor = target.dataset.magic === "ring" ? "transparent" : color;
    } else el.style.backgroundColor = "transparent";
    const a = 1 - Math.pow(1 - k, dt);
    x += (tx - x) * a; y += (ty - y) * a; s += (ts - s) * a;
    el.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0) scale(${s})`;
    el.style.borderWidth = `${1 / s}px`;
    raf = requestAnimationFrame(tick);
  };
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("mouseleave", leave);
  raf = requestAnimationFrame(tick);
  return {
    el,
    kill() { cancelAnimationFrame(raf); removeEventListener("pointermove", move); document.documentElement.removeEventListener("mouseleave", leave); el.remove(); },
  };
}
