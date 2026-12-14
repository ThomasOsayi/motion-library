/* Pattern: ui-jelly-button (see PATTERNS.md). Needs gsap.
   A pill or tab button that wobbles like jelly on hover, two layers working together:
   1. CSS: the background squashes (individual `scale` .955 x .925 over .15s) while its `transform` scales it back up
      (1/.955, 1/.925 over .35s after .15s on a bounce curve), so it dips and springs back to exactly its size.
      The text block and an optional icon box tilt the other way the same way (rotate 4deg / -18deg, then back).
   2. JS (this module): every letter of the label runs one keyframed wave: 20% down 55% squashed to .3 high and
      tilted 17deg (power2.in), then home on elastic.out(1,.4); .725s per letter, .225s spread over the word.
      Leaving stops the wave and eases letters home in .2s. Fine pointers and full motion only.

   const kill = jellyButtons(root, { selector: "[data-jelly]", text: "[data-jelly-text]" });

   CSS to pair with it (b = button root, bg = background layer, t = text wrap, i = icon box):
     b:hover bg { scale: .955 .925; transform: scale(1.0471, 1.0811);
       transition: scale .15s cubic-bezier(.59,1,.88,1.01), transform .35s .15s cubic-bezier(.34,2.27,.64,1) }
     b:hover t  { translate: .25em .125em; rotate: 4deg; transform: rotate(-4deg) translate(-.25em,-.125em); same transitions }
     b:hover i  { translate: -.5em .25em; rotate: -18deg; transform: rotate(18deg) translate(.5em,-.25em); same transitions }
     bg, t, i   { transition: scale .15s cubic-bezier(.59,1,.88,1.01), transform .15s cubic-bezier(.59,1,.88,1.01) }
     b:active   { scale: .955 .925 } */

import gsap from "gsap";

export type JellyOpts = {
  selector?: string;   // buttons (default [data-jelly])
  text?: string;       // the label inside each button (default [data-jelly-text], falls back to the button)
  hoverRoot?: string;  // optional ancestor that triggers the wave instead (e.g. a whole card), via closest()
  dip?: number;        // yPercent at the bottom of the wave (default 55)
  squash?: number;     // scaleY at the bottom (default .3)
  tilt?: number;       // degrees at the bottom (default 17)
  duration?: number;   // per letter (default .725)
  spread?: number;     // total stagger (default .225)
};

export function jellyButtons(root: HTMLElement, o: JellyOpts = {}) {
  const ok = matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!ok) return () => {};
  const offs: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>(o.selector ?? "[data-jelly]").forEach((btn) => {
    const label = btn.querySelector<HTMLElement>(o.text ?? "[data-jelly-text]") ?? btn;
    const original = label.innerHTML;
    const text = label.textContent ?? "";
    const esc = (s: string) => s.replace(/[&<>"]/g, (m) => `&#${m.charCodeAt(0)};`);
    label.innerHTML =
      `<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${esc(text.trim())}</span>` +
      `<span aria-hidden="true" style="display:inline-block;white-space:pre">` +
      [...text.trim()].map((c) => (c === " " ? " " : `<span data-jc style="display:inline-block">${esc(c)}</span>`)).join("") +
      `</span>`;
    const chars = [...label.querySelectorAll<HTMLElement>("[data-jc]")];
    const tl = gsap.timeline({ paused: true });
    tl.to(chars, {
      keyframes: {
        "0%": { yPercent: 0, scaleY: 1, rotate: 0 },
        "20%": { yPercent: o.dip ?? 55, scaleY: o.squash ?? 0.3, rotate: o.tilt ?? 17, ease: "power2.in" },
        "100%": { yPercent: 0, scaleY: 1, rotate: 0, ease: "elastic.out(1,0.4)" },
      },
      duration: o.duration ?? 0.725,
      stagger: { amount: o.spread ?? 0.225 },
    });
    const trigger = (o.hoverRoot && btn.closest<HTMLElement>(o.hoverRoot)) || btn;
    const enter = () => tl.restart();
    const leave = () => { tl.pause(); gsap.to(chars, { yPercent: 0, scaleY: 1, rotate: 0, duration: 0.2, ease: "power2.out", overwrite: "auto" }); };
    const fin = () => { if (trigger.matches(":focus-visible")) tl.restart(); };
    trigger.addEventListener("mouseenter", enter);
    trigger.addEventListener("mouseleave", leave);
    trigger.addEventListener("focusin", fin);
    offs.push(() => {
      trigger.removeEventListener("mouseenter", enter);
      trigger.removeEventListener("mouseleave", leave);
      trigger.removeEventListener("focusin", fin);
      tl.kill();
      label.innerHTML = original;
    });
  });
  return () => offs.forEach((f) => f());
}
