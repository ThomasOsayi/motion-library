/* Pattern: splash-chooser (see PATTERNS.md). No deps beyond React.
   A full-screen "where do you want to go?" splash split into coloured halves (side by side on desktop,
   stacked on phones). Each half carries a big heading, a soft lighter wave in the background and a white
   paint-splash blob that holds a logo, a line of copy and pill buttons. Fades in on load and out on close
   (X, Esc or any button that calls onClose), locks page scroll while open and can be limited to once per
   session. The splash blobs are generated, not drawn: metaballs (a body, rim bumps and drip arms ending in
   round drops) traced with marching squares into one smooth SVG path, seeded so server and client agree.

   <SplashChooser open={open} onClose={close} panels={[
     { bg: "#7fa9ae", wave: "#8cb4b8", heading: "#HELLO", blobSeed: 3, children: <>...</> },
     { bg: "#df668a", wave: "#e97f99", heading: "Second venue", blobSeed: 8, children: <>...</> },
   ]} />

   splashBlobPath({ seed, arms, bumps }) returns a path in a 200 x 200 box if you want the shape elsewhere. */

"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/* ---------- blob geometry ---------- */
function rng(seed: number) {
  let s = (Math.abs(Math.floor(seed)) * 9301 + 49297) % 233280 || 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

export type BlobOpts = { seed?: number; arms?: number; bumps?: number; body?: number; reach?: number; res?: number };

/** A paint-splash outline in a 200 x 200 box (centre 100,100). Deterministic for a given seed. */
export function splashBlobPath(o: BlobOpts = {}) {
  const r = rng(o.seed ?? 1), arms = o.arms ?? 7, bumps = o.bumps ?? 8, body = o.body ?? 0.44, reach = o.reach ?? 0.97;
  const balls: [number, number, number][] = [[0, 0, body]];
  // a slightly lumpy body
  for (let i = 0; i < 4; i++) { const a = r() * 6.283; balls.push([Math.cos(a) * body * 0.3, Math.sin(a) * body * 0.3, body * (0.62 + r() * 0.12)]); }
  // rim bumps between the arms
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * 6.283 + r() * 0.5, d = body * (0.9 + r() * 0.25), rad = body * (0.2 + r() * 0.16);
    balls.push([Math.cos(a) * d, Math.sin(a) * d, rad]);
  }
  // drip arms: a thin neck of small balls, ending in a fat round drop
  const off = r() * 6.283;
  for (let i = 0; i < arms; i++) {
    const a = off + (i / arms) * 6.283 + (r() - 0.5) * 0.45;
    const tipR = body * (0.25 + r() * 0.12);
    const len = Math.min(1 - tipR, body * 1.15 + (reach - body * 1.15) * (0.25 + r() * 0.75)), steps = 10; // stay inside the box
    for (let k = 1; k <= steps; k++) {
      const t = k / steps, d = body * 0.75 + (len - tipR - body * 0.75) * t;
      balls.push([Math.cos(a) * d, Math.sin(a) * d, body * (0.22 - 0.05 * t)]);
    }
    balls.push([Math.cos(a) * len * 0.97, Math.sin(a) * len * 0.97, tipR]);
  }
  // metaball field with a compact kernel (each ball reaches 2r, so far balls add nothing), contour at T:
  // a lone ball's outline sits exactly at its radius r, neighbours melt together
  const N = o.res ?? 140, span = 2.1, step = span / N, off0 = -span / 2;
  const f = new Float32Array((N + 1) * (N + 1));
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const x = off0 + i * step, y = off0 + j * step; let v = 0;
    for (const [bx, by, br] of balls) {
      const dx = x - bx, dy = y - by, q = 1 - (dx * dx + dy * dy) / (4 * br * br);
      if (q > 0) v += q * q * q;
    }
    f[j * (N + 1) + i] = v;
  }
  const V = (i: number, j: number) => f[j * (N + 1) + i];
  const pts = new Map<string, [number, number]>();
  const adj = new Map<string, string[]>();
  const edgePt = (key: string, x: number, y: number) => { if (!pts.has(key)) pts.set(key, [x, y]); };
  const link = (a: string, b: string) => { (adj.get(a) ?? adj.set(a, []).get(a)!).push(b); (adj.get(b) ?? adj.set(b, []).get(b)!).push(a); };
  const T = 0.421875, lerp = (a: number, b: number) => (T - a) / (b - a);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const a = V(i, j), b = V(i + 1, j), c = V(i + 1, j + 1), d = V(i, j + 1);
    const e: string[] = [];
    const x0 = off0 + i * step, y0 = off0 + j * step;
    if ((a >= T) !== (b >= T)) { const k = `h${i},${j}`; edgePt(k, x0 + lerp(a, b) * step, y0); e.push(k); }
    if ((b >= T) !== (c >= T)) { const k = `v${i + 1},${j}`; edgePt(k, x0 + step, y0 + lerp(b, c) * step); e.push(k); }
    if ((d >= T) !== (c >= T)) { const k = `h${i},${j + 1}`; edgePt(k, x0 + lerp(d, c) * step, y0 + step); e.push(k); }
    if ((a >= T) !== (d >= T)) { const k = `v${i},${j}`; edgePt(k, x0, y0 + lerp(a, d) * step); e.push(k); }
    if (e.length === 2) link(e[0], e[1]);
    else if (e.length === 4) {
      // saddle: decide which pair of corners the curves cut off from the cell's centre value
      const centreIn = (a + b + c + d) / 4 >= T;
      if ((a >= T) === centreIn) { link(e[0], e[1]); link(e[2], e[3]); } else { link(e[3], e[0]); link(e[1], e[2]); }
    }
  }
  // walk loops, keep the longest
  const seen = new Set<string>();
  let best: [number, number][] = [];
  for (const start of adj.keys()) {
    if (seen.has(start)) continue;
    const loop: [number, number][] = [];
    let prev = "", cur = start;
    while (cur && !seen.has(cur)) {
      seen.add(cur); loop.push(pts.get(cur)!);
      const nx = (adj.get(cur) ?? []).find((n) => n !== prev && !seen.has(n));
      prev = cur; cur = nx ?? "";
    }
    if (loop.length > best.length) best = loop;
  }
  // thin out and smooth with quadratic curves through midpoints
  const keep = best.filter((_, i) => i % 2 === 0);
  const S = (v: number) => (100 + v * (100 / (span / 2))).toFixed(1);
  const mid = (p: [number, number], q: [number, number]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as [number, number];
  if (keep.length < 3) return "";
  let dStr = `M${S(mid(keep[keep.length - 1], keep[0])[0])} ${S(mid(keep[keep.length - 1], keep[0])[1])}`;
  for (let i = 0; i < keep.length; i++) {
    const p = keep[i], m = mid(p, keep[(i + 1) % keep.length]);
    dStr += `Q${S(p[0])} ${S(p[1])} ${S(m[0])} ${S(m[1])}`;
  }
  return dStr + "Z";
}

/* ---------- component ---------- */
export type SplashPanel = {
  bg: string;
  wave?: string;            // lighter tone for the big background wave
  blob?: string;            // splash fill, default white
  blobSeed?: number;
  blobArms?: number;
  heading: ReactNode;
  children: ReactNode;      // sits in the middle of the splash
  label?: string;           // aria label for the region
};

type Props = {
  panels: SplashPanel[];
  open: boolean;
  onClose: () => void;
  fade?: number;            // seconds, default 0.3 (fade in and fade out)
  closeLabel?: string;
  footer?: ReactNode;       // optional strip under the halves (scrolls with the splash)
  className?: string;
  lockScroll?: (locked: boolean) => void; // e.g. stop/start Lenis; body overflow is handled already
};

export function useSplashOnce(key: string, skip = false) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (skip) return;
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { /* storage blocked */ }
    if (!seen) setOpen(true);
  }, [key, skip]);
  const close = () => { setOpen(false); try { sessionStorage.setItem(key, "1"); } catch { /* ignore */ } };
  return [open, close] as const;
}

export default function SplashChooser({ panels, open, onClose, fade = 0.3, closeLabel = "Close", footer, className = "", lockScroll }: Props) {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const seedKey = panels.map((p, i) => `${p.blobSeed ?? i * 5 + 2}:${p.blobArms ?? 7}`).join(",");
  const paths = useMemo(
    () => seedKey.split(",").map((s) => { const [seed, arms] = s.split(":").map(Number); return splashBlobPath({ seed, arms }); }),
    [seedKey],
  );
  const lockRef = useRef(lockScroll);
  lockRef.current = lockScroll;

  useEffect(() => {
    let t = 0, raf = 0;
    if (open) {
      setMounted(true);
      raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => setShown(true)); });
    } else {
      setShown(false);
      t = window.setTimeout(() => setMounted(false), fade * 1000);
    }
    return () => { cancelAnimationFrame(raf); clearTimeout(t); };
  }, [open, fade]);

  useEffect(() => {
    if (!mounted) return;
    const html = document.documentElement, prev = html.style.overflow;
    html.style.overflow = "hidden";
    lockRef.current?.(true);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", onKey);
    box.current?.focus({ preventScroll: true });
    return () => { html.style.overflow = prev; lockRef.current?.(false); removeEventListener("keydown", onKey); };
  }, [mounted, onClose]);

  if (!mounted) return null;
  return (
    <div
      ref={box}
      className={`splash-chooser ${className}`}
      role="dialog"
      aria-modal="true"
      tabIndex={-1}
      data-lenis-prevent
      style={{ opacity: shown ? 1 : 0, transition: `opacity ${fade}s ease`, pointerEvents: shown ? "auto" : "none" }}
    >
      <div className="spc-halves">
        {panels.map((p, i) => (
          <section key={i} className="spc-half" style={{ background: p.bg }} aria-label={p.label}>
            {p.wave && (
              <svg className={`spc-wave spc-wave-${i % 2 ? "b" : "a"}`} viewBox="0 0 640 1070" preserveAspectRatio="none" aria-hidden>
                {i % 2 === 0
                  ? <path d="M0 640 C40 520 70 420 150 390 C250 350 330 420 420 330 C500 250 470 130 570 115 C610 110 630 128 640 140 L640 1070 L0 1070Z" fill={p.wave} />
                  : <path d="M640 690 C600 660 560 650 520 680 C470 720 470 800 440 870 C410 940 330 960 300 1070 L640 1070Z" fill={p.wave} />}
              </svg>
            )}
            <h2 className="spc-heading">{p.heading}</h2>
            <div className="spc-body">
              <svg className="spc-blob" viewBox="0 0 200 200" aria-hidden><path d={paths[i]} fill={p.blob ?? "#fff"} /></svg>
              <div className="spc-content">{p.children}</div>
            </div>
          </section>
        ))}
      </div>
      {footer && <div className="spc-foot">{footer}</div>}
      <button type="button" className="spc-close" aria-label={closeLabel} onClick={onClose}>
        <svg viewBox="0 0 16 16" aria-hidden><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
      </button>
      <style href="splash-chooser" precedence="medium">{CSS}</style>
    </div>
  );
}

const CSS = `
.splash-chooser{position:fixed;inset:0;z-index:1000;overflow-y:auto;overflow-x:hidden;background:#fff;outline:0;overscroll-behavior:contain}
.splash-chooser .spc-halves{display:flex;flex-direction:column}
.splash-chooser .spc-half{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;padding:36px 20px 48px;text-align:center}
.splash-chooser .spc-wave{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.splash-chooser .spc-heading{position:relative;margin:0;color:#fff;font-weight:400;line-height:1}
.splash-chooser .spc-body{position:relative;width:100%;display:flex;justify-content:center}
.splash-chooser .spc-blob{display:none}
.splash-chooser .spc-content{position:relative;display:flex;flex-direction:column;align-items:center;width:100%}
.splash-chooser .spc-close{position:fixed;top:18px;right:20px;z-index:2;width:22px;height:22px;padding:3px;border:0;background:none;color:#fff;cursor:pointer;transition:transform .3s}
.splash-chooser .spc-close:hover{transform:rotate(90deg)}
.splash-chooser .spc-close svg{display:block;width:100%;height:100%}
@media (min-width:1025px){
  .splash-chooser .spc-halves{flex-direction:row;min-height:100%}
  .splash-chooser .spc-half{flex:1 1 0;padding:50px 0 50px;min-height:1070px}
  .splash-chooser .spc-body{flex:1;align-items:flex-start;padding-top:190px}
  .splash-chooser .spc-blob{display:block;position:absolute;left:50%;top:40px;width:640px;height:640px;margin-left:-320px}
  .splash-chooser .spc-content{width:auto;padding-top:0}
}
@media (prefers-reduced-motion:reduce){.splash-chooser{transition:none!important}}
`;
