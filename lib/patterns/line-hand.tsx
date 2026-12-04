/* Pattern: line-hand (see PATTERNS.md). Needs gsap.
   A rigged, hand-drawn style line-art hand built from SVG primitives: sleeve with cuff, palm,
   four fingers and a thumb, each a joint you can bend (angle) and curl (0 = straight, 1 = fist),
   coming out of a black hole. Every outline has pathLength=1 so it can draw itself on, fills fade
   in after, and poses tween number by number (no path morphing), so a hand can count, wave, point,
   snap or close into a fist on a timeline or scrubbed by scroll.

   <svg viewBox="-110 -150 220 260"><LineHand pose="peace" x={0} y={0} rot={-10} /></svg>
   const g = svg.querySelector("[data-lh]");
   drawOn(svg).play(); wiggle(g); poseTo(g, "fist", { duration: .4 });

   Options per hand: x, y, rot (deg, around the wrist), scale, flip (mirror for a left hand),
   hole (draw the black hole), cuff (sleeve style "button" | "plain" | "stripe"), stroke width. */
import gsap from "gsap";
import type { ReactNode } from "react";

export type Finger = { a: number; c: number };
export type HandPose = { f: [Finger, Finger, Finger, Finger]; t: Finger };

const F = (a: number, c = 0): Finger => ({ a, c });
export const POSES = {
  open: { f: [F(-9), F(-2), F(5), F(13)], t: F(-58) },
  spread: { f: [F(-20), F(-6), F(7), F(22)], t: F(-70) },
  peace: { f: [F(-14), F(9), F(4, 1), F(8, 1)], t: F(26, 0.55) },
  point: { f: [F(-3), F(2, 1), F(6, 1), F(9, 1)], t: F(30, 0.5) },
  fist: { f: [F(-2, 1), F(0, 1), F(3, 1), F(6, 1)], t: F(34, 0.45) },
  thumb: { f: [F(-2, 1), F(0, 1), F(3, 1), F(6, 1)], t: F(-88, 0) },
  ok: { f: [F(-34, 0.72), F(2), F(11), F(22)], t: F(-18, 0.28) },
  snap: { f: [F(-4, 1), F(-16, 0.35), F(5, 1), F(9, 1)], t: F(-4, 0.15) },
  pinch: { f: [F(-26, 0.42), F(-4, 0.8), F(3, 0.9), F(8, 0.95)], t: F(8, 0.15) },
  rock: { f: [F(-10), F(2, 1), F(5, 1), F(16)], t: F(30, 0.5) },
  three: { f: [F(-14), F(-2), F(10), F(9, 1)], t: F(30, 0.5) },
} satisfies Record<string, HandPose>;
export type PoseName = keyof typeof POSES;

/* rig dimensions */
const BASE_X = [-21, -7, 7, 21], BASE_Y = -60, LEN = [50, 56, 50, 39], LMIN = 22, FW = 16;
const T_X = -25, T_Y = -24, T_LEN = 38, T_W = 17;

const fLen = (i: number, c: number) => LMIN + (LEN[i] - LMIN) * (1 - c);
const tLen = (c: number) => T_LEN * (1 - 0.55 * c);
const knuck = (L: number) => `M-4 ${(-L * 0.45).toFixed(2)} q4 2.6 8 0`;
/* capsule rounded at both ends (thumb, drawn in front of the palm) */
const pill = (L: number, w: number, base: number) => { const b = w / 2, t = b - 1; return `M${-b} ${base - b} L${-t} ${(-L + t).toFixed(2)} C${-t} ${(-L - t * 0.34).toFixed(2)} ${t} ${(-L - t * 0.34).toFixed(2)} ${t} ${(-L + t).toFixed(2)} L${b} ${base - b} C${b} ${base + b * 0.34} ${-b} ${base + b * 0.34} ${-b} ${base - b} Z`; };
/* slightly tapered capsule: wider at the knuckle, rounder at the tip */
const caps = (L: number, w: number, base: number) => { const b = w / 2, t = b - 1, r = t; return `M${-b} ${base} L${-t} ${(-L + r).toFixed(2)} C${-t} ${(-L - r * 0.34).toFixed(2)} ${t} ${(-L - r * 0.34).toFixed(2)} ${t} ${(-L + r).toFixed(2)} L${b} ${base} Z`; };
const knuck2 = (L: number) => `M-3 ${(-L * 0.74).toFixed(2)} q3 1.8 6 0`;
const nail = (L: number) => `M-3.4 ${(-L + 10).toFixed(2)} v-2.4 a3.4 3.4 0 0 1 6.8 0 v2.4`;

function fingerGeom(i: number, f: Finger) {
  const L = fLen(i, f.c);
  return { tr: `translate(${BASE_X[i]} ${BASE_Y}) rotate(${f.a.toFixed(2)})`, d: caps(L, FW, 14), k: knuck(L), k2: knuck2(L), n: nail(L), no: f.c > 0.6 ? 0 : 1 };
}
function thumbGeom(t: Finger) {
  const L = tLen(t.c);
  return { tr: `translate(${T_X} ${T_Y}) rotate(${t.a.toFixed(2)})`, d: pill(L, T_W, 10), k: `M-4 ${(-L * 0.5).toFixed(2)} q4 2.6 8 0`, n: nail(L + 1) };
}

export function resolvePose(p: PoseName | HandPose): HandPose {
  const s = typeof p === "string" ? POSES[p] : p;
  return { f: s.f.map((x) => ({ ...x })) as HandPose["f"], t: { ...s.t } };
}

type Props = {
  pose?: PoseName | HandPose; x?: number; y?: number; rot?: number; scale?: number; flip?: boolean;
  hole?: boolean; cuff?: "button" | "plain" | "stripe"; sw?: number; ink?: string; paper?: string; id?: string; children?: ReactNode;
};

/** One rigged hand as an SVG <g>. The wrist sits at (x, y); fingers point up before `rot`. */
export function LineHand({ pose = "open", x = 0, y = 0, rot = 0, scale = 1, flip = false, hole = true, cuff = "button", sw = 3.4, ink = "#141414", paper = "#fff", id, children }: Props) {
  const P = resolvePose(pose);
  const s = { stroke: ink, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const d = { ...s, strokeWidth: sw * 0.68, fill: "none" };
  const fills = { fill: paper };
  return (
    <g data-lh={id ?? ""} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`}>
      <g data-lh-body="">
        {hole && <ellipse data-lh-hole="" cx="0" cy="58" rx="42" ry="14" fill={ink} />}
        {/* sleeve */}
        <path className="lh-s" pathLength={1} {...s} {...fills} d="M-27 -4 C-28 18 -29 40 -30 58 L30 58 C29 40 28 18 27 -4 Z" />
        {cuff === "button" && <>
          <path className="lh-s" pathLength={1} {...d} d="M-28.4 24 C-10 26.5 10 26.5 28.4 24" />
          <circle className="lh-s" pathLength={1} {...d} {...fills} cx="15" cy="12" r="3.4" />
        </>}
        {cuff === "stripe" && <>
          <path className="lh-s" pathLength={1} {...d} d="M-27.6 12 L27.6 12" />
          <path className="lh-s" pathLength={1} {...d} d="M-28 22 L28 22" />
        </>}
        {cuff === "plain" && <path className="lh-s" pathLength={1} {...d} d="M-28 20 C-10 23 10 23 28 20" />}
        {/* fingers, behind the palm */}
        {P.f.map((f, i) => {
          const g = fingerGeom(i, f);
          return (
            <g key={i} data-lh-f={i} transform={g.tr}>
              <path className="lh-s" data-o="" pathLength={1} {...s} {...fills} d={g.d} />
              <path className="lh-s" data-k="" pathLength={1} {...d} d={g.k} />
              {i < 3 && <path className="lh-s" data-k2="" pathLength={1} {...d} d={g.k2} opacity={g.no} />}
              {i === 0 && <path className="lh-s" data-n="" pathLength={1} {...d} d={g.n} opacity={g.no} />}
            </g>
          );
        })}
        {/* palm */}
        <path className="lh-s" pathLength={1} {...s} {...fills} d="M-25 0 C-32 -18 -34 -46 -30 -62 Q-28 -71 -17 -71 L17 -71 Q29 -71 30.5 -60 C34 -42 32 -18 25 0 Z" />
        <path className="lh-s" pathLength={1} {...d} d="M-15 -24 C-9 -15 0 -13 7 -15" />
        {/* thumb, in front */}
        {(() => {
          const g = thumbGeom(P.t);
          return (
            <g data-lh-t="" transform={g.tr}>
              <path className="lh-s" data-o="" pathLength={1} {...s} {...fills} d={g.d} />
              <path className="lh-s" data-k="" pathLength={1} {...d} d={g.k} />
              <path className="lh-s" data-n="" pathLength={1} {...d} d={g.n} />
            </g>
          );
        })()}
        {hole && <path data-lh-lip="" fill={ink} d="M-42 58 A42 14 0 0 0 42 58 Z" />}
      </g>
      {children}
    </g>
  );
}

type HandEl = SVGGElement & { _pose?: HandPose };

/** Apply a pose to a rendered hand immediately. */
export function setPose(g: Element, pose: PoseName | HandPose) {
  const P = resolvePose(pose), el = g as HandEl;
  el.querySelectorAll<SVGGElement>("[data-lh-f]").forEach((fg) => {
    const i = +fg.dataset.lhF!, geo = fingerGeom(i, P.f[i]);
    fg.setAttribute("transform", geo.tr);
    fg.querySelector("[data-o]")!.setAttribute("d", geo.d);
    fg.querySelector("[data-k]")?.setAttribute("d", geo.k);
    const k2 = fg.querySelector("[data-k2]"); if (k2) { k2.setAttribute("d", geo.k2); k2.setAttribute("opacity", String(geo.no)); }
    const n = fg.querySelector("[data-n]"); if (n) { n.setAttribute("d", geo.n); n.setAttribute("opacity", String(geo.no)); }
  });
  const tg = el.querySelector<SVGGElement>("[data-lh-t]");
  if (tg) {
    const geo = thumbGeom(P.t);
    tg.setAttribute("transform", geo.tr);
    tg.querySelector("[data-o]")!.setAttribute("d", geo.d);
    tg.querySelector("[data-k]")?.setAttribute("d", geo.k); tg.querySelector("[data-n]")?.setAttribute("d", geo.n);
  }
  el._pose = P;
}

const flat = (p: HandPose) => [...p.f.flatMap((f) => [f.a, f.c]), p.t.a, p.t.c];
const unflat = (a: number[]): HandPose => ({ f: [0, 1, 2, 3].map((i) => ({ a: a[i * 2], c: a[i * 2 + 1] })) as HandPose["f"], t: { a: a[8], c: a[9] } });

/** Tween a hand from its current pose to another. Returns the tween (usable in timelines / scrub). */
export function poseTo(g: Element, to: PoseName | HandPose, o: gsap.TweenVars = {}, from?: PoseName | HandPose) {
  const el = g as HandEl;
  const A = flat(from ? resolvePose(from) : el._pose ?? resolvePose("open")), B = flat(resolvePose(to));
  const st = { p: 0 };
  return gsap.to(st, {
    p: 1, duration: 0.5, ease: "back.out(2)", ...o,
    onUpdate() { setPose(el, unflat(A.map((v, i) => v + (B[i] - v) * st.p))); (o.onUpdate as (() => void) | undefined)?.(); },
  });
}

/** Outlines draw themselves on, white fills fade in behind, the hole opens. */
export function drawOn(scope: Element, o: { duration?: number; stagger?: number; delay?: number; paused?: boolean } = {}) {
  const lines = [...scope.querySelectorAll<SVGElement>(".lh-s, .lh-x")];
  const holes = [...scope.querySelectorAll<SVGElement>("[data-lh-hole],[data-lh-lip]")];
  const tl = gsap.timeline({ paused: o.paused ?? false, delay: o.delay ?? 0 });
  gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1, fillOpacity: 0 });
  gsap.set(holes, { scale: 0, transformOrigin: "50% 50%" });
  tl.to(holes, { scale: 1, duration: 0.45, ease: "back.out(2.4)" }, 0)
    .to(lines, { strokeDashoffset: 0, duration: o.duration ?? 0.7, stagger: o.stagger ?? 0.025, ease: "power2.inOut" }, 0.05)
    .to(lines, { fillOpacity: 1, duration: 0.35, stagger: o.stagger ?? 0.025, ease: "none" }, 0.35);
  return tl;
}

/** Instantly show everything drawn (reduced motion, or after a draw). */
export function drawn(scope: Element) {
  gsap.set(scope.querySelectorAll(".lh-s, .lh-x"), { strokeDasharray: "none", strokeDashoffset: 0, fillOpacity: 1 });
  gsap.set(scope.querySelectorAll("[data-lh-hole],[data-lh-lip]"), { scale: 1 });
}

/** Idle life: the hand rocks around its wrist, optional finger twitch between two poses. */
export function wiggle(g: Element, o: { deg?: number; period?: number; alt?: PoseName | HandPose; base?: PoseName | HandPose } = {}) {
  const body = g.querySelector("[data-lh-body]") ?? g;
  const tw: (gsap.core.Tween | gsap.core.Timeline)[] = [];
  tw.push(gsap.fromTo(body, { rotation: -(o.deg ?? 4) }, { rotation: o.deg ?? 4, svgOrigin: "0 50", duration: (o.period ?? 1.6) / 2, ease: "sine.inOut", yoyo: true, repeat: -1 }));
  if (o.alt) {
    const base = o.base ?? (g as HandEl)._pose ?? "open";
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 });
    tl.add(poseTo(g, o.alt, { duration: 0.28, ease: "power2.out" }, base)).add(poseTo(g, base, { duration: 0.45, ease: "back.out(2.2)" }, o.alt), "+=0.35");
    tw.push(tl);
  }
  return { kill: () => tw.forEach((t) => t.kill()) };
}

/** Motion marks (arcs, dashes) that flick on and off like a cartoon. Give them class "lh-x" too. */
export function flicker(els: Element[] | NodeListOf<Element>, o: { period?: number } = {}) {
  return gsap.to(els, { opacity: 0.15, scale: 0.86, transformOrigin: "50% 50%", duration: (o.period ?? 0.5), ease: "steps(2)", yoyo: true, repeat: -1, stagger: 0.12 });
}
