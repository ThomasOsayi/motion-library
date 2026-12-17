/* Pattern: line-draw-scene-hero (see PATTERNS.md). Needs gsap.
   An SVG line illustration that draws itself stroke by stroke, then a character walks in and settles,
   the way a hand-drawn explainer film plays (built after a valuer site whose hero is three videos:
   the mascot runs into a house, the room draws itself, the mascot curls up on the sofa).

   Mark up the art, then let lineDrawScene build a paused timeline from data attributes:
     <path data-draw="0.25 0.6" ... />     stroke drawn with stroke-dashoffset from 0.25s for 0.6s
     <circle data-pop="2.75 0.3" ... />    scales up from its centre (a sun, a dot)
     <path data-fill="4.1 0.25" ... />     fill fades in (fill-opacity 0 to 1)
     <g data-fade="3.4 0.3"> ... </g>      whole group fades in
   const tl = lineDrawScene(svg, { ease: "power1.inOut", root: roomGroup });  tl.play();

   walkCycle(legs, { swing: 24, period: 0.34 }) swings leg groups round their hip (diagonal pairs in
   phase, the way four-legged trots read) and returns the looping timeline; bob() adds a body bounce.
   onceThisSession(key) is true the first time it is asked in a tab, so the film plays once per visit;
   ?intro=1 forces it, ?intro=0 skips it. Reduced motion: call tl.progress(1) and show the end state. */

import gsap from "gsap";

export type LineDrawOpts = { ease?: string; root?: Element; speed?: number };

const pair = (v: string | undefined) => {
  const [a, b] = (v || "0 0.5").trim().split(/\s+/).map(Number);
  return [a || 0, b ?? 0.5] as const;
};

export function lineDrawScene(svg: Element, o: LineDrawOpts = {}) {
  const root = o.root ?? svg;
  const k = 1 / (o.speed ?? 1);
  const ease = o.ease ?? "power1.inOut";
  const tl = gsap.timeline({ paused: true });
  root.querySelectorAll<SVGGeometryElement>("[data-draw]").forEach((el) => {
    const [at, dur] = pair(el.dataset.draw);
    const len = Math.ceil(el.getTotalLength ? el.getTotalLength() : 1000) + 2;
    gsap.set(el, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len });
    tl.to(el, { strokeDashoffset: 0, duration: dur * k, ease }, at * k);
  });
  root.querySelectorAll<SVGElement>("[data-pop]").forEach((el) => {
    const [at, dur] = pair(el.dataset.pop);
    gsap.set(el, { scale: 0, transformOrigin: "50% 50%", transformBox: "fill-box" });
    tl.to(el, { scale: 1, duration: dur * k, ease: "back.out(1.6)" }, at * k);
  });
  root.querySelectorAll<SVGElement>("[data-fill]").forEach((el) => {
    const [at, dur] = pair(el.dataset.fill);
    gsap.set(el, { fillOpacity: 0 });
    tl.to(el, { fillOpacity: 1, duration: dur * k, ease: "power1.out" }, at * k);
  });
  root.querySelectorAll<SVGElement>("[data-fade]").forEach((el) => {
    const [at, dur] = pair(el.dataset.fade);
    gsap.set(el, { opacity: 0 });
    tl.to(el, { opacity: 1, duration: dur * k, ease: "power1.out" }, at * k);
  });
  return tl;
}

export type WalkOpts = { swing?: number; period?: number };

/** legs: [frontA, frontB, backA, backB] groups; A legs swing together with the opposite B legs. */
export function walkCycle(legs: (Element | null)[], o: WalkOpts = {}) {
  const swing = o.swing ?? 24, half = (o.period ?? 0.34) / 2;
  const tl = gsap.timeline({ repeat: -1, paused: true });
  legs.forEach((leg, i) => {
    if (!leg) return;
    const dir = i === 0 || i === 3 ? 1 : -1;
    gsap.set(leg, { transformBox: "fill-box", transformOrigin: "50% 0%", rotate: swing * dir });
    tl.to(leg, { rotate: -swing * dir, duration: half, ease: "sine.inOut" }, 0).to(leg, { rotate: swing * dir, duration: half, ease: "sine.inOut" }, half);
  });
  return tl;
}

export function bob(el: Element | null, lift = 4, period = 0.34) {
  if (!el) return gsap.timeline();
  return gsap.timeline({ repeat: -1, paused: true }).to(el, { y: -lift, duration: period / 4, ease: "sine.out" }).to(el, { y: 0, duration: period / 4, ease: "sine.in" });
}

export function onceThisSession(key: string) {
  try {
    const q = new URLSearchParams(location.search).get("intro");
    if (q === "1") return true;
    if (q === "0") return false;
    if (sessionStorage.getItem(key) === "1") return false;
    sessionStorage.setItem(key, "1");
  } catch { /* storage blocked: play it */ }
  return true;
}
