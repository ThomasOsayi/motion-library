/* Pattern: hose-rig (see PATTERNS.md). Needs gsap.
   A tiny 2D puppet rig for layered SVG characters, so GSAP can animate them with the liveliness of a
   Rive or After Effects rig: parts (nested <g> with a pivot) carry x / y / r / s state, joints are
   points pinned to a part, and limbs are "rubber hose" paths drawn between two joints that keep their
   length (they bow when the ends come closer). Hands and shoes ride the limb ends. Pupils look at the
   pointer, eyes blink on a random timer, mouths swap between named shapes, and a small state machine
   (idle / hover / action ...) runs one timeline per state. Rendering only happens while on screen.

   Markup (all coordinates are in the SVG's own viewBox units):
     <g data-part="torso" data-pivot="200 260"> ... <g data-part="head" data-pivot="200 150"> ...
     <path data-limb="armL" data-a="shL" data-b="hL" data-len="120" data-bow="1" />
     <g data-end="hL" data-orient="armL"> (hand drawn at 0,0) </g>
     <circle data-pupil="3.5" /> <g data-eyes> <g data-mouth="smile"> <g data-mouth="open">
   Joints: data-joints='{"shL":[170,230,"torso"],"hL":[120,300]}'  (x, y, optional parent part)

   const rig = hoseRig(svg);            // reads the markup
   gsap.to(rig.j.hL, { x: 90, y: 200, duration: .4, yoyo: true, repeat: -1 });
   gsap.to(rig.p.head, { r: 8 });       // degrees, around its pivot
   rig.mouth("open"); rig.blink();
   const sm = machine({ idle: () => tl1, hover: () => tl2 }, "idle"); sm.to("hover");
   rig.kill(); */

import gsap from "gsap";

export type PartState = { x: number; y: number; r: number; s: number; sx: number; sy: number };
export type JointState = { x: number; y: number };
type M = [number, number, number, number, number, number]; // a b c d e f

const I: M = [1, 0, 0, 1, 0, 0];
const mul = (m: M, n: M): M => [
  m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
];
const apply = (m: M, x: number, y: number) => ({ x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5] });
const inv = (m: M): M => {
  const det = m[0] * m[3] - m[1] * m[2] || 1e-9;
  return [m[3] / det, -m[1] / det, -m[2] / det, m[0] / det, (m[2] * m[5] - m[3] * m[4]) / det, (m[1] * m[4] - m[0] * m[5]) / det];
};
/** name of the closest ancestor part of an element (limbs and ends are drawn in that part's frame) */
function hostPart(el: Element, svg: SVGSVGElement) {
  let pe = el.parentElement;
  while (pe && pe !== (svg as unknown as HTMLElement)) { if ((pe as HTMLElement).dataset?.part) return (pe as HTMLElement).dataset.part!; pe = pe.parentElement; }
  return null;
}

/* shared pointer (client coords) */
const ptr = { x: -1, y: -1, has: false, bound: false };
function bindPointer() {
  if (ptr.bound || typeof window === "undefined") return;
  ptr.bound = true;
  window.addEventListener("pointermove", (e) => { ptr.x = e.clientX; ptr.y = e.clientY; ptr.has = true; }, { passive: true });
}
export const rigPointer = () => { bindPointer(); return ptr; };

export type Rig = ReturnType<typeof hoseRig>;

export function hoseRig(svg: SVGSVGElement, o: { look?: boolean; blink?: boolean; lookEase?: number } = {}) {
  bindPointer();
  const parts: Record<string, { el: SVGGElement; ox: number; oy: number; parent: string | null; st: PartState; m: M }> = {};
  svg.querySelectorAll<SVGGElement>("[data-part]").forEach((el) => {
    const [ox, oy] = (el.dataset.pivot || "0 0").split(/[ ,]+/).map(Number);
    let pe = el.parentElement, parent: string | null = null;
    while (pe && pe !== (svg as unknown as HTMLElement)) { if ((pe as HTMLElement).dataset?.part) { parent = (pe as HTMLElement).dataset.part!; break; } pe = pe.parentElement; }
    parts[el.dataset.part!] = { el, ox, oy, parent, st: { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1 }, m: I };
  });
  const jdef: Record<string, [number, number, string?]> = JSON.parse(svg.dataset.joints || "{}");
  const j: Record<string, JointState> = {};
  const jrest: Record<string, JointState> = {};
  for (const k in jdef) { j[k] = { x: jdef[k][0], y: jdef[k][1] }; jrest[k] = { ...j[k] }; }
  const limbs = [...svg.querySelectorAll<SVGPathElement>("[data-limb]")].map((el) => ({
    el, host: hostPart(el, svg), name: el.dataset.limb!, a: el.dataset.a!, b: el.dataset.b!, len: +(el.dataset.len || 0), bow: +(el.dataset.bow || 1), ax: 0, ay: 0, bx: 0, by: 0,
  }));
  const ends = [...svg.querySelectorAll<SVGGElement>("[data-end]")].map((el) => ({ el, host: hostPart(el, svg), at: el.dataset.end!, orient: el.dataset.orient || "", off: +(el.dataset.off || 0) }));
  const pupils = [...svg.querySelectorAll<SVGElement>("[data-pupil]")].map((el) => ({ el, range: +(el.dataset.pupil || 3), x: 0, y: 0 }));
  const eyes = [...svg.querySelectorAll<SVGGElement>("[data-eyes]")];
  const mouths = [...svg.querySelectorAll<SVGGElement>("[data-mouth]")];
  const p: Record<string, PartState> = {};
  for (const k in parts) p[k] = parts[k].st;
  const look = { x: 0, y: 0, force: null as null | { x: number; y: number } };

  const world = (name: string | null | undefined): M => (name && parts[name] ? parts[name].m : I);
  function partMatrix(name: string): M {
    const pt = parts[name], s = pt.st, rad = (s.r * Math.PI) / 180, c = Math.cos(rad), sn = Math.sin(rad);
    const sx = s.s * s.sx, sy = s.s * s.sy;
    // T(x,y) T(o) R S T(-o)
    const rs: M = [c * sx, sn * sx, -sn * sy, c * sy, 0, 0];
    const loc = mul([1, 0, 0, 1, s.x + pt.ox, s.y + pt.oy], mul(rs, [1, 0, 0, 1, -pt.ox, -pt.oy]));
    return loc;
  }
  const order = Object.keys(parts).sort((a, b) => depth(a) - depth(b));
  function depth(n: string): number { let d = 0, c = parts[n].parent; while (c) { d++; c = parts[c].parent; } return d; }

  function jointWorld(k: string, host: string | null = null) {
    const d = jdef[k]; const pt = j[k];
    const w = apply(world(d?.[2]), pt.x, pt.y);
    return host ? apply(inv(world(host)), w.x, w.y) : w;
  }

  let rect: DOMRect | null = null, rectT = 0;
  function render() {
    for (const n of order) {
      const pt = parts[n]; const loc = partMatrix(n);
      pt.m = pt.parent ? mul(parts[pt.parent].m, loc) : loc;
      pt.el.setAttribute("transform", `matrix(${loc.map((v) => +v.toFixed(3)).join(" ")})`);
    }
    for (const l of limbs) {
      const a = jointWorld(l.a, l.host), b = jointWorld(l.b, l.host);
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001;
      let h = 0;
      if (l.len) h = Math.sqrt(Math.max(0, (l.len * l.len - d * d) * 3 / 16)) * 2 * l.bow;
      const cx = (a.x + b.x) / 2 - (dy / d) * h, cy = (a.y + b.y) / 2 + (dx / d) * h;
      l.ax = a.x; l.ay = a.y; l.bx = b.x; l.by = b.y;
      l.el.setAttribute("d", `M${a.x.toFixed(1)} ${a.y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
      (l as { cx?: number; cy?: number }).cx = cx; (l as { cy?: number }).cy = cy;
    }
    for (const e of ends) {
      const w = jointWorld(e.at, e.host);
      let ang = 0;
      if (e.orient) {
        const l = limbs.find((x) => x.name === e.orient) as (typeof limbs[number] & { cx?: number; cy?: number }) | undefined;
        if (l) ang = (Math.atan2(l.by - (l.cy ?? l.ay), l.bx - (l.cx ?? l.ax)) * 180) / Math.PI;
      }
      e.el.setAttribute("transform", `translate(${w.x.toFixed(1)} ${w.y.toFixed(1)}) rotate(${(ang + e.off).toFixed(1)})`);
    }
    if (o.look !== false && pupils.length) {
      const now = performance.now();
      if (!rect || now - rectT > 400) { rect = svg.getBoundingClientRect(); rectT = now; }
      let tx = 0, ty = 0;
      if (look.force) { tx = look.force.x; ty = look.force.y; }
      else if (ptr.has && rect.width) {
        const cx = rect.left + rect.width / 2, cy = rect.top + rect.height * 0.35;
        const dx = ptr.x - cx, dy = ptr.y - cy, dd = Math.hypot(dx, dy) || 1, k = Math.min(1, dd / 300);
        tx = (dx / dd) * k; ty = (dy / dd) * k;
      }
      const e = o.lookEase ?? 0.12;
      look.x += (tx - look.x) * e; look.y += (ty - look.y) * e;
      for (const pu of pupils) pu.el.setAttribute("transform", `translate(${(look.x * pu.range).toFixed(2)} ${(look.y * pu.range).toFixed(2)})`);
    }
  }

  /* blink on a random timer */
  let blinkCall: gsap.core.Tween | null = null;
  function blink() {
    if (!eyes.length) return;
    gsap.timeline().to(eyes, { scaleY: 0.1, duration: 0.07, ease: "power1.in", transformOrigin: "50% 50%" }).to(eyes, { scaleY: 1, duration: 0.12, ease: "power1.out" });
  }
  function scheduleBlink() {
    blinkCall = gsap.delayedCall(1.8 + Math.random() * 3.6, () => { blink(); if (Math.random() < 0.2) gsap.delayedCall(0.25, blink); scheduleBlink(); });
  }
  if (o.blink !== false) scheduleBlink();

  function mouth(name: string) {
    mouths.forEach((m) => { m.style.opacity = m.dataset.mouth === name ? "1" : "0"; });
  }
  if (mouths.length) mouth(mouths[0].dataset.mouth!);

  /* render loop only while visible */
  let on = false;
  const tick = () => render();
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; gsap.ticker.add(tick); }
    else if (!e.isIntersecting && on) { on = false; gsap.ticker.remove(tick); }
  }, { rootMargin: "120px" });
  io.observe(svg);
  render();

  return {
    svg, p, j, rest: jrest, render, blink, mouth, look,
    /** tween every listed joint back to its rest pose */
    home(keys: string[], vars: gsap.TweenVars = {}) { return keys.map((k) => gsap.to(j[k], { x: jrest[k].x, y: jrest[k].y, duration: 0.4, ease: "power2.out", ...vars })); },
    kill() { io.disconnect(); if (on) gsap.ticker.remove(tick); blinkCall?.kill(); gsap.killTweensOf([...Object.values(p), ...Object.values(j), ...eyes]); },
  };
}

/* ---------- state machine: one timeline per state, the previous one is killed on change ---------- */
export type StateFn = () => gsap.core.Animation | gsap.core.Animation[] | void;
export function machine<S extends string>(states: Record<S, StateFn>, initial: S, o: { onChange?: (s: S, prev: S | null) => void } = {}) {
  let cur: S | null = null, anims: gsap.core.Animation[] = [], lockUntil = 0;
  const api = {
    get state() { return cur; },
    /** go to a state; `hold` keeps it at least that many seconds before another change is accepted */
    to(s: S, hold = 0, force = false) {
      const now = performance.now() / 1000;
      if (!force && now < lockUntil) return;
      if (s === cur && !force) return;
      anims.forEach((a) => a.kill());
      const prev = cur; cur = s;
      const r = states[s]();
      anims = !r ? [] : Array.isArray(r) ? r : [r];
      lockUntil = now + hold;
      o.onChange?.(s, prev);
    },
    kill() { anims.forEach((a) => a.kill()); anims = []; },
  };
  api.to(initial);
  return api;
}

/** helper: a looping sine "breath" on a part or joint value (returns the tween) */
export function wobble(target: object, vars: Record<string, number | string>, dur = 1.2, delay = 0) {
  return gsap.to(target, { ...vars, duration: dur, ease: "sine.inOut", yoyo: true, repeat: -1, delay });
}
