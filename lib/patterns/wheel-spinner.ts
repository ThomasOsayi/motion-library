/* Pattern: wheel-spinner (see PATTERNS.md). Needs gsap.
   One or more SVG discs (viewBox 0 0 500 500) with their terms laid round the rim; one button spins every
   wheel at once to a new random term (3 to 5 full turns plus the offset, 2 to 2.5s power4.out). The term that
   stops at the indicator on the right turns bold and solid, the others sit at 30%; a "View" link gets the
   picks as query params. Terms read outward from the hub and break onto two lines when they hold two words.

   wheelTerms(["Street Art", "Campaign"]) -> positions for <text> (x, y, rotate, lines) at radius 225.
   const spin = wheelSpinner([{ group, terms, key }], { onDone(picks) {} });  spin.spin(); spin.kill(); */

import gsap from "gsap";

export type WheelTerm = { label: string; slug: string; x: number; y: number; rotate: number; lines: string[] };

export function wheelTerms(labels: string[], radius = 225, c = 250): WheelTerm[] {
  const step = 360 / labels.length;
  return labels.map((label, i) => {
    const deg = i * step, rad = (deg * Math.PI) / 180;
    const x = +(c + radius * Math.cos(rad)).toFixed(2), y = +(c + radius * Math.sin(rad)).toFixed(2);
    const words = label.split(" ");
    const lines = words.length > 1 && label.length > 9 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [label];
    return { label, slug: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"), x, y, rotate: deg, lines };
  });
}

export type Wheel = { group: SVGGElement; terms: SVGTextElement[]; key: string };

export function wheelSpinner(wheels: Wheel[], o: { onDone?: (picks: Record<string, number>) => void; onStart?: () => void } = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = wheels.map((w) => ({ ...w, step: 360 / w.terms.length, index: 0, angle: 0 }));
  let spinning = false;
  const tweens: gsap.core.Tween[] = [];
  const mark = (s: (typeof state)[number]) => s.terms.forEach((t, i) => t.classList.toggle("is-active", i === s.index));
  state.forEach((s) => { s.group.setAttribute("transform", "rotate(0 250 250)"); mark(s); });

  const spin = () => {
    if (spinning) return;
    spinning = true; o.onStart?.();
    let done = 0;
    state.forEach((s) => {
      s.terms.forEach((t) => t.classList.remove("is-active"));
      let next = s.index;
      while (next === s.index && s.terms.length > 1) next = Math.floor(Math.random() * s.terms.length);
      const turns = 3 + Math.floor(Math.random() * 3);
      const target = s.angle - (360 * turns + next * s.step - s.index * s.step);
      s.index = next;
      const p = { a: s.angle };
      tweens.push(gsap.to(p, {
        a: target, duration: RM ? 0.6 : 2 + Math.random() * 0.5, ease: "power4.out",
        onUpdate: () => s.group.setAttribute("transform", `rotate(${p.a} 250 250)`),
        onComplete: () => {
          s.angle = target; mark(s);
          if (++done === state.length) { spinning = false; o.onDone?.(Object.fromEntries(state.map((x) => [x.key, x.index]))); }
        },
      }));
    });
  };
  return { spin, get spinning() { return spinning; }, kill() { tweens.forEach((t) => t.kill()); } };
}
