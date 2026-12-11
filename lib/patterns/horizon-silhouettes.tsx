/* Pattern: horizon-silhouettes (see PATTERNS.md). No deps, pure SVG, server-renderable.
   A troupe of original performer silhouettes (stilt walker, drummer, leaper, masked staff bearer,
   crouching beast, juggler, flag bearer, small pointer) standing on a ragged ground line in front of
   a red horizon glow that fades up into the section colour. Use it as the bottom edge of a footer or
   CTA band: it scales with width (preserveAspectRatio slice on the ground) and needs no images.

   <HorizonSilhouettes glow="#e3141c" ground="#000" sky="#231414" order={[0,1,2,3,4,5,6,7]} /> */

type Part = ["c", number, number, number] | ["l", number, number, number, number, number] | ["p", string];

// Every figure lives in a 60 x 120 box, feet on y = 120.
const FIGS: { w: number; parts: Part[] }[] = [
  { w: 46, parts: [ // stilt walker in a long coat and tall hat
    ["p", "M18 6h12l2 12H16z"], ["p", "M12 18h24v2H12z"], ["c", 24, 26, 6],
    ["p", "M15 33q9-4 18 0l6 40H9z"], ["l", 14, 38, 2, 58, 3.5], ["l", 34, 38, 44, 24, 3.5],
    ["l", 18, 72, 14, 120, 3], ["l", 30, 72, 36, 120, 3],
  ] },
  { w: 58, parts: [ // drummer with a round drum on the hip
    ["c", 22, 52, 6], ["p", "M15 60q8-4 15 0l3 30H12z"], ["c", 40, 80, 13],
    ["l", 28, 64, 40, 62, 3.4], ["l", 40, 62, 48, 50, 3], ["l", 16, 64, 8, 54, 3.2], ["l", 8, 54, 4, 44, 2.6],
    ["l", 18, 89, 13, 120, 4], ["l", 27, 89, 30, 120, 4], ["p", "M30 110l12 2-1 8H28z"],
  ] },
  { w: 64, parts: [ // leaper, arms thrown up, back leg out
    ["c", 30, 30, 5.6], ["p", "M25 37q6-3 11 1l-2 30h-9z"], ["l", 28, 40, 14, 18, 3], ["l", 34, 40, 46, 16, 3],
    ["l", 27, 66, 22, 94, 3.6], ["l", 22, 94, 26, 120, 3.2], ["l", 33, 66, 52, 80, 3.6], ["l", 52, 80, 62, 72, 3],
    ["p", "M24 62q-14 12-22 30l8 2q8-16 18-26z"],
  ] },
  { w: 52, parts: [ // masked staff bearer with antlers
    ["c", 24, 30, 7], ["l", 20, 25, 12, 10, 2.2], ["l", 12, 10, 8, 4, 1.8], ["l", 14, 15, 6, 14, 1.8],
    ["l", 28, 25, 36, 10, 2.2], ["l", 36, 10, 40, 4, 1.8], ["l", 34, 15, 42, 14, 1.8],
    ["p", "M15 38q9-5 18 0l5 46H10z"], ["l", 34, 44, 44, 58, 3.2], ["l", 46, 2, 46, 120, 2.4],
    ["l", 18, 84, 15, 120, 3.6], ["l", 30, 84, 33, 120, 3.6],
  ] },
  { w: 70, parts: [ // crouching beast with a curled tail
    ["p", "M10 96q6-14 22-14h16q10 0 14 10l-2 8H12z"], ["c", 12, 90, 7], ["p", "M6 84l-4-8 7 4z"], ["p", "M14 83l2-9 3 9z"],
    ["l", 16, 100, 12, 120, 3.6], ["l", 26, 100, 28, 120, 3.6], ["l", 46, 100, 44, 120, 3.6], ["l", 56, 100, 60, 120, 3.6],
    ["p", "M60 92q10-4 8-16-2-6-7-3l1 3q3-1 3 3 0 8-7 10z"],
  ] },
  { w: 54, parts: [ // juggler, three balls in the air
    ["c", 26, 44, 6], ["p", "M19 51q7-4 14 0l2 34H17z"], ["l", 20, 56, 10, 42, 3], ["l", 32, 56, 42, 42, 3],
    ["c", 12, 22, 3.4], ["c", 26, 12, 3.4], ["c", 40, 24, 3.4],
    ["l", 21, 84, 16, 120, 3.8], ["l", 31, 84, 36, 120, 3.8],
  ] },
  { w: 66, parts: [ // flag bearer, ribbon streaming
    ["c", 20, 34, 6], ["p", "M13 41q7-4 14 0l3 40H10z"], ["l", 26, 46, 36, 30, 3], ["l", 36, 4, 38, 120, 2.2],
    ["p", "M37 6q14 2 26 12-12-2-20 4 10 2 18 12-14-6-24-2z"],
    ["l", 14, 80, 8, 120, 3.6], ["l", 24, 80, 26, 120, 3.6], ["l", 13, 46, 6, 66, 3],
  ] },
  { w: 40, parts: [ // small figure pointing at the sky
    ["c", 18, 74, 5], ["p", "M12 80q6-3 12 0l2 22H10z"], ["l", 23, 84, 36, 66, 2.6], ["l", 13, 84, 8, 98, 2.6],
    ["l", 14, 101, 12, 120, 3], ["l", 21, 101, 24, 120, 3],
  ] },
];

function Fig({ i, x, s, flip }: { i: number; x: number; s: number; flip?: boolean }) {
  const f = FIGS[i % FIGS.length];
  const t = `translate(${x} ${200 - 120 * s}) scale(${flip ? -s : s} ${s})${flip ? ` translate(${-f.w} 0)` : ""}`;
  return (
    <g transform={t}>
      {f.parts.map((p, k) =>
        p[0] === "c" ? <circle key={k} cx={p[1]} cy={p[2]} r={p[3]} /> :
        p[0] === "l" ? <line key={k} x1={p[1]} y1={p[2]} x2={p[3]} y2={p[4]} strokeWidth={p[5]} strokeLinecap="round" /> :
        <path key={k} d={p[1]} />,
      )}
    </g>
  );
}

export function HorizonSilhouettes({
  glow = "#e3141c", ground = "#000", sky = "transparent", order = [0, 3, 1, 2, 7, 5, 4, 6, 3, 2, 0, 5, 1], className = "", id = "hz",
}: { glow?: string; ground?: string; sky?: string; order?: number[]; className?: string; id?: string }) {
  // lay the troupe out over a 1000 x 230 strip, a little uneven so it reads as a procession
  const xs = [40, 108, 172, 238, 318, 392, 470, 548, 610, 690, 760, 830, 905];
  const sc = [1.3, 1.15, 1.25, 1.4, 1.05, 1.3, 0.95, 1.2, 1.35, 1.1, 1.3, 1.2, 1.0];
  return (
    <svg className={className} viewBox="0 0 1000 230" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky} stopOpacity="0" />
          <stop offset="0.6" stopColor={glow} stopOpacity="0.06" />
          <stop offset="0.8" stopColor={glow} stopOpacity="0.35" />
          <stop offset="0.9" stopColor={glow} stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="1" r="0.6">
          <stop offset="0" stopColor={glow} stopOpacity="0.3" />
          <stop offset="1" stopColor={glow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1000" height="212" fill={`url(#${id}-sky)`} />
      <rect width="1000" height="212" fill={`url(#${id}-sun)`} />
      <g fill={ground} stroke={ground}>
        {order.map((fi, k) => <Fig key={k} i={fi} x={xs[k % xs.length]} s={sc[k % sc.length]} flip={k % 3 === 2} />)}
      </g>
      <path fill={ground} d="M0 200l40-2 30 3 50-4 60 2 40-3 70 4 60-2 50 3 80-4 60 2 50-1 70 3 60-3 50 2 90-3 60 2 80 1V230H0z" />
    </svg>
  );
}
