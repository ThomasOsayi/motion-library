/* Pattern: lean-slider-cards (see PATTERNS.md). No dependencies.
   A drag rail of cards that settles on a card with an exponential glide, prev / next round buttons, a track line
   whose marker is the visible share of the set, and cards that lean toward the cursor while hovered.

   const kill = leanSlider(root, { lean: 0.8 });
   Markup inside root: [data-ls="stage"] (overflow hidden) > [data-ls="rail"] (flex row, padding = inset)
   > [data-ls="card"]; optional [data-ls="prev"], [data-ls="next"], [data-ls="marker"] and [data-ls="par"]
   (pictures inside cards that trail the rail's velocity).
   CSS reads --ls-lx / --ls-ly (deg) on each hovered card, for example
     .card:hover { transform: perspective(900px) rotateX(var(--ls-lx)) rotateY(var(--ls-ly)) scale(1.01) }
   with the transition doing the trailing (the reference uses .4s cubic-bezier(.34,1.56,.64,1)).
   The root gets .is-dragging while a drag is live so hover poses can switch off. */

export type LeanSliderOpts = {
  lean?: number; // max tilt in degrees (0.8); 0 turns it off
  tau?: number; // settle time constant in ms (110)
  rubber?: number; // pull past the ends (0.32)
  fling?: number; // velocity projection factor (15.6)
  parallax?: number; // px per px/s of rail velocity for [data-ls="par"] (0.012), clamped to +-28px
  reduced?: boolean;
  onChange?: (x: number, max: number) => void;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export function leanSlider(root: HTMLElement, o: LeanSliderOpts = {}): () => void {
  const $ = (k: string) => root.querySelector<HTMLElement>(`[data-ls="${k}"]`);
  const stage = $("stage"), rail = $("rail");
  if (!stage || !rail) return () => {};
  const prev = $("prev") as HTMLButtonElement | null, next = $("next") as HTMLButtonElement | null, marker = $("marker");
  const cards = Array.from(rail.querySelectorAll<HTMLElement>('[data-ls="card"]'));
  const pars = Array.from(rail.querySelectorAll<HTMLElement>('[data-ls="par"]'));
  const tau = o.tau ?? 110, rub = o.rubber ?? 0.32, flingK = o.fling ?? 15.6, parK = o.parallax ?? 0.012;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lean = !o.reduced && fine ? o.lean ?? 0.8 : 0;

  let step = 1, maxT = 0, share = 1;
  let x = 0, tx = 0, raf = 0, last = 0, alive = true;
  let dragging = false, moved = 0, vel = 0, raw = 0, lastX = 0, captured = false, pid = 0;
  let parX: number | null = null, parT = 0, parV = 0, parOff = 0;

  const measure = () => {
    const cs = getComputedStyle(rail);
    const gap = parseFloat(cs.columnGap) || 0;
    const inL = parseFloat(cs.paddingLeft) || 0, inR = parseFloat(cs.paddingRight) || 0;
    const cw = cards[0]?.offsetWidth || 0;
    step = Math.max(1, cw + gap);
    const sum = cards.reduce((a, c) => a + c.offsetWidth, 0);
    const extent = inL + sum + gap * Math.max(0, cards.length - 1) + inR;
    const sw = stage.clientWidth || 1;
    maxT = Math.max(0, extent - sw);
    share = clamp(sw / Math.max(1, extent), 0, 1);
    x = clamp(x, 0, maxT); tx = clamp(tx, 0, maxT);
  };
  const snapAt = (px: number) => clamp(clamp(Math.round(px / step), 0, cards.length - 1) * step, 0, maxT);
  const rubber = (v: number) => (v < 0 ? v * rub : v > maxT ? maxT + (v - maxT) * rub : v);

  const paint = () => {
    rail.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
    if (marker) {
      const mw = share * 100;
      marker.style.width = mw.toFixed(2) + "%";
      marker.style.left = (maxT > 0 ? clamp(x / maxT, 0, 1) * (100 - mw) : 0).toFixed(2) + "%";
    }
    if (prev) prev.disabled = tx <= 1;
    if (next) next.disabled = tx >= maxT - 1;
    // the pictures trail the rail: smoothed velocity in px/s, eased toward an offset
    const now = performance.now();
    if (parX !== null && now > parT) parV += ((-x - parX) / ((now - parT) / 1000) - parV) * 0.35;
    parX = -x; parT = now;
    if (pars.length && !o.reduced) {
      parOff += (clamp(-parV * parK, -28, 28) - parOff) * 0.2;
      const s = parOff.toFixed(2);
      for (const p of pars) p.style.transform = `translate3d(${s}px,0,0) scale(1.08)`;
    }
    o.onChange?.(x, maxT);
  };

  const tick = (t: number) => {
    raf = 0;
    if (!alive) return;
    const dt = last ? Math.min(64, t - last) : 16.7;
    last = t;
    x += (tx - x) * (1 - Math.exp(-dt / tau));
    const settled = Math.abs(tx - x) < 0.5 && Math.abs(parOff) < 0.3;
    if (Math.abs(tx - x) < 0.5) x = tx;
    if (settled) { parV = 0; paint(); last = 0; return; }
    paint();
    raf = requestAnimationFrame(tick);
  };
  const request = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const settleTo = (t: number) => {
    tx = clamp(t, 0, maxT);
    if (o.reduced) { x = tx; paint(); return; }
    request();
  };
  const byArrow = (dir: number) => settleTo(snapAt((Math.round(tx / step) + dir) * step));

  const onPrev = () => byArrow(-1), onNext = () => byArrow(1);
  prev?.addEventListener("click", onPrev);
  next?.addEventListener("click", onNext);

  const onLean = (e: PointerEvent) => {
    if (dragging) return;
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-ls="card"]');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const nx = clamp(((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1, -1, 1);
    const ny = clamp(((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1, -1, 1);
    card.style.setProperty("--ls-ly", (nx * lean).toFixed(2) + "deg");
    card.style.setProperty("--ls-lx", (-ny * lean).toFixed(2) + "deg");
  };
  const onLeave = (e: PointerEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>('[data-ls="card"]');
    if (!card || (e.relatedTarget && card.contains(e.relatedTarget as Node))) return;
    card.style.setProperty("--ls-lx", "0deg"); card.style.setProperty("--ls-ly", "0deg");
  };
  if (lean > 0) { rail.addEventListener("pointermove", onLean, { passive: true }); rail.addEventListener("pointerout", onLeave); }

  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true; moved = 0; vel = 0; raw = x; tx = x; lastX = e.clientX; pid = e.pointerId; captured = false;
    root.classList.add("is-dragging");
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX; moved += Math.abs(dx);
    // capture only once it is a real drag, so links and buttons in the cards keep working
    if (!captured && moved > 4) { captured = true; try { rail.setPointerCapture(pid); } catch { captured = false; } }
    raw -= dx; tx = rubber(raw); vel = vel * 0.75 - dx * 0.25; x = tx; paint();
  };
  const release = () => {
    if (!dragging) return;
    dragging = false; root.classList.remove("is-dragging");
    let target: number;
    if (raw < 0 || raw > maxT) target = snapAt(clamp(raw, 0, maxT));
    else if (Math.abs(vel) > 3 && !o.reduced) {
      // project the fling, then let the nearest card catch it
      const v = clamp(vel, -90, 90);
      target = snapAt(tx + v * flingK);
      if (target === snapAt(tx) && Math.abs(v) > 6) target = snapAt(tx + Math.sign(v) * step);
    } else target = snapAt(tx);
    settleTo(target);
  };
  const swallow = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
  rail.addEventListener("pointerdown", onDown);
  rail.addEventListener("pointermove", onMove, { passive: true });
  rail.addEventListener("pointerup", release);
  rail.addEventListener("pointercancel", release);
  rail.addEventListener("click", swallow, true);
  const onResize = () => { const i = Math.round(tx / step); measure(); tx = x = snapAt(i * step); paint(); };
  addEventListener("resize", onResize, { passive: true });
  measure(); paint();

  return () => {
    alive = false; cancelAnimationFrame(raf);
    prev?.removeEventListener("click", onPrev); next?.removeEventListener("click", onNext);
    rail.removeEventListener("pointermove", onLean); rail.removeEventListener("pointerout", onLeave);
    rail.removeEventListener("pointerdown", onDown); rail.removeEventListener("pointermove", onMove);
    rail.removeEventListener("pointerup", release); rail.removeEventListener("pointercancel", release);
    rail.removeEventListener("click", swallow, true);
    removeEventListener("resize", onResize);
  };
}
