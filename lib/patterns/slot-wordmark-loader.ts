/* Pattern: slot-wordmark-loader (see PATTERNS.md). Needs gsap.
   Loader for a catalogue or maker brand: a small wordmark sits in the middle of an empty page with a slot cut
   between two of its letters, and product pictures flick through the slot (every ~180ms) while a mono
   "(LOADING)" label and a 00% counter run in the bottom corners and the letters darken. At 100% the slot closes
   (its width tweens to the letter gap) and the whole word flies and scales onto the page's real wordmark (FLIP: the
   target starts at the row's rect and tweens to its own, 1.2s power3.inOut), the target itself flies, so the big SVG is never scaled up; `onFly` fires as it lifts off (show the page chrome), then the loader is removed and `onDone` fires.

   Markup: root > row (flex: left letters, slot > img*, right letters); target is the hero copy of the same row.
   await slotWordmarkLoader({ root, row, slot, imgs, pct, target, gap: "calc(var(--h) * 28 / 300)" }); */
import gsap from "gsap";

export type SlotLoaderOpts = {
  root: HTMLElement; row: HTMLElement; slot: HTMLElement; imgs: HTMLElement[]; pct: HTMLElement; target: HTMLElement;
  letters?: HTMLElement[]; gap: string; duration?: number; flick?: number; onFly?: () => void; onDone?: () => void;
};

export function slotWordmarkLoader(o: SlotLoaderOpts) {
  return new Promise<void>((resolve) => {
    const finish = () => { o.root.remove(); o.onDone?.(); resolve(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { finish(); return; }
    let i = 0;
    o.imgs.forEach((im, k) => (im.style.opacity = k === 0 ? "1" : "0"));
    const flick = window.setInterval(() => {
      o.imgs[i].style.opacity = "0"; i = (i + 1) % o.imgs.length; o.imgs[i].style.opacity = "1";
    }, o.flick ?? 180);
    const count = { v: 0 };
    const tl = gsap.timeline();
    tl.to(count, {
      v: 100, duration: o.duration ?? 2.8, ease: "power1.inOut",
      onUpdate: () => { o.pct.textContent = String(Math.floor(count.v)).padStart(2, "0") + "%"; },
    });
    if (o.letters) tl.fromTo(o.letters, { opacity: 0.38 }, { opacity: 1, duration: (o.duration ?? 2.8) * 0.9, ease: "power1.in" }, 0);
    tl.add(() => clearInterval(flick));
    // resolve the gap (any CSS length, calc and custom properties included) to px inside the row
    const probe = document.createElement("span");
    probe.style.cssText = `position:absolute;visibility:hidden;width:${o.gap}`;
    o.row.appendChild(probe);
    const gapPx = probe.getBoundingClientRect().width;
    probe.remove();
    tl.fromTo(o.slot, { width: o.slot.getBoundingClientRect().width }, { width: gapPx, duration: 0.6, ease: "power3.inOut" });
    tl.to(o.root.querySelectorAll("[data-loader-label]"), { autoAlpha: 0, duration: 0.3 }, "<");
    tl.add(() => {
      // fly the full-size target down from the loader's rect (scaling a big SVG down stays crisp)
      const a = o.row.getBoundingClientRect();
      const b = o.target.getBoundingClientRect();
      gsap.set(o.target, {
        visibility: "visible", transformOrigin: "50% 50%",
        x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: a.width / b.width,
      });
      o.root.style.background = "transparent";
      o.row.style.visibility = "hidden";
      o.onFly?.();
      gsap.to(o.target, { x: 0, y: 0, scale: 1, duration: 1.2, ease: "power3.inOut", clearProps: "transform", onComplete: finish });
    });
  });
}
