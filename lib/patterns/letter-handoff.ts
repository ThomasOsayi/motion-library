import gsap from "gsap";

/**
 * Letter handoff category carousel (after ottografie.nl).
 *
 * A fixed, full-screen stack of categories with no native scroll. Each category is a giant centred title (split
 * into chars inside an overflow-hidden title) with a scatter grid of cards behind it.
 * - A virtual scroll value accumulates wheel deltaY / wheelDivisor, drag delta * dragFactor and arrow / space keys,
 *   is clamped to [0, E] (E = the active grid's height) and lerped (0.1 per frame); the grid items translate y = -value.
 * - Over the last screen of the grid a progress p (0..1) drops every char but the first (power3.inOut, stagger .02),
 *   slides the first char to the screen centre (delay .08) and drops the count. `onProgress` reports 0..100.
 * - At the end it slides to the next category: the old letter exits up, visible cards fly off the top, the new first
 *   letter rises at the centre, then after 1 s glides back to its place while the other chars rise (stagger -.02)
 *   and new cards fly in from below. Wraps around.
 * - `enterSlider` / `leaveSlider` give a browse state: cards shrink to random 0.7..0.9, the heading hands off to
 *   its first letter; `slide(dir)` then moves between categories with only the letter showing.
 */

export type HandoffCategory = {
  /** split title chars; chars[0] is the letter that hands off */
  chars: HTMLElement[];
  /** element that drops with the heading (the count) */
  count?: HTMLElement | null;
  /** the cards grid: its clientHeight is the scroll length */
  list: HTMLElement;
  /** grid items (moved by the scroll); each item's firstElementChild flies and scales */
  items: HTMLElement[];
};

export type LetterHandoffOptions = {
  /** element that receives wheel / touch / mouse drag */
  root: HTMLElement;
  categories: HandoffCategory[];
  start?: number;
  wheelDivisor?: number;
  dragFactor?: number;
  keyStep?: number;
  lerp?: number;
  /** keep the heading hidden until intro() runs */
  hidden?: boolean;
  /** true when only the first letter is shown (phones): the browse state then only drops the count */
  letterOnly?: () => boolean;
  /** extra condition that pauses the carousel (an overlay is open) */
  blocked?: () => boolean;
  onIndex?: (index: number, dir: 1 | -1) => void;
  onNext?: (inNextZone: boolean) => void;
  onProgress?: (pct: number) => void;
  onScrolling?: (scrolling: boolean) => void;
};

export function letterHandoff(o: LetterHandoffOptions) {
  const cats = o.categories;
  const wheelDiv = o.wheelDivisor ?? 2;
  const drag = o.dragFactor ?? 2.5;
  const keyStep = o.keyStep ?? 500;
  const lerp = o.lerp ?? 0.1;
  let idx = o.start ?? 0;
  let G = 0, j = 0, E = 1, de = 0;
  let sliding = false, introing = !!o.hidden, slider = false, nextZone = false, scrolling = false;
  let pct = -1;
  let N: gsap.core.Timeline | null = null, Z: gsap.core.Timeline | null = null, X: gsap.core.Timeline | null = null, B: gsap.core.Timeline | null = null;
  let leaveCall: gsap.core.Tween | null = null;
  const calls: gsap.core.Tween[] = [];
  const H = () => innerHeight;
  const first = (it: HTMLElement) => it.firstElementChild as HTMLElement;
  const centreX = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const cur = Number(gsap.getProperty(el, "x")) || 0;
    return innerWidth / 2 - (r.left - cur + r.width / 2);
  };

  const measure = () => { E = cats[idx].list.clientHeight; de = E - H(); };

  const build = () => {
    [N, Z, X, B].forEach((t) => t?.kill());
    const c = cats[idx];
    N = gsap.timeline({ paused: true }).fromTo(c.items, { y: 0 }, { y: -E, ease: "none" }, 0);
    Z = gsap.timeline({ paused: true }).fromTo(c.chars.slice(1), { yPercent: 0 }, { yPercent: 100, ease: "power3.inOut", stagger: 0.02 });
    X = gsap.timeline({ paused: true }).fromTo(c.chars[0], { x: 0 }, { x: centreX(c.chars[0]), ease: "power3.inOut", delay: 0.08 });
    B = gsap.timeline({ paused: true });
    B.fromTo(c.count ?? {}, { yPercent: 0 }, { yPercent: 100, ease: "power3.inOut" });
    if (slider) { B.progress(1); X.progress(1); Z.progress(1); }
  };

  /** park every inactive category: chars down, first letter at the centre, grid hidden */
  const reset = () => {
    cats.forEach((c, i) => {
      if (i === idx) return;
      gsap.set(c.chars, { x: 0, yPercent: 100 });
      gsap.set(c.chars[0], { x: centreX(c.chars[0]) });
      if (c.count) gsap.set(c.count, { yPercent: 100 });
      gsap.set(c.list, { autoAlpha: 0 });
    });
    cats.forEach((c) => { gsap.set(c.items, { y: 0 }); c.items.forEach((it) => gsap.set(first(it), { y: 0 })); });
    gsap.set(cats[idx].list, { autoAlpha: 1 });
  };

  const setPct = (p: number) => {
    const v = Math.round(p * 100);
    if (v !== pct) { pct = v; o.onProgress?.(v); }
  };
  const setNext = (v: boolean) => { if (v !== nextZone) { nextZone = v; o.onNext?.(v); } };

  const visible = (el: HTMLElement) => { const r = el.getBoundingClientRect(); return r.bottom >= 0 && r.top <= H() ? r : null; };

  const slide = (dir: 1 | -1) => {
    if (sliding || introing) return;
    sliding = true;
    const cur = cats[idx];
    gsap.to(cur.chars[0], { yPercent: dir > 0 ? -100 : 100, ease: "power3.inOut", duration: 1 });
    cur.items.forEach((it) => {
      const r = visible(first(it));
      if (r) gsap.to(first(it), { y: dir > 0 ? -r.bottom : H() - r.top, ease: "power3.inOut", duration: 1 });
    });
    idx = (idx + dir + cats.length) % cats.length;
    o.onIndex?.(idx, dir);
    const nx = cats[idx];
    gsap.fromTo(nx.chars[0], { yPercent: dir > 0 ? 100 : -100 }, { yPercent: 0, ease: "power3.inOut", duration: 1 });
    if (!slider) {
      gsap.to(nx.chars[0], { x: 0, ease: "power3.inOut", duration: 1, delay: 1 });
      gsap.to(nx.chars, { yPercent: 0, stagger: -0.02, ease: "power3.inOut", duration: 1, delay: 1 });
      if (nx.count) gsap.fromTo(nx.count, { yPercent: dir > 0 ? 100 : -100 }, { yPercent: 0, ease: "power3.inOut", duration: 1, delay: 1 });
    }
    nx.items.forEach((it) => {
      const r = visible(first(it));
      if (r) gsap.fromTo(first(it), { y: dir > 0 ? H() - r.top : -r.bottom }, { y: 0, ease: "power3.inOut", duration: 1 });
    });
    gsap.set(nx.list, { autoAlpha: 1 });
    calls.push(gsap.delayedCall(slider ? 1 : 2, () => {
      measure(); build(); reset();
      sliding = false; G = 0; j = 0;
    }));
  };

  const tick = () => {
    if (introing || sliding || o.blocked?.()) return;
    const s = Math.abs(G - j) > 0.5;
    if (s !== scrolling) { scrolling = s; o.onScrolling?.(s); }
    G = Math.min(Math.max(G, 0), E);
    j += (G - j) * lerp;
    N?.progress(Math.min(Math.max(j / E, 0), 1));
    let p = 0;
    if (j >= de) { p = Math.min(1, (j - de) / H()); setPct(p); setNext(true); }
    else setNext(false);
    if (!slider) {
      B?.progress(p); X?.progress(p); Z?.progress(p);
      if (Math.round(j) === Math.round(E)) { setPct(1); slide(1); setNext(false); }
    }
  };

  const onWheel = (e: WheelEvent) => { if (introing || sliding || slider) return; G += e.deltaY / wheelDiv; };
  let dragging = false, y0 = 0;
  const pointY = (e: MouseEvent | TouchEvent) => ("touches" in e ? e.touches[0]?.clientY ?? 0 : e.clientY);
  const onDown = (e: MouseEvent | TouchEvent) => { y0 = pointY(e); dragging = true; };
  const onMove = (e: MouseEvent | TouchEvent) => {
    if (!dragging) return;
    const y = pointY(e);
    G -= (y - y0) * drag;
    y0 = y;
  };
  const onUp = () => { dragging = false; };
  const onKey = (e: KeyboardEvent) => {
    if (o.blocked?.()) return;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") G += e.key === "ArrowUp" ? -keyStep : keyStep;
    if (e.key === " ") { e.preventDefault(); G += (innerWidth / 1440) * (e.shiftKey ? -keyStep : keyStep); }
  };
  const onResize = () => { if (sliding) return; measure(); reset(); build(); };

  const R = o.root;
  R.addEventListener("wheel", onWheel, { passive: true });
  R.addEventListener("touchstart", onDown, { passive: true });
  R.addEventListener("touchmove", onMove, { passive: true });
  R.addEventListener("touchend", onUp);
  R.addEventListener("mousedown", onDown);
  R.addEventListener("mousemove", onMove);
  R.addEventListener("mouseup", onUp);
  R.addEventListener("mouseleave", onUp);
  addEventListener("keydown", onKey);
  addEventListener("resize", onResize);
  gsap.ticker.add(tick);

  measure(); reset(); build();
  if (o.hidden) {
    gsap.set(cats[idx].chars, { yPercent: 100 });
    if (cats[idx].count) gsap.set(cats[idx].count!, { yPercent: 0 });
  }

  const leaveSlider = (): void => {
    if (!slider) return;
    if (sliding) { calls.push(gsap.delayedCall(0.5, leaveSlider)); return; }
    cats[idx].items.forEach((it) => gsap.to(first(it), { scale: 1 }));
    leaveCall = gsap.delayedCall(1, () => { slider = false; B?.paused(true); X?.paused(true); Z?.paused(true); });
    B?.duration(1).reverse();
    if (o.letterOnly?.()) return;
    X?.duration(1).reverse();
    Z?.duration(1).reverse();
  };

  return {
    index: () => idx,
    isSliding: () => sliding,
    isSlider: () => slider,
    /** heading chars rise (stagger .04) and the first 4 cards rise from yPercent 200 (stagger .08) */
    intro(instant = false) {
      const c = cats[idx];
      if (instant) { gsap.set(c.chars, { yPercent: 0 }); introing = false; return; }
      introing = true;
      gsap.fromTo(c.chars, { yPercent: 100 }, { yPercent: 0, duration: 1, stagger: 0.04, ease: "power3.inOut" });
      gsap.fromTo(c.items.slice(0, 4), { yPercent: 200 }, { yPercent: 0, duration: 1, stagger: 0.08, ease: "power3.out", onComplete: () => { introing = false; } });
    },
    slide,
    /** jump the virtual scroll to the end (slides on its own) */
    jumpNext() { G = E; },
    enterSlider() {
      if (sliding) return;
      slider = true;
      leaveCall?.kill();
      cats[idx].items.forEach((it) => {
        const r = it.getBoundingClientRect();
        const ox = r.left + r.width / 2 < innerWidth / 2 ? "left" : "right";
        const oy = r.top + r.height / 2 < H() / 2 ? "top" : "bottom";
        gsap.to(first(it), { scale: +(Math.random() * 0.2 + 0.7).toFixed(2), transformOrigin: `${ox} ${oy}` });
      });
      B?.duration(1).play();
      if (o.letterOnly?.()) return;
      X?.duration(1).play();
      Z?.duration(1).play();
    },
    leaveSlider,
    destroy() {
      gsap.ticker.remove(tick);
      [N, Z, X, B, leaveCall].forEach((t) => t?.kill());
      calls.forEach((c) => c.kill());
      R.removeEventListener("wheel", onWheel);
      R.removeEventListener("touchstart", onDown);
      R.removeEventListener("touchmove", onMove);
      R.removeEventListener("touchend", onUp);
      R.removeEventListener("mousedown", onDown);
      R.removeEventListener("mousemove", onMove);
      R.removeEventListener("mouseup", onUp);
      R.removeEventListener("mouseleave", onUp);
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    },
  };
}
