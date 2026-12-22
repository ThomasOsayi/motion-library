// Original line art for the Wickwell replica: every drawing here was made for this page (no reference artwork).
import type { ReactNode } from "react";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** small three-leaf sprig that sits before every section label */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg className={`ww-sprig ${className}`} viewBox="0 0 20 18" aria-hidden="true">
      <g {...S} strokeWidth={1.2}>
        <path d="M3 16c3-2 5-5 6-9" />
        <path d="M9 7c-3-.5-5-2.4-5.6-5 2.8.2 5 2 5.6 5Z" />
        <path d="M8.2 10.5c2.2-2.4 5-3 7.6-2.2-1.4 2.4-4.4 3.4-7.6 2.2Z" />
        <path d="M6 13.4c-2.2-.2-3.8-1.4-4.4-3.2 2 .1 3.6 1.2 4.4 3.2Z" />
        <path d="M10.4 6c1-2 2.8-3.4 5-3.8-.3 2.2-2.2 3.6-5 3.8Z" />
      </g>
    </svg>
  );
}

/** wobbly hand-drawn rule with a sprig at each end (bottom of the hero) */
export function DrawnRule() {
  return (
    <svg className="ww-rule" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
      <path {...S} strokeWidth={1.6} vectorEffect="non-scaling-stroke"
        d="M4 31c120-2 240 1 360-.6s250-2.2 380-.8 310 2 452-.4" />
    </svg>
  );
}

export function SprigMark({ flip = false }: { flip?: boolean }) {
  return (
    <svg className="ww-sprigmark" viewBox="0 0 40 30" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden="true">
      <g {...S} strokeWidth={1.4}>
        <path d="M5 25c6-3 13-9 17-18" />
        <path d="M22 7c-1 4-4 7-9 8 1-4 4-7 9-8Z" />
        <path d="M17 15c3-1 7 0 9 3-3 1-7 0-9-3Z" />
        <path d="M12 20c-1-3 0-6 3-8 1 3 0 6-3 8Z" />
        <path d="M22 7c3-2 6-3 10-2-2 3-6 4-10 2Z" />
        <circle cx="31" cy="12" r="1.6" />
        <circle cx="27" cy="24" r="1.2" />
      </g>
    </svg>
  );
}

/** chamfered double frame round a product card; stretches with the card */
export function OctFrame() {
  return (
    <svg className="ww-oct" viewBox="0 0 220 330" preserveAspectRatio="none" aria-hidden="true">
      <g {...S} strokeWidth={1.2} vectorEffect="non-scaling-stroke">
        <path vectorEffect="non-scaling-stroke" d="M18 2H202L218 18V312L202 328H18L2 312V18Z" />
        <path vectorEffect="non-scaling-stroke" d="M22 7H198L213 22V308L198 323H22L7 308V22Z" />
      </g>
    </svg>
  );
}

/** ornate scroll frame for the index thumbnail */
export function OrnateFrame() {
  const curls: ReactNode[] = [];
  const along = (x1: number, y1: number, x2: number, y2: number, n: number, k: string) => {
    for (let i = 0; i <= n; i++) {
      const x = x1 + ((x2 - x1) * i) / n, y = y1 + ((y2 - y1) * i) / n;
      curls.push(<path key={`${k}${i}`} d={`M${x - 4} ${y}c0-3 4-4 5-1s-2 4-3 2`} />);
    }
  };
  along(14, 7, 162, 7, 16, "t");
  along(14, 257, 162, 257, 16, "b");
  along(7, 16, 7, 248, 24, "l");
  along(169, 16, 169, 248, 24, "r");
  return (
    <svg className="ww-ornate" viewBox="0 0 176 264" preserveAspectRatio="none" aria-hidden="true">
      <g {...S} strokeWidth={1.1}>
        <rect x="1.5" y="1.5" width="173" height="261" rx="6" />
        <rect x="17" y="17" width="142" height="230" />
        {curls}
        {[[10, 10], [166, 10], [10, 254], [166, 254]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="5" /><circle r="2" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** a moth over a candle, for the corner of the intro */
export function MothCandle() {
  return (
    <svg className="ww-moth" viewBox="0 0 120 170" aria-hidden="true">
      <g {...S}>
        {/* candle and holder */}
        <path d="M50 92h20v52H50z" />
        <path d="M54 100v30M62 96v20" strokeWidth={0.9} />
        <path d="M60 92c-6-7-4-15 0-22 4 7 6 15 0 22Z" />
        <path d="M60 86c-2-3-1-6 0-9 1 3 2 6 0 9Z" strokeWidth={0.9} />
        <path d="M30 150c8-6 52-6 60 0-8 6-52 6-60 0Z" />
        <path d="M40 150c4 8 36 8 40 0" />
        <path d="M86 150c10 0 14 6 10 10s-10 2-10-3" />
        {/* moth */}
        <g transform="translate(60 38)">
          <path d="M0-8v18" />
          <path d="M0-8c-4-6-8-8-12-8M0-8c4-6 8-8 12-8" strokeWidth={0.9} />
          <path d="M-1-4c-10-12-28-14-34-6-3 6 4 14 18 14 8 0 14-3 16-8Z" />
          <path d="M1-4c10-12 28-14 34-6 3 6-4 14-18 14-8 0-14-3-16-8Z" />
          <path d="M-2 5c-8 2-18 8-16 16 4 4 12-2 16-12Z" />
          <path d="M2 5c8 2 18 8 16 16-4 4-12-2-16-12Z" />
          <circle cx="-18" cy="-4" r="3" strokeWidth={0.9} />
          <circle cx="18" cy="-4" r="3" strokeWidth={0.9} />
          <path d="M-24 2c3-1 6-1 9 0M24 2c-3-1-6-1-9 0" strokeWidth={0.8} />
        </g>
        {/* rays */}
        <path d="M40 72l-6-3M80 72l6-3M38 84h-7M82 84h7" strokeWidth={0.9} />
      </g>
    </svg>
  );
}

/** curled sleeping hare for the dinner party corner */
export function SleepingHare() {
  return (
    <svg className="ww-hare" viewBox="0 0 150 100" aria-hidden="true">
      <g {...S}>
        <path d="M18 80c-6-24 12-48 46-50 30-2 58 12 64 34 4 16-6 24-24 24H32c-8 0-12-3-14-8Z" />
        <path d="M30 60c6-10 18-14 30-12M44 70c8-6 18-8 28-6M82 52c10 2 20 8 24 16" strokeWidth={0.8} />
        <path d="M104 46c6-14 18-24 30-26-2 12-12 22-24 28" />
        <path d="M110 50c10-6 22-8 32-4-6 8-18 10-28 8" />
        <path d="M112 70c4-2 8-2 10 1" strokeWidth={1} />
        <path d="M120 78c3 1 5 3 6 6" strokeWidth={0.9} />
        <path d="M18 80c-6 0-10-4-8-9 2-4 7-4 9-1" />
        <path d="M50 88c4-4 10-4 14 0M80 88c4-4 10-4 14 0" strokeWidth={0.9} />
        <path d="M128 30c4-2 6-6 6-10M136 34c4 0 8-2 10-5" strokeWidth={0.8} />
        <text x="122" y="14" fontSize="10" fill="currentColor" stroke="none" fontStyle="italic">z</text>
        <text x="132" y="7" fontSize="7" fill="currentColor" stroke="none" fontStyle="italic">z</text>
      </g>
    </svg>
  );
}

/** the dining room the objects are dropped into (1170 x 560) */
export function DiningRoom() {
  const pane = (x: number, y: number, w: number, h: number) => {
    const out: ReactNode[] = [];
    for (let i = 1; i < 3; i++) out.push(<path key={`v${i}`} d={`M${x + (w * i) / 3} ${y}v${h}`} />);
    for (let j = 1; j < 5; j++) out.push(<path key={`h${j}`} d={`M${x} ${y + (h * j) / 5}h${w}`} />);
    return out;
  };
  const scallops = (x1: number, x2: number, y: number, n: number) => {
    let d = `M${x1} ${y}`;
    const s = (x2 - x1) / n;
    for (let i = 0; i < n; i++) d += `q${s / 2} 16 ${s} 0`;
    return d;
  };
  return (
    <svg className="ww-room" viewBox="0 0 1170 560" aria-hidden="true">
      <g {...S} strokeWidth={1.4}>
        {/* floor line and skirting */}
        <path d="M0 470c300-3 860-3 1170 0" strokeWidth={1.1} />
        {/* left window */}
        <path d="M120 400V150a80 80 0 0 1 160 0v250z" />
        <path d="M132 400V152a68 68 0 0 1 136 0v248z" />
        <g strokeWidth={1}>{pane(132, 160, 136, 240)}</g>
        <path d="M200 84v76M150 112l50 48 50-48" strokeWidth={1} />
        <path d="M96 400h208" />
        <path d="M86 70c10 80 4 200 18 330M314 70c-10 80-4 200-18 330" />
        <path d="M80 66h240" strokeWidth={2} />
        <path d="M98 130c-4 30 6 60 0 90M302 130c4 30-6 60 0 90" strokeWidth={0.9} />
        {/* right window */}
        <path d="M890 400V150a80 80 0 0 1 160 0v250z" />
        <path d="M902 400V152a68 68 0 0 1 136 0v248z" />
        <g strokeWidth={1}>{pane(902, 160, 136, 240)}</g>
        <path d="M970 84v76M920 112l50 48 50-48" strokeWidth={1} />
        <path d="M866 400h208" />
        <path d="M856 70c10 80 4 200 18 330M1084 70c-10 80-4 200-18 330" />
        <path d="M850 66h240" strokeWidth={2} />
        {/* mirror */}
        <path d="M520 250V130c0-40 26-64 65-64s65 24 65 64v120z" />
        <path d="M532 246V134c0-32 22-56 53-56s53 24 53 56v112z" />
        <path d="M560 110c10-10 22-14 34-12M570 200l30-40M590 220l26-34" strokeWidth={0.8} />
        <path d="M585 50c-6-8-16-10-22-4 8 0 14 4 16 10M585 50c6-8 16-10 22-4-8 0-14 4-16 10" strokeWidth={1} />
        {/* sideboard */}
        <path d="M440 270h290v18H440z" />
        <path d="M452 288h266v100H452z" />
        <path d="M540 288v100M630 288v100" />
        <path d="M480 330h30M570 330h30M660 330h30" strokeWidth={1} />
        <path d="M462 388l-6 22M708 388l6 22" />
        <path d="M470 300c8 6 8 14 0 20M600 300c8 6 8 14 0 20" strokeWidth={0.8} />
        {/* table with scalloped cloth */}
        <path d="M150 420h870" strokeWidth={1.6} />
        <path d={scallops(150, 1020, 420, 29)} />
        <path d="M150 420c0 20 2 30 0 40M1020 420c0 20-2 30 0 40" />
        <path d={scallops(160, 1010, 446, 34)} strokeWidth={0.9} />
        <path d="M200 460l-8 60M970 460l8 60M420 460v60M750 460v60" />
        {/* chairs */}
        <path d="M40 300c0-30 60-30 60 0v120H40z" />
        <path d="M48 306c0-20 44-20 44 0" strokeWidth={0.9} />
        <path d="M32 420h76v18H32zM40 438l-4 80M100 438l4 80" />
        <path d="M44 438c10 10 42 10 52 0" strokeWidth={0.9} />
        <path d="M1070 300c0-30 60-30 60 0v120h-60z" />
        <path d="M1078 306c0-20 44-20 44 0" strokeWidth={0.9} />
        <path d="M1062 420h76v18h-76zM1070 438l-4 80M1130 438l4 80" />
        <path d="M1074 438c10 10 42 10 52 0" strokeWidth={0.9} />
        {/* ceiling hooks the pendants hang from */}
        {[260, 420, 750, 910].map((x) => <path key={x} d={`M${x - 8} 4h16`} strokeWidth={1.2} />)}
      </g>
    </svg>
  );
}

/* --- draggable objects, each drawn in its own box --- */
const tint = { yellow: "#d9b64a", blue: "#7f97b8", rose: "#c99a8f", sage: "#9bab86" };

export const OBJECTS: { id: string; label: string; cx: number; by: number | null; w: number; ar: number; art: ReactNode }[] = [
  {
    id: "bell", label: "Bell pendant", cx: 22.2, by: null, w: 5.6, ar: 3.333,
    art: (
      <svg viewBox="0 0 60 200"><g {...S}>
        <path d="M30 0v120" strokeWidth={1} />
        <path d="M30 120c-4 0-6 4-6 8h12c0-4-2-8-6-8Z" />
        <path d="M24 128c-10 6-16 26-20 50h52c-4-24-10-44-20-50" fill={tint.yellow} fillOpacity={0.55} />
        <path d="M4 178c6 6 46 6 52 0" />
        <circle cx="30" cy="186" r="3" />
      </g></svg>
    ),
  },
  {
    id: "dome", label: "Dome pendant", cx: 35.9, by: null, w: 7.2, ar: 2.250,
    art: (
      <svg viewBox="0 0 80 180"><g {...S}>
        <path d="M40 0v104" strokeWidth={1} />
        <path d="M40 104l-24 24M40 104l24 24M40 104v24" strokeWidth={0.9} />
        <path d="M6 132c0 24 16 36 34 36s34-12 34-36Z" fill={tint.blue} fillOpacity={0.35} />
        <path d="M6 132h68" />
        <path d="M18 146c6 4 10 4 14 0M48 146c6 4 10 4 14 0" strokeWidth={0.9} />
      </g></svg>
    ),
  },
  {
    id: "lantern", label: "Glass lantern", cx: 64.1, by: null, w: 5.2, ar: 3.393,
    art: (
      <svg viewBox="0 0 56 190"><g {...S}>
        <path d="M28 0v110" strokeWidth={1} />
        <path d="M20 116h16l-8-6z" />
        <path d="M14 122h28v44H14z" />
        <path d="M14 122l14-6 14 6M14 166l14 8 14-8M28 122v44" strokeWidth={0.9} />
        <path d="M28 150c-3-4-2-8 0-11 2 3 3 7 0 11Z" fill={tint.yellow} />
      </g></svg>
    ),
  },
  {
    id: "tassel", label: "Fringed pendant", cx: 77.8, by: null, w: 6.6, ar: 2.297,
    art: (
      <svg viewBox="0 0 74 170"><g {...S}>
        <path d="M37 0v96" strokeWidth={1} />
        <path d="M37 96c-14 0-26 12-30 30h60c-4-18-16-30-30-30Z" fill={tint.rose} fillOpacity={0.5} />
        {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${9 + i * 4.6} 126v${10 + (i % 3) * 4}`} strokeWidth={0.8} />)}
      </g></svg>
    ),
  },
  {
    id: "lamp", label: "Scalloped table lamp", cx: 58, by: 99, w: 6.4, ar: 1.447,
    art: (
      <svg viewBox="0 0 76 110"><g {...S}>
        <path d="M14 6h48l12 34H2z" fill={tint.yellow} fillOpacity={0.6} />
        <path d="M2 40q6 6 12 0t12 0 12 0 12 0 12 0 12 0" />
        <path d="M38 40v14" />
        <path d="M38 54c-12 2-16 14-14 26 2 10 8 14 14 14s12-4 14-14c2-12-2-24-14-26Z" fill={tint.blue} fillOpacity={0.45} />
        <path d="M24 102h28M28 94l-2 8M48 94l2 8" />
      </g></svg>
    ),
  },
  {
    id: "vase", label: "Vase of tulips", cx: 68, by: 99, w: 5.6, ar: 1.571,
    art: (
      <svg viewBox="0 0 70 110"><g {...S}>
        <path d="M35 60c-2-18-8-30-18-40M35 60c0-20 2-36 6-48M35 60c4-16 12-26 22-32" strokeWidth={1} />
        <path d="M17 20c-6-2-8-10-4-16 2 4 6 6 8 4 2 6 0 12-4 12Z" fill={tint.rose} />
        <path d="M41 12c-4-4-4-10 0-12 4 2 6 8 4 12Z" fill={tint.rose} />
        <path d="M57 28c0-6 4-10 10-10 0 6-4 10-10 10Z" fill={tint.rose} />
        <path d="M24 62h22c0 8 8 14 8 26 0 12-8 18-19 18s-19-6-19-18c0-12 8-18 8-26Z" fill={tint.blue} fillOpacity={0.5} />
        <path d="M24 82c8 4 14 4 22 0" strokeWidth={0.9} />
      </g></svg>
    ),
  },
  {
    id: "candles", label: "Pair of candlesticks", cx: 8, by: 99, w: 5, ar: 2.000,
    art: (
      <svg viewBox="0 0 60 120"><g {...S}>
        {[16, 44].map((x, i) => (
          <g key={x} transform={`translate(0 ${i * 10})`}>
            <path d={`M${x} 18c-3-4-3-8 0-12 3 4 3 8 0 12Z`} fill={tint.yellow} />
            <path d={`M${x - 4} 20h8v40h-8z`} />
            <path d={`M${x - 8} 60h16M${x} 60v30M${x - 10} 100c0-6 4-10 10-10s10 4 10 10Z`} />
          </g>
        ))}
      </g></svg>
    ),
  },
  {
    id: "teapot", label: "Blue teapot", cx: 19, by: 99, w: 6.8, ar: 0.778,
    art: (
      <svg viewBox="0 0 90 70"><g {...S}>
        <path d="M26 20c-10 6-14 20-10 32 4 10 14 14 26 14s22-4 26-14c4-12 0-26-10-32Z" fill={tint.blue} fillOpacity={0.6} />
        <path d="M30 20c4-6 24-6 28 0" />
        <path d="M44 10c-3 0-4 4-2 6h4c2-2 1-6-2-6Z" />
        <path d="M70 30c10-2 16 6 12 16-2 4-8 6-14 4" />
        <path d="M18 34c-8-6-14-4-16 0 4 0 8 4 12 12" />
        <path d="M30 40c4 4 10 4 14 0s10-4 14 0" strokeWidth={0.9} />
      </g></svg>
    ),
  },
  {
    id: "cake", label: "Cake on a stand", cx: 30, by: 99, w: 7.4, ar: 0.938,
    art: (
      <svg viewBox="0 0 96 90"><g {...S}>
        <path d="M22 20h52v34H22z" fill={tint.rose} fillOpacity={0.4} />
        <path d="M22 20q6 8 13 0t13 0 13 0 13 0" />
        <path d="M48 6c-2 4 0 8 2 8M50 8c4-2 6-6 4-8" strokeWidth={0.9} />
        <circle cx="48" cy="14" r="4" fill="#b8574d" fillOpacity={0.8} />
        <path d="M8 58h80M48 58v18M30 84c0-6 8-8 18-8s18 2 18 8Z" />
      </g></svg>
    ),
  },
  {
    id: "bowl", label: "Bowl of pears", cx: 41, by: 99, w: 7, ar: 0.711,
    art: (
      <svg viewBox="0 0 90 64"><g {...S}>
        <path d="M30 26c-6-4-6-14 0-18 2-4 8-4 10 0 6 4 6 14 0 18" fill={tint.sage} fillOpacity={0.6} />
        <path d="M35 8V2" />
        <path d="M50 28c-6-6-4-16 2-18 4-2 8 2 8 6 4 4 2 10-2 12" fill={tint.yellow} fillOpacity={0.55} />
        <path d="M56 10l2-6" />
        <path d="M6 28h78c-2 18-18 28-39 28S8 46 6 28Z" fill={tint.blue} fillOpacity={0.3} />
        <path d="M30 56h30v6H30z" />
      </g></svg>
    ),
  },
  {
    id: "frame", label: "Little portrait", cx: 78, by: 99, w: 5.2, ar: 1.267,
    art: (
      <svg viewBox="0 0 60 76"><g {...S}>
        <path d="M2 2h56v72H2z" />
        <path d="M9 9h42v58H9z" />
        <path d="M30 26c-6 0-9 5-9 10s3 9 9 9 9-4 9-9-3-10-9-10ZM18 64c2-10 6-14 12-14s10 4 12 14" strokeWidth={1} />
      </g></svg>
    ),
  },
  {
    id: "plant", label: "Potted fern", cx: 90, by: 99, w: 6, ar: 1.429,
    art: (
      <svg viewBox="0 0 70 100"><g {...S}>
        {[-50, -25, 0, 25, 50].map((r) => (
          <g key={r} transform={`rotate(${r} 35 60)`}>
            <path d="M35 60V12" strokeWidth={1} />
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M35 ${20 + i * 7}l-6-4M35 ${20 + i * 7}l6-4`} strokeWidth={0.8} />)}
          </g>
        ))}
        <path d="M18 60h34l-5 36H23z" fill={tint.rose} fillOpacity={0.5} />
        <path d="M16 60h38v6H16z" />
      </g></svg>
    ),
  },
];

/** the little lantern bearer that follows the pointer in the dreaming world */
export const COMPANION_SVG = `<svg viewBox="0 0 100 120" class="cc-svg"><defs><radialGradient id="ccglow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".45" stop-color="#ffd36b" stop-opacity=".35"/><stop offset="1" stop-color="#ffd36b" stop-opacity="0"/></radialGradient></defs>
<g class="cc-body" fill="none" stroke="#2c1218" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M44 34c-10 2-16 12-18 28-2 18-6 30-12 40 10 4 44 4 54 0-6-10-10-22-12-40-2-16-8-26-12-28Z" fill="#f4e6d6"/>
<path d="M30 24c0-12 8-18 16-18s16 6 16 18c0 6-4 12-16 12S30 30 30 24Z" fill="#f4e6d6"/>
<path d="M36 22c0-6 4-10 10-10" stroke-width="1.1"/><circle cx="41" cy="24" r="1" fill="#2c1218"/><circle cx="50" cy="24" r="1" fill="#2c1218"/>
<path d="M43 29c2 1 4 1 5 0" stroke-width="1.1"/><path d="M30 60c6 4 26 4 32 0M28 80c8 4 30 4 36 0" stroke-width="1"/>
<path d="M36 108l-2 6M56 108l2 6" />
<g class="cc-arm"><path d="M58 52c6 2 12 0 18-6" /><path d="M76 46l6-12" stroke-width="1.2"/>
<g class="cc-lamp"><circle cx="84" cy="38" r="22" fill="url(#ccglow)" stroke="none" class="cc-glow"/><path d="M84 26v4M78 30h12l-2 4h-8zM79 34h10v12H79zM78 46h12" fill="#f9d978" fill-opacity=".7"/><path d="M84 43c-2-2-2-4 0-6 2 2 2 4 0 6Z" fill="#e88a2c" stroke-width=".8"/></g></g>
</g></svg>`;
