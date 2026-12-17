// Original line art for the Brockley hero: a cottage on an empty plain, a living room that draws itself,
// and a badger (standing and curled) drawn for this replica. Room coordinates live in a 1920 x 1080 space.

export const INK = "#1f1c19";
export const RUST = "#b8472a";
const GREY = "#a39d93";
const DARK = "#2b2623";
const WHITE = "#f6f1e8";
const SW = 4.5;

const line = { fill: "none", stroke: INK, strokeWidth: SW, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* ---------- the badger ---------- */
const leg = (x: number) => `M${x - 9} -54 L${x - 8} -7 Q${x - 8} 0 ${x - 2} 0 L${x + 11} 0 Q${x + 14} -2 ${x + 9} -8 L${x + 9} -54 Z`;

export function BadgerStanding() {
  return (
    <g data-standing="">
      {/* far legs first, then near legs: order frontA, frontB, backA, backB matches walkCycle */}
      <g data-leg="1"><path d={leg(62)} fill="#1a1715" stroke={INK} strokeWidth={3.5} /></g>
      <g data-leg="3"><path d={leg(-62)} fill="#1a1715" stroke={INK} strokeWidth={3.5} /></g>
      <g data-body="">
        <path d="M-120 -70 C-140 -66 -146 -52 -132 -47 C-126 -51 -121 -57 -117 -59" fill={GREY} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M-122 -44 C-128 -92 -72 -114 -6 -114 C46 -114 84 -102 100 -84 L104 -48 C68 -34 -78 -30 -122 -44 Z" fill={GREY} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-116 -44 C-80 -34 64 -38 100 -50 L102 -44 C66 -32 -80 -30 -118 -40 Z" fill={DARK} />
        <path d="M-64 -100 l16 6 M-22 -107 l16 5 M22 -104 l16 6 M56 -96 l14 7" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
        <path d="M86 -96 C108 -106 138 -84 166 -62 C174 -56 172 -47 162 -46 C136 -44 110 -42 90 -44 C80 -60 78 -84 86 -96 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M92 -90 C116 -90 142 -72 164 -57 L160 -50 C138 -60 114 -70 94 -73 Z" fill={INK} />
        <circle cx={92} cy={-97} r={9} fill={INK} />
        <circle cx={92} cy={-97} r={3.5} fill={WHITE} />
        <circle cx={127} cy={-72} r={2.8} fill={WHITE} />
        <circle cx={166} cy={-52} r={7} fill={INK} />
        <path d="M150 -46 q-8 4 -17 2" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      </g>
      <g data-leg="0"><path d={leg(84)} fill={DARK} stroke={INK} strokeWidth={3.5} /></g>
      <g data-leg="2"><path d={leg(-84)} fill={DARK} stroke={INK} strokeWidth={3.5} /></g>
    </g>
  );
}

export function BadgerCurled() {
  return (
    <g data-curled="">
      <path d="M-110 0 C-118 -60 -60 -112 8 -110 C78 -108 120 -64 112 -6 C70 6 -70 6 -110 0 Z" fill={GREY} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-4 -98 q18 4 26 16 M42 -88 q14 8 18 22 M74 -62 q8 10 8 24" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
      <path d="M18 -6 C26 -38 70 -50 92 -28" fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      <path d="M54 -2 C74 -18 100 -16 108 -4" fill={DARK} stroke={INK} strokeWidth={3} />
      <g transform="translate(-56 -40) rotate(-10)">
        <circle cx={-29} cy={-40} r={10} fill={INK} />
        <circle cx={29} cy={-40} r={10} fill={INK} />
        <path d="M0 34 C-30 30 -44 0 -40 -22 C-36 -40 -18 -48 0 -48 C18 -48 36 -40 40 -22 C44 0 30 30 0 34 Z" fill={WHITE} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M-22 -46 C-32 -30 -22 -4 -6 22 C-3 17 -5 10 -7 4 C-13 -14 -13 -32 -9 -48 Z" fill={INK} />
        <path d="M22 -46 C32 -30 22 -4 6 22 C3 17 5 10 7 4 C13 -14 13 -32 9 -48 Z" fill={INK} />
        <path d="M-21 -12 q5 4 10 0 M11 -12 q5 4 10 0" fill="none" stroke={WHITE} strokeWidth={2.6} strokeLinecap="round" />
        <ellipse cx={0} cy={27} rx={8} ry={6} fill={INK} />
        <ellipse cx={-28} cy={34} rx={15} ry={8} fill={DARK} stroke={INK} strokeWidth={3} />
        <ellipse cx={22} cy={37} rx={15} ry={8} fill={DARK} stroke={INK} strokeWidth={3} />
      </g>
    </g>
  );
}

/* ---------- the cottage on the plain (first scene, static) ---------- */
export function Cottage() {
  const pickets: string[] = [];
  for (let x = 1040; x <= 1200; x += 26) pickets.push(`M${x} 760 V712 l7 -9 l7 9 V760`);
  return (
    <g>
      <path d="M260 760 H1760" {...line} />
      <path d="M380 770 l10 -8 M470 768 l8 -7 M1640 770 l9 -8 M1700 768 l8 -7 M760 772 l9 -8" {...line} strokeWidth={3} />
      <path d={pickets.join(" ")} {...line} strokeWidth={3.5} />
      <path d="M1034 724 H1214 M1034 744 H1214" {...line} strokeWidth={3.5} />
      {/* tree */}
      <path d="M1660 760 V660" {...line} />
      <path d="M1660 670 C1610 672 1606 600 1640 590 C1638 556 1690 548 1700 580 C1734 584 1730 650 1690 660 C1684 674 1668 676 1660 670 Z" fill="#f3e3c2" {...{ stroke: INK, strokeWidth: SW, strokeLinejoin: "round" as const }} />
      {/* chimney behind the roof */}
      <path d="M1482 520 V448 H1516 V500" fill="#f0ddb6" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M1476 448 H1522" {...line} />
      {/* door interior (the badger walks into it) */}
      <rect x={1280} y={652} width={66} height={108} fill="#4a3f36" />
    </g>
  );
}

/** Wall and roof drawn above the badger, with the door left open. Left wall strip sits under the badger. */
export function CottageFront({ part }: { part: "left" | "right" }) {
  if (part === "left") {
    return <path d="M1280 760 H1230 V562 H1280" fill="#f3e3c2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />;
  }
  return (
    <g>
      <path d="M1280 562 H1560 V760 H1346 V652 H1280 Z" fill="#f3e3c2" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={(() => { const b: string[] = []; for (let y = 584; y < 760; y += 22) { if (y < 652) b.push(`M1282 ${y} H1418`); else b.push(`M1348 ${y} H1418`); if (y < 610 || y > 690) b.push(`M1512 ${y} H1558`); if (y < 610) b.push(`M1420 ${y} H1510`); } return b.join(" "); })()} {...line} strokeWidth={2.5} opacity={0.6} />
      <path d="M1232 584 H1278 M1232 606 H1278 M1232 628 H1278 M1232 650 H1278 M1232 672 H1278 M1232 694 H1278 M1232 716 H1278 M1232 738 H1278" {...line} strokeWidth={2.5} opacity={0.6} />
      <path d="M1196 576 L1395 432 L1594 576 Z" fill="#efd9ac" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M1236 562 L1395 446 L1554 562" {...line} strokeWidth={3} opacity={0.7} />
      <circle cx={1395} cy={516} r={22} fill="#f6ead0" stroke={INK} strokeWidth={SW} />
      <path d="M1395 494 V538 M1373 516 H1417" {...line} strokeWidth={3} />
      {/* door frame, open leaf and porch hood */}
      <path d="M1276 760 V648 H1350 V760" {...line} />
      <path d="M1346 652 L1362 660 V752 L1346 760" fill="#e7cfa0" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      <path d="M1262 640 H1364 L1356 628 H1270 Z" fill="#efd9ac" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      {/* window */}
      <rect x={1420} y={608} width={92} height={82} fill="#f6ead0" stroke={INK} strokeWidth={SW} />
      <path d="M1466 608 V690 M1420 649 H1512" {...line} strokeWidth={3} />
      <path d="M1412 692 H1520" {...line} />
      <path d="M1266 760 H1360 V768 H1266 Z" fill="#efd9ac" stroke={INK} strokeWidth={3} />
    </g>
  );
}

/* ---------- the living room, drawn stroke by stroke (times in seconds within the 6 s draw) ---------- */
export function Room() {
  const rays: string[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.13;
    const c = Math.cos(a), s = Math.sin(a);
    rays.push(`M${(1218 + c * 42).toFixed(1)} ${(548 + s * 42).toFixed(1)} L${(1218 + c * 56).toFixed(1)} ${(548 + s * 56).toFixed(1)}`);
  }
  const back = (x0: number, x1: number) => `M${x0} 878 V798 Q${x0} 784 ${x0 + 14} 784 H${x1 - 14} Q${x1} 784 ${x1} 798 V878`;
  return (
    <g>
      {/* window, sun and glow */}
      <defs><radialGradient id="bk-glow"><stop offset="0" stopColor="#e9894f" stopOpacity="0.55" /><stop offset="0.45" stopColor="#e9894f" stopOpacity="0.22" /><stop offset="1" stopColor="#e9894f" stopOpacity="0" /></radialGradient><clipPath id="bk-pane"><rect x={878} y={318} width={404} height={354} /></clipPath></defs>
      <circle cx={1218} cy={548} r={120} fill="url(#bk-glow)" clipPath="url(#bk-pane)" data-fade="2.8 0.7" />
      <circle cx={1218} cy={548} r={30} fill={RUST} data-pop="2.75 0.32" />
      {rays.map((d, i) => <path key={i} d={d} {...line} strokeWidth={3.5} data-draw={`${(2.9 + i * 0.02).toFixed(2)} 0.22`} />)}
      <path d="M860 690 V300 H1300 V690" {...line} data-draw="2.4 0.5" />
      <path d="M878 672 V318 H1282 V672 H878" {...line} strokeWidth={3.5} data-draw="2.55 0.45" />
      <path d="M1007 318 V672" {...line} strokeWidth={3.5} data-draw="2.7 0.2" />
      <path d="M878 420 H1282" {...line} strokeWidth={3.5} data-draw="2.75 0.25" />
      <path d="M878 546 H1007" {...line} strokeWidth={3.5} data-draw="2.8 0.15" />
      <path d="M1007 546 H1153" {...line} strokeWidth={3.5} data-draw="2.9 0.15" />
      <path d="M1153 318 V672" {...line} strokeWidth={3.5} data-draw="3.0 0.2" />
      <path d="M840 690 H1320 V708 H840 Z" {...line} data-draw="2.85 0.3" />
      {/* plant on the sill */}
      <path d="M1258 690 L1262 664 H1290 L1294 690" {...line} strokeWidth={3.5} data-draw="3.45 0.2" />
      <path d="M1276 664 C1272 646 1258 640 1250 632 M1276 664 C1280 644 1294 636 1304 634 M1276 664 V626" {...line} strokeWidth={3} data-draw="3.55 0.25" />

      {/* sofa */}
      <path d="M640 945 V850 Q640 830 660 830 H680 Q700 830 700 850 V945" {...line} data-draw="0.25 0.3" />
      <path d="M700 880 H1220 V918 H700 Z" {...line} data-draw="0.45 0.45" />
      <path d={back(708, 868)} {...line} data-draw="0.55 0.25" />
      <path d={back(880, 1040)} {...line} data-draw="0.75 0.25" />
      <path d={back(1052, 1212)} {...line} data-draw="0.9 0.25" />
      <path d="M873 880 V918 M1047 880 V918" {...line} strokeWidth={3.5} data-draw="0.8 0.15" />
      <path d="M1280 945 V850 Q1280 830 1260 830 H1240 Q1220 830 1220 850 V945" {...line} data-draw="0.95 0.3" />
      <path d="M640 945 H1280" {...line} data-draw="1.05 0.25" />
      <path d="M668 947 L661 984 M1252 947 L1259 984" {...line} strokeWidth={5} data-draw="1.2 0.12" />

      {/* floor, arc lamp, side table */}
      <path d="M430 985 H1500" {...line} data-draw="1.25 0.35" />
      <path d="M474 980 Q520 968 566 980 Z" {...line} data-draw="1.35 0.2" />
      <path d="M520 972 V650 C520 470 700 430 790 522" {...line} data-draw="1.45 0.55" />
      <path d="M745 560 C748 518 832 518 835 560 Z" {...line} data-draw="1.9 0.3" />
      <path d="M778 561 q12 13 24 0" {...line} strokeWidth={3.5} data-draw="2.1 0.12" />
      <path d="M1318 905 Q1390 890 1462 905 Q1390 920 1318 905 Z" {...line} data-draw="1.4 0.25" />
      <path d="M1390 913 V972" {...line} data-draw="1.6 0.15" />
      <path d="M1352 982 Q1390 966 1428 982" {...line} data-draw="1.7 0.15" />

      {/* table lamp, throw cushion, then the rust fills */}
      <path d="M1372 896 C1360 878 1366 858 1390 856 C1414 858 1420 878 1408 896 Z" {...line} data-draw="3.4 0.25" />
      <path d="M1390 856 V840" {...line} strokeWidth={3.5} data-draw="3.55 0.1" />
      <path d="M1350 840 L1364 780 H1416 L1430 840 Z" fill={RUST} stroke={INK} strokeWidth={SW} strokeLinejoin="round" data-draw="3.6 0.25" data-fill="3.95 0.2" />
      <path d="M1146 880 L1160 812 L1226 824 L1214 884 Z" fill={RUST} stroke={INK} strokeWidth={SW} strokeLinejoin="round" data-draw="3.9 0.25" data-fill="4.15 0.2" />
      <path d="M1160 846 L1218 858" {...line} strokeWidth={2.5} opacity={0.6} data-draw="4.1 0.15" />
    </g>
  );
}

/* ---------- logo mark: a running badger in rust ---------- */
export function Mark({ className, colour = RUST, cut = "#fbfaf7" }: { className?: string; colour?: string; cut?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 40" aria-hidden="true">
      <path d="M3 29 C2 17 14 9 29 9 C39 9 45 11 49 14 C55 12 61 17 63 24 C63 26 61 27 59 27 L51 27 L49 33 L44 33 L44 28 L25 29 L22 35 L17 35 L17 29 C12 30 7 31 3 29 Z" fill={colour} />
      <path d="M48 15 C53 15 58 19 61 23 L58 24 C55 21 51 19 47 19 Z" fill={cut} />
      <path d="M3 27 C-1 25 0 21 3 21" fill="none" stroke={colour} strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}
