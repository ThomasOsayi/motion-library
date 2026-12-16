/* Pattern: hero-colour-swap (see PATTERNS.md). Needs gsap + SplitText.
   A full-height hero whose whole background is a stack of flat colour panels and whose last headline line
   is a slot of phrases. After an entry reveal (every word of the static lines and the first phrase rises
   from 125% in .667s, .033s stagger) it holds 1s, then forever: the next colour panel grows up from the
   bottom edge (scaleY 0 to 1, .9s power3.inOut, raised above the others) while the words of the current
   phrase leave upward and the next phrase's words come up from below (.667s, .033s stagger). onTint gets
   the new colour at 80% of the wipe, for the page background or a theme-color meta.
   Reduced motion: static first phrase on the first colour.

   const hero = colourSwapHero({ bgs, phrases, staticTitle, onTint });  hero.start(); hero.kill();
   CSS: panels absolute inset 0, transform-origin bottom; all but the first scaleY(0). The phrase slot
   is overflow hidden, 1.2em tall, every phrase absolute at top 0. */

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(SplitText, CustomEase);

export type ColourSwapOpts = {
  bgs: HTMLElement[]; phrases: HTMLElement[]; staticTitle?: HTMLElement | null;
  hold?: number; titleDuration?: number; bgDuration?: number; stagger?: number; ease?: string; offscreen?: number;
  onTint?: (colour: string) => void; onLoaded?: () => void;
};

export function colourSwapHero(o: ColourSwapOpts) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hold = o.hold ?? 1, td = o.titleDuration ?? 0.667, bd = o.bgDuration ?? 0.9, st = o.stagger ?? 0.033;
  const ease = o.ease ?? "power3.inOut", off = o.offscreen ?? 125;
  const loadEase = CustomEase.create("csh-load", "0.33,0,0,1");
  let splits: SplitText[] = [], staticSplit: SplitText | null = null, current = 0, z = 0, killed = false;
  let call: gsap.core.Tween | null = null, tl: gsap.core.Timeline | null = null;

  const build = () => {
    o.phrases.forEach((p) => gsap.set(p, { y: 0, yPercent: 0 }));
    splits = o.phrases.map((p) => new SplitText(p, { type: "words" }));
    splits.forEach((s) => gsap.set(s.words, { yPercent: off }));
    if (o.staticTitle) { staticSplit = new SplitText(o.staticTitle, { type: "lines,words", mask: "lines" }); gsap.set(staticSplit.words, { yPercent: off }); }
  };

  const next = () => {
    if (killed) return;
    const a = current, b = (current + 1) % o.bgs.length, bg = o.bgs[b];
    z += 1;
    gsap.set(bg, { scaleY: 0, zIndex: z });
    gsap.set(splits[b].words, { yPercent: off });
    tl = gsap.timeline({ onComplete: () => { current = b; call = gsap.delayedCall(hold, next); } })
      .to(splits[a].words, { yPercent: -off, duration: td, ease, stagger: st }, 0)
      .to(splits[b].words, { yPercent: 0, duration: td, ease, stagger: st }, 0)
      .to(bg, { scaleY: 1, duration: bd, ease }, 0)
      .call(() => o.onTint?.(getComputedStyle(bg).backgroundColor), undefined, bd * 0.8);
  };

  const start = (delay = 0) => {
    if (RM || o.bgs.length < 2 || o.phrases.length < 2) { o.onLoaded?.(); return; }
    build();
    o.onTint?.(getComputedStyle(o.bgs[0]).backgroundColor);
    const words = [...(staticSplit?.words ?? []), ...splits[0].words];
    gsap.to(words, {
      yPercent: 0, duration: td, ease: loadEase, stagger: st, delay,
      onComplete: () => { staticSplit?.revert(); staticSplit = null; o.onLoaded?.(); call = gsap.delayedCall(hold, next); },
    });
  };

  return {
    start,
    kill() { killed = true; call?.kill(); tl?.kill(); staticSplit?.revert(); splits.forEach((s) => s.revert()); },
  };
}
