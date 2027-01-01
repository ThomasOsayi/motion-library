/* Pattern: loop-drag-slider (see PATTERNS.md). Needs gsap.
   A centred, endless card row you can throw: every slide keeps its place in a flex row but is drawn at
   its position plus one shared offset, wrapped around the row's total width, so there is no end and no
   visible jump. The active slide is the one centred in the viewport; it gets .is-active and onChange fires.
   Dragging (mouse or touch, horizontal only, vertical swipes still scroll the page) moves the row 1:1 and on
   release projects the throw (velocity x .35s) and settles on the nearest slide (.725s cubic-bezier(.625,.05,0,1)).
   Clicking a slide centres it; prev / next buttons and an autoplay (every `autoplay` seconds while the row
   is on screen, paused while the pointer is over it) use the same tween. If the row is too short for the
   viewport the slides are cloned once. A cursor bubble helper is included: a 3.75em frosted circle that
   follows the mouse (quickTo .15s) and pops in over the row (scale 0 -> 1, .4s back.out(1.7)), hiding over
   links and buttons inside it.

   const s = loopDragSlider(viewport, { start: 2, autoplay: 4, onChange: (el, i) => {} });
   s.next(); s.prev(); s.toIndex(3); s.kill();
   const killBubble = grabBubble(bubbleEl, [viewport]);
*/

import gsap from "gsap";

function bezier(x1: number, y1: number, x2: number, y2: number) {
  return (t: number) => {
    let lo = 0, hi = 1, u = t;
    for (let i = 0; i < 24; i++) {
      u = (lo + hi) / 2;
      const x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
      if (x < t) lo = u; else hi = u;
    }
    return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
  };
}
export const osmoEase = bezier(0.625, 0.05, 0, 1);

export type LoopDragOpts = {
  start?: number;
  autoplay?: number;
  duration?: number;
  reduced?: boolean;
  onChange?: (el: HTMLElement, i: number) => void;
};

export function loopDragSlider(viewport: HTMLElement, o: LoopDragOpts = {}) {
  const track = viewport.firstElementChild as HTMLElement;
  let slides = Array.from(track.children) as HTMLElement[];
  const realN = slides.length;
  const DUR = o.duration ?? 0.725;
  const state = { s: 0 };
  let lefts: number[] = [], widths: number[] = [], T = 0, vw = 0, active = -1;

  const measure = () => {
    slides.forEach((el) => gsap.set(el, { x: 0 }));
    lefts = slides.map((el) => el.offsetLeft);
    widths = slides.map((el) => el.offsetWidth);
    T = widths.reduce((a, b) => a + b, 0);
    vw = viewport.clientWidth;
  };
  measure();
  if (T < vw + 2 * Math.max(...widths)) {
    slides.slice(0, realN).forEach((el) => {
      const c = el.cloneNode(true) as HTMLElement; c.setAttribute("aria-hidden", "true"); c.dataset.clone = "1";
      // clones get their own ids (svg masks, gradients) so url(#id) references stay inside the clone
      c.querySelectorAll("[id]").forEach((n) => {
        const old = n.id, nid = `${old}-c`; n.id = nid;
        c.querySelectorAll("*").forEach((m) => Array.from(m.attributes).forEach((a) => { if (a.value.includes(`#${old})`)) m.setAttribute(a.name, a.value.replace(`#${old})`, `#${nid})`)); }));
      });
      c.querySelectorAll("a,button").forEach((n) => n.setAttribute("tabindex", "-1"));
      track.appendChild(c);
    });
    slides = Array.from(track.children) as HTMLElement[];
    measure();
  }
  const wrap = (v: number, min: number) => { const r = ((v - min) % T + T) % T; return r + min; };
  const centreFor = (i: number) => vw / 2 - (lefts[i] + widths[i] / 2);
  const render = () => {
    const min = vw / 2 - T / 2 - widths[0] / 2;
    slides.forEach((el, i) => {
      const X = wrap(lefts[i] + state.s, min);
      gsap.set(el, { x: X - lefts[i] });
    });
    // active = slide whose centre is nearest the viewport centre
    let best = 0, bd = Infinity;
    slides.forEach((el, i) => {
      const X = wrap(lefts[i] + state.s, min) + widths[i] / 2;
      const dd = Math.abs(X - vw / 2);
      if (dd < bd) { bd = dd; best = i; }
    });
    if (best !== active) {
      slides[active]?.classList.remove("is-active");
      active = best; slides[best].classList.add("is-active");
      o.onChange?.(slides[best], best % realN);
    }
  };
  /** the offset that centres slide i, picked nearest to `from` */
  const targetFor = (i: number, from = state.s) => {
    const base = centreFor(i);
    const k = Math.round((from - base) / T);
    return base + k * T;
  };
  let tw: gsap.core.Tween | null = null;
  const toIndex = (i: number, d = DUR) => {
    tw?.kill();
    const n = slides.length; i = ((i % n) + n) % n;
    tw = gsap.to(state, { s: targetFor(i), duration: o.reduced ? 0 : d, ease: osmoEase, onUpdate: render });
  };
  state.s = centreFor(Math.min(o.start ?? 0, slides.length - 1));
  render();

  // drag
  let down = false, startX = 0, startY = 0, lastX = 0, lastT = 0, vel = 0, moved = false, axis: "x" | "y" | null = null;
  const onDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    down = true; moved = false; axis = null; startX = lastX = e.clientX; startY = e.clientY; lastT = performance.now(); vel = 0;
    tw?.kill(); stopAuto();
  };
  const onMove = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - lastX;
    if (!axis) {
      const ax = Math.abs(e.clientX - startX), ay = Math.abs(e.clientY - startY);
      if (ax < 4 && ay < 4) return;
      axis = ax > ay ? "x" : "y";
      if (axis === "x") { try { viewport.setPointerCapture(e.pointerId); } catch { /* */ } viewport.dataset.dragging = "1"; }
    }
    if (axis !== "x") return;
    moved = true;
    const now = performance.now(); const dt = Math.max(1, now - lastT);
    vel = 0.8 * (dx / dt) + 0.2 * vel; lastT = now; lastX = e.clientX;
    state.s += dx; render();
  };
  const onUp = () => {
    if (!down) return;
    down = false; delete viewport.dataset.dragging;
    if (!moved) return;
    const proj = state.s + vel * 350;
    let best = 0, bd = Infinity;
    slides.forEach((_, i) => { const t = targetFor(i, proj); const dd = Math.abs(t - proj); if (dd < bd) { bd = dd; best = i; } });
    tw?.kill();
    tw = gsap.to(state, { s: targetFor(best, proj), duration: DUR, ease: osmoEase, onUpdate: render });
  };
  const onClick = (e: MouseEvent) => {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
    const sl = (e.target as HTMLElement).closest<HTMLElement>("[data-lds-slide]");
    if (!sl || (e.target as HTMLElement).closest("a,button")) return;
    const i = slides.indexOf(sl);
    if (i >= 0) toIndex(i);
  };
  viewport.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  viewport.addEventListener("click", onClick, true);
  slides.forEach((s) => s.setAttribute("data-lds-slide", ""));

  // autoplay while on screen, paused under the pointer
  let auto: gsap.core.Tween | null = null, visible = false, hovered = false;
  const startAuto = () => {
    if (!o.autoplay || o.reduced || auto || !visible || hovered) return;
    const rep = () => { toIndex(active + 1); auto = gsap.delayedCall(o.autoplay!, rep); };
    auto = gsap.delayedCall(o.autoplay, rep);
  };
  function stopAuto() { auto?.kill(); auto = null; }
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) startAuto(); else stopAuto(); });
  io.observe(viewport);
  const enter = () => { hovered = true; stopAuto(); };
  const leave = () => { hovered = false; startAuto(); };
  viewport.addEventListener("mouseenter", enter);
  viewport.addEventListener("mouseleave", leave);
  const onResize = () => { const a = active; measure(); state.s = targetFor(a); render(); };
  window.addEventListener("resize", onResize);

  return {
    next: () => toIndex(active + 1),
    prev: () => toIndex(active - 1),
    toIndex: (i: number) => toIndex(i),
    kill: () => {
      tw?.kill(); stopAuto(); io.disconnect();
      viewport.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("click", onClick, true);
      viewport.removeEventListener("mouseenter", enter);
      viewport.removeEventListener("mouseleave", leave);
      window.removeEventListener("resize", onResize);
      track.querySelectorAll("[data-clone]").forEach((c) => c.remove());
    },
  };
}

/** frosted bubble that follows the mouse and pops in over the given areas */
export function grabBubble(cursor: HTMLElement, areas: HTMLElement[]) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const bg = cursor.firstElementChild as HTMLElement;
  let mx = 0, my = 0, shown = false;
  gsap.set(cursor, { opacity: 1, x: 0, y: 0 });
  gsap.set(bg, { scale: 0 });
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power2.out" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power2.out" });
  const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; xTo(mx); yTo(my); };
  const show = () => { if (shown) return; shown = true; gsap.set(cursor, { x: mx, y: my }); gsap.to(bg, { scale: 1, duration: 0.4, ease: "back.out(1.7)", overwrite: true }); };
  const hide = () => { if (!shown) return; shown = false; gsap.to(bg, { scale: 0, duration: 0.25, ease: "power2.in", overwrite: true }); };
  const offs: (() => void)[] = [];
  window.addEventListener("mousemove", move);
  areas.forEach((a) => {
    a.addEventListener("mouseenter", show); a.addEventListener("mouseleave", hide);
    const over = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a,button")) hide(); else show(); };
    a.addEventListener("mouseover", over);
    offs.push(() => { a.removeEventListener("mouseenter", show); a.removeEventListener("mouseleave", hide); a.removeEventListener("mouseover", over); });
  });
  return () => { window.removeEventListener("mousemove", move); offs.forEach((f) => f()); };
}
