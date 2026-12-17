// Generated wildflower edge (Queen Anne's lace umbels and grass blades), drawn for this replica.
// Seeded so server and client render the same paths.

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Plant = { stem: string; heads: { cx: number; cy: number; r: number; florets: [number, number, number][]; rays: string }[] };

function build(seed: number, w: number, h: number, spots: [number, number][]) {
  const r = rng(seed);
  const plants: Plant[] = [];
  const grass: string[] = [];
  for (const [x0, span] of spots) {
    const n = 2 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) {
      const bx = x0 + (r() - 0.5) * span;
      const top = h * (0.28 + r() * 0.36);
      const lean = (r() - 0.5) * 70;
      const cx = bx + lean, cy = top;
      const stem = `M${bx.toFixed(1)} ${h + 4}C${(bx + lean * 0.1).toFixed(1)} ${(h * 0.7).toFixed(1)} ${(cx - lean * 0.3).toFixed(1)} ${(cy + 60).toFixed(1)} ${cx.toFixed(1)} ${(cy + 10).toFixed(1)}`;
      const heads: Plant["heads"] = [];
      const umbels = 7 + Math.floor(r() * 5);
      const R = 34 + r() * 30;
      let rays = "";
      for (let k = 0; k < umbels; k++) {
        const a = -Math.PI / 2 + (k / (umbels - 1) - 0.5) * 2.4 + (r() - 0.5) * 0.2;
        const len = R * (0.7 + r() * 0.35);
        const ux = cx + Math.cos(a) * len, uy = cy + 10 + Math.sin(a) * len * 0.75;
        rays += `M${cx.toFixed(1)} ${(cy + 10).toFixed(1)}L${ux.toFixed(1)} ${uy.toFixed(1)}`;
        const florets: [number, number, number][] = [];
        const m = 16 + Math.floor(r() * 12);
        const fr = 10 + r() * 7;
        for (let j = 0; j < m; j++) {
          const b = r() * Math.PI * 2, d = Math.sqrt(r()) * fr;
          florets.push([ux + Math.cos(b) * d, uy - 3 + Math.sin(b) * d * 0.55, 2 + r() * 2.2]);
        }
        heads.push({ cx: ux, cy: uy, r: fr, florets, rays: "" });
      }
      if (heads[0]) heads[0].rays = rays;
      plants.push({ stem, heads });
    }
    const g = 10 + Math.floor(r() * 10);
    for (let i = 0; i < g; i++) {
      const gx = x0 + (r() - 0.5) * span * 1.3;
      const gh = h * (0.25 + r() * 0.55);
      const bend = (r() - 0.5) * 40;
      grass.push(`M${(gx - 1.5).toFixed(1)} ${h + 2}Q${(gx + bend * 0.4).toFixed(1)} ${(h - gh * 0.6).toFixed(1)} ${(gx + bend).toFixed(1)} ${(h - gh).toFixed(1)}Q${(gx + bend * 0.4 + 2).toFixed(1)} ${(h - gh * 0.6).toFixed(1)} ${(gx + 1.5).toFixed(1)} ${h + 2}Z`);
    }
  }
  return { plants, grass, w, h };
}

const DESK = build(7, 1440, 260, [[150, 260], [300, 200], [1150, 260], [1330, 220]]);

export default function Meadow({ className = "" }: { className?: string }) {
  const { plants, grass, w, h } = DESK;
  return (
    <svg className={className} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="#a9b28d" opacity="0.55">{grass.map((d, i) => <path key={i} d={d} />)}</g>
      {plants.map((p, i) => (
        <g key={i}>
          <path d={p.stem} fill="none" stroke="#8a9670" strokeWidth="1.6" />
          {p.heads.map((hd, j) => (
            <g key={j}>
              {hd.rays && <path d={hd.rays} fill="none" stroke="#99a47e" strokeWidth="0.9" />}
              {hd.florets.map(([x, y, rr], k) => (
                <circle key={k} cx={x.toFixed(1)} cy={y.toFixed(1)} r={rr.toFixed(2)} fill="#ffffff" stroke="#c9c8b6" strokeWidth="0.5" />
              ))}
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
