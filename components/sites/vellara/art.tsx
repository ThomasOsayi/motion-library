// Drawn pieces for Vellara: emblem, wordmark, ornaments, clouds, ink streaks, torn edges and the
// sun-under-the-arch panel. All generated here (seeded so server and client markup match).

const rng = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

export function Emblem({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 13 }, (_, i) => {
    const a = (-160 + (i * 140) / 12) * (Math.PI / 180);
    return `M${50 + Math.cos(a) * 16} ${46 + Math.sin(a) * 16}L${50 + Math.cos(a) * 44} ${46 + Math.sin(a) * 44}`;
  }).join("");
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="50" cy="50" r="47" />
      <circle cx="50" cy="50" r="42" strokeWidth="1.2" />
      <path d={rays} strokeWidth="1.1" />
      <path d="M26 44h48l-20 18v14M46 62 26 44" />
      <path d="M36 88h28M50 76v12" />
      <circle cx="64" cy="36" r="9" />
      <path d="M64 27v18M55 36h18M58 30l12 12M70 30 58 42" strokeWidth="1" />
      <path d="M30 70c6 4 12 5 20 6M70 70c-6 4-12 5-20 6" strokeWidth="1" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wm ${className}`} aria-label="Vellara spirits">
      <span className="wm_a">Vellara</span>
      <span className="wm_b">spirits</span>
    </span>
  );
}

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M40 12c-6-8-14-9-18-4s0 10 5 8 3-8-3-7c-7 1-12 8-21 7" />
      <path d="M40 12c6-8 14-9 18-4s0 10-5 8-3-8 3-7c7 1 12 8 21 7" />
      <path d="M40 12c-3 3-3 6 0 9 3-3 3-6 0-9z" />
      <path d="M33 17c-4 2-9 2-13 0M47 17c4 2 9 2 13 0" strokeWidth="1.1" />
    </svg>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 74" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="10" r="7.5" />
      <path d="M12 2.5v15M4.5 10h15M6.7 4.7l10.6 10.6M17.3 4.7 6.7 15.3" strokeWidth=".9" />
      <path d="M12 18v54" />
      <path d="M12 30c-6-1-9-5-9-9 5 0 8 3 9 9zM12 42c6-1 9-5 9-9-5 0-8 3-9 9zM12 54c-6-1-9-5-9-9 5 0 8 3 9 9z" />
      <path d="M6 72h12" />
    </svg>
  );
}

export function Arrow({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/* white cloud bank: overlapping circles along the bottom, splashes above */
export function Clouds({ seed = 7, className = "" }: { seed?: number; className?: string }) {
  const r = rng(seed);
  const blobs: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < 46; i++) {
    const x = r() * 1440, edge = 1 - Math.abs(x - 720) / 900;
    blobs.push({ x, y: 330 - edge * 120 - r() * 70, r: 30 + r() * 70 * (0.5 + edge) });
  }
  for (let i = 0; i < 40; i++) blobs.push({ x: 200 + r() * 1040, y: 120 + r() * 170, r: 3 + r() * 14 });
  return (
    <svg className={className} viewBox="0 0 1440 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="currentColor">
        {blobs.map((b, i) => <circle key={i} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={b.r.toFixed(1)} />)}
        <rect x="0" y="330" width="1440" height="80" />
      </g>
    </svg>
  );
}

/* vertical ink streaks that bleed down into solid black (paper to night) */
export function Streaks({ seed = 3, className = "" }: { seed?: number; className?: string }) {
  const r = rng(seed);
  const bars: string[] = [];
  let x = 0;
  while (x < 1440) {
    const w = 2 + r() * 9, h = 120 + Math.pow(r(), 1.6) * 520;
    bars.push(`M${x.toFixed(1)} 1000V${(1000 - h - 260).toFixed(0)}h${w.toFixed(1)}V1000z`);
    x += w + r() * 6;
  }
  return (
    <svg className={className} viewBox="0 0 1440 1000" preserveAspectRatio="none" aria-hidden="true">
      <path d={bars.join("")} fill="currentColor" />
      <rect x="0" y="760" width="1440" height="240" fill="currentColor" />
    </svg>
  );
}

/* ragged torn edge, filled below the line */
export function Torn({ seed = 11, className = "" }: { seed?: number; className?: string }) {
  const r = rng(seed);
  let d = "M0 60";
  for (let x = 0; x <= 1440; x += 12 + r() * 22) d += `L${x.toFixed(0)} ${(24 + r() * 40 + Math.sin(x / 90) * 10).toFixed(0)}`;
  d += "L1440 40V100H0z";
  return (
    <svg className={className} viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/* the sun panel: a hatched stone slab, a deep red disc and a small figure */
export function SunArch() {
  const r = rng(21);
  const hatch: string[] = [];
  for (let x = 205; x < 795; x += 3 + r() * 4) {
    const top = 70 + r() * 30, bot = 560 - r() * 26;
    hatch.push(`M${x.toFixed(1)} ${top.toFixed(0)}V${bot.toFixed(0)}`);
  }
  const ground: string[] = [];
  for (let i = 0; i < 70; i++) {
    const y = 585 + r() * 110, x = r() * 1000, w = 10 + r() * 70;
    ground.push(`M${x.toFixed(0)} ${y.toFixed(0)}h${w.toFixed(0)}`);
  }
  return (
    <svg className="sunart" viewBox="0 0 1000 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="1000" height="720" fill="#efece4" />
      <path d="M150 600 210 60h580l60 540z" fill="#e3ddd0" />
      <path d={hatch.join("")} stroke="#151515" strokeWidth="1.3" opacity=".75" />
      <path d="M486 60h28v120h-28z" fill="#151515" />
      <g data-sun>
        <circle cx="500" cy="330" r="236" fill="#7d1915" />
        {[200, 160, 120, 80, 40].map((rr) => <circle key={rr} cx="500" cy="330" r={rr} fill="none" stroke="#5e110e" strokeWidth="2" opacity=".55" />)}
        <circle cx="500" cy="330" r="236" fill="none" stroke="#151515" strokeWidth="3" />
      </g>
      <path d="M150 600 210 60h580l60 540z" fill="none" stroke="#151515" strokeWidth="4" />
      <path d={ground.join("")} stroke="#151515" strokeWidth="1.6" opacity=".6" />
      <path d="M497 560c-2-14 0-28 4-36-4-2-5-8-2-11 4-3 9 0 9 4 0 3-2 5-4 6 6 6 9 20 14 37 2 6-10 4-21 0z" fill="#151515" />
      <path d="M512 552c10 2 22 8 30 14-14 0-24-4-30-14z" fill="#9d8a62" stroke="#151515" strokeWidth="2" />
    </svg>
  );
}

/* faint brush-wave background for the dark hero, painted once on a canvas: wide dry-brush
   strokes made of many bristle lines whose ink fades in and out along the stroke */
export function paintBrush(cv: HTMLCanvasElement, seed = 5) {
  const r = rng(seed);
  const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(1.5, devicePixelRatio || 1);
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  const g = cv.getContext("2d")!;
  g.scale(dpr, dpr);
  g.clearRect(0, 0, w, h);
  g.lineCap = "round";
  const bands = Math.max(6, Math.round(h / 95));
  for (let b = 0; b < bands; b++) {
    const y0 = (b + .2 + r() * .6) * (h / bands), amp = 18 + r() * 34, x0 = -w * .15 + r() * w * .35, x1 = x0 + w * (.6 + r() * .7);
    const thick = 26 + r() * 46, bristles = Math.round(thick / 1.6), ph = r() * 6, tilt = -20 - r() * 40;
    const path = (t: number) => y0 + Math.sin(t * 3.1 + ph) * amp * .6 + Math.sin(t * 7 + ph * 2) * amp * .15 + t * tilt;
    // soft body of the stroke
    g.fillStyle = "rgba(255,255,255,.028)";
    g.beginPath();
    for (let x = x0; x <= x1; x += 14) { const t = (x - x0) / (x1 - x0), e = Math.sin(t * Math.PI); g.lineTo(x, path(t) - thick * .5 * e); }
    for (let x = x1; x >= x0; x -= 14) { const t = (x - x0) / (x1 - x0), e = Math.sin(t * Math.PI); g.lineTo(x, path(t) + thick * .5 * e); }
    g.fill();
    // dry bristles
    for (let k = 0; k < bristles; k++) {
      const off = (k / bristles - .5) * thick, a = .02 + r() * .07, lw = .6 + r() * 1.6, start = r() * .25, end = 1 - r() * .3;
      g.lineWidth = lw;
      let px = 0, py = 0;
      for (let x = x0 + (x1 - x0) * start; x <= x0 + (x1 - x0) * end; x += 10) {
        const t = (x - x0) / (x1 - x0), e = Math.sin(t * Math.PI);
        const y = path(t) + off * e + (r() - .5) * .8;
        if (px) { g.strokeStyle = `rgba(255,255,255,${(a * Math.pow(e, .7)).toFixed(3)})`; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke(); }
        px = x; py = y;
      }
    }
  }
}
