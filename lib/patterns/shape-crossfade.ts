/* Pattern: shape-crossfade (see PATTERNS.md). No dependencies.
   A stack of images inside one shaped frame (CSS border-radius or an SVG clip) that cycles forever, each image
   with its own timing: it fades in over `fadeIn` ms, holds for `hold` ms, then fades out over `fadeOut` ms while
   the next image starts fading in at the same moment (as on liver.ca's home hero, where three frames run
   independent cycles so they never change together). Images should sit on top of each other with opacity 0.

   const kill = shapeCrossfade(frame.querySelectorAll("img"), [
     { fadeIn: 1500, hold: 4000, fadeOut: 1000 },
     { fadeIn: 1000, hold: 3000, fadeOut: 1000 },
   ], { reduced });

   Reduced motion: shows the first image and stops. */

export type FadeTiming = { delay?: number; fadeIn: number; hold: number; fadeOut: number };
export type CrossfadeOpts = { reduced?: boolean; ease?: string; /** ms between the start of one fade-out and the next fade-in */ gap?: number };

export function shapeCrossfade(list: ArrayLike<HTMLElement> | ArrayLike<Element>, timings: FadeTiming[], o: CrossfadeOpts = {}) {
  const els = Array.from(list) as HTMLElement[];
  if (!els.length) return () => {};
  const ease = o.ease ?? "ease-in-out";
  els.forEach((el, i) => { el.style.opacity = i === 0 && o.reduced ? "1" : "0"; });
  if (o.reduced || els.length < 2) { els[0].style.opacity = "1"; return () => {}; }
  const timers: number[] = [];
  let alive = true;
  const at = (fn: () => void, ms: number) => { timers.push(window.setTimeout(() => alive && fn(), ms)); };
  const play = (i: number) => {
    const t = timings[i % timings.length], el = els[i];
    at(() => {
      el.style.transition = `opacity ${t.fadeIn}ms ${ease}`;
      el.style.opacity = "1";
      at(() => {
        el.style.transition = `opacity ${t.fadeOut}ms ${ease}`;
        el.style.opacity = "0";
        at(() => play((i + 1) % els.length), o.gap ?? 0);
      }, t.fadeIn + t.hold);
    }, t.delay ?? 0);
  };
  play(0);
  return () => { alive = false; timers.forEach(clearTimeout); };
}
