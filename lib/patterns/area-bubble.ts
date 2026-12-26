/* Pattern: area-bubble (see PATTERNS.md). Needs gsap.
   A round "learn more" bubble that replaces the idea of a button: it lives in a positioned area (often a
   sticky full-screen stage), follows the pointer every frame with a short eased lag (.3s power2.out) and
   pops from scale 0 to 1 (CSS transition on the .is-on class) only while the pointer is over a target
   inside the area (a headline, a portrait). Clicking the area while the bubble shows fires onClick.
   Fine pointers at or above minWidth only; on touch, show a static bubble in the flow instead.

   <section class="stage" style="position:relative">
     <div class="target">...</div>
     <div class="bubble" style="position:absolute;top:-75px;left:-75px;pointer-events:none">
       <div class="bubble-in" style="transform:scale(0);transition:transform .3s ease-in-out">Learn more</div></div>
   </section>
   .stage.is-on .bubble-in { transform: scale(1) }
   const kill = areaBubble(stage, target, bubble, { onClick: openModal }); */

import gsap from "gsap";

export type AreaBubbleOpts = {
  /** element whose mousemove keeps the coordinates fresh (default: the area) */ tracker?: HTMLElement;
  duration?: number; ease?: string;
  /** class put on the area while the bubble shows, default is-on */ className?: string;
  minWidth?: number;
  onClick?: () => void;
};

export function areaBubble(area: HTMLElement, target: HTMLElement, bubble: HTMLElement, o: AreaBubbleOpts = {}) {
  if (typeof window === "undefined" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const cls = o.className ?? "is-on", minW = o.minWidth ?? 1024, tracker = o.tracker ?? area;
  let x = 0, y = 0, on = false, tick: (() => void) | null = null;
  const pos = (e: MouseEvent) => { const r = area.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top; };
  const start = () => { if (tick) return; tick = () => gsap.to(bubble, { x, y, duration: o.duration ?? 0.3, ease: o.ease ?? "power2.out", overwrite: true }); gsap.ticker.add(tick); };
  const stop = () => { if (tick) gsap.ticker.remove(tick); tick = null; };
  const move = (e: MouseEvent) => { if (innerWidth >= minW) pos(e); };
  const enter = (e: MouseEvent) => {
    if (innerWidth < minW) return;
    pos(e); gsap.set(bubble, { x, y }); on = true; area.classList.add(cls); start();
  };
  const leave = () => { on = false; area.classList.remove(cls); stop(); };
  const click = () => { if (on && innerWidth >= minW) o.onClick?.(); };
  tracker.addEventListener("mousemove", move, { passive: true });
  target.addEventListener("mouseenter", enter);
  target.addEventListener("mouseleave", leave);
  area.addEventListener("click", click);
  return () => {
    stop();
    tracker.removeEventListener("mousemove", move);
    target.removeEventListener("mouseenter", enter);
    target.removeEventListener("mouseleave", leave);
    area.removeEventListener("click", click);
    area.classList.remove(cls);
  };
}
