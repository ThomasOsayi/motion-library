/* Pattern: underline-lines (see PATTERNS.md). Self-contained, no deps.
   Headline lines that rise in word by word while a hand-drawn stroke draws itself under each line,
   like a marker swipe. Lines are elements you mark up yourself (one per visual line, e.g.
   <span data-line>An off-road</span>), so the break points stay art-directed on every breakpoint.

   const ul = underlineLines(h2, { color: "#ff5432" });
   ul.show() / ul.hide()   // e.g. when a scroll "key" becomes active / inactive
   ul.kill()               // restores the original markup */

export type UnderlineOpts = {
  color?: string;
  stroke?: number; // stroke width in SVG units (viewBox height 10)
  rise?: string; // starting offset of each word, e.g. "10%"
  dur?: number; // seconds
  stagger?: number; // per line, words
  lineStagger?: number; // per line, strokes
  ease?: string;
  selector?: string; // which children are lines (default [data-line])
};

const PATHS = ["M1 6.5 C 22 4.2, 48 3.4, 99 5.2", "M1 5.2 C 30 6.8, 64 3.2, 99 4.8", "M1 6 C 26 3.6, 70 6.4, 99 4.2"];

export function underlineLines(root: HTMLElement, o: UnderlineOpts = {}) {
  const color = o.color ?? "#ff5432", dur = o.dur ?? 0.4, st = o.stagger ?? 0.1, lst = o.lineStagger ?? 0.2;
  const ease = o.ease ?? "cubic-bezier(.38,.005,.215,1)";
  const lines = [...root.querySelectorAll<HTMLElement>(o.selector ?? "[data-line]")];
  const orig = lines.map((l) => l.innerHTML);
  const words: HTMLElement[][] = [], paths: SVGPathElement[] = [];
  lines.forEach((l, i) => {
    const txt = l.textContent ?? "";
    l.textContent = "";
    Object.assign(l.style, { position: "relative", display: "inline-flex", flexWrap: "wrap", columnGap: ".25em" });
    const mask = document.createElement("span");
    Object.assign(mask.style, { display: "inline-flex", columnGap: ".25em", clipPath: "inset(-.2em)" });
    const ws = txt.trim().split(/\s+/).map((t) => {
      const w = document.createElement("span"); w.textContent = t;
      Object.assign(w.style, { display: "inline-block", opacity: "0", transform: `translate3d(0,${o.rise ?? "10%"},0)` });
      mask.appendChild(w); return w;
    });
    l.appendChild(mask); words.push(ws);
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 10"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    Object.assign(svg.style, { position: "absolute", left: "0", bottom: "-.2em", width: "100%", height: ".4em", overflow: "visible", pointerEvents: "none" });
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", PATHS[i % PATHS.length]); p.setAttribute("fill", "none"); p.setAttribute("stroke", color);
    p.setAttribute("stroke-width", String(o.stroke ?? 1.4)); p.setAttribute("stroke-linecap", "round"); p.setAttribute("pathLength", "100");
    p.setAttribute("vector-effect", "non-scaling-stroke");
    Object.assign(p.style, { strokeDasharray: "100", strokeDashoffset: "100" });
    svg.appendChild(p); l.appendChild(svg); paths.push(p);
  });

  function show(extra = 0) {
    words.forEach((ws, i) => ws.forEach((w) => {
      w.style.transition = `transform ${dur}s ${ease} ${extra + i * st}s, opacity ${dur}s ${ease} ${extra + i * st}s`;
      w.style.opacity = "1"; w.style.transform = "translate3d(0,0,0)";
    }));
    paths.forEach((p, i) => { p.style.transition = `stroke-dashoffset ${dur}s ${ease} ${extra + i * lst + st}s`; p.style.strokeDashoffset = "0"; });
  }
  function hide() {
    words.forEach((ws) => ws.forEach((w) => {
      w.style.transition = `transform ${dur}s ${ease}, opacity ${dur}s ${ease}`;
      w.style.opacity = "0"; w.style.transform = `translate3d(0,${o.rise ?? "10%"},0)`;
    }));
    paths.forEach((p) => { p.style.transition = `stroke-dashoffset ${dur}s ${ease}`; p.style.strokeDashoffset = "100"; });
  }
  function set(v: boolean) { if (v) show(); else hide(); }
  return {
    show, hide, set,
    kill() { lines.forEach((l, i) => { l.innerHTML = orig[i]; l.removeAttribute("style"); }); },
  };
}
