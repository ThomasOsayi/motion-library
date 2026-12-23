/* Pattern: wordmark-rise (see PATTERNS.md). No dependencies.
   A text wordmark that always spans its box edge to edge (font-size fitted from a measurement, refitted on
   resize and when fonts load) and, optionally, letters that rise into place the first time it nears the
   viewport: each letter starts 118% low and transparent and settles over .9s (opacity on
   cubic-bezier(.16,1,.3,1), transform on cubic-bezier(.22,1,.32,1)); letter i of the first word waits
   i x 95ms, later words wait wordGap + i x 95ms (565ms after word one by default), like a signature being set.

   <div class="mark"><span data-wm>FALLOWMERE</span></div>
   const kill = wordmarkRise(markEl, { rise: true, reduced });   // the box is the element's parent */

export type WordmarkRiseOpts = {
  /** split into letters and rise on first view */
  rise?: boolean;
  step?: number;
  wordGap?: number;
  duration?: number;
  from?: string;
  rootMargin?: string;
  reduced?: boolean;
  /** extra factor on the fitted size (e.g. .995 to leave a hair of room) */
  fit?: number;
};

export function wordmarkRise(el: HTMLElement, o: WordmarkRiseOpts = {}) {
  const box = el.parentElement!;
  const text = el.textContent || "";
  el.style.display = "inline-block";
  el.style.whiteSpace = "nowrap";
  el.style.lineHeight = "1";
  el.setAttribute("aria-label", text);
  let letters: HTMLSpanElement[] = [];
  if (o.rise) {
    el.textContent = "";
    let w = 0, i = 0;
    for (const ch of text) {
      if (ch === " ") { el.appendChild(document.createTextNode(" ")); w += 1; i = 0; continue; }
      const s = document.createElement("span");
      s.textContent = ch;
      s.setAttribute("aria-hidden", "true");
      const delay = (w === 0 ? 0 : (o.wordGap ?? 565)) + i * (o.step ?? 95);
      const d = o.duration ?? 0.9;
      Object.assign(s.style, { display: "inline-block" });
      if (!o.reduced) Object.assign(s.style, { opacity: "0", transform: `translateY(${o.from ?? "118%"})`, transition: `opacity ${d}s cubic-bezier(.16,1,.3,1) ${delay}ms, transform ${d}s cubic-bezier(.22,1,.32,1) ${delay}ms` });
      el.appendChild(s);
      letters.push(s);
      i++;
    }
  }
  const fit = () => {
    el.style.fontSize = "100px";
    const w = el.getBoundingClientRect().width || 1;
    const cs = getComputedStyle(box);
    const inner = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = `${(100 * inner * (o.fit ?? 1)) / w}px`;
  };
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(box);
  document.fonts?.ready.then(fit);
  let io: IntersectionObserver | null = null;
  if (o.rise && !o.reduced) {
    io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io!.disconnect();
      letters.forEach((s) => { s.style.opacity = "1"; s.style.transform = "translate(0,0)"; });
    }, { rootMargin: o.rootMargin ?? "40px 0px 25% 0px" });
    io.observe(el);
  }
  return () => { ro.disconnect(); io?.disconnect(); letters = []; };
}
