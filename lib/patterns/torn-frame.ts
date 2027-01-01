/* Pattern: torn-frame (see PATTERNS.md). No deps.
   Photos with hand-torn paper edges on all four sides, like prints torn from a contact sheet: a seeded
   clip-path polygon (no image editing, no masks, no per-frame cost). Same seed = same tear on server and
   client. Use a different seed per photo; amp is the tear depth in % of the side, steps the number of nicks
   per side. It is a static clip-path, never tweened (see README Lessons).

   <img style={{ clipPath: tornFrame(4) }} ... />  */

function rng(seed: number) {
  let s = (Math.abs(seed) * 9301 + 49297) % 233280 || 1;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}

export function tornFrame(seed = 1, o: { amp?: number; steps?: number } = {}) {
  const r = rng(seed), amp = o.amp ?? 1.6, n = o.steps ?? 26;
  const j = (k = 1) => (r() * amp * k).toFixed(2);
  const pts: string[] = [];
  // top (left to right), right (top to bottom), bottom (right to left), left (bottom to top)
  for (let i = 0; i <= n; i++) pts.push(`${((i / n) * 100).toFixed(2)}% ${j(r() > 0.8 ? 1.8 : 1)}%`);
  for (let i = 1; i <= n; i++) pts.push(`${(100 - +j(0.7)).toFixed(2)}% ${((i / n) * 100).toFixed(2)}%`);
  for (let i = n - 1; i >= 0; i--) pts.push(`${((i / n) * 100).toFixed(2)}% ${(100 - +j(r() > 0.8 ? 1.8 : 1)).toFixed(2)}%`);
  for (let i = n - 1; i >= 1; i--) pts.push(`${j(0.7)}% ${((i / n) * 100).toFixed(2)}%`);
  return `polygon(${pts.join(",")})`;
}
