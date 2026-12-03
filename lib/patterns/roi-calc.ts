/* Pattern: roi-calc (see PATTERNS.md). Self-contained, no deps.
   A tiny line-item savings model plus the UI helpers an ROI calculator needs.
   - computeRoi(inputs, model): every line item returns { cost, saving } from the inputs and the model's
     stated assumptions; totals and the saving share of the baseline cost are summed for you.
   - money(): whole-currency formatting with a configurable symbol and spacing.
   - tweenNumber(): rolls a number element to a new value (ease-out, ~600ms), cancelling any roll in
     flight, so totals "count" when an input changes. Respects prefers-reduced-motion.
   Keep the assumptions visible next to the result: the point of a sample calculator is that the
   reader can see exactly what produced the number. */

export type RoiLine<I, A> = { id: string; calc: (i: I, a: A) => { cost: number; saving: number } };
export type RoiModel<I, A> = { assumptions: A; lines: RoiLine<I, A>[] };
export type RoiResult = { total: number; baseline: number; share: number; lines: Record<string, { cost: number; saving: number }> };

export function computeRoi<I, A>(inputs: I, model: RoiModel<I, A>): RoiResult {
  const lines: RoiResult["lines"] = {};
  let total = 0, baseline = 0;
  for (const l of model.lines) {
    const r = l.calc(inputs, model.assumptions);
    const v = { cost: Math.max(0, r.cost || 0), saving: Math.max(0, r.saving || 0) };
    lines[l.id] = v; total += v.saving; baseline += v.cost;
  }
  return { total, baseline, share: baseline > 0 ? total / baseline : 0, lines };
}

export const money = (v: number, sym = "$", sep = " ") => `${sym}${sep}${Math.round(v).toLocaleString("en-US")}`;

const rolls = new WeakMap<HTMLElement, { raf: number; v: number }>();
export function tweenNumber(el: HTMLElement, to: number, fmt: (v: number) => string, ms = 600) {
  const st = rolls.get(el) ?? { raf: 0, v: to };
  cancelAnimationFrame(st.raf);
  const from = st.v, t0 = performance.now();
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || from === to) { st.v = to; el.textContent = fmt(to); rolls.set(el, st); return; }
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - t, 3);
    st.v = from + (to - from) * e; el.textContent = fmt(st.v);
    if (t < 1) st.raf = requestAnimationFrame(step);
  };
  st.raf = requestAnimationFrame(step); rolls.set(el, st);
}
