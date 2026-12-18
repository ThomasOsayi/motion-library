/* Pattern: loader-percent-phases (see PATTERNS.md). Needs gsap.
   Full-screen loader: a big zero-padded "000%" counter over a row of phase dots with labels. The counter
   runs to 92 over 0.42 s per phase (power2.inOut) while each phase dot lights 0.42 s after the last (the
   last one in the accent with a glow); then, if the page has loaded, it finishes 92 to 100 (0.35 s
   power2.out), holds 0.5 s and fades the overlay (0.6 s expo.inOut). If the page is still loading it
   creeps on to 99 (4.5 s power1.out) and finishes on window load or after 4.5 s at most.
   Once per tab (sessionStorage), skipped on phones and under reduced motion (onDone fires at once).

   percentLoader(overlay, { phases: 5, onDone: () => setReady(true) });
   Markup: [data-pl="count"] (gets "000".."100"), [data-pl="phase"] x n (gets .is-on), overlay fades. */

import { gsap } from "gsap";

export type PercentLoaderOpts = {
  phases: number;
  step?: number; // seconds per phase (0.42)
  plateau?: number; // value reached by the phase run (92)
  sessionKey?: string | null; // once-per-tab key ("pl_seen"); null shows it every time
  skip?: boolean; // e.g. phones or reduced motion
  onDone: () => void;
};

export function percentLoader(overlay: HTMLElement, o: PercentLoaderOpts) {
  let done = false;
  const finish = () => { if (!done) { done = true; o.onDone(); } };
  let seen = false;
  const key = o.sessionKey === undefined ? "pl_seen" : o.sessionKey;
  if (key) { try { seen = !!sessionStorage.getItem(key); } catch {} }
  if (o.skip || seen) { overlay.style.display = "none"; finish(); return () => {}; }
  if (key) { try { sessionStorage.setItem(key, "1"); } catch {} }

  const count = overlay.querySelector<HTMLElement>('[data-pl="count"]');
  const dots = Array.from(overlay.querySelectorAll<HTMLElement>('[data-pl="phase"]'));
  const step = o.step ?? 0.42;
  const v = { value: 0 };
  const draw = () => { if (count) count.textContent = String(Math.round(v.value)).padStart(3, "0"); };
  let closing = false;
  const creep = gsap.to(v, { value: 99, duration: 4.5, ease: "power1.out", paused: true, onUpdate: draw });
  let fallback: gsap.core.Tween | null = null;
  const close = () => {
    if (closing) return;
    closing = true; creep.kill(); fallback?.kill();
    const tl = gsap.timeline();
    tl.to(v, { value: 100, duration: 0.35, ease: "power2.out", onUpdate: draw });
    tl.to({}, { duration: 0.5 });
    tl.to(overlay, { autoAlpha: 0, duration: 0.6, ease: "expo.inOut", onComplete: finish });
  };
  const run = gsap.timeline({
    onComplete: () => {
      if (document.readyState === "complete") close();
      else { creep.play(); addEventListener("load", close, { once: true }); fallback = gsap.delayedCall(4.5, close); }
    },
  });
  run.to(v, { value: o.plateau ?? 92, duration: step * o.phases, ease: "power2.inOut", onUpdate: draw }, 0);
  dots.forEach((d, i) => run.call(() => d.classList.add("is-on"), [], step * i));
  return () => { run.kill(); creep.kill(); fallback?.kill(); removeEventListener("load", close); gsap.killTweensOf(overlay); };
}
