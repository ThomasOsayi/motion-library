/* Pattern: cursor-ball-badge (see PATTERNS.md). Needs gsap.
   Two difference-blended balls: a 30px ball that trails the pointer (0.4s) and a 10px dot that follows
   closely (0.1s). Over `selector` targets the big ball scales x4 and a small badge (your mark) fades in
   inside it. Fine pointers only; returns a cleanup.

   Markup (both fixed, top-left, pointer-events none, mix-blend-mode difference):
   <div class="big"><svg width=30 height=30><circle cx=15 cy=15 r=12/></svg><span class="badge">..</span></div>
   <div class="small"><svg width=10 height=10><circle cx=5 cy=5 r=4/></svg></div> */
import gsap from "gsap";

export type BallCursorOpts = {
  selector?: string; // hover targets (default "[data-hover]")
  scale?: number; // big ball scale on hover (default 4)
  bigLag?: number; // seconds (default .4)
  smallLag?: number; // seconds (default .1)
};

export function ballCursor(root: HTMLElement, big: HTMLElement, small: HTMLElement, badge: HTMLElement | null, o: BallCursorOpts = {}) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) {
    big.style.display = small.style.display = "none";
    return () => {};
  }
  const sel = o.selector ?? "[data-hover]";
  const bigR = big.offsetWidth / 2 || 15, smallR = small.offsetWidth / 2 || 5;
  gsap.set([big, small], { x: -100, y: -100 });
  const move = (e: PointerEvent) => {
    gsap.to(big, { duration: o.bigLag ?? 0.4, x: e.clientX - bigR, y: e.clientY - bigR, overwrite: "auto" });
    gsap.to(small, { duration: o.smallLag ?? 0.1, x: e.clientX - smallR, y: e.clientY - smallR - 2, overwrite: "auto" });
  };
  let on = false;
  const over = (e: PointerEvent) => {
    const hit = !!(e.target as Element | null)?.closest?.(sel);
    if (hit === on) return;
    on = hit;
    gsap.to(big, { duration: 0.3, scale: hit ? o.scale ?? 4 : 1, transformOrigin: "50% 50%" });
    if (badge) gsap.to(badge, { duration: 0.3, opacity: hit ? 1 : 0 });
  };
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerover", over);
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerover", over);
    gsap.killTweensOf([big, small, badge]);
  };
}
