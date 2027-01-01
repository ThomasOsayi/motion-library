"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND, NAV, CH, LABELS, WORK, SERVICES, PROCESS, PROOF, FAQ, END, FOOT } from "./content";
import { Logo, Arrow, Partner } from "./art";
import { strataBlock, type StrataLayer, type CamKey, type Curve } from "@/lib/patterns/strata-block";
import { sectionWorld, band, type WorldCam } from "@/lib/patterns/section-world";
import { depthFlythrough } from "@/lib/patterns/depth-flythrough";
import { plateShrink } from "@/lib/patterns/plate-shrink";

// the reference's build-up: a 9 x 6.4 block of five strata, each with its own explode offsets
const LAYERS: StrataLayer[] = [
  { id: "turf", top: 0, bot: -0.36, color: 0x5e6b48, ex: 2.95, dx: 0, dz: 0, kind: "turf" },
  { id: "topsoil", top: -0.36, bot: -1.68, color: 0x574229, ex: 1.62, dx: 0.22, dz: -0.14, kind: "soil" },
  { id: "root", top: -1.68, bot: -3.1, color: 0x7c6444, ex: 0.48, dx: -0.18, dz: 0.1, kind: "root" },
  { id: "drain", top: -3.1, bot: -4.5, color: 0x7b7362, ex: -1.06, dx: 0.12, dz: 0.2, kind: "gravel" },
  { id: "base", top: -4.5, bot: -6.35, color: 0x655d4c, ex: -2.42, dx: -0.08, dz: -0.08, kind: "base" },
];
const D = 6.4;
const PAVERS: [number, number, number, number][] = [
  ...[0, 1, 2, 3, 4, 5].map((i) => [Math.sin(i * 0.8) * 0.24, -D / 2 + 0.62 + i * 1.02, 0.425 + [0.018, -0.014, 0.026, -0.008, 0.02, -0.022][i], 0.355 + [-0.012, 0.022, -0.006, 0.018, -0.02, 0.01][i]] as [number, number, number, number]),
  [2.72, -1.85, 1.5, 1.05],
];
const KEYS: CamKey[] = [
  { p: 0, pos: [13.9, 5.3, 23.6], tgt: [0, -2.75, 0], pan: [-4.05, -0.1] },
  { p: 0.11, pos: [11.8, 2.05, 19.9], tgt: [0, -2.6, 0], pan: [-2.45, 0] },
  { p: 0.2, pos: [10.3, -0.7, 17.4], tgt: [0, -2.35, 0], pan: [-1.6, 0.2] },
  { p: 0.28, pos: [12.5, -2.3, 20.8], tgt: [-0.1, -2.55, 0], pan: [-1.35, 0.28] },
  { p: 0.38, pos: [11.4, -2.2, 19.3], tgt: [0.2, -2.3, -0.1], pan: [0.35, 0.18] },
  { p: 0.47, pos: [12.1, 0.9, 18.8], tgt: [1.5, -2.35, 0.8], pan: [2.55, 0.24] },
  { p: 0.55, pos: [10.1, 2.35, 15.9], tgt: [2.3, -2.45, 1.7], pan: [2.3, 0.06] },
  { p: 0.63, pos: [10.8, -2.2, 19.6], tgt: [0, -2.1, -0.1], pan: [0.1, 0] },
  { p: 0.7, pos: [15.4, 5.4, 26.2], tgt: [0, -2.35, 0], pan: [-2.7, 0.05] },
  { p: 0.76, pos: [13.6, 3.6, 23.4], tgt: [0, -2.2, 0], pan: [-2.2, 0.05] },
  { p: 0.84, pos: [11.2, 2.4, 19.2], tgt: [0, -2.2, 0], pan: [-1.6, 0.25] },
  { p: 0.9, pos: [9.6, 4.6, 16.2], tgt: [0, -1.9, 0], pan: [-1.3, 0.25] },
  { p: 0.955, pos: [2.2, 9, 12.6], tgt: [0.2, -0.6, -0.2], pan: [0, 0] },
  { p: 1, pos: [0.7, 6.9, 9], tgt: [0.3, 0.05, -0.6], pan: [0, 0] },
];
// scroll to scene time, so chapters hold while the page keeps moving
const REMAP: Curve = [[0, 0], [0.1, 0.105], [0.112, 0.128], [0.172, 0.212], [0.186, 0.24], [0.316, 0.396], [0.33, 0.424], [0.47, 0.584], [0.5, 0.65], [0.6, 0.768], [0.61, 0.782], [0.662, 0.812], [0.712, 0.84], [0.76, 0.866], [0.808, 0.892], [0.86, 0.922], [0.876, 0.944], [1, 1]];
const PHASES = {
  explode: [[0, 0], [0.6, 0], [0.7, 1], [0.752, 1], [0.782, 0], [1, 0]],
  flow: [[0, 0], [0.418, 0], [0.452, 1], [0.578, 1], [0.612, 0], [0.802, 0], [0.818, 0.9], [0.848, 0.25], [1, 0.18]],
  moist: [[0, 0], [0.526, 0], [0.56, 1], [0.616, 0.9], [0.7, 0.3], [0.792, 0.1], [0.836, 0.62], [0.892, 0.46], [1, 0.4]],
  grow: [[0, 0.52], [0.29, 0.74], [0.5, 0.88], [0.64, 0.88], [0.792, 0.16], [0.864, 0.16], [0.898, 1], [1, 1]],
  rootFade: [[0, 0.88], [0.29, 1], [0.664, 1], [0.706, 0.1], [0.756, 0.1], [0.788, 1], [1, 1]],
  raw: [[0, 0], [0.778, 0], [0.794, 1], [0.852, 1], [0.878, 0], [1, 0]],
  veg: [[0, 1], [0.778, 1], [0.794, 0], [0.862, 0], [0.898, 1], [1, 1]],
  struct: [[0, 1], [0.778, 1], [0.792, 0], [0.838, 0], [0.862, 1], [1, 1]],
  warm: [[0, 0], [0.874, 0], [0.906, 1], [1, 1]],
  lKey: [[0, 2.6], [0.2, 2.1], [0.3, 0.85], [0.55, 0.7], [0.664, 1.35], [0.79, 1.9], [0.906, 2.9], [1, 3.2]],
  lSect: [[0, 1.55], [0.28, 1.75], [0.55, 1.6], [0.7, 1.45], [0.906, 1.2], [1, 1.05]],
  lRim: [[0, 1.05], [0.28, 0.55], [0.5, 0.42], [0.7, 0.85], [0.9, 1.25], [1, 1.1]],
  lHemi: [[0, 0.78], [0.3, 0.4], [0.55, 0.34], [0.72, 0.55], [1, 0.88]],
  lSub: [[0, 0], [0.24, 0], [0.32, 1.55], [0.55, 1.9], [0.68, 1.1], [0.82, 0.35], [1, 0]],
  lWarmPt: [[0, 0.25], [0.3, 0], [0.8, 0], [0.906, 1.15], [1, 1.4]],
  spin: [[0, -0.4], [0.12, -0.3], [0.28, -0.06], [0.55, 0.1], [0.7, 0.02], [0.9, -0.05], [1, 0]],
  reveal: [[0, 1], [0.972, 1], [0.996, 0.15], [1, 0]],
  bg: [[0, 0], [0.13, 0], [0.3, 1], [0.66, 1], [0.86, 0.3], [0.93, 0], [1, 0]],
  horizon: [[0, 1], [0.17, 1], [0.24, 0], [1, 0]],
  out: [[0, 0], [0.93, 0], [0.986, 1], [1, 1]],
} as Record<string, Curve>;
const PIPE: [number, number, number][] = [[-3.6, -2.42, 2.7], [-1.2, -2.42, 2.95], [0.9, -2.46, 3.12], [1.9, -2.42, 3.34], [2.45, -2.2, 3.5], [2.7, -1.92, 3.42]];
const EMIT: [number, number, number][] = [[-3.05, -2.42, 0], [-1.05, -2.42, 0], [1.05, -2.42, 0], [3.05, -2.42, 0]];

const slot = (p: number, i: number, n: number, k = 1.9) => { const u = (p - (i + 0.5) / n) * n; const o = Math.min(1, Math.max(0, 1 - Math.abs(u) * k)); return { u, o: o * o * (3 - 2 * o) }; };
const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);
const prog = (sec: HTMLElement, stage: HTMLElement) => { const r = sec.getBoundingClientRect(), w = r.height - stage.offsetHeight; return w <= 0 ? (r.top <= 0 ? 1 : 0) : clamp(-r.top / w); };
const pad = (n: number) => String(n).padStart(2, "0");

function Btn({ children, kind = "light", href = "#contact" }: { children: React.ReactNode; kind?: "light" | "line" | "solid"; href?: string }) {
  return <a href={href} className={`dr-btn is-${kind}`} data-magnetic={kind === "light" ? "" : undefined}>{children}<Arrow /></a>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"on" | "off" | null>(null);

  // decide between the filmed ground and the stacked fallback (reduced motion or no WebGL)
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let gl = false;
    try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch {}
    setMode(!reduce && gl ? "on" : "off");
  }, []);

  useEffect(() => {
    if (!mode) return;
    const el = root.current!;
    const kills: (() => void)[] = [];
    const on = mode === "on";
    // hero entrance
    const ready = setTimeout(() => el.classList.add("is-ready"), on ? 120 : 0);
    kills.push(() => clearTimeout(ready));

    if (on) {
      const gd = el.querySelector<HTMLElement>("[data-sb]")!;
      const sb = strataBlock(gd, { layers: LAYERS, keys: KEYS, remap: REMAP, phases: PHASES, pavers: PAVERS, pipe: PIPE, emitters: EMIT, photoFrom: 0.942, rail: { at: [0.782, 0.812, 0.84, 0.866, 0.892], from: 0.778, to: 0.922 } });
      if (sb) kills.push(sb.kill); else setMode("off");
      kills.push(plateShrink(el.querySelector<HTMLElement>("[data-ps]")!));
      kills.push(depthFlythrough(el.querySelector<HTMLElement>("[data-df]")!));

      // services: three names cycle over a cross-section that goes from plan to the pipes, and the stage turns dark
      const lyr = el.querySelector<HTMLElement>(".dr-lyr")!, lyrSt = lyr.querySelector<HTMLElement>("[data-sw-stage]")!;
      const lyrIt = [...lyr.querySelectorAll<HTMLElement>(".dr-lyr-it")], lyrI = lyr.querySelector<HTMLElement>("[data-i]")!;
      const lw = sectionWorld(lyr.querySelector<HTMLElement>(".dr-world")!, {
        cam: [[0, 600, 640, 0, 0.46], [0.1, 610, 620, 0, 0.62], [0.19, 620, 590, 0, 0.7], [0.3, 620, 520, 0, 0.54], [0.4, 600, 430, 0, 0.3], [0.46, 592, 300, 0, 0.32], [0.52, 585, 215, 0, 0.2], [0.68, 545, 180, 30, 0.1], [0.86, 505, 150, 62, 0.3], [1, 460, 130, 62, 0.32]],
        camMob: [[0, 560, 620, 0, 0.46], [0.1, 552, 690, 0, 0.4], [0.19, 545, 700, 0, 0.355], [0.3, 540, 560, 0, 0.3], [0.4, 520, 400, 0, 0.2], [0.46, 500, 260, 0, 0.1], [0.52, 470, 210, 0, 0.16], [0.68, 455, 190, 24, 0.08], [0.86, 445, 165, 62, 0.2], [1, 440, 132, 62, 0.17]],
        layers: { grade: "always", contour: [0, 0.045, 0.12, 0.17], measure: [0.005, 0.05, 0.13, 0.18], cutfill: [0.08, 0.15, 0.28, 0.34], strata: [0.07, 0.24], bounds: [0.07, 0.24], ends: [0.13, 0.25], grit: [0.19, 0.29], turf: [0.23, 0.33], pave: [0.25, 0.35], main: [0.36, 0.43], lat: [0.4, 0.47], drip: [0.44, 0.5], wet: [0.53, 0.63], root: [0.62, 0.74], notes: [0.82, 0.9] },
        layersMob: { contour: [0, 0.05, 0.26, 0.33], measure: [0.005, 0.06, 0.27, 0.34], cutfill: [0.08, 0.15, 0.3, 0.36] },
        stagger: [["wet", 0.53, 0.05, 0.022]],
      });
      const narrow = matchMedia("(max-width:860px) and (max-aspect-ratio:7/5)");
      let lastI = -1;
      const runLyr = () => {
        const r = lyr.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const p = prog(lyr, lyrSt); lw.set(p);
        lyrIt.forEach((it, i) => { const s = slot(p, i, lyrIt.length, 2); if (i === 0 && s.u < 0) { s.o = 1; s.u = 0; } it.style.opacity = s.o.toFixed(3); it.style.visibility = s.o > 0.004 ? "visible" : "hidden"; it.style.transform = narrow.matches ? `translate3d(0,${(-s.u * 15).toFixed(2)}svh,0)` : `translate3d(0,calc(-50% + ${(-s.u * 24).toFixed(2)}svh),0)`; });
        const K = smooth(clamp((p - 0.05) / 0.09)) * (1 - smooth(clamp((p - 0.34) / 0.1)));
        lyrSt.classList.toggle("is-under", K < 0.5); lyr.dataset.tone = K < 0.5 ? "dark" : "light";
        const x = Math.max(band(p, 0.24, 0.29, 0.34, 0.4), band(p, 0.55, 0.6, 0.64, 0.7), band(p, 0.7, 0.76, 0.82, 0.88));
        lyrSt.style.setProperty("--type", (1 - x * 0.62).toFixed(3));
        const i = Math.min(lyrIt.length - 1, Math.max(0, Math.round(p * lyrIt.length - 0.5))); if (i !== lastI) { lastI = i; lyrI.textContent = pad(i + 1); }
      };

      // process: a marker runs the datum line while the section builds up from bare ground to turf
      const asm = el.querySelector<HTMLElement>(".dr-asm")!, asmSt = asm.querySelector<HTMLElement>("[data-sw-stage]")!;
      const sts = [...asm.querySelectorAll<HTMLElement>(".dr-asm-st li")], steps = [...asm.querySelectorAll<HTMLElement>(".dr-asm-step")];
      const mk = asm.querySelector<HTMLElement>(".dr-asm-mk")!, dat = asm.querySelector<HTMLElement>(".dr-asm-datum")!;
      const aw = sectionWorld(asm.querySelector<HTMLElement>(".dr-world")!, {
        cam: [[0, 460, 130, 62, 0.32], [0.08, 540, 380, 20, 0.3], [0.16, 600, 640, 0, 0.52], [0.23, 597, 668, 0, 0.545], [0.3, 600, 700, 0, 0.56], [0.42, 600, 560, 0, 0.48], [0.5, 600, 480, 0, 0.46], [0.6, 590, 330, 0, 0.28], [0.7, 585, 360, 0, 0.32], [0.82, 588, 400, 0, 0.36], [0.9, 595, 470, 0, 0.44], [1, 610, 640, 0, 0.74]],
        camMob: [[0, 440, 132, 62, 0.17], [0.08, 480, 300, 20, 0.34], [0.16, 560, 560, 0, 0.72], [0.23, 590, 640, 0, 0.78], [0.3, 600, 700, 0, 0.83], [0.42, 590, 760, 0, 0.58], [0.57, 590, 760, 0, 0.58], [0.64, 600, 520, 0, 0.52], [0.72, 560, 300, 0, 0.58], [0.82, 550, 320, 0, 0.61], [0.9, 550, 400, 0, 0.66], [1, 560, 560, 0, 0.8]],
        layers: { grade: "always", contour: [0.08, 0.14, 0.44, 0.52], measure: (u) => Math.max(0.3 * band(u, 0.09, 0.14, 0.21, 0.26), band(u, 0.19, 0.26, 0.86, 0.93)), axes: [0.19, 0.28, 0.84, 0.91], cutfill: [0.3, 0.37, 0.6, 0.68], regrade: [0.38, 0.44, 0.62, 0.7], strata: [0.42, 0.52], hatch: (u) => band(u, 0.42, 0.52, 0.66, 0.94), bounds: [0.42, 0.5], ends: [0.46, 0.54], grit: [0.5, 0.58], main: [0.62, 0.665], lat: [0.645, 0.675], drip: [0.675, 0.7], root: [0.715, 0.75], wet: [0.74, 0.8], turf: [0.82, 0.86], pave: [0.85, 0.92] },
        stagger: [["strata", 0.42, 0.06, 0.022, true], ["drip", 0.682, 0.028, 0.009], ["root", 0.722, 0.038, 0.004], ["turf", 0.828, 0.03, 0.0031]],
      });
      const mobAsm = matchMedia("(max-width:860px)");
      let lastSt = -2;
      const runAsm = () => {
        const r = asm.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const u = prog(asm, asmSt); aw.set(u);
        const b = dat.getBoundingClientRect(); mk.style.transform = mobAsm.matches ? `translate3d(0,${(u * b.height).toFixed(1)}px,0)` : `translate3d(${(u * b.width).toFixed(1)}px,0,0)`;
        steps.forEach((s, i) => { const x = slot(u, i, steps.length, 2); s.style.opacity = x.o.toFixed(3); s.style.visibility = x.o > 0.004 ? "visible" : "hidden"; s.style.transform = `translate3d(0,${(x.u * 26).toFixed(2)}px,0)`; });
        const k = Math.min(steps.length - 1, Math.max(0, Math.floor(u * steps.length)));
        if (k !== lastSt) { lastSt = k; sts.forEach((li, i) => { li.classList.toggle("is-live", i === k); li.classList.toggle("is-done", i < k); }); }
        const a = clamp((u - 0.06) / 0.1); asmSt.classList.toggle("is-lit", a > 0.5); asm.dataset.tone = a > 0.5 ? "light" : "dark";
        asmSt.style.setProperty("--type", (1 - 0.76 * Math.max(band(u, 0.56, 0.6, 0.64, 0.68), band(u, 0.93, 0.96, 1, 1.02))).toFixed(3));
      };

      // proof: five big figures, each over its own diagram in the same section
      const prf = el.querySelector<HTMLElement>(".dr-prf-pin")!, prfSt = prf.querySelector<HTMLElement>("[data-sw-stage]")!;
      const slots = [...prf.querySelectorAll<HTMLElement>(".dr-prf-slot")], prfI = prf.querySelector<HTMLElement>("[data-i]")!;
      const U = (a: number, b: number, c: number, d: number) => (u: number) => band(u, a, b, c, d);
      const both = (u: number, c: number, d: number) => Math.max(U(-1, -1, 0.2, 0.26)(u), U(0.42, 0.48, c, d)(u));
      const pw = sectionWorld(prf.querySelector<HTMLElement>(".dr-world")!, {
        cam: [[0, 610, 640, 0, 0.74], [0.1, 600, 620, 0, 0.62], [0.22, 600, 820, 0, 0.62], [0.3, 600, 900, 0, 0.56], [0.42, 600, 620, 0, 0.6], [0.5, 600, 540, 0, 0.6], [0.58, 600, 560, 0, 0.3], [0.7, 600, 560, 0, 0.6], [0.9, 600, 900, 0, 0.58], [1, 600, 1900, 0, 0.52]],
        camMob: [[0, 560, 560, 0, 0.74], [0.1, 600, 900, 0, 0.74], [0.22, 600, 820, 0, 0.7], [0.3, 600, 900, 0, 0.62], [0.42, 600, 1050, 0, 0.515], [0.58, 600, 1050, 0, 0.515], [0.7, 620, 470, 0, 0.62], [0.9, 600, 2850, 0, 0.74], [1, 600, 3600, 0, 0.52]],
        layers: { grade: "always", strata: (u) => both(u, 0.86, 0.94), bounds: (u) => both(u, 0.86, 0.94), turf: (u) => both(u, 0.9, 0.97), pave: (u) => Math.max(U(-1, -1, 0.2, 0.26)(u), U(0.44, 0.5, 0.9, 0.97)(u)), grit: U(0.44, 0.52, 0.86, 0.94), main: U(0.46, 0.52, 0.82, 0.88), lat: U(0.46, 0.52, 0.82, 0.88), drip: U(0.46, 0.52, 0.82, 0.88), wet: U(0.48, 0.54, 0.82, 0.88), root: U(0.46, 0.52, 0.82, 0.88), conv: [0.02, 0.06, 0.17, 0.22], radius: [0.23, 0.29, 0.37, 0.43], compare: [0.42, 0.48, 0.62, 0.68], day: [0.63, 0.69, 0.8, 0.86], measure: [0.86, 0.92], frame: [0.848, 0.895] },
      });
      const rail = prf.querySelector<HTMLElement>(".dr-prf-rail")!;
      let lastP = -1;
      const runPrf = () => {
        const r = prf.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const u = prog(prf, prfSt); pw.set(u);
        slots.forEach((s, i) => { const x = slot(u, i, slots.length, 2.2); s.style.opacity = x.o.toFixed(3); s.style.visibility = x.o > 0.004 ? "visible" : "hidden"; s.style.translate = `0 ${(x.u * -30).toFixed(1)}px`; });
        const k = Math.min(slots.length - 1, Math.max(0, Math.round(u * slots.length - 0.5))); if (k !== lastP) { lastP = k; prfI.textContent = pad(k + 1); }
        rail.style.setProperty("--rail", band(u, 0.84, 0.9, 1.1, 1.2).toFixed(3)); rail.style.setProperty("--rail-r", smooth(clamp((u - 0.86) / 0.1)).toFixed(3));
        prfSt.style.setProperty("--type", (1 - 0.6 * band(u, 0.9, 0.97, 1.1, 1.2)).toFixed(3));
      };

      // end band: the rail grows down to the surface line as the section arrives
      const grd = el.querySelector<HTMLElement>(".dr-grd")!;
      const runGrd = () => {
        const r = grd.getBoundingClientRect(); if (r.top > innerHeight) return;
        const a = clamp(1 - r.top / innerHeight); grd.style.setProperty("--g-rail", smooth(a).toFixed(3)); grd.style.setProperty("--g-rule", smooth(clamp((a - 0.3) / 0.5)).toFixed(3)); grd.style.setProperty("--g-lift", (smooth(a) * 4).toFixed(2));
      };

      let raf = 0;
      const all = () => { raf = 0; runLyr(); runAsm(); runPrf(); runGrd(); };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(all); };
      addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll, { passive: true }); all();
      kills.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); });
    } else {
      // stacked layout: every world rests on a telling frame
      const set = (sel: string, p: number, layers: Record<string, "always">) => { const h = el.querySelector<HTMLElement>(sel); if (h) sectionWorld(h, { cam: [[0, 600, 520, 0, 0.3], [1, 600, 520, 0, 0.3]], layers }).set(p); };
      const full = { grade: "always", strata: "always", bounds: "always", grit: "always", turf: "always", pave: "always", main: "always", lat: "always", drip: "always", wet: "always", root: "always" } as Record<string, "always">;
      set(".dr-lyr .dr-world", 0.5, full); set(".dr-asm .dr-world", 0.9, full); set(".dr-prf-pin .dr-world", 0.5, full);
    }

    // nav tone follows the section under it
    const nav = el.querySelector<HTMLElement>(".dr-nav")!;
    const tones = [...el.querySelectorAll<HTMLElement>("[data-tone]")];
    let raf2 = 0;
    const tone = () => { raf2 = 0; const y = 40; let t = "dark"; for (const s of tones) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) t = s.dataset.tone || "dark"; } nav.classList.toggle("is-light", t === "light"); nav.classList.toggle("is-solid", scrollY > 40); };
    const onT = () => { if (!raf2) raf2 = requestAnimationFrame(tone); };
    addEventListener("scroll", onT, { passive: true }); tone();
    kills.push(() => { removeEventListener("scroll", onT); cancelAnimationFrame(raf2); });

    // magnetic primary buttons
    if (matchMedia("(hover: hover) and (pointer: fine)").matches && on) {
      el.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((b) => {
        let tx = 0, ty = 0, x = 0, y = 0, r = 0;
        const loop = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; b.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`; r = Math.abs(tx - x) > 0.08 || Math.abs(ty - y) > 0.08 ? requestAnimationFrame(loop) : 0; if (!r && !tx && !ty) b.style.transform = ""; };
        const mv = (e: PointerEvent) => { const q = b.getBoundingClientRect(); tx = (e.clientX - (q.left + q.width / 2)) * 0.22; ty = (e.clientY - (q.top + q.height / 2)) * 0.32; if (!r) r = requestAnimationFrame(loop); };
        const lv = () => { tx = ty = 0; if (!r) r = requestAnimationFrame(loop); };
        b.addEventListener("pointermove", mv); b.addEventListener("pointerleave", lv);
        kills.push(() => { b.removeEventListener("pointermove", mv); b.removeEventListener("pointerleave", lv); cancelAnimationFrame(r); });
      });
    }
    return () => kills.forEach((k) => k());
  }, [mode]);

  // menu: clip down from the top, items rise in a stagger, Escape closes
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [open]);

  const on = mode === "on";
  return (
    <div ref={root} className={`deeproot ${mode === "off" ? "is-static" : ""} ${on ? "is-film" : ""}`}>
      <header className={`dr-nav ${open ? "is-open" : ""}`}>
        <div className="dr-shell dr-nav-bar">
          <a href="#top" className="dr-logo" aria-label="Deeproot Gardens, home"><Logo /></a>
          <div className="dr-nav-r">
            <nav className="dr-links" aria-label="Main">{NAV.slice(0, 2).concat(NAV.slice(3, 5)).map((n) => <a key={n.t} href="#work">{n.t}</a>)}</nav>
            <span className="dr-lang" aria-label="Language (sample)"><b>EN</b><i>/</i><span>CY</span></span>
            <a href="#contact" className="dr-cta"><span className="dr-cta-f">Free site visit</span><span className="dr-cta-s">Visit</span></a>
            <button type="button" className="dr-burger" aria-expanded={open} aria-controls="drMenu" onClick={() => setOpen((v) => !v)}><span>{open ? "Close" : "Menu"}</span><i aria-hidden="true" /></button>
          </div>
        </div>
      </header>
      <div id="drMenu" className="dr-panel" data-open={open} aria-hidden={!open} inert={!open}>
        <div className="dr-shell dr-menu">
          <ul className="dr-menu-list">
            {NAV.map((n, i) => (
              <li key={n.t} className="dr-menu-it" style={{ transitionDelay: open ? `${0.09 + i * 0.055}s` : "0s" }}>
                <a href={i === 5 ? "#contact" : "#work"} onClick={() => setOpen(false)}><span className="dr-menu-no">{pad(i + 1)}</span><span className="dr-menu-t">{n.t}</span><span className="dr-menu-tag">{n.tag}</span></a>
              </li>
            ))}
          </ul>
          <div className="dr-menu-foot">
            <div><span className="dr-label">Phone</span><a className="dr-ul" href="#contact">{BRAND.phone}</a></div>
            <div><span className="dr-label">Email</span><a className="dr-ul" href="#contact">{BRAND.email}</a></div>
            <div><span className="dr-label">Where we work</span><span>{BRAND.town} + 40 km</span></div>
          </div>
        </div>
      </div>

      <main id="top">
        {/* 01 to 07: the filmed ground */}
        <section className="dr-gd" data-sb data-tone="dark" aria-label="Good gardens grow from the ground up">
          <div className="dr-gd-stage" data-sb-stage>
            {on && <canvas className="dr-gd-canvas" data-sb-canvas aria-hidden="true" />}
            <div className="dr-gd-vig" aria-hidden="true" />
            {on && <div className="dr-gd-photo" data-sb-photo aria-hidden="true"><img src="/deeproot/garden.jpg" alt="" /></div>}
            {on && (
              <div className="dr-gd-anno" aria-hidden="true">
                <svg className="dr-gd-dims" data-sb-dims><path data-v /><path data-d className="is-dash" /></svg>
                <span className="dr-gd-datum" data-sb-datum>±0.00 <i>surface</i></span>
                <span className="dr-gd-cap" data-sb-cap>Typical build-up<i>Schematic, not a construction dimension</i></span>
                {LABELS.layers.map(([n, t], i) => <span key={t} className="dr-lbl" data-sb-lbl data-anchor={LAYERS[i].id} data-from={0.248 + i * 0.004} data-to=".392" data-side="right"><b>{n}</b>{t}</span>)}
                <span className="dr-lbl is-left" data-sb-lbl data-anchor="irrig" data-from=".444" data-to=".578" data-side="left" data-off="-34">Zone · lateral</span>
                <span className="dr-lbl is-left" data-sb-lbl data-anchor="emit" data-from=".47" data-to=".578" data-side="left" data-off="40">Drip line <i>in the root zone</i></span>
                {LABELS.tech.map(([n, t], i) => <span key={n} className={`dr-lbl is-tech ${t === "Irrigation" ? "is-left" : ""}`} data-sb-lbl data-anchor={["turf", "topsoil", "irrig", "root", "drain", "base"][i]} data-from={0.662 + i * 0.006} data-to=".762" data-side={t === "Irrigation" ? "left" : "right"} data-off="-4"><b>{n}</b>{t}</span>)}
              </div>
            )}
            {on && <div className="dr-gd-horizon" data-sb-horizon aria-hidden="true"><span className="is-l">Surface</span><span className="is-r" data-sb-depth>0.00 m</span></div>}
            <div className="dr-gd-ui">
              <div className="dr-ch is-hero" data-sb-ch data-from="0" data-to=".105">
                <div className="dr-shell dr-ch-in">
                  <p className="dr-label is-clay dr-eyebrow"><span className="dr-eyebrow-co">{CH.eyebrow[0]}</span>{CH.eyebrow[1]}</p>
                  <h1 className="dr-display dr-h1">{CH.h1.map((l, i) => [i === 2 && <i key="d" className="dr-datum" data-sb-anchor aria-hidden="true" />, <span key={l}><b style={{ transitionDelay: `${0.34 + i * 0.1}s` }}>{i === 2 ? <em>{l}</em> : l}</b></span>])}</h1>
                  <div className="dr-lead">
                    <p className="dr-lede">{CH.lede}</p>
                    <div className="dr-ctas"><Btn>Free site visit</Btn><Btn kind="line" href="#work">Gardens we built</Btn></div>
                  </div>
                  <div className="dr-foot">
                    <div className="dr-stats">{CH.stats.map(([b, s]) => <div key={s} className="dr-stat"><b>{b}</b><span>{s}</span></div>)}</div>
                    <span className="dr-cue dr-label"><span className="dr-cue-l" aria-hidden="true" />{CH.cue}</span>
                  </div>
                </div>
              </div>
              <div className="dr-ch is-mid" data-sb-ch data-from=".128" data-to=".212"><div className="dr-shell dr-ch-in"><p className="dr-label is-clay">{CH.descent[0]}</p><p className="dr-mid">{CH.descent[1]}<br />{CH.descent[2]}</p></div></div>
              <div className="dr-ch is-left" data-sb-ch data-from=".24" data-to=".396"><div className="dr-shell dr-ch-in"><p className="dr-label is-clay">{CH.below.k}</p><h2 className="dr-display dr-h2">{CH.below.h[0]}<br /><em>{CH.below.h[1]}</em></h2><p className="dr-body">{CH.below.b}</p></div></div>
              <div className="dr-ch is-right" data-sb-ch data-from=".424" data-to=".584"><div className="dr-shell dr-ch-in"><p className="dr-label is-clay">{CH.water.k}</p><h2 className="dr-display dr-h2">{CH.water.h[0]}<br /><em>{CH.water.h[1]}</em></h2><p className="dr-body">{CH.water.b}</p><Btn kind="line" href="#services">{CH.water.cta}</Btn></div></div>
              <div className="dr-ch is-left" data-sb-ch data-from=".65" data-to=".768"><div className="dr-shell dr-ch-in"><p className="dr-label is-clay">{CH.base.k}</p><h2 className="dr-display dr-h2 is-wide">{CH.base.h[0]}<br /><em>{CH.base.h[1]}</em></h2><p className="dr-body">{CH.base.b}</p></div></div>
              <div className="dr-ch is-rail" data-sb-ch data-from=".78" data-to=".922"><div className="dr-shell dr-ch-in"><p className="dr-label is-clay">{CH.railK}</p><ol className="dr-rail">{CH.rail.map((r, i) => <li key={r} data-sb-rail={i}><span>{pad(i + 1)}</span> {r}</li>)}</ol></div></div>
              {CH.steps.map(([t, b], i) => (
                <div key={t} className="dr-ch is-step" data-sb-ch data-from={[0.782, 0.812, 0.84, 0.866, 0.892][i]} data-to={[0.812, 0.84, 0.866, 0.892, 0.922][i]}><div className="dr-shell dr-ch-in"><h3 className="dr-display dr-step">{t}</h3><p className="dr-body">{b}</p></div></div>
              ))}
              <div className="dr-ch is-real" data-sb-ch data-from=".944" data-to="1"><div className="dr-shell dr-ch-in"><p className="dr-label is-clay">{CH.real.k}</p><h2 className="dr-display dr-h2 is-real">{CH.real.h[0]}<br /><em>{CH.real.h[1]}</em></h2><p className="dr-body">{CH.real.b}</p></div></div>
            </div>
          </div>
          {on && <div className="dr-gd-run" aria-hidden="true" />}
        </section>

        {/* 08: photo to sheet, then the flythrough of built work */}
        <section className="dr-fld" id="work" data-tone="dark" aria-labelledby="drWork">
          <div className="dr-brg" data-ps>
            <div className="dr-brg-stage" data-ps-stage>
              <figure className="dr-brg-plate" data-ps-plate><img src="/deeproot/garden.jpg" alt="A finished lawn beside a stone terrace with loungers (stock photo, sample project)" /></figure>
              <div className="dr-brg-rig" aria-hidden="true"><span className="tl" /><span className="tr" /><span className="bl" /><span className="br" /><span className="rt" /><span className="rb" /></div>
              <div className="dr-shell dr-brg-meta"><p className="dr-brg-k">{WORK.k}</p><h2 className="dr-brg-h2" id="drWork">{WORK.h[0]} <em>{WORK.h[1]}</em></h2><p className="dr-brg-note">{WORK.note}</p></div>
              <dl className="dr-brg-spec" aria-hidden="true">{WORK.spec.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            </div>
            <div className="dr-brg-run" aria-hidden="true" />
          </div>
          <div className="dr-df" data-df>
            <div className="dr-df-stage" data-df-stage>
              <div className="dr-df-deep" data-df-deep>
                <div className="dr-df-datum" data-df-datum data-step="700" data-n="26" aria-hidden="true" />
                {WORK.plates.map((p, i) => (
                  <figure key={p.img} className={`dr-df-pl ${p.w >= 48 ? "is-band" : ""}`} data-df-pl data-near-pass={p.pass ? "" : undefined} data-run={p.run} data-dx={p.dx} data-dy={p.dy} data-w={p.w} data-h={p.h} data-near={p.near} data-cull={p.cull} data-no={pad(i + 2)}>
                    <span className="dr-df-img"><img src={`/deeproot/${p.img}`} alt={`${p.cap} (stock photo, sample project)`} style={{ objectPosition: p.pos }} loading="lazy" /></span>
                    <figcaption className="dr-df-cap"><span>{p.cap}</span><i>{p.at}</i></figcaption>
                  </figure>
                ))}
              </div>
              <div className="dr-df-veil" data-df-veil aria-hidden="true" />
              <div className="dr-df-hud" aria-hidden="true">
                <span className="is-l">{WORK.hudL}</span><span className="is-r">{WORK.hudR}</span>
                <span className="is-n" data-df-no>02</span><span className="is-t">{WORK.hudT}</span>
                <span className="is-bar"><i data-df-bar /></span>
              </div>
              <span className="dr-df-cur" data-df-cur aria-hidden="true">{WORK.cur}</span>
              <a className="dr-df-all" data-df-all href="#work">{WORK.all}<Arrow /></a>
              <span className="dr-df-cut" data-df-cut aria-hidden="true" />
            </div>
            <div className="dr-df-run" aria-hidden="true" />
          </div>
        </section>

        {/* 09: services */}
        <section className="dr-lyr" id="services" data-tone="light" aria-labelledby="drSvc">
          <div className="dr-lyr-stage" data-sw-stage>
            <div className="dr-world" aria-hidden="true" />
            <div className="dr-shell dr-lyr-type">
              <header className="dr-lyr-head"><span className="dr-no">{SERVICES.no}</span><h2 className="dr-lyr-h2" id="drSvc">{SERVICES.h[0]} <em>{SERVICES.h[1]}</em></h2><span className="dr-of"><i data-i>01</i> / 03</span></header>
              <div className="dr-lyr-list">
                {SERVICES.items.map((s, i) => (
                  <a key={s.name} className="dr-lyr-it" href="#contact"><span className="dr-lyr-no">{pad(i + 1)}</span><span className="dr-lyr-name">{s.name}</span><span className="dr-lyr-tag">{s.tag}</span><span className="dr-lyr-desc">{s.desc}</span><span className="dr-lyr-go">Details <Arrow /></span></a>
                ))}
              </div>
            </div>
          </div>
          {on && <div className="dr-lyr-run" aria-hidden="true" />}
        </section>

        {/* 10: process */}
        <section className="dr-asm" data-tone="dark" aria-labelledby="drProc">
          <div className="dr-asm-stage" data-sw-stage>
            <div className="dr-world" aria-hidden="true" />
            <div className="dr-shell dr-asm-head"><span className="dr-no">{PROCESS.no}</span><h2 className="dr-asm-h2" id="drProc">{PROCESS.h[0]} <em>{PROCESS.h[1]}</em></h2><p className="dr-asm-lede">{PROCESS.lede}</p></div>
            <div className="dr-asm-datum" aria-hidden="true"><span className="dr-asm-line" /><span className="dr-asm-mk" /><ol className="dr-asm-st">{PROCESS.stations.map((s, i) => <li key={s} className={on ? "" : "is-done"}><b>{pad(i + 1)}</b><span>{s}</span></li>)}</ol></div>
            <div className="dr-shell dr-asm-steps">{PROCESS.steps.map(([h, p]) => <article key={h} className="dr-asm-step"><h3>{h}</h3><p>{p}</p></article>)}</div>
          </div>
          {on && <div className="dr-asm-run" aria-hidden="true" />}
        </section>

        {/* 11: proof */}
        <section className="dr-prf" data-tone="light" aria-labelledby="drTrust">
          <div className="dr-prf-pin">
            <div className="dr-prf-stage" data-sw-stage>
              <div className="dr-world" aria-hidden="true" />
              <div className="dr-prf-rail" aria-hidden="true"><i><span /><span /><span /><span /><span /><span /></i></div>
              <div className="dr-shell dr-prf-rig" aria-hidden="true"><span className="dr-no">{PROOF.no}</span><span className="dr-of"><i data-i>01</i> / 05</span></div>
              <div className="dr-prf-slots">
                {PROOF.slots.map((s, i) => (
                  <div key={i} className={`dr-shell dr-prf-slot ${i === 2 ? "is-mid" : ""}`}>
                    {s.big ? <h2 className="dr-prf-big" id="drTrust">{s.big}</h2> : s.word ? <p className="dr-prf-big is-word">{s.word[0]} <em>{s.word[1]}</em></p> : <p className="dr-prf-big">{s.upto && <i className="dr-upto">{s.upto}</i>}<span>{s.num}</span><small>{s.unit}</small></p>}
                    <p className="dr-prf-d">{s.d}</p>
                  </div>
                ))}
              </div>
            </div>
            {on && <div className="dr-prf-run" aria-hidden="true" />}
          </div>
          <div className="dr-shell dr-prf-foot">
            <div className="dr-prf-area"><h3 className="dr-label">{PROOF.areaK}</h3><p className="dr-text">{PROOF.area}</p></div>
            <div className="dr-partners"><span className="dr-label">{PROOF.partnersK}</span>{PROOF.partners.map((p, i) => <Partner key={p} name={p} i={i} />)}</div>
          </div>
        </section>

        {/* 12: questions */}
        <section className="dr-sheet" data-tone="light" aria-labelledby="drFaq">
          <div className="dr-sheet-grid" aria-hidden="true" />
          <div className="dr-shell">
            <header className="dr-sheet-head"><span className="dr-no">{FAQ.no}</span><h2 className="dr-sheet-h2" id="drFaq">{FAQ.h}</h2><span className="dr-sheet-meta">{FAQ.meta}</span></header>
            {FAQ.items.map(([q, a], i) => (
              <details key={q} className="dr-row" name="drfaq">
                <summary><span className="dr-row-i">{pad(i + 1)}</span><span className="dr-row-q">{q}</span><span className="dr-row-mk" aria-hidden="true" /></summary>
                <div className="dr-row-a"><p>{a}</p></div>
              </details>
            ))}
            <p className="dr-sheet-call">{FAQ.call[0]} <a className="dr-ul" href="#contact">{FAQ.call[1]}</a></p>
          </div>
        </section>

        {/* 13: start */}
        <section className="dr-grd" id="contact" data-tone="dark" aria-labelledby="drEnd">
          <div className="dr-grd-sky" aria-hidden="true" />
          <div className="dr-grd-rail" aria-hidden="true"><i /></div>
          <div className="dr-shell dr-grd-above"><span className="dr-grd-no">{END.no}</span><h2 className="dr-grd-h2" id="drEnd">{END.h[0]}<br /><em>{END.h[1]}</em></h2></div>
          <div className="dr-grd-line" aria-hidden="true">
            <span className="dr-grd-rule" /><span className="dr-grd-mk is-l">{END.mkL}</span><span className="dr-grd-mk is-r">{END.mkR}</span>
            <svg className="dr-grd-turf" viewBox="0 0 1200 18" preserveAspectRatio="none">{[...Array(60)].map((_, i) => <path key={i} d={`M${i * 20 + 6} 18l-3 -${8 + (i % 3) * 3}M${i * 20 + 9} 18l1 -${10 + (i % 4) * 2}M${i * 20 + 12} 18l3 -${7 + (i % 2) * 4}`} />)}</svg>
          </div>
          <div className="dr-grd-below">
            <div className="dr-shell dr-grd-act">
              <div><p className="dr-grd-lede">{END.lede}</p><div className="dr-ctas"><Btn>Free site visit</Btn><Btn kind="line">{BRAND.phone}</Btn></div></div>
              <div className="dr-grd-contact">{END.contact.map(([a, b]) => <div key={a}><span className="dr-label">{a}</span>{a === "Email" ? <a className="dr-ul" href="#contact">{b}</a> : <span>{b}</span>}</div>)}</div>
            </div>
            <div className="dr-grd-sub" aria-hidden="true">
              <svg viewBox="0 0 1200 96" preserveAspectRatio="none"><path className="st" d="M0 22C300 14 600 30 1200 20" /><path className="st" d="M0 58C400 50 800 66 1200 54" /><path className="pipe" d="M0 40C400 36 800 44 1200 40" /><circle className="head" cx="0" cy="40" r="3" /></svg>
            </div>
          </div>
        </section>
      </main>

      <footer className="dr-foot-s">
        <div className="dr-shell">
          <div className="dr-foot-grid">
            <div><Logo className="dr-foot-logo" /><p>{FOOT.about}</p></div>
            {FOOT.cols.map(([h, l]) => <div key={h as string}><h3>{h as string}</h3><ul>{(l as string[]).map((x) => <li key={x}><a className="dr-ul" href="#top">{x}</a></li>)}</ul></div>)}
            <div><h3>Contact</h3><ul><li><a className="dr-ul" href="#contact">{BRAND.phone}</a></li><li><a className="dr-ul" href="#contact">{BRAND.email}</a></li><li>{BRAND.addr}</li></ul></div>
          </div>
          <p className="dr-foot-note">{FOOT.note}</p>
          <div className="dr-foot-bottom"><span>© 2027 Deeproot Gardens (fictional)</span><ul><li><a className="dr-ul" href="#top">Imprint</a></li><li><a className="dr-ul" href="#top">Privacy</a></li><li><a className="dr-ul" href="#top">Cookies</a></li></ul><span>Design replica · Motion Library</span></div>
        </div>
      </footer>
    </div>
  );
}
