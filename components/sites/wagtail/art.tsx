/* Original line illustrations for Wagtail: navy ink strokes over soft cream blobs. Every stroke has
   pathLength=1 so it can draw itself on with stroke-dashoffset. */

const INK = "#3a4356";
const BLOB = "#fbf1e6";
const S = { fill: "none", stroke: INK, strokeWidth: 3.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, pathLength: 1 };

export function ValueArt({ kind }: { kind: string }) {
  if (kind === "shield") return (
    <svg viewBox="0 0 220 220" aria-hidden className="wg-draw">
      <path d="M62 52c30-22 92-26 118 4 22 26 10 70-6 100-18 34-58 46-88 30-34-20-52-62-46-96 2-16 10-28 22-38z" fill={BLOB} />
      <path {...S} d="M110 34c22 14 44 20 66 20 2 52-14 104-66 134C58 158 42 106 44 54c22 0 44-6 66-20z" />
      <path {...S} d="M110 50c16 10 32 14 50 16-2 40-14 78-50 102" strokeWidth={2} />
      <ellipse cx="110" cy="122" rx="20" ry="16" fill={INK} />
      <ellipse cx="84" cy="96" rx="8" ry="11" fill={INK} transform="rotate(-18 84 96)" />
      <ellipse cx="101" cy="84" rx="8" ry="11" fill={INK} />
      <ellipse cx="120" cy="84" rx="8" ry="11" fill={INK} />
      <ellipse cx="137" cy="96" rx="8" ry="11" fill={INK} transform="rotate(18 137 96)" />
      <path {...S} d="M176 40l8-10M186 54l12-4M168 28l2-12" strokeWidth={2.4} />
    </svg>
  );
  if (kind === "tag") return (
    <svg viewBox="0 0 220 220" aria-hidden className="wg-draw">
      <path d="M48 92c6-40 52-62 92-52 40 10 58 50 44 86-14 38-60 58-98 44-30-12-44-46-38-78z" fill={BLOB} />
      <path {...S} d="M96 40h70l14 14v70l-76 76-84-84z" />
      <circle {...S} cx="152" cy="68" r="10" />
      <path {...S} d="M152 58c8-30 30-40 46-30" />
      <path {...S} d="M98 120c-6-10 4-22 14-16 10-6 20 6 14 16l-14 16z" strokeWidth={2.6} />
      <path {...S} d="M62 128l10 10M74 116l10 10" strokeWidth={2} />
      <circle {...S} cx="58" cy="178" r="16" />
      <path {...S} d="M58 170v16M52 174h10" strokeWidth={2} />
    </svg>
  );
  return (
    <svg viewBox="0 0 220 220" aria-hidden className="wg-draw">
      <path d="M40 120c0-40 40-60 76-54s64 36 58 70c-6 36-46 54-80 48-32-6-54-30-54-64z" fill={BLOB} />
      <path {...S} d="M110 182C70 152 36 124 36 88c0-24 18-42 40-42 16 0 28 10 34 22 6-12 18-22 34-22 22 0 40 18 40 42 0 36-34 64-74 94z" />
      <ellipse cx="110" cy="128" rx="17" ry="13" fill={INK} />
      <ellipse cx="88" cy="106" rx="7" ry="9" fill={INK} transform="rotate(-18 88 106)" />
      <ellipse cx="103" cy="96" rx="7" ry="9" fill={INK} />
      <ellipse cx="118" cy="96" rx="7" ry="9" fill={INK} />
      <ellipse cx="132" cy="106" rx="7" ry="9" fill={INK} transform="rotate(18 132 106)" />
      <path {...S} d="M60 76c4-8 10-12 18-14M150 70c6 2 10 6 12 12" strokeWidth={2} />
      <path {...S} d="M30 40l10 8M188 34l-8 10M110 18v14" strokeWidth={2.4} />
    </svg>
  );
}

/* a row of five friends for "Because they're family" */
export function Family() {
  return (
    <svg viewBox="40 54 1160 290" aria-hidden className="wg-draw wg-family">
      {/* cat, sitting */}
      <g className="wg-pet">
        <path d="M70 330c-10-60 0-120 30-150 40-30 100-20 120 30 20 50 20 100 10 120z" fill={BLOB} />
        <path {...S} d="M96 330c-8-50-2-96 18-122M214 330c8-44 6-88-12-116" />
        <path {...S} d="M104 206c-14-22-14-60 2-86l18 30c18-6 40-6 58 0l18-30c16 26 16 64 2 86-24 22-74 22-98 0z" />
        <circle cx="134" cy="170" r="5" fill={INK} /><circle cx="174" cy="170" r="5" fill={INK} />
        <path {...S} d="M148 186l6 6 6-6M154 192v8M144 204c6 4 14 4 20 0" strokeWidth={2.6} />
        <path {...S} d="M120 190l-34-6M120 198l-32 6M188 190l34-6M188 198l32 6" strokeWidth={1.8} />
        <path {...S} d="M214 320c40 6 60-20 44-60" />
      </g>
      {/* big dog, head up */}
      <g className="wg-pet">
        <path d="M300 330c-6-90 20-190 110-200 90-6 120 90 110 200z" fill={BLOB} />
        <path {...S} d="M352 330c-10-60 0-100 20-120M488 330c6-56-2-94-24-118" />
        <path {...S} d="M360 130c0-40 30-66 62-66s62 26 62 66c0 34-14 62-62 76-48-14-62-42-62-76z" />
        <path {...S} d="M366 112c-30-6-46 30-36 64 6 18 20 20 32 8M478 112c30-6 46 30 36 64-6 18-20 20-32 8" />
        <circle cx="400" cy="128" r="6" fill={INK} /><circle cx="444" cy="128" r="6" fill={INK} />
        <path d="M410 160c0-8 24-8 24 0 0 8-6 14-12 14s-12-6-12-14z" fill={INK} />
        <path {...S} d="M422 174v10M404 186c10 10 26 10 36 0" strokeWidth={2.6} />
        <path {...S} d="M384 96c10-6 22-6 30 2M430 98c8-8 20-8 30-2" strokeWidth={2} />
      </g>
      {/* rabbit */}
      <g className="wg-pet">
        <path d="M560 330c-10-60 10-120 70-130 60-6 80 70 66 130z" fill={BLOB} />
        <path {...S} d="M600 210c-16-50-18-110 2-140 18 20 20 80 12 132M660 210c16-50 18-110-2-140-18 20-20 80-12 132" />
        <path {...S} d="M584 254c-8-34 16-56 46-56s54 22 46 56c-6 22-26 32-46 32s-40-10-46-32z" />
        <circle cx="612" cy="240" r="5" fill={INK} /><circle cx="648" cy="240" r="5" fill={INK} />
        <path {...S} d="M624 256l6 5 6-5M630 261v6" strokeWidth={2.6} />
        <path {...S} d="M584 286c-10 20-6 40 0 44M676 286c10 20 6 40 0 44M610 330c4-14 36-14 40 0" />
      </g>
      {/* floppy-eared dog */}
      <g className="wg-pet">
        <path d="M740 330c-6-80 30-160 120-166 80-2 120 80 104 166z" fill={BLOB} />
        <path {...S} d="M790 220c0-46 34-72 66-72s66 26 66 72c0 40-28 66-66 66s-66-26-66-66z" />
        <path {...S} d="M796 196c-34 6-44 60-26 92 12 14 26 4 30-16M916 196c34 6 44 60 26 92-12 14-26 4-30-16" />
        <circle cx="834" cy="214" r="6" fill={INK} /><circle cx="878" cy="214" r="6" fill={INK} />
        <ellipse cx="856" cy="246" rx="14" ry="10" fill={INK} />
        <path {...S} d="M856 256v10M840 268c10 8 22 8 32 0" strokeWidth={2.6} />
        <path {...S} d="M852 270c0 14 8 20 14 20s8-8 6-16" strokeWidth={2.4} />
        <path {...S} d="M800 286c-14 20-18 36-16 44M912 286c14 20 18 36 16 44" />
        <path {...S} d="M826 180c8-6 14-6 20 0M866 180c6-6 12-6 20 0" strokeWidth={2} />
      </g>
      {/* fluffy cat */}
      <g className="wg-pet">
        <path d="M1000 330c-10-70 10-140 90-150 80-6 110 70 96 150z" fill={BLOB} />
        <path {...S} d="M1020 246c-6-30 0-58 14-74l-4-40 34 22c14-4 32-4 46 0l34-22-4 40c14 16 20 44 14 74-10 34-40 48-67 48s-57-14-67-48z" />
        <path {...S} d="M1030 250l-14 6M1032 262l-12 10M1158 250l14 6M1156 262l12 10" strokeWidth={2} />
        <path {...S} d="M1060 222c6-6 16-6 22 0M1106 222c6-6 16-6 22 0" />
        <path d="M1086 240l8 8 8-8z" fill={INK} />
        <path {...S} d="M1094 248v8M1080 262c8 6 20 6 28 0" strokeWidth={2.6} />
        <path {...S} d="M1040 294c-8 16-10 30-8 36M1148 294c8 16 10 30 8 36" />
      </g>
    </svg>
  );
}

/* side-view cat whose legs and tail are separate groups for the walk cycle */
export function WalkingCat() {
  const leg = (x: number, cls: string) => (
    <g className={`wg-leg ${cls}`} style={{ transformOrigin: `${x}px 150px` }}>
      <path d={`M${x - 10} 150c-2 30 0 56 2 76 0 6 16 6 16 0 0-24 2-50 4-76`} fill="#f3eee7" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M${x - 6} 190l10-4M${x - 6} 204l10-4`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
  return (
    <svg viewBox="0 0 420 260" aria-hidden className="wg-cat">
      {leg(130, "wg-l1")}{leg(290, "wg-l2")}{leg(104, "wg-l2")}{leg(264, "wg-l1")}
      <g className="wg-tail" style={{ transformOrigin: "330px 120px" }}>
        <path d="M330 120c30-20 40-60 30-90-4-12 6-18 14-10 18 26 14 80-34 112z" fill="#f3eee7" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M352 40l12-6M356 62l14-4M350 84l14 2" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
      <path d="M80 112c40-22 200-26 256-2 20 10 16 50-6 60-60 22-180 22-232 6-30-10-40-50-18-64z" fill="#f3eee7" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <path d="M210 112c4 16 4 34-2 50M240 112c4 16 4 34-2 50M270 114c4 14 4 30 0 44" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M96 116c-30-4-52-20-56-44l-6-36 22 16c10-4 22-4 30 0l18-22 2 38c8 14 4 40-10 48z" fill="#f3eee7" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx="56" cy="74" r="3.5" fill={INK} /><path d="M36 86l6 2-4 4z" fill={INK} />
      <path d="M44 92l-24 2M44 96l-22 8" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
}

/* curled-up dog and cat, drawn in a lighter navy for the plans card */
export function Sleepers({ tone = "#3d4861", ink = "#1c2232" }: { tone?: string; ink?: string }) {
  return (
    <svg viewBox="0 0 520 300" aria-hidden className="wg-sleepers">
      <path d="M40 210c-10-80 70-150 190-150 120 0 230 40 250 110 14 60-60 100-200 100-130 0-230-10-240-60z" fill={tone} />
      <path d="M60 220c-6-70 70-130 180-130 100 0 200 30 220 90" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M330 150c20-40 70-60 110-40 30 16 34 60 10 82-26 22-80 20-110 0" fill={tone} stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d="M420 110c26-30 60-20 62 10 2 22-20 40-40 36" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M396 156c8 4 16 4 22 0M440 160c6 2 12 2 16-2" stroke={ink} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx="470" cy="176" rx="9" ry="7" fill={ink} />
      <path d="M150 190c20-30 70-40 100-20 24 16 20 46-6 58-30 14-80 6-98-12" fill="#4a5671" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d="M170 168l-8-26 22 14M220 160l14-22 4 26" fill="#4a5671" stroke={ink} strokeWidth={3} strokeLinejoin="round" />
      <path d="M180 196c6 4 12 4 18 0M214 194c6 4 12 4 18 0" stroke={ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M100 250c40 10 120 14 180 8M120 120c-20 10-34 26-40 44M280 80c40 4 80 14 110 30" fill="none" stroke={ink} strokeWidth={2} strokeLinecap="round" opacity={0.7} />
      <path d="M250 228c30 10 60 6 80-10" fill="none" stroke={ink} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

export function PillBottle() {
  return (
    <svg viewBox="0 0 300 110" aria-hidden className="wg-pills">
      <rect x="40" y="18" width="80" height="86" rx="10" fill="#f6c99e" stroke="#e4a978" strokeWidth={3} />
      <rect x="32" y="6" width="96" height="22" rx="6" fill="#f3b989" stroke="#e4a978" strokeWidth={3} />
      <path d="M62 56h36M80 38v36" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx="170" cy="80" rx="26" ry="14" fill="#fff6ec" stroke="#e4a978" strokeWidth={3} transform="rotate(-20 170 80)" />
      <ellipse cx="226" cy="62" rx="18" ry="18" fill="#fff6ec" stroke="#e4a978" strokeWidth={3} />
      <path d="M212 62h28" stroke="#e4a978" strokeWidth={3} />
      <ellipse cx="268" cy="90" rx="22" ry="12" fill="#f6c99e" stroke="#e4a978" strokeWidth={3} />
    </svg>
  );
}

export function Mark({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="14" fill="#ffd2ad" />
      <path d="M9 32h18M18 23v18" stroke="#f04ea6" strokeWidth={7} />
      <path d="M28 20l6 25 6-17 6 17 6-25" fill="none" stroke="#fff" strokeWidth={6.5} strokeLinejoin="round" />
    </svg>
  );
}
