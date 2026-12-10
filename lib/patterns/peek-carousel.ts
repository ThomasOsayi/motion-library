/* Pattern: peek-carousel (see PATTERNS.md). No dependencies.
   Centred, endless card carousel: the active card sits in the middle with the neighbours peeking in at both
   edges (desktop cards ~67vw at 16:9; phones ~1.2 cards per view at 5:4). Autoplays every 5s with a slow 1s
   glide, can be dragged or flicked with mouse or touch (vertical page scroll still works on touch, the grab
   cursor shows on fine pointers), and has clickable bullets. The set is cloned once on each side so the loop
   never shows a seam; after each glide the track jumps back into the middle copy without a transition.
   Every copy of the active card gets `is-active`, so CSS can fade its tags and button in.

   const c = peekCarousel(viewport, track, { pagination: dotsEl, autoplay: 5000, speed: 1000 });
   c.go(2); c.next(); c.kill();
   Markup: <div class="viewport" style="overflow:hidden"><div class="track" style="display:flex;gap:20px">...cards</div></div>
   Card widths come from CSS (e.g. width:67vw; aspect-ratio:16/9 and width:calc((100vw - 32px)/1.2) on phones). */

export type PeekCarouselOpts = {
  autoplay?: number | false; // ms between slides (5000)
  speed?: number; // glide ms (1000)
  ease?: string; // CSS timing function ("ease", like Swiper)
  threshold?: number; // px before a drag counts (10)
  start?: number; // starting card (0)
  pagination?: HTMLElement | null; // bullets are created inside it
  bulletClass?: string; // ("dot")
  stopOnInteraction?: boolean; // autoplay stops for good after a drag or a bullet click (true)
  reduced?: boolean; // no autoplay, instant moves
  onIndex?: (i: number) => void;
};

export function peekCarousel(viewport: HTMLElement, track: HTMLElement, o: PeekCarouselOpts = {}) {
  const originals = [...track.children] as HTMLElement[];
  const n = originals.length;
  if (!n) return { go: () => {}, next: () => {}, prev: () => {}, kill: () => {} };
  const speed = o.reduced ? 0 : o.speed ?? 1000;
  const ease = o.ease ?? "ease";
  const thr = o.threshold ?? 10;
  const auto = o.reduced ? false : o.autoplay ?? 5000;
  const stopOnInt = o.stopOnInteraction ?? true;

  const mk = (el: HTMLElement) => { const c = el.cloneNode(true) as HTMLElement; c.setAttribute("aria-hidden", "true"); c.dataset.clone = ""; c.querySelectorAll("a,button").forEach((x) => x.setAttribute("tabindex", "-1")); return c; };
  const before = originals.map(mk), after = originals.map(mk);
  track.prepend(...before);
  track.append(...after);
  const all = [...track.children] as HTMLElement[];
  track.style.position = "relative";
  track.style.willChange = "transform";

  let pos = n + ((o.start ?? 0) % n), x = 0, timer = 0, settle = 0, autoOn = !!auto;
  const real = () => ((pos % n) + n) % n;
  const xFor = (k: number) => viewport.clientWidth / 2 - (all[k].offsetLeft + all[k].offsetWidth / 2);
  const setX = (v: number, ms: number) => {
    x = v;
    track.style.transition = ms ? `transform ${ms}ms ${ease}` : "none";
    track.style.transform = `translate3d(${v.toFixed(2)}px,0,0)`;
  };
  const currentX = () => { const m = new DOMMatrixReadOnly(getComputedStyle(track).transform); return m.m41; };

  // bullets
  const dots: HTMLButtonElement[] = [];
  if (o.pagination) {
    for (let i = 0; i < n; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.className = o.bulletClass ?? "dot"; b.setAttribute("aria-label", `Go to slide ${i + 1}`);
      b.addEventListener("click", () => { interacted(); go(n + i); });
      o.pagination.appendChild(b); dots.push(b);
    }
  }
  const mark = () => {
    const r = real();
    all.forEach((el, k) => el.classList.toggle("is-active", k % n === r));
    dots.forEach((d, i) => { d.classList.toggle("is-active", i === r); d.setAttribute("aria-current", String(i === r)); });
    o.onIndex?.(r);
  };
  const normalise = () => {
    if (pos < n) pos += n; else if (pos >= 2 * n) pos -= n; else return;
    setX(xFor(pos), 0);
  };
  const arm = () => { clearTimeout(timer); if (autoOn && auto) timer = window.setTimeout(() => go(pos + 1), auto); };
  function go(k: number) {
    clearTimeout(settle);
    const delta = k - pos;
    normaliseFromLive(); // may move pos to the middle copy; keep the step relative
    pos = Math.max(0, Math.min(all.length - 1, pos + delta));
    setX(xFor(pos), speed);
    mark();
    settle = window.setTimeout(() => { normalise(); arm(); }, speed + 20);
    if (!speed) { normalise(); arm(); }
  }
  // if a glide is still running, freeze it where it is before starting another move
  function normaliseFromLive() {
    const live = currentX();
    if (Math.abs(live - x) > 0.5) setX(live, 0);
    if (pos < n || pos >= 2 * n) {
      const shift = pos < n ? n : -n;
      const before = xFor(pos);
      pos += shift;
      setX(x + (xFor(pos) - before), 0);
    }
  }
  const interacted = () => { if (stopOnInt) { autoOn = false; clearTimeout(timer); } };

  // drag / flick
  let down = false, sx = 0, sy = 0, bx = 0, t0 = 0, axis: "x" | "y" | null = null, moved = 0, pid = -1;
  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    down = true; axis = e.pointerType === "mouse" ? "x" : null; moved = 0; pid = e.pointerId;
    clearTimeout(settle); clearTimeout(timer);
    normaliseFromLive();
    sx = e.clientX; sy = e.clientY; bx = x; t0 = performance.now();
    viewport.classList.add("is-grabbing");
  };
  const onMove = (e: PointerEvent) => {
    if (!down || e.pointerId !== pid) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!axis) { if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return; axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; if (axis === "y") { end(false); return; } }
    if (axis !== "x") return;
    if (Math.abs(dx) > thr) { moved = dx; if (e.pointerType === "mouse") e.preventDefault(); try { viewport.setPointerCapture(pid); } catch { /* ignore */ } }
    setX(bx + dx, 0);
  };
  const end = (commit = true) => {
    if (!down) return;
    down = false; viewport.classList.remove("is-grabbing");
    try { viewport.releasePointerCapture(pid); } catch { /* ignore */ }
    if (!commit || Math.abs(moved) <= thr) { go(pos); return; }
    interacted();
    const quick = performance.now() - t0 < 300;
    if (quick) { go(pos + (moved < 0 ? 1 : -1)); return; }
    // nearest card to the centre
    let best = pos, bd = Infinity;
    for (let k = 0; k < all.length; k++) { const d = Math.abs(xFor(k) - x); if (d < bd) { bd = d; best = k; } }
    if (best === pos) best = pos + (moved < 0 ? 1 : -1) * (Math.abs(moved) > all[pos].offsetWidth / 2 ? 1 : 0);
    go(best);
  };
  const onUp = () => end(true);
  const onClick = (e: MouseEvent) => { if (Math.abs(moved) > thr) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
  const onResize = () => setX(xFor(pos), 0);
  const onVis = () => { if (document.hidden) clearTimeout(timer); else arm(); };

  viewport.addEventListener("pointerdown", onDown);
  addEventListener("pointermove", onMove, { passive: false });
  addEventListener("pointerup", onUp);
  addEventListener("pointercancel", onUp);
  viewport.addEventListener("click", onClick, true);
  viewport.addEventListener("dragstart", (e) => e.preventDefault());
  addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVis);

  setX(xFor(pos), 0);
  mark();
  arm();
  // fonts and images can change card widths after first paint
  const ro = new ResizeObserver(onResize); ro.observe(viewport);

  return {
    go: (i: number) => { interacted(); go(n + (((i % n) + n) % n)); },
    next: () => go(pos + 1),
    prev: () => go(pos - 1),
    kill: () => {
      clearTimeout(timer); clearTimeout(settle); ro.disconnect();
      viewport.removeEventListener("pointerdown", onDown);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onUp);
      removeEventListener("pointercancel", onUp);
      viewport.removeEventListener("click", onClick, true);
      removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      before.forEach((c) => c.remove()); after.forEach((c) => c.remove());
      dots.forEach((d) => d.remove());
      track.style.transform = ""; track.style.transition = "";
      originals.forEach((el) => el.classList.remove("is-active"));
    },
  };
}
