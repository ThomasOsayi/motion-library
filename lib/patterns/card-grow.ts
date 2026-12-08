/* Pattern: card-grow (see PATTERNS.md). Needs gsap + ScrollTrigger; Lenis optional.
   A "business card" hero: a full-bleed photo stays fixed behind a centred paper card that starts at two thirds
   of its size and grows to fill the viewport height while the visitor scrolls one screen. The card then simply
   carries on as a long paper column of text (put the next block right under the stage, same width), and the
   photo behind fades to a ghost as the whole intro scrolls away.

   <section data-intro style="position:relative">                       intro (photo + stage + paper column)
     <div data-bg-wrap style="position:absolute;inset:0">              full height of the intro
       <div data-bg style="position:sticky;top:0;height:100vh">photo</div>
     </div>
     <div data-stage style="height:200vh">                             one extra screen of scroll
       <div style="position:sticky;top:0;height:100vh;display:flex;justify-content:center">
         <div data-card style="height:100vh">...</div>
       </div>
     </div>
     <div class="paper-column">...</div>
   </section>
   const kill = cardGrow({ stage, card, bg, intro, from: 0.667, bgTo: 0.1, onLeave, onEnterBack });

   The grow uses scrub: true, so pair it with Lenis (or another smoother) for the soft catch-up. Pass
   grow: false on phones to keep the card at full size and only fade the photo. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type CardGrowOpts = {
  /** tall wrapper: the card grows while it scrolls from top top to bottom bottom */
  stage: HTMLElement;
  card: HTMLElement;
  /** starting scale (default 0.667) */
  from?: number;
  /** set false to skip the grow (phones) */
  grow?: boolean;
  /** photo layer to fade, over the whole intro */
  bg?: HTMLElement;
  /** element whose scroll range drives the fade (top top to bottom top); default stage */
  intro?: HTMLElement;
  /** final photo opacity (default 0.1) */
  bgTo?: number;
  /** grow finished going down / undone going up */
  onLeave?: () => void;
  onEnterBack?: () => void;
  /** intro scrolled away completely / came back */
  onIntroLeave?: () => void;
  onIntroEnterBack?: () => void;
};

export function cardGrow(o: CardGrowOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const tweens: (gsap.core.Tween | ScrollTrigger)[] = [];
  const from = o.from ?? 0.667;
  if (o.grow !== false) {
    tweens.push(gsap.fromTo(o.card, { scale: from }, {
      scale: 1, ease: "none",
      scrollTrigger: {
        trigger: o.stage, start: "top top", end: "bottom bottom", scrub: true,
        onLeave: o.onLeave, onEnterBack: o.onEnterBack,
      },
    }));
  } else {
    // card keeps whatever size its CSS gives it (phones)
    tweens.push(ScrollTrigger.create({ trigger: o.stage, start: "top top", end: "bottom bottom", onLeave: o.onLeave, onEnterBack: o.onEnterBack }));
  }
  if (o.bg) {
    tweens.push(gsap.fromTo(o.bg, { opacity: 1 }, {
      opacity: o.bgTo ?? 0.1, ease: "none",
      scrollTrigger: {
        trigger: o.intro ?? o.stage, start: "top top", end: "bottom top", scrub: true,
        onLeave: o.onIntroLeave, onEnterBack: o.onIntroEnterBack,
      },
    }));
  }
  return () => {
    tweens.forEach((t) => { if (t instanceof ScrollTrigger) t.kill(); else { t.scrollTrigger?.kill(); t.kill(); } });
    if (o.grow !== false) gsap.set(o.card, { clearProps: "transform" });
    if (o.bg) gsap.set(o.bg, { clearProps: "opacity" });
  };
}
