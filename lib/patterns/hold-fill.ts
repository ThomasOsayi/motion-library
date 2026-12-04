/* Pattern: hold-fill (see PATTERNS.md). No dependencies.
   "Hold & pour" style control: while a button is held (mouse, touch, or Space / Enter) a value climbs
   from 0 to 1 at `rate` per second; letting go stops it (or drains it back with `drain`). The button
   gets `--hold` (0..1) for a progress ring, `is-holding` while pressed and `is-done` at 1.
   Returns { set(v), get(), reset(), kill() }.

   const h = holdFill(btn, { rate: .45, onProgress: (p) => glass.setFill(p), onDone: () => next() }); */

export type HoldFillOpts = {
  rate?: number;                 // units per second while held (default .5)
  drain?: number;                // units per second back down when released (default 0 = stays)
  onProgress?: (p: number) => void;
  onDone?: () => void;
  onHold?: (holding: boolean) => void;
};

export function holdFill(btn: HTMLElement, o: HoldFillOpts = {}) {
  const rate = o.rate ?? .5, drain = o.drain ?? 0;
  let v = 0, held = false, raf = 0, last = 0, done = false;
  const paint = () => { btn.style.setProperty("--hold", v.toFixed(4)); o.onProgress?.(v); };
  const tick = (now: number) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const pv = v;
    v = Math.max(0, Math.min(1, v + (held ? rate : -drain) * dt));
    if (v !== pv) paint();
    if (v >= 1 && !done) { done = true; held = false; btn.classList.remove("is-holding"); btn.classList.add("is-done"); o.onHold?.(false); o.onDone?.(); }
    if (held || (drain > 0 && v > 0)) raf = requestAnimationFrame(tick); else raf = 0;
  };
  const start = () => { if (done || held) return; held = true; btn.classList.add("is-holding"); o.onHold?.(true); last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); };
  const stop = () => { if (!held) return; held = false; btn.classList.remove("is-holding"); o.onHold?.(false); if (drain > 0 && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const down = (e: PointerEvent) => { e.preventDefault(); btn.setPointerCapture?.(e.pointerId); start(); };
  const kd = (e: KeyboardEvent) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); start(); } };
  const ku = (e: KeyboardEvent) => { if (e.key === " " || e.key === "Enter") stop(); };
  const ctx = (e: Event) => e.preventDefault();
  btn.addEventListener("pointerdown", down); btn.addEventListener("pointerup", stop); btn.addEventListener("pointercancel", stop); btn.addEventListener("lostpointercapture", stop);
  btn.addEventListener("keydown", kd); btn.addEventListener("keyup", ku); btn.addEventListener("contextmenu", ctx);
  paint();
  return {
    get: () => v,
    set(n: number) { v = Math.max(0, Math.min(1, n)); done = v >= 1; btn.classList.toggle("is-done", done); paint(); },
    reset() { v = 0; done = false; btn.classList.remove("is-done"); paint(); },
    kill() {
      cancelAnimationFrame(raf);
      btn.removeEventListener("pointerdown", down); btn.removeEventListener("pointerup", stop); btn.removeEventListener("pointercancel", stop); btn.removeEventListener("lostpointercapture", stop);
      btn.removeEventListener("keydown", kd); btn.removeEventListener("keyup", ku); btn.removeEventListener("contextmenu", ctx);
    },
  };
}
