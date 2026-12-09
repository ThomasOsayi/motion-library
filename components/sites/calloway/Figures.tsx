/* Original continuous-line dancer drawings for Calloway Ballet (drawn for this replica). */

const FIGS: string[] = [
  // 0: standing en pointe, arms in a high oval, looping bodice
  "M58 12c-5 1-6 8-1 9 5 1 7-6 3-9-3-2-7 1-6 4 1 4 4 6 4 10 0 6-4 9-3 16 2 9 10 10 11 3 1-8-11-10-14-2-3 7 2 14 9 14 6 0 7-7 2-9-6-2-12 4-11 12 1 9 2 24 1 40-1 16-3 30-2 46 0 6 2 9 4 9M60 120c3 12 5 26 3 40-1 8-3 12-1 14M54 34c-10-4-18-12-18-22 0-6 6-6 10-2M64 34c8-6 14-16 12-26-1-5-6-5-8-1",
  // 1: deep side bend
  "M40 38c-5 0-7 7-2 9 5 2 9-4 5-8-3-2-7 0-6 3M44 48c8 6 18 6 26 10 10 5 12 16 4 18-8 2-12-8-4-12 9-4 16 6 12 14-3 6-10 6-10 0 0-6 8-6 10 0 2 8-4 20-8 34-4 14-6 28-4 40M76 98c8 16 10 34 8 50-1 6 1 9 4 10M50 50c-14 2-24-6-32-18-3-5 2-9 6-6M64 56c12-8 20-22 30-34 4-5 9-2 7 3",
  // 2: arabesque, long back leg
  "M38 28c-5-1-8 5-4 8 4 3 9-1 6-6-2-3-6-2-6 1M42 38c4 6 4 14 6 22 2 10-2 16 4 20 7 4 13-4 8-9-6-6-16 0-12 8 3 6 10 6 12 2 2-5-4-8-8-4-5 5-4 16-4 28 0 20-2 40-2 60M62 86c14-4 30-12 46-26 4-3 7-2 6 2M44 44c-10 2-22-2-30-10-3-3 0-7 4-5M48 44c10-8 20-18 26-30 2-4 6-3 6 1",
  // 3: grand jete
  "M62 20c-5-1-8 4-5 7 4 3 9 0 7-4-1-3-5-4-6-1M63 30c1 8-2 14 0 22 2 7 10 8 12 2 2-7-7-10-12-5-5 6-1 14 6 14 6 0 6-8 0-8-7 0-10 10-6 16M66 74c-10 8-24 14-38 18-6 2-10 0-12-2M70 74c10 10 20 22 28 36 2 4 6 4 7 1M58 38c-12-6-20-16-22-28-1-4 3-6 6-3M66 38c10-4 20-12 28-22 3-3 6-1 5 2",
  // 4: attitude turn, ribbon skirt
  "M56 16c-6 0-8 7-3 9 5 2 8-4 5-7-2-2-6-1-6 2M57 26c3 9-1 16 1 24 2 8 12 9 13 2 1-8-12-10-16-2-4 8 2 16 10 16 8 0 12-8 6-12-7-4-16 2-14 10 2 7 10 8 12 3M58 88c-2 24 0 48-2 74-1 6 1 10 3 10M64 94c12-2 22 4 26 14 2 5-1 8-5 6M50 36c-14-2-28 2-40-4-4-2-3-7 1-6M62 36c12-10 24-18 40-18 4 0 5 4 2 6",
  // 5: reverence, arm sweeping down
  "M38 46c-5-1-9 4-6 8 4 4 10 1 8-4-1-3-5-4-7-1M42 56c10 0 18 4 24 10 8 8 4 18-4 16-8-2-6-14 4-14 10 0 14 10 10 20-3 6-10 6-11 1 0-5 7-5 9 0 3 8 0 22 0 38 0 14-2 26 0 34M70 96c-8 20-12 42-12 62 0 5 2 8 5 8M46 62c-8 10-14 24-16 40-1 5-5 6-6 2M58 64c14-2 28-10 40-22 4-4 8-1 6 3",
  // 6: tall figure, one arm overhead, looped torso
  "M54 20c-5-1-8 5-5 8 4 4 10 1 8-4-1-3-5-4-7-1M57 30c4 8 4 16 2 24-3 10 4 16 11 12 7-5 1-14-6-12-8 3-8 14-1 18 6 3 11-1 9-6-2-4-9-3-10 3-2 10-2 26-4 42-2 18-4 34-2 50 1 5 3 7 5 7M66 92c8 18 12 36 10 56-1 5 1 8 4 8M55 38c-10-2-20-8-24-20-1-4 3-6 6-3M60 38c8-12 18-22 30-24 4 0 5 4 2 6",
  // 7: menu figure, a single arching pose
  "M60 12c-6 0-9 6-5 10 5 4 10-1 8-6-2-4-6-4-8-1M60 22c-2 10 2 18 0 28-2 12-10 16-6 26 4 8 14 4 11-4-3-9-15-6-14 4 1 8 8 10 12 8 5-2 4-8-1-8-6 0-8 8-8 16-2 26-2 50-4 70M62 92c6 18 8 38 6 60M57 30c-4-12-10-20-18-24-4-2-6 2-3 5M62 30c8-8 14-16 18-26 2-4 6-3 5 1",
];

export function Fig({ i, className = "" }: { i: number; className?: string }) {
  return (
    <svg className={`cb-fig ${className}`} viewBox="0 0 120 200" fill="none" aria-hidden focusable="false">
      <path d={FIGS[i % FIGS.length]} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* the wordmark: two stacked lines in the display serif, a tiny leaping figure tucked into the Y */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`cb-logo ${className}`} aria-label="Calloway Ballet">
      <span aria-hidden className="cb-logo-l">CALLOWA<span className="cb-logo-y">Y<svg viewBox="0 0 40 40" fill="none"><path d="M20 6c-3 0-4 3-2 5 2 1 4-1 3-3M20 12c0 6-1 10 0 16M20 20c-6-2-12-6-16-12M20 20c6-4 12-10 14-16M20 28c-4 4-10 6-16 8M20 28c4 2 6 6 8 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg></span></span>
      <span aria-hidden className="cb-logo-l">BALLET</span>
    </span>
  );
}

/* one-line horizontal mark used in the phone menu */
export function LogoLine() {
  return <span className="cb-logo-line" aria-label="Calloway Ballet">CALLOWAY BALLET</span>;
}

/* Original season poster art: a garden of line figures, a snow star and green garlands with two coloured accents */
export function PosterArt() {
  return (
    <svg className="cb-poster-art" viewBox="0 0 300 300" fill="none" aria-hidden>
      <g stroke="#c9a227" strokeWidth="1.4" strokeLinecap="round">
        <path d="M70 34v40M50 54h40M56 40l28 28M84 40l-28 28" />
        <circle cx="70" cy="54" r="7" fill="#f2e7a8" />
      </g>
      <g stroke="#3d6b35" strokeWidth="1.8" strokeLinecap="round">
        <path d="M20 250c40-30 70-34 110-20s80 10 150-30" />
        <path d="M40 238c-4-8 2-14 8-10M72 228c-2-10 6-14 10-8M108 226c0-10 8-12 11-6M150 234c2-9 10-10 12-3M190 232c2-8 10-8 11-1M232 220c2-8 9-9 11-2" />
      </g>
      <g stroke="#231f20" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 70c-6 0-8 6-4 9 4 3 9-1 7-6M120 80c2 12-2 22 2 34 3 10 14 8 12-2-2-8-14-6-14 4 0 8 6 12 12 10M124 124c-6 22-14 40-30 60M128 124c16 14 26 34 30 60M118 88c-14-8-28-6-42 0M124 88c12-12 22-28 26-44" />
        <path d="M200 110c-5 0-7 5-4 8 3 3 8 0 6-5M200 119c1 10-2 18 1 26 3 8 12 6 10-2-2-6-11-4-11 3 0 6 5 9 9 8M202 154c-2 20-1 40-6 62M206 156c10 10 16 26 16 44M198 126c-12 2-22 10-28 20M204 126c12-6 22-16 26-30" />
      </g>
      <g fill="#b8433a"><circle cx="92" cy="196" r="3" /><circle cx="236" cy="196" r="3" /><circle cx="176" cy="226" r="2.5" /></g>
    </svg>
  );
}
