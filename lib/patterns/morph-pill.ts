/* Pattern: morph-pill (see PATTERNS.md). Needs gsap.
   A row of pill labels where only the current one shows. Switching hides the old pill and grows the new
   one out of the old pill's width and colour (.5s power4.inOut), fading the new label in at .2s, so the
   pill looks like one object that stretches and repaints. Pair it with a "pressable" pill: a dark copy
   offset .15em below and the face dropping onto it on hover.

   Markup: <div class="pills"><span class="pill"><span class="face"><span class="ghost">Name</span><span class="label">Name</span></span></span>...</div>
   CSS: .pill:not(.is-on){display:none}  .ghost{visibility:hidden}  .label{position:absolute;left:50%;transform:translateX(-50%)}

   const p = morphPill(container, { start: 3 }); p.go(0); */

import gsap from "gsap";

export type MorphPillOpts = { start?: number; reduced?: boolean; face?: string; label?: string };

export function morphPill(container: HTMLElement, o: MorphPillOpts = {}) {
  const pills = [...container.children] as HTMLElement[];
  const faceSel = o.face ?? ".face", labelSel = o.label ?? ".label";
  let cur = o.start ?? 0;
  pills.forEach((p, i) => p.classList.toggle("is-on", i === cur));
  const go = (i: number) => {
    if (i === cur) return;
    const old = pills[cur], next = pills[i];
    const oldFace = old.querySelector<HTMLElement>(faceSel)!;
    const w = oldFace.clientWidth, bg = getComputedStyle(oldFace).backgroundColor;
    old.classList.remove("is-on");
    next.classList.add("is-on");
    cur = i;
    if (o.reduced) return;
    const face = next.querySelector<HTMLElement>(faceSel)!;
    gsap.from(face, { width: w, backgroundColor: bg, duration: 0.5, ease: "power4.inOut", clearProps: "width,backgroundColor" });
    const label = next.querySelector<HTMLElement>(labelSel);
    if (label) gsap.fromTo(label, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, delay: 0.2, ease: "power2.in" });
  };
  return { go, get index() { return cur; } };
}
