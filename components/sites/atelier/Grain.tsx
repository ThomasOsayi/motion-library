"use client";
import { useEffect, useRef } from "react";

// Animated dark "stone" grain, drawn at low resolution and scaled up.
export default function Grain({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 720;
    const H = 450;
    canvas.width = W;
    canvas.height = H;

    const frames: ImageData[] = [];
    for (let f = 0; f < 6; f++) {
      const d = ctx.createImageData(W, H);
      for (let i = 0; i < d.data.length; i += 4) {
        const r = Math.random();
        // mostly near-black, occasional lighter speck
        let v = 4 + r * 16;
        if (r > 0.996) v = 40 + Math.random() * 30;
        d.data[i] = v;
        d.data[i + 1] = v;
        d.data[i + 2] = v;
        d.data[i + 3] = 255;
      }
      frames.push(d);
    }

    let raf = 0;
    let last = 0;
    let idx = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loop = (t: number) => {
      if (t - last > 90) {
        ctx.putImageData(frames[idx], 0, 0);
        idx = (idx + 1) % frames.length;
        last = t;
      }
      if (!reduce) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} className={`grain ${className}`} aria-hidden="true" />;
}
