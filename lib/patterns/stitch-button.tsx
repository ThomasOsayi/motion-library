/* Pattern: stitch-button (see PATTERNS.md). No dependencies (React + CSS).
   A dashed "saddle stitch" line inside the bottom of a button: hidden (clip inset from the right) at rest, it sews
   in left to right on hover (.55s cubic-bezier(.23,1,.32,1)) and then the dashes run sideways like a thread being
   pulled (background-position, 1.2s linear loop). Idle CTAs can sew themselves on a long loop to draw the eye:
   every `idle` seconds the line sews in (18%), holds (to 38%), fades (48%) and the arrow nudges 5px (18%).
   The dash width is rounded so the line always ends on a whole stitch (CSS round(), where supported).

   <button className="cta"><Stitch />Start an order</button>
   <style>{stitchCss({ hover: ".cta:hover", idle: ".rail-cta", idleArrow: ".rail-cta .arrow", delay: 1.6 })}</style>

   Reduced motion: no sewing or running; the line just shows on hover. */

export function Stitch({ inset, bottom }: { inset?: number; bottom?: number }) {
  return <span className="stitch" aria-hidden="true" style={{ ["--stitch-inset" as string]: inset != null ? `${inset}px` : undefined, bottom }} />;
}

export type StitchOpts = { hover: string; idle?: string; idleArrow?: string; delay?: number; loop?: number; dash?: number; height?: number; scope?: string };

export function stitchCss(o: StitchOpts) {
  const s = o.scope ? o.scope + " " : "", d = o.dash ?? 12, h = o.height ?? 2, loop = o.loop ?? 6, delay = o.delay ?? 1.6;
  const hov = o.hover.split(",").map((x) => `${s}${x.trim()} .stitch`).join(",");
  const ease = "cubic-bezier(.23,1,.32,1)";
  return `
${s}.stitch{position:absolute;left:var(--stitch-inset,14px);right:var(--stitch-inset,14px);bottom:9px;height:${h}px;pointer-events:none;
background-image:linear-gradient(90deg,currentColor 50%,transparent 0);background-size:${d}px 100%;background-repeat:repeat-x;clip-path:inset(0 100% 0 0)}
@supports (width:round(down,10px,12px)){${s}.stitch{--stitch-w:calc(round(down,100% - 2 * var(--stitch-inset,14px) - ${d / 2}px,${d}px) + ${d / 2}px);width:var(--stitch-w);right:auto;left:round(nearest,(100% - var(--stitch-w)) / 2,1px)}}
@media (prefers-reduced-motion:no-preference){
${s}.stitch{transition:clip-path .55s ${ease}}
${hov}{clip-path:inset(0 0 0 0);opacity:1;animation:stitchRun 1.2s linear infinite}
@keyframes stitchRun{to{background-position:${d}px 0}}
${o.idle ? `${s}${o.idle} .stitch{animation:stitchSew ${loop}s ${ease} ${delay}s infinite}
${hov}{animation:stitchRun 1.2s linear infinite}
@keyframes stitchSew{0%{clip-path:inset(0 100% 0 0);opacity:1}18%,38%{clip-path:inset(0 0 0 0);opacity:1}48%{clip-path:inset(0 0 0 0);opacity:0}49%,to{clip-path:inset(0 100% 0 0);opacity:0}}` : ""}
${o.idleArrow ? `${s}${o.idleArrow}{animation:stitchNudge ${loop}s ${ease} ${delay}s infinite}
@keyframes stitchNudge{0%,12%,26%,to{transform:none}18%{transform:translateX(5px)}}` : ""}
}
@media (prefers-reduced-motion:reduce){${hov}{clip-path:inset(0 0 0 0)}}`;
}
