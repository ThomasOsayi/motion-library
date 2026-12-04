/* Pattern: step-list (see PATTERNS.md). Self-contained, no deps.
   Numbered list slider for technology, process or menu sections: a vertical list of big rows
   scrolls up so the active row sits at the top of a window, rows ahead stay dim, passed rows fade
   out over the edge, a matching image crossfades and a "01 / 06" counter rolls. Drive it with a
   continuous progress 0..n-1 from a pinned scroll scrub (set), or step it with arrows (go).
   - rows: the row elements (equal heights), inside `list`, which is translated.
   - images: optional stacked images (absolute, same box), crossfaded with a slight scale.
   - counter: optional element whose text becomes the 2 digit index. */

export type StepListOpts = {
  list?: HTMLElement;
  rows?: HTMLElement[];
  images?: HTMLElement[];
  counter?: HTMLElement;
  dim?: number; // opacity of rows that are not active (default .3)
  onIndex?: (i: number) => void;
};

export function makeStepList(o: StepListOpts) {
  const rows = o.rows ?? [], imgs = o.images ?? [], dim = o.dim ?? 0.3;
  const n = Math.max(rows.length, imgs.length);
  let rowH = 0, cur = -1, last = -1, p0 = 0;
  const pad = (v: number) => String(v).padStart(2, "0");
  function refresh() { rowH = rows[1] ? rows[1].offsetTop - rows[0].offsetTop : rows[0]?.offsetHeight ?? 0; const p = last; last = -1; set(p < 0 ? 0 : p); }
  function set(p: number) {
    p = Math.max(0, Math.min(n - 1, p));
    if (p === last) return; last = p; p0 = p;
    if (o.list) o.list.style.transform = `translate3d(0, ${-p * rowH}px, 0)`;
    rows.forEach((r, i) => {
      const d = i - p;
      // ahead: dim; at the window: full; passed: fade out over the edge
      const a = d >= 0 ? 1 - Math.min(1, d) * (1 - dim) : Math.max(0, 1 + d * 1.6);
      r.style.opacity = a.toFixed(3);
    });
    imgs.forEach((im, i) => {
      const k = Math.max(0, 1 - Math.abs(i - p));
      im.style.opacity = k.toFixed(3);
      im.style.transform = `scale(${(1.06 - 0.06 * k).toFixed(4)})`;
      im.style.zIndex = String(Math.round(k * 10));
    });
    const idx = Math.round(p);
    if (idx !== cur) { cur = idx; if (o.counter) o.counter.textContent = pad(idx + 1); o.onIndex?.(idx); }
  }
  refresh();
  return {
    set, refresh, count: n,
    get index() { return cur; },
    get progress() { return p0; },
    /** animate to a row without scroll (arrows); uses rAF easing */
    go(i: number, ms = 700) {
      const from = p0, to = Math.max(0, Math.min(n - 1, i)), t0 = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 4);
      const step = (t: number) => { const k = Math.min(1, (t - t0) / ms); set(from + (to - from) * ease(k)); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    },
  };
}
