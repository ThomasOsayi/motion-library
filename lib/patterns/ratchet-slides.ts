/* Pattern: ratchet-slides (see PATTERNS.md). No dependencies.
   A pinned row of full-screen slides on one scroll track: entry hold, horizontal travel, an optional finale
   span handed to the last slide, then an exit hold. In snap mode the resting slide is a pure function of the
   scroll position (slide N owns (N - 1 + threshold, N + threshold]) and a damped spring carries the rail to
   it, so a slow scroll still lands whole slides and the same position always shows the same slide.

   const kill = ratchetSlides(section, { count: 3, entry: 10, travel: 200, exit: 10,
     finale: { span: 300, setProgress: (p) => reveal.setProgress(p) } });
   Markup: section > [data-rs="sticky"] (sticky, 100vh, overflow hidden) > [data-rs="rail"] (flex, nowrap)
   > slides 100vw each. Units are vh. The section height becomes 100vh + entry + travel + span + exit.
   onRail(pos) gets the rail position in slides (0 .. count - 1) every frame, for parallax inside slides. */

export type RatchetSlidesOpts = {
  count: number;
  entry?: number; travel?: number; exit?: number; // vh
  snap?: boolean; // ratchet + spring (true); false = eased scrub
  threshold?: number; // share of a slide past which the next one is taken (0.28)
  spring?: { k: number; c: number }; // soft { k: 130, c: 26 }
  tau?: number; // scrub smoothing in ms when snap is off (70)
  finale?: { span: number; setProgress: (p: number) => void };
  onRail?: (pos: number) => void;
  reduced?: boolean;
};

const c01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function ratchetSlides(section: HTMLElement, o: RatchetSlidesOpts): () => void {
  const rail = section.querySelector<HTMLElement>('[data-rs="rail"]');
  if (!rail || o.count < 2) return () => {};
  const entry = o.entry ?? 10, travel = o.travel ?? 200, exit = o.exit ?? 10, span = o.finale?.span ?? 0;
  const units = entry + travel + span + exit;
  const thr = o.threshold ?? 0.28;
  const { k, c } = o.spring || { k: 130, c: 26 };
  const snap = (o.snap ?? true) && !o.reduced;
  const maxI = o.count - 1;
  section.style.height = `calc(100vh + ${units}vh)`;

  let cur = 0, idx = 0, pos = 0, v = 0, lastRaw = 0, sv = 0, init = false, settled = true;
  let lastT = 0, fin = 0, raf = 0, active = false;

  const readP = () => {
    const r = section.getBoundingClientRect();
    const total = r.height - innerHeight;
    return total > 0 ? c01(-r.top / total) : 0;
  };

  const stepSnap = (target: number, dt: number) => {
    const raw = target * maxI;
    if (!init) { init = true; lastRaw = raw; idx = Math.max(0, Math.min(maxI, Math.ceil(raw - thr))); pos = raw; v = 0; }
    const inst = dt > 0 ? (raw - lastRaw) / dt : 0;
    lastRaw = raw;
    sv += (inst - sv) * 0.15;
    const ni = Math.max(0, Math.min(maxI, Math.ceil(raw - thr)));
    if (ni !== idx) { idx = ni; v = Math.max(-4, Math.min(4, v + Math.max(-2, Math.min(2, sv)) * 0.12)); }
    let goal = idx;
    if (raw < 0) goal = Math.max(-0.03, raw * 0.15);
    else if (raw > maxI) goal = maxI + Math.min(0.03, (raw - maxI) * 0.15);
    v += ((goal - pos) * k - v * c) * dt;
    pos += v * dt;
    const arrived = Math.abs(goal - pos) < 0.001 && Math.abs(v) < 0.01;
    if (arrived) { pos = goal; v = 0; }
    settled = arrived && goal === idx;
    return Math.min(1, Math.max(0, pos / maxI));
  };

  const tick = () => {
    raf = 0;
    if (!active) return;
    const now = performance.now();
    const dtMs = lastT ? Math.min(64, now - lastT) : 16.7;
    lastT = now;
    const p = readP();
    const fE = entry / units, fT = travel / units, fF = span / units;
    let target = 0, fp = 0;
    if (p <= fE) target = 0;
    else if (p <= fE + fT) target = fT > 0 ? (p - fE) / fT : 1;
    else { target = 1; if (fF > 0) fp = c01((p - fE - fT) / fF); }
    if (snap) cur = stepSnap(target, dtMs / 1000);
    else if (!o.reduced) { cur += (target - cur) * (1 - Math.exp(-dtMs / (o.tau ?? 70))); if (Math.abs(target - cur) < 0.0005) cur = target; settled = true; }
    else { cur = target; settled = true; }
    rail.style.translate = `${(-cur * maxI * 100).toFixed(3)}vw 0`;
    o.onRail?.(cur * maxI);
    if (o.finale) {
      // the spring must have landed on the last slide before the finale moves, and the finale rewinds first
      const gate = snap ? settled && cur >= 0.999 : true;
      const goal = gate ? fp : 0;
      fin += (goal - fin) * (o.reduced ? 1 : 1 - Math.exp(-dtMs / 70));
      if (Math.abs(goal - fin) < 0.001) fin = goal;
      o.finale.setProgress(fin);
    }
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (active) return; active = true; lastT = 0; raf = requestAnimationFrame(tick); };
  const stop = () => { active = false; cancelAnimationFrame(raf); raf = 0; };
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? start() : stop())), { rootMargin: "50% 0px 50% 0px" });
  io.observe(section);
  start();
  return () => { stop(); io.disconnect(); section.style.height = ""; rail.style.translate = ""; };
}
