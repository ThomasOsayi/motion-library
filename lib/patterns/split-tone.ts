/* Pattern: split-tone (see PATTERNS.md). Self-contained, no deps.
   A heading that changes colour exactly where it crosses the edge of a photo, panel or section.
   It clones `source` into `host` (an overflow:hidden box, usually the photo panel) and keeps the
   clone pinned to the source's on-screen position, so the part of the text inside the box shows
   the clone (e.g. white) and the part outside shows the original (e.g. dark grey). The box can
   move, resize or scroll freely: call update() on scroll / ticker / resize.
   Works with any layout because it measures rects; it does not follow scale() on the source.
   Animate children of both copies together by selecting with a shared data attribute. */

export type SplitToneOpts = {
  color?: string; // colour of the clone (defaults to whatever CSS gives it)
  className?: string; // extra class on the clone, default "st-ghost"
};

export function makeSplitTone(source: HTMLElement, host: HTMLElement, o: SplitToneOpts = {}) {
  const ghost = source.cloneNode(true) as HTMLElement;
  ghost.removeAttribute("id");
  ghost.setAttribute("aria-hidden", "true");
  ghost.classList.add(o.className ?? "st-ghost");
  ghost.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
  Object.assign(ghost.style, {
    position: "absolute", left: "0px", top: "0px", right: "auto", bottom: "auto", margin: "0px",
    pointerEvents: "none", transformOrigin: "0 0", willChange: "transform",
  } as Partial<CSSStyleDeclaration>);
  if (o.color) ghost.style.color = o.color;
  host.appendChild(ghost);
  let lx = NaN, ly = NaN, lw = NaN;
  function update() {
    const s = source.getBoundingClientRect(), h = host.getBoundingClientRect();
    const x = s.left - h.left, y = s.top - h.top, w = source.offsetWidth;
    if (w !== lw) { ghost.style.width = `${w}px`; lw = w; }
    if (x === lx && y === ly) return;
    lx = x; ly = y;
    ghost.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }
  update();
  return {
    ghost,
    update,
    /** force a re-measure next update (after fonts load or resize) */
    reset: () => { lx = ly = lw = NaN; },
    destroy: () => ghost.remove(),
  };
}
