"use client";
import { useEffect, useRef } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789*+-/#%<>=";

/* Text that decodes from random glyphs left to right each time `on` turns true. */
export default function Scramble({ text, on, delay = 0, speed = 1, className }: { text: string; on: boolean; delay?: number; speed?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!on) {
      el.textContent = " ";
      return;
    }
    let raf = 0;
    const start = performance.now() + delay * 1000;
    const dur = (300 + text.length * 38) / speed;
    const tick = (now: number) => {
      const k = Math.max(0, (now - start) / dur);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        const reveal = i / text.length;
        if (ch === " " || k >= reveal + 0.25) out += ch;
        else if (k > reveal - 0.15) out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
        else out += " ";
      }
      el.textContent = out;
      if (k < 1.3) raf = requestAnimationFrame(tick);
      else el.textContent = text;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, on, delay, speed]);
  return <span ref={ref} className={className} aria-label={text}>{" "}</span>;
}
