// Original artwork for Harbour Table Fortnight (a design replica brand): pixel letters, line marks and pixel icons.
import { mosaicMap } from "@/lib/patterns/pixel-drop-mosaic";

type PxProps = { map: string[]; cell: number; x?: number; y?: number; fill?: string; className?: string };
export function Px({ map, cell, x = 0, y = 0, fill = "currentColor", className }: PxProps) {
  const out: React.ReactNode[] = [];
  map.forEach((row, r) => row.split("").forEach((ch, c) => {
    if (ch === "#") out.push(<rect key={`${r}-${c}`} x={x + c * cell} y={y + r * cell} width={cell + 0.4} height={cell + 0.4} fill={fill} className={className} />);
  }));
  return <>{out}</>;
}

// 6 x 7 pixel letters, two-cell strokes
const L_H = ["##..##", "##..##", "##..##", "######", "##..##", "##..##", "##..##"];
const L_T = ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##.."];
const L_F = ["######", "##....", "##....", "#####.", "##....", "##....", "##...."];

/** Lighthouse in line strokes, the Saltmere Harbour Board patron mark (sample). */
export function Lighthouse({ className, stroke = 2.2, w, h }: { className?: string; stroke?: number; w?: number; h?: number }) {
  return (
    <svg className={className} width={w} height={h} viewBox="0 0 100 92" fill="none" stroke="currentColor" strokeWidth={stroke} aria-hidden="true">
      <path d="M50 4 38 16h24L50 4Z" />
      <path d="M40 16v12h20V16" />
      <path d="M44 20h12" />
      <path d="M36 28h28" />
      <path d="M40 28 35 76h30l-5-48" />
      <path d="M38 44h24M37 56h26M36 68h28" />
      <path d="M46 76v-8h8v8" />
      <path d="M22 18h10M68 18h10M24 10l9 4M76 10l-9 4M24 26l9-4M76 26l-9-4" />
      <path d="M16 76h68M10 82h80M4 88h92" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  const cell = 10.4;
  return (
    <svg className={className} viewBox="0 0 325 73" aria-label="Harbour Table Fortnight">
      <g fill="currentColor">
        <Px map={L_H} cell={cell} x={0} y={0} />
        <Px map={L_T} cell={cell} x={76} y={0} />
        <Px map={L_F} cell={cell} x={152} y={0} />
      </g>
      <g transform="translate(236 0)">
        <Lighthouse stroke={2.6} w={89} h={73} />
      </g>
    </svg>
  );
}

/** Pixel chevron for the slider arrows (pointing left; rotate for right). */
export function Chevron() {
  const m = ["...##", "..##.", ".##..", "##...", "##...", ".##..", "..##.", "...##"];
  return <svg viewBox="0 0 20 32" aria-hidden="true"><Px map={m} cell={4} /></svg>;
}

const FISH = ["......#####.....", "....#########..#", "..############.#", ".##.###########.", "################", "..############.#", "....#########..#", "......#####....."];
const FORK = ["##.##.##", "##.##.##", "##.##.##", "##.##.##", "########", ".######.", "...##...", "...##...", "...##...", "...##...", "...##..."];
const ANCHOR = ["....##....", "...#..#...", "....##....", "##########", "....##....", "....##....", "#...##...#", "##..##..##", ".########.", "...####..."];
const JAR = ["..####..", "...##...", ".######.", "########", "########", "########", ".######.", "..####.."];
const POT = ["...##...", "..####..", ".######.", "########", ".######.", "########", ".######."];

export function DecoIcon({ kind, className }: { kind: "fish" | "fork" | "anchor"; className?: string }) {
  if (kind === "fish") return (
    <svg className={className} viewBox="0 0 193 254" aria-hidden="true"><rect width="193" height="254" fill="#ce8dbd" /><Px map={FISH} cell={9} x={24} y={62} fill="#2d1711" /></svg>
  );
  if (kind === "fork") return (
    <svg className={className} viewBox="0 0 193 237" aria-hidden="true"><rect width="193" height="237" fill="#f2d69c" /><Px map={FORK} cell={11} x={52} y={52} fill="#2d1711" /></svg>
  );
  return (
    <svg className={className} viewBox="0 0 231 254" aria-hidden="true"><rect width="231" height="254" fill="#a9b791" /><Px map={ANCHOR} cell={11} x={60} y={72} fill="#2d1711" /></svg>
  );
}

/** Small pixel badge used in the stories collage and the footer pocket. */
export function PixelBadge({ kind, className }: { kind: "jar" | "pot"; className?: string }) {
  const pink = kind === "jar";
  return (
    <svg className={className} viewBox="0 0 80 89" aria-hidden="true">
      <rect width="80" height="89" fill={pink ? "#ce8dbd" : "#f2d69c"} />
      <Px map={pink ? JAR : POT} cell={6.5} x={14} y={18} fill={pink ? "#a56596" : "#c9a95e"} />
    </svg>
  );
}

/** Lilac pixel lantern that hangs over the stories collage. */
export function Lantern({ className }: { className?: string }) {
  const m = ["...##...", "..####..", ".######.", "########", ".######.", "..####..", "...##...", "...##...", "...##...", "..##....", ".##.....", "##......"];
  return <svg className={className} viewBox="0 0 104 159" aria-hidden="true"><Px map={m} cell={13} fill="#b69aec" /></svg>;
}

/** Gold round sticker with the fortnight name set on a circle (sample seal). */
export function Sticker({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 203 211" aria-hidden="true">
      <defs><path id="ht-ring" d="M101.5 105.5m-74 0a74 74 0 1 1 148 0a74 74 0 1 1 -148 0" /></defs>
      <circle cx="101.5" cy="105.5" r="98" fill="#d7b66c" />
      <circle cx="101.5" cy="105.5" r="90" fill="none" stroke="#a8843a" strokeWidth="2" />
      <circle cx="101.5" cy="105.5" r="58" fill="#e7cc8a" />
      <text fontSize="15" fontWeight="600" letterSpacing="2.2" fill="#7c5c1f"><textPath href="#ht-ring">HARBOUR TABLE FORTNIGHT · SALTMERE · SAMPLE ·</textPath></text>
      <g transform="translate(62 70)"><Px map={FISH.map((r) => r.slice(0, 16))} cell={5} fill="#a8843a" /></g>
      <path d="M70 128h63" stroke="#a8843a" strokeWidth="3" />
    </svg>
  );
}

// footer mosaic wordmark: HTF on a 14 x 5 grid of 100 x 102 cells
const FOOT = [
  "#..#.####.####",
  "#..#..##..#...",
  "####..##..###.",
  "#..#..##..#...",
  "#..#..##..#...",
];
export function FooterMosaic({ className }: { className?: string }) {
  const cells: React.ReactNode[] = [];
  FOOT.forEach((row, r) => row.split("").forEach((ch, c) => { if (ch === "#") cells.push(<rect key={`${r}-${c}`} x={c * 100} y={r * 102.2} width="100.6" height="102.6" />); }));
  return <svg className={className} viewBox="0 0 1400 511" fill="#55291f" aria-hidden="true">{cells}</svg>;
}

/** Menu backdrop: a wide mosaic at low opacity. */
export const MENU_MOSAIC = mosaicMap(19, 8, 77, (r) => (r < 7 ? 0.42 : 0.12));

/** Kitchen card strip: 5 x 8 cells of 84 units, a label block and hover pixels that thin out away from the edge. */
export function KitchenGrid({ name, side, label, seed }: { name: string; side: "left" | "right"; label: string; seed: number }) {
  const W = 5, H = 8, S = 84;
  const map = mosaicMap(W, H, seed, (r, c) => {
    const d = side === "left" ? c : W - 1 - c;
    return r < 2 ? 0.2 : [0.75, 0.6, 0.45, 0.3, 0.15][d];
  });
  const labelW = name.length > 9 ? 3 : 2;
  const lx = side === "left" ? 0 : (W - labelW) * S;
  const rects: React.ReactNode[] = [];
  map.forEach((row, r) => row.split("").forEach((ch, c) => {
    const inLabel = r === 1 && (side === "left" ? c < labelW : c >= W - labelW);
    if (ch === "#" && !inLabel) rects.push(<rect key={`${r}-${c}`} className="pixel" x={c * S} y={r * S} width={S + 0.3} height={S + 0.3} fill="#b69aec" />);
  }));
  return (
    <svg viewBox={`0 0 ${W * S} ${H * S}`} aria-hidden="true">
      {rects}
      <rect x={lx} y={S} width={labelW * S} height={S} fill={label} />
      <text x={lx + 14} y={S + 54} fontSize="38" fontWeight="300" fill="#2d1711">{name}</text>
    </svg>
  );
}

export function Social({ kind }: { kind: "fb" | "ig" | "yt" | "in" }) {
  if (kind === "fb") return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.9v3h2.6V21h3Z" /></svg>;
  if (kind === "ig") return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" /></svg>;
  if (kind === "yt") return <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" /></svg>;
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M5 9h3v11H5V9Zm1.5-5a1.7 1.7 0 1 1 0 3.5 1.7 1.7 0 0 1 0-3.5ZM10 9h2.9v1.5c.4-.8 1.4-1.7 3-1.7 3.1 0 3.6 2 3.6 4.7V20h-3v-5.8c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20h-3V9Z" /></svg>;
}

/** Sample partner marks (invented organisations). */
export function PartnerMark({ i, className }: { i: number; className?: string }) {
  if (i === 0) return (
    <svg className={className} viewBox="0 0 181 58" aria-label="Saltmere Harbour Board (sample partner)">
      <g transform="translate(0 4)"><Lighthouse stroke={4} w={52} h={48} /></g>
      <text x="58" y="22" fontSize="13" fontWeight="600" fill="currentColor" letterSpacing=".6">SALTMERE</text>
      <text x="58" y="37" fontSize="13" fontWeight="600" fill="currentColor" letterSpacing=".6">HARBOUR</text>
      <text x="58" y="52" fontSize="13" fontWeight="600" fill="currentColor" letterSpacing=".6">BOARD</text>
    </svg>
  );
  if (i === 1) return (
    <svg className={className} viewBox="0 0 78 58" aria-label="Coastal Kitchens Guild (sample partner)">
      <circle cx="39" cy="22" r="19" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M33 12v9a3 3 0 0 0 3 3v10M39 12v9M45 12v9a3 3 0 0 1-3 3v10" fill="none" stroke="currentColor" strokeWidth="2" />
      <text x="39" y="55" fontSize="9" fontWeight="600" textAnchor="middle" fill="currentColor" letterSpacing="1.2">C · K · G</text>
    </svg>
  );
  if (i === 2) return (
    <svg className={className} viewBox="0 0 194 44" aria-label="Saltmere Fish Market (sample partner)">
      <g fill="currentColor"><rect x="0" y="6" width="6" height="34" /><rect x="9" y="12" width="6" height="28" /><rect x="18" y="2" width="6" height="38" /><rect x="27" y="16" width="6" height="24" /></g>
      <text x="44" y="22" fontSize="12" fontWeight="600" fill="currentColor" letterSpacing="1.4">SALTMERE</text>
      <text x="44" y="38" fontSize="12" fontWeight="300" fill="currentColor" letterSpacing="1.4">FISH MARKET</text>
    </svg>
  );
  return (
    <svg className={className} viewBox="0 0 120 40" aria-label="Organised by Tidewell Events (sample)">
      <text x="60" y="10" fontSize="7" textAnchor="middle" fill="currentColor" letterSpacing=".4">Organised by</text>
      <text x="60" y="32" fontSize="20" fontStyle="italic" fontWeight="300" textAnchor="middle" fill="currentColor">tidewell</text>
    </svg>
  );
}

/** Second hero patron mark: a crest and three lines of caps (sample). */
export function RegionMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 157 117" aria-label="Saltmere Coast Region (sample patron)">
      <circle cx="18" cy="18" r="16" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M18 7v22M8 18h20" stroke="currentColor" strokeWidth="5" />
      <text x="0" y="64" fontSize="20" fill="currentColor">SALTMERE</text>
      <text x="0" y="84" fontSize="20" fill="currentColor">COAST</text>
      <text x="0" y="104" fontSize="20" fill="currentColor">REGION</text>
    </svg>
  );
}
