/* Pattern: scramble-text (see PATTERNS.md). Needs gsap.
   Monospace label reveal like a terminal: glyphs type in from left to right as random symbols
   (# $ * @ % ...), then resolve into the real characters a beat behind; hide() runs it backwards.
   Spaces show as "_" while scrambled, brackets stay put. A hidden copy keeps the layout width, so
   nothing jumps. setText() swaps the text and replays (rotating header messages, cursor labels).

   <span data-scramble>[ We are here ]</span>
   const s = makeScramble(el); s.play(); s.hide(); s.setText("New label"); s.kill(); */

import gsap from "gsap";

export type ScrambleOpts = { chars?: string[]; duration?: number; perChar?: number; delay?: number; keepSpace?: boolean };
const DEF = ["#", "#", "#", "#", "#", "$", "*", "@", "(", "0", "%", "1", ">"];
const KEEP: Record<string, string> = { " ": "_", "[": "[", "]": "]", "(": "(", ")": ")" };

export function makeScramble(el: HTMLElement, o: ScrambleOpts = {}) {
  const chars = o.chars ?? DEF;
  let text = el.dataset.text ?? el.textContent ?? "";
  el.textContent = "";
  el.style.position = el.style.position || "relative";
  const ghost = document.createElement("span");
  ghost.style.cssText = "opacity:0;white-space:pre";
  ghost.setAttribute("aria-hidden", "true");
  const live = document.createElement("span");
  live.style.cssText = "position:absolute;left:0;top:0;white-space:pre";
  live.setAttribute("aria-hidden", "true");
  const sr = document.createElement("span");
  sr.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";
  el.append(ghost, live, sr);
  let rnd = "", tl: gsap.core.Timeline | null = null;
  const setup = () => {
    ghost.textContent = text; sr.textContent = text;
    rnd = [...text].map((c) => (c in KEEP ? (o.keepSpace && c === " " ? " " : KEEP[c]) : chars[(Math.random() * chars.length) | 0])).join("");
  };
  setup();
  const st = { shown: 0, real: 0 };
  const paint = () => {
    const n = Math.round(st.shown), r = Math.round(st.real);
    live.textContent = text.slice(0, Math.min(r, n)) + rnd.slice(Math.min(r, n), n);
  };
  const dur = () => (o.duration ?? 0.25) + text.length * (o.perChar ?? 0.005);
  const play = (delay = o.delay ?? 0) => {
    tl?.kill(); setup(); st.shown = 0; st.real = 0; paint();
    const d = dur();
    tl = gsap.timeline({ delay, onUpdate: paint });
    tl.to(st, { shown: text.length, ease: "power2.out", duration: d }, 0)
      .to(st, { real: text.length, ease: "power2.inOut", duration: d * 1.4 }, d * 0.45);
    return tl;
  };
  const hide = (cb?: () => void) => {
    tl?.kill();
    const d = dur() * 0.8;
    tl = gsap.timeline({ onUpdate: paint, onComplete: () => cb?.() });
    tl.to(st, { real: 0, ease: "power2.in", duration: d }, 0).to(st, { shown: 0, ease: "power2.in", duration: d }, d * 0.35);
    return tl;
  };
  const show = () => { tl?.kill(); st.shown = st.real = text.length; paint(); };
  const clear = () => { tl?.kill(); st.shown = st.real = 0; paint(); };
  const setText = (t: string, playIt = true) => { text = t; setup(); if (playIt) play(0); else show(); };
  return { play, hide, show, clear, setText, get text() { return text; }, kill: () => { tl?.kill(); el.textContent = text; } };
}
export type Scramble = ReturnType<typeof makeScramble>;
