/* Pattern: bubble-carousel (see PATTERNS.md). No deps beyond React.
   Speech-bubble quote cards (rounded box with a square tail turned 45 degrees under one corner) in a light
   slide carousel engine that also drives plain card rows. The engine moves a flex track with a CSS transform
   transition (default 500 ms ease, like Swiper), supports a responsive number of slides per view (fractions
   give a peek), loop mode with cloned slides and a silent jump, rewind mode for non-loop rows, autoplay (5 s,
   paused on hover and after interaction), arrows, round bullets and pointer swipe. Reduced motion: no autoplay
   and instant moves.

   <div ref={root}><div data-track>{quotes.map(q => <div data-slide><SpeechBubble bg="#83334a">…</SpeechBubble></div>)}</div></div>
   const c = makeSlideCarousel(root.current!, { perView: (w) => (w < 768 ? 1.15 : 2), gap: 50, loop: true, bullets: dotsEl });
   // later: c.destroy()
*/

import type { CSSProperties, ReactNode } from "react";

/* ---------- speech bubble ---------- */
type BubbleProps = {
  bg: string;
  color?: string;
  radius?: number;
  tail?: number;             // size of the square that forms the tail
  tailAt?: number | string;  // distance of the tail from the left (or right) edge
  side?: "left" | "right";
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function SpeechBubble({ bg, color = "#fff", radius = 20, tail = 30, tailAt = 60, side = "left", className = "", style, children }: BubbleProps) {
  const at = typeof tailAt === "number" ? `${tailAt}px` : tailAt;
  return (
    <div
      className={`speech-bubble ${className}`}
      style={{ position: "relative", background: bg, color, borderRadius: radius, ...style }}
    >
      {children}
      <i
        aria-hidden
        style={{
          position: "absolute", bottom: -tail / 2, [side]: at, width: tail, height: tail, background: bg,
          transform: "rotate(45deg)", borderRadius: 2, pointerEvents: "none",
        }}
      />
    </div>
  );
}

/* ---------- slide carousel engine ---------- */
export type SlideCarouselOpts = {
  perView?: number | ((width: number) => number);
  gap?: number | ((width: number) => number);
  loop?: boolean;
  rewind?: boolean;          // non-loop: wrap from the last page back to the first
  autoplay?: number;         // ms, 0 = off
  speed?: number;            // ms
  easing?: string;
  pauseOnHover?: boolean;
  prev?: HTMLElement | null;
  next?: HTMLElement | null;
  bullets?: HTMLElement | null;   // filled with <button> dots
  bulletClass?: string;
  onChange?: (index: number) => void;
  reduced?: boolean;
};

export function makeSlideCarousel(root: HTMLElement, o: SlideCarouselOpts = {}) {
  const track = root.querySelector<HTMLElement>("[data-track]")!;
  const originals = Array.from(track.querySelectorAll<HTMLElement>("[data-slide]"));
  const n = originals.length;
  const reduced = o.reduced ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
  const speed = reduced ? 0 : o.speed ?? 500;
  const easing = o.easing ?? "ease";
  const loop = !!o.loop;
  const pv = () => (typeof o.perView === "function" ? o.perView(root.clientWidth) : o.perView ?? 1);
  const gp = () => (typeof o.gap === "function" ? o.gap(root.clientWidth) : o.gap ?? 0);

  let clones: HTMLElement[] = [];
  let index = 0;          // logical index (0..n-1 in loop mode, 0..pages-1 otherwise)
  let pos = 0;            // physical slide index including leading clones
  let lead = 0;
  let timer = 0, hovered = false, paused = false, dead = false;
  let w = 0, view = 1, gap = 0;

  const build = () => {
    clones.forEach((c) => c.remove()); clones = [];
    view = pv(); gap = gp();
    lead = loop ? Math.ceil(view) + 1 : 0;
    if (loop) {
      for (let i = 0; i < lead; i++) {
        const head = originals[(n - 1 - i + n * 10) % n].cloneNode(true) as HTMLElement;
        const tail = originals[i % n].cloneNode(true) as HTMLElement;
        [head, tail].forEach((c) => { c.setAttribute("aria-hidden", "true"); c.dataset.clone = "1"; c.querySelectorAll("a,button").forEach((a) => a.setAttribute("tabindex", "-1")); });
        track.insertBefore(head, track.firstChild); track.appendChild(tail); clones.push(head, tail);
      }
    }
    w = (root.clientWidth - gap * (view - 1)) / view;   // Swiper's slide size formula
    track.style.display = "flex";
    track.style.gap = `${gap}px`;
    track.querySelectorAll<HTMLElement>("[data-slide]").forEach((s) => { s.style.flex = `0 0 ${w}px`; s.style.width = `${w}px`; });
  };
  const pages = () => (loop ? n : Math.max(1, n - Math.floor(view) + 1));
  const place = (animate: boolean) => {
    track.style.transition = animate && speed ? `transform ${speed}ms ${easing}` : "none";
    track.style.transform = `translate3d(${-pos * (w + gap)}px,0,0)`;
  };
  const dots: HTMLButtonElement[] = [];
  const drawDots = () => {
    if (!o.bullets) return;
    o.bullets.innerHTML = ""; dots.length = 0;
    for (let i = 0; i < pages(); i++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = o.bulletClass ?? "sc-dot"; b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => { go(i); hold(); });
      o.bullets.appendChild(b); dots.push(b);
    }
  };
  const mark = () => {
    dots.forEach((d, i) => { d.classList.toggle("is-active", i === index); d.setAttribute("aria-current", i === index ? "true" : "false"); });
    if (!loop && o.prev && o.next && !o.rewind) { o.prev.toggleAttribute("disabled", index === 0); o.next.toggleAttribute("disabled", index === pages() - 1); }
    o.onChange?.(index);
  };
  const go = (i: number, animate = true) => {
    if (loop) {
      const target = lead + i;
      pos = target; index = ((i % n) + n) % n;
    } else {
      const P = pages();
      if (o.rewind) i = ((i % P) + P) % P; else i = Math.max(0, Math.min(P - 1, i));
      index = i; pos = i;
    }
    place(animate); mark();
  };
  const onEnd = (e: TransitionEvent) => {
    if (e.target !== track || !loop) return;
    if (pos >= lead + n || pos < lead) { pos = lead + index; place(false); }
  };
  track.addEventListener("transitionend", onEnd);

  const tick = () => { if (!hovered && !paused && !document.hidden) go(loop ? pos - lead + 1 : index + 1); };
  const start = () => { stop(); if (o.autoplay && !reduced) timer = window.setInterval(tick, o.autoplay); };
  const stop = () => { clearInterval(timer); timer = 0; };
  const hold = () => { paused = true; stop(); };   // pause on interaction, like Swiper's pauseOnInteraction

  const onPrev = () => { go(loop ? pos - lead - 1 : index - 1); hold(); };
  const onNext = () => { go(loop ? pos - lead + 1 : index + 1); hold(); };
  o.prev?.addEventListener("click", onPrev);
  o.next?.addEventListener("click", onNext);
  const enter = () => { if (o.pauseOnHover !== false) hovered = true; };
  const leave = () => { hovered = false; };
  root.addEventListener("pointerenter", enter);
  root.addEventListener("pointerleave", leave);

  // swipe
  let sx = 0, sy = 0, dx = 0, drag = false, axis = "";
  const down = (e: PointerEvent) => { if (e.pointerType === "mouse" && e.button !== 0) return; drag = true; axis = ""; sx = e.clientX; sy = e.clientY; dx = 0; };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    dx = e.clientX - sx; const dy = e.clientY - sy;
    if (!axis && Math.abs(dx) + Math.abs(dy) > 6) axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
    if (axis === "x") { track.style.transition = "none"; track.style.transform = `translate3d(${-pos * (w + gap) + dx}px,0,0)`; }
  };
  const up = () => {
    if (!drag) return; drag = false;
    if (axis === "x" && Math.abs(dx) > Math.min(80, w * 0.2)) { dx < 0 ? onNext() : onPrev(); }
    else if (axis === "x") place(true);
  };
  const noClick = (e: MouseEvent) => { if (axis === "x" && Math.abs(dx) > 6) { e.preventDefault(); e.stopPropagation(); } };
  track.style.touchAction = "pan-y";
  track.addEventListener("pointerdown", down);
  addEventListener("pointermove", move);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
  track.addEventListener("click", noClick, true);
  const noDrag = (e: DragEvent) => e.preventDefault();
  track.addEventListener("dragstart", noDrag);

  const layout = () => { if (dead) return; const keep = index; build(); drawDots(); go(Math.min(keep, pages() - 1), false); };
  const ro = new ResizeObserver(() => { const v = pv(); if (Math.abs(root.clientWidth - lastW) > 1 || v !== view) { lastW = root.clientWidth; layout(); } });
  let lastW = root.clientWidth;
  layout();
  ro.observe(root);
  start();

  return {
    go: (i: number) => { go(i); hold(); },
    get index() { return index; },
    destroy() {
      dead = true; stop(); ro.disconnect();
      clones.forEach((c) => c.remove());
      track.removeEventListener("transitionend", onEnd);
      o.prev?.removeEventListener("click", onPrev); o.next?.removeEventListener("click", onNext);
      root.removeEventListener("pointerenter", enter); root.removeEventListener("pointerleave", leave);
      track.removeEventListener("pointerdown", down); removeEventListener("pointermove", move);
      removeEventListener("pointerup", up); removeEventListener("pointercancel", up);
      track.removeEventListener("click", noClick, true);
      track.removeEventListener("dragstart", noDrag);
      if (o.bullets) o.bullets.innerHTML = "";
      track.style.transform = ""; track.style.transition = "";
    },
  };
}
