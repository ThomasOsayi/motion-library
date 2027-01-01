"use client";
/* Pattern: scribble-fill-button (see PATTERNS.md). Needs gsap + DrawSVGPlugin (free in gsap 3.13+).
   A button whose hover colour is painted on by one thick scribble stroke: on enter a zigzag path (drawn in an
   SVG box of aspect 1.6235 that overhangs the button, clipped by it) draws from 0% to 100% while its stroke
   widens 24 -> 48 (viewBox units, .8s cubic-bezier(.5,.24,.18,1)); the same path is the mask of a foreignObject
   that holds the hover label, so the label is revealed exactly where the paint lands. On leave the stroke thins
   to 8 and is erased from its start ("100% 100%", .8s), and a hover that arrives mid-erase is queued until it
   is nearly gone. Fine pointers only and never under prefers-reduced-motion; touch shows the default face.

   <ScribbleButton label="Join the run" href="#" variant="black" />
   wireScribbleButtons(rootEl)   // wires every [data-sfb] inside root, returns a cleanup

   Colours come from CSS variables on .sfb (see scribbleButtonCss): --sfb-bg, --sfb-ink, --sfb-paint,
   --sfb-paint-ink, --sfb-border. Variants: base, black, outline, bar (full width dark gradient), field. */

import { useId, type MouseEventHandler } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

if (typeof window !== "undefined") gsap.registerPlugin(DrawSVGPlugin);

// original zigzag, left to right, overshooting the box so a 48 unit stroke leaves no gaps
const SCRIBBLE =
  "M-14 30 L22 -12 L4 58 L48 -10 L26 92 L72 -8 L54 112 L100 0 L84 112 L130 10 L116 112 L162 22 L150 110 L180 64";

export type ScribbleVariant = "base" | "black" | "outline" | "bar" | "field";

export function ScribbleButton({ label, href, variant = "base", className = "", type, onClick, target }: {
  label: string; href?: string; variant?: ScribbleVariant; className?: string; type?: "submit" | "button";
  onClick?: MouseEventHandler; target?: string;
}) {
  const id = useId().replace(/:/g, "");
  const inner = (
    <>
      <span className="sfb-bg" aria-hidden="true" />
      <span className="sfb-inner" aria-hidden="true">
        <span className="sfb-hover">
          <svg className="sfb-svg" viewBox="0 0 162.35 100" preserveAspectRatio="xMidYMid meet">
            <defs>
              <mask id={`sfb-${id}`} maskUnits="userSpaceOnUse" x="-40" y="-40" width="242" height="180" style={{ maskType: "luminance" }}>
                <path data-sfb-path d={SCRIBBLE} fill="none" stroke="#fff" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
              </mask>
            </defs>
            <path className="sfb-paint" data-sfb-path d={SCRIBBLE} fill="none" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
            <foreignObject x="0" y="0" width="162.35" height="100" mask={`url(#sfb-${id})`}>
              <span className="sfb-fo">
                <span className="sfb-fo-label">{label}</span>
              </span>
            </foreignObject>
          </svg>
        </span>
        <span className="sfb-label">{label}</span>
      </span>
      <span className="sfb-sr">{label}</span>
    </>
  );
  const cls = `sfb sfb--${variant} ${className}`;
  if (href) return <a className={cls} href={href} target={target} rel={target ? "noreferrer" : undefined} data-sfb onClick={onClick}>{inner}</a>;
  return <button className={cls} type={type ?? "button"} data-sfb onClick={onClick}>{inner}</button>;
}

export function wireScribbleButtons(root: HTMLElement | null) {
  if (!root) return () => {};
  const mm = gsap.matchMedia();
  mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
    const offs: (() => void)[] = [];
    root.querySelectorAll<HTMLElement>("[data-sfb]").forEach((el) => {
      const paths = el.querySelectorAll<SVGPathElement>("[data-sfb-path]");
      const svg = el.querySelector<SVGSVGElement>(".sfb-svg");
      if (!paths.length || !svg) return;
      // the svg box is square-ish and taller than the button: size the foreignObject label row to the button
      const fo = el.querySelector<HTMLElement>(".sfb-fo");
      const sync = () => {
        const sw = svg.getBoundingClientRect().width || 1;
        const k = 162.35 / sw;
        if (fo) fo.style.setProperty("--sfb-k", String(k));
      };
      sync();
      window.addEventListener("resize", sync);
      gsap.set(paths, { drawSVG: "0% 0%", strokeWidth: 24 });
      let tw: gsap.core.Animation | null = null, locked = false, pending = false;
      const enter = () => {
        if (locked) { pending = true; return; }
        locked = true; tw?.kill();
        gsap.set(paths, { drawSVG: "0% 0%", strokeWidth: 24 });
        tw = gsap.to(paths, { drawSVG: "100% 0%", strokeWidth: 48, duration: 0.8, ease: "sfbEase", overwrite: true });
      };
      const leave = () => {
        tw?.kill(); pending = false;
        const tl = gsap.timeline();
        tl.to(paths, { strokeWidth: 8, drawSVG: "100% 100%", duration: 0.8, ease: "sfbEase" }, 0);
        tl.call(() => { locked = false; if (pending) { pending = false; enter(); } }, undefined, 0.6);
        tw = tl;
      };
      const fin = () => { if (el.matches(":focus-visible")) enter(); };
      el.addEventListener("mouseenter", enter); el.addEventListener("mouseleave", leave);
      el.addEventListener("focusin", fin); el.addEventListener("focusout", leave);
      offs.push(() => {
        el.removeEventListener("mouseenter", enter); el.removeEventListener("mouseleave", leave);
        el.removeEventListener("focusin", fin); el.removeEventListener("focusout", leave);
        window.removeEventListener("resize", sync); tw?.kill();
      });
    });
    return () => offs.forEach((f) => f());
  });
  return () => mm.revert();
}

if (typeof window !== "undefined") {
  // cubic-bezier(.5,.24,.18,1) as a gsap ease without CustomEase
  const bez = (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
    let lo = 0, hi = 1, u = t;
    for (let i = 0; i < 24; i++) {
      u = (lo + hi) / 2;
      const x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
      if (x < t) lo = u; else hi = u;
    }
    return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
  };
  gsap.registerEase("sfbEase", bez(0.5, 0.24, 0.18, 1));
}

export const scribbleButtonCss = `
.sfb{--sfb-bg:#fff;--sfb-ink:#0e0d0d;--sfb-paint:#0e0d0d;--sfb-paint-ink:#fff;--sfb-border:#2f2f2f;--sfb-bd:transparent;
  position:relative;display:inline-grid;color:var(--sfb-ink);font:inherit;font-size:1em;line-height:1.05;font-weight:600;
  letter-spacing:-.02em;text-decoration:none;user-select:none;outline:none;padding:0;border:0;background:none;cursor:pointer;
  transition:translate .15s cubic-bezier(.4,0,.2,1);white-space:nowrap;text-align:center}
.sfb:active{translate:0 .125em 0}
.sfb::before{content:"";position:absolute;inset:-.375em;z-index:1}
.sfb::after{content:"";position:absolute;inset:-.125em;border-radius:.25em;pointer-events:none;z-index:1;transition:box-shadow .2s cubic-bezier(.32,.72,0,1)}
.sfb:focus-visible::after{box-shadow:0 0 0 .125em var(--sfb-ink)}
.sfb-bg{grid-area:1/1;background:var(--sfb-bg);border-radius:.125em;box-shadow:inset 0 0 0 1px var(--sfb-bd);pointer-events:none}
.sfb-inner{grid-area:1/1;position:relative;z-index:1;display:grid;place-items:center;border-radius:.125em;overflow:clip;pointer-events:none}
.sfb-label{grid-area:1/1;display:flex;align-items:center;justify-content:center;width:100%;height:100%;padding:.5625em 1.25em}
.sfb-hover{grid-area:1/1;position:relative;z-index:2;width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--sfb-paint-ink)}
.sfb-svg{position:absolute;width:100%;height:auto;aspect-ratio:1.6235;overflow:visible;flex:none}
.sfb-svg path{transform-box:fill-box;transform-origin:center;transform:scale(1.125)}
.sfb-paint{stroke:var(--sfb-paint)}
.sfb-fo{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:calc(1em * var(--sfb-k,1))}
.sfb-fo-label{display:flex;align-items:center;justify-content:center;white-space:nowrap;padding:.5625em 1.25em;border-radius:.125em;box-shadow:inset 0 0 0 calc(1px * var(--sfb-k,1)) var(--sfb-border);width:calc(100% / 1);color:var(--sfb-paint-ink)}
.sfb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.sfb-svg path[data-sfb-path]{stroke-dasharray:0 9999}
.sfb--black{--sfb-bg:#0e0d0d;--sfb-ink:#fff;--sfb-paint:#fff;--sfb-paint-ink:#0e0d0d;--sfb-border:transparent}
.sfb--outline{--sfb-bg:#0e0d0d;--sfb-ink:#fff;--sfb-paint:#fff;--sfb-paint-ink:#0e0d0d;--sfb-border:transparent;--sfb-bd:#2f2f2f}
.sfb--bar{--sfb-ink:#fff;--sfb-paint:#fff;--sfb-paint-ink:#0e0d0d;--sfb-border:transparent;width:100%;height:2.8125em}
.sfb--bar .sfb-bg{background:linear-gradient(90deg,#101010 0%,#1a1a1a 100%)}
.sfb--field{--sfb-bg:#efefef;--sfb-ink:#0e0d0d;--sfb-paint:#0e0d0d;--sfb-paint-ink:#fff;--sfb-border:transparent;border-radius:.25em}
@media (hover:none),(pointer:coarse){.sfb-hover{display:none}}
@media (prefers-reduced-motion:reduce){.sfb-hover{display:none}}
`;
