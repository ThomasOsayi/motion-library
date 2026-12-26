/* Pattern: tadam-reveal (see PATTERNS.md). No dependencies.
   The "tadam" entrance kit of a calm cabinetmaker site: each block is marked and gets data-in="1" either right after
   load ([data-tadam], after `loadDelay` ms) or once the viewport bottom passes its top plus an offset
   ([data-tadam-scroll="300"] means 300px past the top edge). Everything else is CSS keyed on [data-in]:
   - photo frames: clip-path polygon(0 100%,100% 100%,100% 100%,0 100%) to the full box (.7s), a solid ink ::after that
     shrinks to the top (scaleY 1 to 0, .7s after .7s) and the photo settling from scale(1.2) (.7s after .8s)
   - texts: opacity 0 and translateY(+-30px) to rest (.8s), staggered with transition-delay
   - split lines: words wrapped in overflow masks drop from translateY(-101%) (.7s cubic-bezier(.4,0,.2,1)), delayed
     by var(--li) x .1s where --li is the line index measured here (lineIndex) and remeasured on resize.
   Reduced motion: every block is marked at once (pair it with a CSS rule that turns transitions off).
   The attribute is set on the DOM directly, so it survives React re-renders that rewrite className.

   const kill = tadamReveal(rootEl, { reduced });
   <h2 data-split>{words.map(w => <span className="w"><span className="wc">{w}</span></span>)}</h2>  + lineIndex(h2, ".w") */

export type TadamOpts = { reduced?: boolean; loadDelay?: number; attr?: string };

export function tadamReveal(root: HTMLElement, o: TadamOpts = {}) {
  const attr = o.attr ?? "in";
  const mark = (el: HTMLElement) => { if (el.dataset[attr] !== "1") el.dataset[attr] = "1"; };
  const onLoad = [...root.querySelectorAll<HTMLElement>("[data-tadam]")];
  const onScroll = () => {
    const vh = innerHeight;
    root.querySelectorAll<HTMLElement>("[data-tadam-scroll]").forEach((el) => {
      if (el.dataset[attr] === "1") return;
      const off = parseInt(el.dataset.tadamScroll || "0", 10) || 0;
      if (vh > el.getBoundingClientRect().top + off) mark(el);
    });
  };
  if (o.reduced) {
    root.querySelectorAll<HTMLElement>("[data-tadam],[data-tadam-scroll]").forEach(mark);
    return () => {};
  }
  const t = window.setTimeout(() => { onLoad.forEach(mark); onScroll(); }, o.loadDelay ?? 10);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  return () => { clearTimeout(t); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
}

/** Writes --li (line index, 0-based) on every word of a wrapped text block, from the words' offsetTop.
    offsetTop ignores the transforms of the reveal, so it is safe to call while words are still hidden. */
export function lineIndex(el: HTMLElement, word = ".w") {
  const run = () => {
    const ws = [...el.querySelectorAll<HTMLElement>(word)];
    let line = -1, top = -1e9;
    ws.forEach((w) => {
      const t = w.offsetTop;
      if (Math.abs(t - top) > 4) { line++; top = t; }
      w.style.setProperty("--li", String(line));
    });
  };
  run();
  const ro = new ResizeObserver(run);
  ro.observe(el);
  document.fonts?.ready.then(run).catch(() => {});
  return () => ro.disconnect();
}
