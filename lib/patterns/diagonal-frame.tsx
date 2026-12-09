"use client";
/* Pattern: diagonal-frame (see PATTERNS.md). React only.
   An image box with a 1px border and a single hairline drawn corner to corner (top-left to bottom-right),
   like an architect's placeholder or the "X" on an empty picture frame. The hairline is a 1px div rotated by
   -atan(w/h) with a length equal to the diagonal, re-measured on resize. The image sits above it and fades in
   once decoded, so the drawn frame is what people see while it loads. An optional `mat` wraps the photo in a
   paper border so it reads as a print.

   <DiagonalFrame src={url} alt="..." className="hero" mat="5% 6%" />
   Size the frame from CSS (width/height or padding-top for a ratio). Colours come from CSS variables:
   --df-line (border and hairline), --df-bg (empty frame), --df-mat (paper). */

import { useEffect, useRef, useState, type CSSProperties } from "react";

export type DiagonalFrameProps = {
  src: string;
  alt: string;
  className?: string;
  /** CSS padding of a paper mat round the photo, e.g. "5% 6%" (none by default) */
  mat?: string;
  /** fade-in duration in ms once the image has decoded (default 900) */
  fade?: number;
  eager?: boolean;
  style?: CSSProperties;
};

export function DiagonalFrame({ src, alt, className = "", mat, fade = 900, eager, style }: DiagonalFrameProps) {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [line, setLine] = useState({ deg: -45, len: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const measure = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      setLine({ deg: (-Math.atan(w / h) * 180) / Math.PI, len: Math.hypot(w, h) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (img.current?.complete && img.current.naturalWidth) setLoaded(true);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={`df ${className}`}
      style={{ ...style, ["--df-deg" as string]: `${line.deg}deg`, ["--df-len" as string]: `${line.len}px` }}
    >
      <div className="df-line" aria-hidden />
      <div
        className="df-img"
        style={{ padding: mat, opacity: loaded ? 1 : 0, transition: `opacity ${fade}ms cubic-bezier(.65,0,.35,1)` }}
      >
        <img ref={img} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onLoad={() => setLoaded(true)} />
      </div>
    </div>
  );
}

/* Base styles: drop these into the host stylesheet (scoped under its root class) or keep them global.
.df { position: relative; border: 1px solid var(--df-line, #000); overflow: hidden; background: var(--df-bg, #837e78); }
.df-line { position: absolute; top: 0; left: 0; width: 1px; height: var(--df-len); background: var(--df-line, #000);
  transform: rotate(var(--df-deg)); transform-origin: top left; }
.df-img { position: absolute; inset: 0; z-index: 2; background: var(--df-mat, transparent); }
.df-img img { display: block; width: 100%; height: 100%; object-fit: cover; }
*/
