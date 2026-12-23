/* Pattern: blur-lines (see PATTERNS.md). Needs gsap + ScrollTrigger.
   Headings rise into focus line by line: every line starts hidden 10px blurred and 1.15rem low and
   settles (autoAlpha, filter, y) over 1.125s power2.out, .21s apart, the first time the heading's top
   passes 92% of the viewport. Headings already on screen at load reveal on the next frame.
   A "line" is each direct child element of the target (a caps line, a script line); a child whose text
   holds newlines is split at them; a target with no children is split at its own newlines.
   The motion layer is an inner span, so padding / negative margins on it keep script swashes unclipped.

   const kill = blurLines(root.querySelectorAll(".fm-stack"), { reduced });  // returns a cleanup */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type BlurLinesOpts = {
  duration?: number;
  stagger?: number;
  ease?: string;
  blur?: number;
  /** css length the lines rise from */
  y?: string;
  /** ScrollTrigger start */
  start?: string;
  reduced?: boolean;
  lineClass?: string;
};

function wrap(el: HTMLElement, cls: string) {
  if (el.querySelector(`:scope > .${cls}`)) return;
  const m = document.createElement("span");
  m.className = cls;
  while (el.firstChild) m.appendChild(el.firstChild);
  el.appendChild(m);
}

function prepare(t: HTMLElement, cls: string): HTMLElement[] {
  if (t.dataset.blPrepared === "1") return [...t.querySelectorAll<HTMLElement>(`.${cls}`)];
  t.dataset.blPrepared = "1";
  const split = (host: HTMLElement, text: string) => {
    host.textContent = "";
    text.split("\n").map((s) => s.trim()).filter(Boolean).forEach((s) => {
      const line = document.createElement("span");
      line.style.display = "block";
      line.textContent = s;
      host.appendChild(line);
      wrap(line, cls);
    });
  };
  const kids = [...t.children] as HTMLElement[];
  if (!kids.length) split(t, t.textContent || "");
  else kids.forEach((k) => {
    const lines = (k.textContent || "").split("\n").map((s) => s.trim()).filter(Boolean);
    if (lines.length > 1 && k.children.length === 0) split(k, k.textContent || "");
    else wrap(k, cls);
  });
  return [...t.querySelectorAll<HTMLElement>(`.${cls}`)];
}

export function blurLines(targets: Iterable<HTMLElement> | ArrayLike<HTMLElement>, o: BlurLinesOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const cls = o.lineClass ?? "bl-motion";
  const dur = o.duration ?? 1.125, stag = o.stagger ?? 0.21, ease = o.ease ?? "power2.out";
  const from = { autoAlpha: 0, filter: `blur(${o.blur ?? 10}px)`, y: o.y ?? "1.15rem" };
  const to = { autoAlpha: 1, filter: "blur(0px)", y: 0 };
  const list = Array.from(targets as ArrayLike<HTMLElement>);
  const triggers: ScrollTrigger[] = [];
  const tweens: gsap.core.Tween[] = [];
  let raf = 0, alive = true;
  const play = (lines: HTMLElement[]) => tweens.push(gsap.fromTo(lines, from, { ...to, duration: dur, ease, stagger: stag, overwrite: "auto", onComplete: () => { gsap.set(lines, { clearProps: "filter,transform" }); } }));
  const now: HTMLElement[][] = [];
  list.forEach((t) => {
    const lines = prepare(t, cls);
    if (!lines.length) return;
    if (o.reduced) { gsap.set(lines, { clearProps: "all" }); return; }
    gsap.set(lines, from);
    const r = t.getBoundingClientRect();
    if (r.top < innerHeight * 0.92 && r.bottom > 0) { now.push(lines); return; }
    triggers.push(ScrollTrigger.create({ trigger: t, start: o.start ?? "top 92%", once: true, onEnter: () => play(lines) }));
  });
  if (now.length) raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => { if (alive) now.forEach(play); }); });
  return () => { alive = false; cancelAnimationFrame(raf); triggers.forEach((x) => x.kill()); tweens.forEach((x) => x.kill()); };
}
