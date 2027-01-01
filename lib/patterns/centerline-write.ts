/* Pattern: centerline-write (see PATTERNS.md). Needs gsap (+ ScrollTrigger for scroll mode).
   Handwriting that writes itself: the artwork inside an <svg> (script lettering, a signature, a drawn mark)
   is moved into a group masked by one thick round-capped stroke that runs along a centreline, and the
   stroke's dash offset runs from its length to 0 (2.2s power2.inOut by default), so the ink appears in
   writing order. Give your own centreline (`d`, in the svg's viewBox units) or let it build one that loops
   along the artwork's bounding box like joined-up writing. Modes: "scroll" plays once at top 80% (at once if
   already in view), "hover" plays on enter of a parent and reverses on leave, "manual" returns the
   timeline. Also `drawRoutes(svg)` for plain line art such as a run route: every path draws 0 -> 100% with
   stroke dashes (2s power2.inOut, optional delay) when it scrolls to 80%.

   const w = centerlineWrite(svg, { mode: "hover", hoverTarget: card, strokeWidth: 14 });
   w.kill();
*/

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);
const NS = "http://www.w3.org/2000/svg";

export type CenterlineOpts = {
  d?: string;
  strokeWidth?: number;
  duration?: number;
  ease?: string;
  mode?: "scroll" | "hover" | "manual";
  hoverTarget?: Element | null;
  start?: string;
  /** loops per em of artwork height when building the centreline automatically */
  loops?: number;
  reduced?: boolean;
};

/** a joined-up loop path across a box: down-up strokes that travel right, like cursive */
export function loopLine(x: number, y: number, w: number, h: number, loops = 0) {
  const n = loops || Math.max(3, Math.round(w / (h * 0.42)));
  const step = w / n;
  let d = `M${x - step * 0.3} ${y + h * 0.75}`;
  for (let i = 0; i < n; i++) {
    const x0 = x + i * step;
    d += ` C${x0 + step * 0.1} ${y - h * 0.1} ${x0 + step * 0.55} ${y - h * 0.1} ${x0 + step * 0.5} ${y + h * 0.5}`;
    d += ` S${x0 + step * 0.9} ${y + h * 1.1} ${x0 + step * 1.15} ${y + h * 0.6}`;
  }
  return d;
}

export function centerlineWrite(svg: SVGSVGElement, o: CenterlineOpts = {}) {
  const dur = o.duration ?? 2.2, ease = o.ease ?? "power2.inOut", mode = o.mode ?? "scroll";
  const uid = `cw-${Math.random().toString(36).slice(2, 8)}`;
  const group = document.createElementNS(NS, "g");
  const kids = Array.from(svg.childNodes).filter((n) => !(n.nodeType === 1 && (n as Element).tagName.toLowerCase() === "defs"));
  kids.forEach((n) => group.appendChild(n));
  svg.appendChild(group);
  let bb = { x: 0, y: 0, width: 100, height: 40 };
  try { const b = group.getBBox(); if (b.width) bb = b; } catch { /* not rendered yet */ }
  const sw = o.strokeWidth ?? bb.height * 0.95;
  const defs = document.createElementNS(NS, "defs");
  const mask = document.createElementNS(NS, "mask");
  mask.setAttribute("id", `${uid}-m`);
  mask.setAttribute("maskUnits", "userSpaceOnUse");
  const vb = (svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
  if (vb.length === 4) { mask.setAttribute("x", String(vb[0] - 50)); mask.setAttribute("y", String(vb[1] - 50)); mask.setAttribute("width", String(vb[2] + 100)); mask.setAttribute("height", String(vb[3] + 100)); }
  const stroke = document.createElementNS(NS, "path");
  stroke.setAttribute("d", o.d ?? loopLine(bb.x, bb.y, bb.width, bb.height, o.loops));
  stroke.setAttribute("fill", "none");
  stroke.setAttribute("stroke", "#fff");
  stroke.setAttribute("stroke-width", String(sw));
  stroke.setAttribute("stroke-linecap", "round");
  stroke.setAttribute("stroke-linejoin", "round");
  mask.appendChild(stroke); defs.appendChild(mask); svg.appendChild(defs);
  group.setAttribute("mask", `url(#${uid}-m)`);
  const len = stroke.getTotalLength();
  // push the dash a stroke width past the start so the round cap leaves no dot before it plays
  const hid = len + sw;
  gsap.set(stroke, { strokeDasharray: `${len} ${len + sw + 1}`, strokeDashoffset: o.reduced ? 0 : hid });
  const tl = gsap.timeline({ paused: true }).fromTo(stroke, { strokeDashoffset: hid }, { strokeDashoffset: 0, duration: dur, ease, immediateRender: false });
  let st: ScrollTrigger | null = null;
  const offs: (() => void)[] = [];
  if (!o.reduced) {
    if (mode === "hover" && o.hoverTarget) {
      const t = o.hoverTarget;
      const on = () => tl.play(), off = () => tl.reverse();
      t.addEventListener("mouseenter", on); t.addEventListener("mouseleave", off);
      offs.push(() => { t.removeEventListener("mouseenter", on); t.removeEventListener("mouseleave", off); });
    } else if (mode === "scroll") {
      if (svg.getBoundingClientRect().top < innerHeight * 0.8) tl.play();
      else st = ScrollTrigger.create({ trigger: svg, start: o.start ?? "top 80%", once: true, onEnter: () => tl.play() });
    }
  }
  return {
    tl,
    play: () => tl.play(),
    kill: () => {
      st?.kill(); tl.kill(); offs.forEach((f) => f());
      group.removeAttribute("mask"); defs.remove();
      Array.from(group.childNodes).forEach((n) => svg.insertBefore(n, group));
      group.remove();
    },
  };
}

/** draw every path of a line drawing (a route, a mark) when it scrolls into view */
export function drawRoutes(svg: SVGSVGElement, o: { delay?: number; duration?: number; start?: string; reduced?: boolean; now?: boolean } = {}) {
  const paths = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, polyline, line"));
  const lens = paths.map((p) => p.getTotalLength());
  paths.forEach((p, i) => gsap.set(p, { strokeDasharray: `${lens[i]} ${lens[i] + 1}`, strokeDashoffset: o.reduced ? 0 : lens[i] }));
  if (o.reduced) return () => {};
  const play = () => gsap.to(paths, { strokeDashoffset: 0, duration: o.duration ?? 2, ease: "power2.inOut", delay: o.delay ?? 0, stagger: paths.length > 1 ? 0.1 : 0 });
  if (o.now) { const t = play(); return () => t.kill(); }
  const st = ScrollTrigger.create({ trigger: svg, start: o.start ?? "top 80%", once: true, onEnter: play });
  return () => st.kill();
}
