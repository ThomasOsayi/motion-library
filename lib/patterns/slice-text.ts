/* Pattern: slice-text (see PATTERNS.md). GSAP only.
   Cuts a heading into N horizontal strips (overflow boxes, no clip-path) that each hold a full copy
   of the text, offset so together they read as one heading. Revealing slides every strip's copy
   in from its own vertical offset with a stagger, so for a moment the strips show the wrong slice
   of the letters: a glitchy, film-gate look. Hiding sends them off the other way.
   Sizes are percentages, nothing is measured, so it survives font loading and resizes. */

import gsap from "gsap";

export type SliceOpts = { slices?: number; dur?: number; stagger?: number; ease?: string };

export function makeSliceText(el: HTMLElement, o: SliceOpts = {}) {
  const N = o.slices ?? 5, dur = o.dur ?? 1.1, stg = o.stagger ?? 0.06, ease = o.ease ?? "expo.out";
  const html = el.innerHTML;
  if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", (el.textContent || "").replace(/\s+/g, " ").trim());
  el.innerHTML = "";
  el.style.position = el.style.position || "relative";
  const ghost = document.createElement("span");
  ghost.innerHTML = html; ghost.style.visibility = "hidden"; ghost.style.display = "block"; 
  el.appendChild(ghost);
  const inners: HTMLElement[] = [];
  for (let i = 0; i < N; i++) {
    // each strip is 1/N of the heading (widened 25% each side so long words can overhang); its copy
    // sits i strips up, so -i*100% of the strip height, and spans the heading's own width
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    Object.assign(s.style, { position: "absolute", left: "-25%", right: "-25%", top: `${(i * 100) / N}%`, height: `${100 / N}%`, overflow: "hidden", display: "block" });
    const c = document.createElement("span");
    c.innerHTML = html;
    Object.assign(c.style, { position: "absolute", left: `${(25 / 150) * 100}%`, width: `${(100 / 150) * 100}%`, top: `${-i * 100}%`, height: `${N * 100}%`, display: "block" });
    s.appendChild(c); el.appendChild(s); inners.push(c);
  }
  // ghost keeps the size but stays invisible; strips render the text
  ghost.style.visibility = "hidden";
  const off = (i: number, dir: number) => dir * (i % 2 ? 1 : -1) * (60 + ((i * 37) % 50));
  let tl: gsap.core.Timeline | null = null;

  const api = {
    el,
    set(shown: boolean) { tl?.kill(); gsap.set(inners, { yPercent: (i) => (shown ? 0 : off(i, 1)), autoAlpha: shown ? 1 : 0 }); },
    show(delay = 0) {
      tl?.kill();
      tl = gsap.timeline({ delay });
      tl.fromTo(inners, { yPercent: (i) => off(i, 1), autoAlpha: 1 }, { yPercent: 0, duration: dur, ease, stagger: { each: stg, from: "random" } });
      return tl;
    },
    hide(delay = 0) {
      tl?.kill();
      tl = gsap.timeline({ delay });
      tl.to(inners, { yPercent: (i) => off(i, -1), duration: dur * 0.55, ease: "power3.in", stagger: { each: stg * 0.5, from: "random" } })
        .set(inners, { autoAlpha: 0 });
      return tl;
    },
    destroy() { tl?.kill(); el.innerHTML = html; },
  };
  api.set(false);
  return api;
}

export type SliceText = ReturnType<typeof makeSliceText>;
