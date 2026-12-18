// Line drawings for the four actives (original, 48 x 48), drawn in with stroke-dashoffset.
const P = { fill: "none", stroke: "rgba(239,236,228,0.65)", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const SHAPES: string[][] = [
  // tea shoot: two leaves and a bud on a stem
  ["M24 42 L24 14", "M24 14 C21 10 22 6 24 4 C26 6 27 10 24 14", "M24 26 C18 25 13 20 12 14 C18 15 23 19 24 26", "M24 32 C30 31 35 26 36 20 C30 21 25 25 24 32"],
  // lemon balm: paired toothed leaves
  ["M24 44 L24 8", "M24 18 C18 18 12 14 10 9 C16 8 22 12 24 18", "M24 18 C30 18 36 14 38 9 C32 8 26 12 24 18", "M24 32 C17 32 11 28 9 22 C16 21 22 25 24 32", "M24 32 C31 32 37 28 39 22 C32 21 26 25 24 32"],
  // crocus: cup flower with threads
  ["M24 44 C24 36 24 30 24 26", "M24 26 C16 24 14 14 18 8 C21 13 23 18 24 26", "M24 26 C32 24 34 14 30 8 C27 13 25 18 24 26", "M24 26 C22 18 22 12 24 6 C26 12 26 18 24 26", "M21 16 L19 10", "M27 16 L29 10"],
  // gotu kola: coin leaves on runners
  ["M6 40 C16 38 30 40 42 36", "M16 39 C16 33 16 30 16 28", "M16 28 C11 28 9 23 12 20 C14 18 18 18 20 20 C23 23 21 28 16 28 Z", "M32 38 C32 31 32 26 32 22", "M32 22 C27 22 25 17 28 14 C30 12 34 12 36 14 C39 17 37 22 32 22 Z"],
];

export default function Botany({ stage, size = 56 }: { stage: number; size?: number }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true" className="ll-bot">
      {SHAPES[stage].map((d, i) => <path key={`${stage}-${i}`} data-bot="" d={d} {...P} pathLength={1} />)}
    </svg>
  );
}
