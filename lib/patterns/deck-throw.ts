/* Pattern: card-deck-throw (see PATTERNS.md). Needs gsap.
   A stacked deck of cards (case studies, offers, testimonials). Cards behind the top one step down and to the left by
   `step` px each and turn a shade greyer (rgb(255 - depth * shade)), with only their edges showing. Next throws the top
   card off to the upper right (x 100vw, y -120vh, rotation 20, power3.inOut 1s), the deck climbs one step and the new top
   card turns white while its content fades in; the thrown card goes to the back. Prev brings the back card flying in
   from the same place. Content of the cards behind is hidden (their first child is faded).

   const deck = deckThrow([...cards], { step: () => 10, shade: 13, depth: 2 });
   next.onclick = deck.next; prev.onclick = deck.prev; ... deck.kill();
   Cards must be stacked on top of each other (grid-area 1 / 1 or position absolute). */

import gsap from "gsap";

export type DeckOpts = {
  step?: () => number; // px offset per depth level (x -step, y +step)
  shade?: number; // grey step per depth level (0..255)
  depth?: number; // how many cards show their edge behind the top one
  duration?: number;
  ease?: string;
  throwTo?: { x: string | number; y: string | number; rotation: number };
  onChange?: (index: number) => void; // index of the card now on top
};

export function deckThrow(cards: HTMLElement[], o: DeckOpts = {}) {
  const n = cards.length;
  const step = o.step ?? (() => 10);
  const shade = o.shade ?? 13;
  const depth = o.depth ?? 2;
  const dur = o.duration ?? 1;
  const ease = o.ease ?? "power3.inOut";
  const out = o.throwTo ?? { x: "100vw", y: "-120vh", rotation: 20 };
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let order = cards.map((_, i) => i);
  let busy = false;

  const look = (k: number) => {
    const d = Math.min(k, depth), s = step(), g = 255 - d * shade;
    return { x: -s * d, y: s * d, rotation: 0, backgroundColor: `rgb(${g}, ${g}, ${g})`, zIndex: n - k, autoAlpha: k <= depth ? 1 : 0 };
  };
  const content = (el: HTMLElement) => el.firstElementChild as HTMLElement;
  const layout = () => order.forEach((c, k) => { gsap.set(cards[c], look(k)); gsap.set(content(cards[c]), { autoAlpha: k === 0 ? 1 : 0 }); });
  layout();

  const go = (dir: 1 | -1) => {
    if (busy || n < 2) return;
    busy = true;
    const next = dir === 1 ? [...order.slice(1), order[0]] : [order[n - 1], ...order.slice(0, n - 1)];
    const tl = gsap.timeline({ defaults: { duration: rm ? 0.01 : dur, ease }, onComplete: () => { order = next; busy = false; layout(); o.onChange?.(order[0]); } });
    if (dir === 1) {
      const top = cards[order[0]];
      gsap.set(top, { zIndex: n + 1 });
      tl.to(top, { x: out.x, y: out.y, rotation: out.rotation }, 0);
      order.slice(1).forEach((c, i) => {
        const L = look(i);
        tl.to(cards[c], { x: L.x, y: L.y, backgroundColor: L.backgroundColor, autoAlpha: L.autoAlpha }, 0.15);
        if (i === 0) tl.to(content(cards[c]), { autoAlpha: 1, duration: rm ? 0.01 : 0.6, ease: "power2.out" }, 0.45);
      });
    } else {
      const back = cards[order[n - 1]];
      gsap.set(back, { ...look(0), zIndex: n + 1, x: out.x, y: out.y, rotation: out.rotation, autoAlpha: 1, backgroundColor: "rgb(255, 255, 255)" });
      gsap.set(content(back), { autoAlpha: 1 });
      order.slice(0, n - 1).forEach((c, i) => {
        const L = look(i + 1);
        tl.to(cards[c], { x: L.x, y: L.y, backgroundColor: L.backgroundColor, autoAlpha: L.autoAlpha }, 0);
        if (i === 0) tl.to(content(cards[c]), { autoAlpha: 0, duration: rm ? 0.01 : 0.4 }, 0);
      });
      tl.to(back, { x: 0, y: 0, rotation: 0 }, 0.1);
    }
  };
  const onResize = () => { if (!busy) layout(); };
  addEventListener("resize", onResize);
  return {
    next: () => go(1),
    prev: () => go(-1),
    kill: () => { removeEventListener("resize", onResize); gsap.killTweensOf(cards); },
  };
}
