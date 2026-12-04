/* Pattern: hover-story (see PATTERNS.md). No dependencies; CSS does the motion.
   Product card that plays its photos like stories while hovered: thin progress bars fill one by one
   (default 2s each); at the end of a bar the next photo slides up over the current one, which
   zooms out behind it. Pauses on leave and resumes where it stopped. Fine pointers only by default.

   attachHoverStory(card, { trigger: card, duration: 2000 })
   Markup: [data-hs-img] layers (first one visible) and optional [data-hs-bar] bars (same count).
   Classes it toggles (style them): .is-visible (in place), .is-hidden (leaving: scale up),
   .is-z1 / .is-z2 (stacking), bar.is-active with --p: 0..100%. */

export type HoverStoryOpts = { trigger?: HTMLElement; duration?: number; swap?: number; touch?: boolean };

export function attachHoverStory(root: HTMLElement, o: HoverStoryOpts = {}) {
  const imgs = [...root.querySelectorAll<HTMLElement>("[data-hs-img]")];
  const bars = [...root.querySelectorAll<HTMLElement>("[data-hs-bar]")];
  const dur = o.duration ?? 2000, swap = o.swap ?? 800;
  const trig = o.trigger ?? root;
  if (imgs.length < 2 || (!o.touch && !matchMedia("(hover: hover) and (pointer: fine)").matches)) return { kill() {} };
  let cur = 0, elapsed = 0, start = 0, raf = 0;
  const timers: number[] = [];
  imgs.forEach((im, i) => im.classList.toggle("is-visible", i === 0));
  const setBar = (i: number, p: number) => { const b = bars[i]; if (!b) return; b.style.setProperty("--p", `${p * 100}%`); b.classList.toggle("is-active", p > 0); };
  const tick = (now: number) => {
    elapsed = now - start;
    const p = Math.min(1, elapsed / dur);
    setBar(cur, p);
    if (p >= 1) { next(); return; }
    raf = requestAnimationFrame(tick);
  };
  const play = () => { cancelAnimationFrame(raf); start = performance.now() - elapsed; raf = requestAnimationFrame(tick); };
  const pause = () => { cancelAnimationFrame(raf); raf = 0; };
  function next() {
    const old = cur;
    cur = (cur + 1) % imgs.length;
    const a = imgs[old], b = imgs[cur];
    a.classList.add("is-hidden", "is-z1");
    b.classList.remove("is-z1"); b.classList.add("is-z2", "is-visible");
    timers.push(window.setTimeout(() => { b.classList.remove("is-z2"); a.classList.remove("is-z1", "is-hidden", "is-visible"); }, swap));
    elapsed = 0;
    if (cur === 0) bars.forEach((_, i) => setBar(i, 0));
    play();
  }
  trig.addEventListener("pointerenter", play);
  trig.addEventListener("pointerleave", pause);
  return {
    kill() { pause(); timers.forEach(clearTimeout); trig.removeEventListener("pointerenter", play); trig.removeEventListener("pointerleave", pause); },
  };
}
