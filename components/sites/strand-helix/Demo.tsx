"use client";

import { useEffect, useRef, useState } from "react";
import { createStrandHelix, type HelixPose } from "@/lib/patterns/strand-helix";
import "./demo.css";

/* Pattern demo, not a replica: one pose per section, blended by scroll position. */
const HELIX: HelixPose = { helix: 1, split: 0, pulse: 0, rungs: 1, tilt: -0.35, x: 2, y: 0, scale: 1, peak: 0, bead: 0, spin: 0, first: [255, 182, 72], second: [108, 92, 231] };
const POSES: HelixPose[] = [
  HELIX,
  { ...HELIX, helix: 0, split: 1, rungs: 0, tilt: 0, x: 0, spin: 2 },
  { ...HELIX, helix: 0, pulse: 1, rungs: 0, tilt: 0, x: 0, y: -0.6, spin: 4, peak: 1, bead: 1 },
];
const TEXT = [["Helix", "Two strands, joined by rungs."], ["Split", "One wanders, the other stays flat."], ["Pulse", "Both rise together, with a bead on the peak."]];

const mix = (a: HelixPose, b: HelixPose, t: number) =>
  Object.fromEntries((Object.keys(a) as (keyof HelixPose)[]).map((k) => {
    const p = a[k], q = b[k];
    return [k, Array.isArray(p) ? p.map((v, i) => v + ((q as number[])[i] - v) * t) : (p as number) + ((q as number) - (p as number)) * t];
  })) as unknown as HelixPose;

export default function Demo() {
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [motion, setMotion] = useState(false);
  useEffect(() => setMotion(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    const helix = createStrandHelix(canvas.current!, { bead: "#ff4f64" });
    if (!helix) return;
    let raf = 0;
    const phone = innerWidth <= 860;
    // small screens: the helix sits centred and smaller
    const poses = POSES.map((p) => (phone ? { ...p, x: 0, y: p.helix ? -1.1 : p.y, scale: p.helix ? 0.48 : 1 } : p));
    const pose = () => {
      const run = Math.max(1, root.current!.offsetHeight - innerHeight), at = Math.min(1, Math.max(0, -root.current!.getBoundingClientRect().top / run)) * (poses.length - 1);
      const i = Math.min(poses.length - 2, Math.floor(at)), t = Math.min(1, Math.max(0, (at - i - 0.25) / 0.5));
      return mix(poses[i], poses[i + 1], motion ? t * t * (3 - 2 * t) : Math.round(at - i));
    };
    // motion off: still poses that change only with the section
    const draw = (now: number) => { helix.render(pose(), motion ? now / 1000 : 1, 0, 0); if (motion) raf = requestAnimationFrame(draw); };
    const still = () => { if (!motion) draw(0); };
    const resize = () => { helix.resize(); still(); };
    resize();
    if (motion) raf = requestAnimationFrame(draw);
    addEventListener("scroll", still, { passive: true });
    addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", still); removeEventListener("resize", resize); helix.dispose(); };
  }, [motion]);

  return (
    <main className="shx" ref={root}>
      <button type="button" onClick={() => setMotion(!motion)}>{motion ? "Turn motion off" : "Turn motion on"}</button>
      <canvas key={String(motion)} ref={canvas} aria-hidden="true" />
      {TEXT.map(([title, text]) => <section key={title}><div><h2>{title}</h2><p>{text}</p></div></section>)}
    </main>
  );
}
