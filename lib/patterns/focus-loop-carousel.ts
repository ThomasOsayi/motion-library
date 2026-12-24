/* Pattern: focus-loop-carousel (see PATTERNS.md). No dependencies.
   An endless row of cards that always centres one: three clones are added at each end, the track slides so
   the active card's centre meets the viewport centre (transform 1.1s cubic-bezier(.22,1,.36,1)), it advances
   every 3.5s and jumps back silently when it runs into the clones. The active card gets .is-active (style it
   larger, brighter, with a details panel below); dragging moves the track and settles on the nearest card;
   clicks on links inside a card still work. `onActive(realIndex, el)` drives a header pill or counter.

   const kill = focusLoopCarousel(viewport, track, { delay: 3500, onActive: (i, el) => {} });
*/

export type FocusLoopOpts = { delay?: number; buffer?: number; onActive?: (i: number, el: HTMLElement) => void; reduced?: boolean };

export function focusLoopCarousel(viewport: HTMLElement, track: HTMLElement, o: FocusLoopOpts = {}) {
  const BUFFER = o.buffer ?? 3, DELAY = o.delay ?? 3500;
  const TRANSITION = "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)";
  const originals = Array.from(track.children) as HTMLElement[];
  const n = originals.length;
  const clone = (el: HTMLElement) => { const c = el.cloneNode(true) as HTMLElement; c.dataset.clone = "1"; c.setAttribute("aria-hidden", "true"); return c; };
  originals.slice(-BUFFER).forEach((el) => track.insertBefore(clone(el), track.firstChild));
  originals.slice(0, BUFFER).forEach((el) => track.appendChild(clone(el)));
  const slides = Array.from(track.children) as HTMLElement[];
  let current = BUFFER, x = 0, timer = 0;
  track.style.willChange = "transform";

  const translate = (i: number, instant = false) => {
    const s = slides[i];
    x = viewport.clientWidth / 2 - (s.offsetLeft + s.offsetWidth / 2);
    track.style.transition = instant || o.reduced ? "none" : TRANSITION;
    track.style.transform = `translate3d(${x}px,0,0)`;
    if (instant) { void track.offsetHeight; track.style.transition = TRANSITION; }
  };
  const setActive = () => {
    slides.forEach((s, k) => s.classList.toggle("is-active", k === current));
    o.onActive?.(((current - BUFFER) % n + n) % n, slides[current]);
  };
  const normalize = () => {
    if (current >= n + BUFFER) { current -= n; translate(current, true); setActive(); }
    else if (current < BUFFER) { current += n; translate(current, true); setActive(); }
  };
  const schedule = () => { clearTimeout(timer); if (!o.reduced) timer = window.setTimeout(() => go(current + 1), DELAY); };
  const go = (i: number) => { current = i; translate(current); setActive(); schedule(); };
  const onEnd = (e: TransitionEvent) => { if (e.target === track && e.propertyName === "transform") normalize(); };
  track.addEventListener("transitionend", onEnd);

  // drag
  let down = false, sx = 0, dx = 0, onLink = false;
  const pd = (e: PointerEvent) => {
    onLink = !!(e.target as HTMLElement).closest("a");
    if (onLink) return;
    down = true; sx = e.clientX; dx = 0; clearTimeout(timer); track.style.transition = "none";
  };
  const pm = (e: PointerEvent) => { if (!down) return; dx = e.clientX - sx; track.style.transform = `translate3d(${x + dx}px,0,0)`; };
  const pu = () => {
    if (!down) return; down = false;
    const step = slides[1].offsetLeft - slides[0].offsetLeft || slides[0].offsetWidth;
    const move = Math.abs(dx) > 40 ? -Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / step)) : 0;
    go(current + move);
  };
  viewport.addEventListener("pointerdown", pd);
  addEventListener("pointermove", pm);
  addEventListener("pointerup", pu);
  const click = (e: MouseEvent) => { const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card]"); if (!card || onLink || Math.abs(dx) > 5) return; const i = slides.indexOf(card); if (i >= 0 && i !== current) go(i); };
  viewport.addEventListener("click", click);
  const resize = () => translate(current, true);
  addEventListener("resize", resize);
  // pause while off screen
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) schedule(); else clearTimeout(timer); });
  io.observe(viewport);

  translate(current, true); setActive();
  return {
    next: () => go(current + 1), prev: () => go(current - 1),
    destroy: () => {
      clearTimeout(timer); io.disconnect();
      track.removeEventListener("transitionend", onEnd);
      viewport.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu);
      viewport.removeEventListener("click", click); removeEventListener("resize", resize);
      slides.forEach((s) => { if (s.dataset.clone) s.remove(); });
      track.style.transform = ""; track.style.transition = "";
    },
  };
}
