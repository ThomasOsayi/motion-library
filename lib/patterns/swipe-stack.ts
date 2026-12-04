/* Pattern: swipe-stack (see PATTERNS.md). Needs gsap.
   A pile of photo cards, alternately tilted. Drag the top card sideways (pointer events, rubber-band
   past 115% of its width) and let go: a short drag snaps back, a longer one flicks it out and it
   slides back in at the bottom of the pile with an elastic settle; the tilt of the pile flips each
   time. next() does the same from a "Shuffle" button. The tilt goes on the item, the drag on the
   card inside it, so the two never fight.

   <div data-stack-list>
     <div data-stack-item><div data-stack-card><img/></div></div> ...
   </div>
   const stack = makeSwipeStack(list, { tilt: 3 }); button.onclick = () => stack.next(); stack.kill(); */

import gsap from "gsap";

export type SwipeStackOpts = {
  /** tilt of the pile in degrees */ tilt?: number;
  /** fraction of the card width that counts as a flick */ threshold?: number;
  onChange?: (top: HTMLElement) => void;
};

export function makeSwipeStack(list: HTMLElement, o: SwipeStackOpts = {}) {
  let tilt = o.tilt ?? 3;
  const thr = o.threshold ?? 0.1;
  let busy = false, drag: { id: number; x0: number; card: HTMLElement } | null = null;
  const items = () => [...list.children].filter((c) => (c as HTMLElement).hasAttribute("data-stack-item")) as HTMLElement[];
  const cardOf = (it: HTMLElement) => it.querySelector<HTMLElement>("[data-stack-card]") ?? it;

  function restack() {
    items().forEach((it, i) => {
      it.style.zIndex = String(Math.max(0, 3 - i));
      it.style.transform = `rotate(${i % 2 === 0 ? tilt : -tilt}deg)`;
      it.classList.toggle("is-active", i === 0);
      it.classList.toggle("is-second", i === 1);
      it.style.pointerEvents = i === 0 ? "auto" : "none";
    });
    o.onChange?.(items()[0]);
  }

  function sendBack(card: HTMLElement, fromX: number, dir: number, w: number, fly: boolean) {
    busy = true;
    const it = card.closest<HTMLElement>("[data-stack-item]")!;
    const settle = (x: number) => {
      list.appendChild(it);
      tilt = -tilt;
      restack();
      gsap.fromTo(card, { x }, { x: 0, rotation: 0, duration: 1, ease: "elastic.out(1,0.75)", onComplete: () => { busy = false; } });
    };
    if (!fly) { settle(fromX); return; }
    gsap.fromTo(card, { x: fromX }, { x: dir * w * 1.15, duration: 0.2, ease: "power2.out", onComplete: () => settle(dir * w * 1.15) });
  }

  const down = (e: PointerEvent) => {
    if (busy || drag) return;
    const top = items()[0]; if (!top) return;
    const card = cardOf(top);
    if (!card.contains(e.target as Node)) return;
    drag = { id: e.pointerId, x0: e.clientX - (gsap.getProperty(card, "x") as number), card };
    card.setPointerCapture(e.pointerId);
    card.classList.add("is-dragging");
    gsap.killTweensOf(card);
  };
  const move = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const w = drag.card.offsetWidth, full = w * 1.15;
    let x = e.clientX - drag.x0;
    if (Math.abs(x) > full) x = Math.sign(x) * (full + (Math.abs(x) - full) * 0.1);
    gsap.set(drag.card, { x });
  };
  const up = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const { card } = drag; drag = null;
    card.classList.remove("is-dragging");
    const x = gsap.getProperty(card, "x") as number, w = card.offsetWidth;
    if (Math.abs(x) <= w * thr) { gsap.to(card, { x: 0, duration: 0.2, ease: "power2.out" }); return; }
    sendBack(card, x, Math.sign(x), w, Math.abs(x) <= w * 1.15);
  };

  list.addEventListener("pointerdown", down);
  list.addEventListener("pointermove", move);
  list.addEventListener("pointerup", up);
  list.addEventListener("pointercancel", up);
  restack();

  return {
    next() {
      if (busy) return;
      const top = items()[0]; if (!top) return;
      const card = cardOf(top);
      sendBack(card, 0, tilt > 0 ? 1 : -1, card.offsetWidth, true);
    },
    kill() {
      list.removeEventListener("pointerdown", down);
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerup", up);
      list.removeEventListener("pointercancel", up);
      items().forEach((it) => gsap.killTweensOf(cardOf(it)));
    },
  };
}
