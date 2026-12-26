/* Pattern: wipe-stack (see PATTERNS.md). No dependencies.
   A tall section (N+? viewports, default 300vh) with a sticky 100vh stage: photo panels stacked on one half, each panel
   lifting away (its height shrinking from 100% to 0 with the photo pinned inside, so the next photo is uncovered from
   the bottom up) one after the other, while the matching caption blocks on the other half crossfade.
   Progress follows the reference's formula: p = (scrollY + innerHeight - sectionTop) / (innerHeight + sectionHeight),
   0 when the section enters at the bottom and 1 when it leaves at the top. The sticky span runs from
   a = vh / (vh + H) to b = 1 - a; with N panels it is cut into N - 1 segments of length s, and
   panel i collapses over [a + i s, a + (i + 1) s]; caption i fades out over [.4 s, .6 s] of its segment and caption
   i + 1 fades in over [.64 s, .8 s] (for three panels in 300vh: 25-50% and 50-75%, out 35-40%, in 41-45%, like the
   paused-keyframe original). It also writes --wipe (p) on the section for any extra CSS. Plain scroll listener.
   Reduced motion: no change needed, it is scroll-linked and has no easing.

   const kill = wipeStack(section, { panels: "[data-wipe-panel]", items: "[data-wipe-item]" }); */

export type WipeStackOpts = { panels?: string; items?: string; varName?: string };

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function wipeStack(section: HTMLElement, o: WipeStackOpts = {}) {
  const panels = [...section.querySelectorAll<HTMLElement>(o.panels ?? "[data-wipe-panel]")];
  const items = [...section.querySelectorAll<HTMLElement>(o.items ?? "[data-wipe-item]")];
  const n = Math.max(panels.length, items.length);
  panels.forEach((p, i) => (p.style.zIndex = String(n - i)));
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = innerHeight;
    const r = section.getBoundingClientRect();
    const H = section.offsetHeight;
    const p = (vh - r.top) / (vh + H);
    section.style.setProperty(o.varName ?? "--wipe", p.toFixed(5));
    const a = vh / (vh + H), b = 1 - a;
    const s = n > 1 ? (b - a) / (n - 1) : 1;
    panels.forEach((el, i) => {
      if (i === n - 1) { el.style.height = "100%"; return; }
      const k = clamp((p - (a + i * s)) / s);
      el.style.height = `${(1 - k) * 100}%`;
    });
    items.forEach((el, i) => {
      const start = a + (i - 1) * s, end = a + i * s;
      const fin = i === 0 ? 1 : clamp((p - (start + 0.64 * s)) / (0.16 * s));
      const fout = i === n - 1 ? 0 : clamp((p - (end + 0.4 * s)) / (0.2 * s));
      const op = Math.min(fin, 1 - fout);
      el.style.opacity = op.toFixed(3);
      el.style.visibility = op <= 0.001 ? "hidden" : "visible";
      el.style.pointerEvents = op > 0.5 ? "auto" : "none";
    });
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  return () => { cancelAnimationFrame(raf); removeEventListener("scroll", req); removeEventListener("resize", req); };
}
