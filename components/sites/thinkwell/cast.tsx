import { C, Fig, person, type PersonCfg } from "./person";

/* The Thinkwell panel: original characters drawn for this replica. Each export renders one rigged SVG;
   motion lives in rigs.ts (keyed by data-char). */

const ink = C.ink;
const torso = (x: number, y: number, w: number, h: number, bulge = 8) =>
  `M${x - w / 2 + 6} ${y}Q${x} ${y - 18} ${x + w / 2 - 6} ${y}Q${x + w / 2 + bulge} ${y + h * 0.5} ${x + w / 2} ${y + h}Q${x} ${y + h + 14} ${x - w / 2} ${y + h}Q${x - w / 2 - bulge} ${y + h * 0.5} ${x - w / 2 + 6} ${y}Z`;
const curls = (pts: [number, number, number][], c = ink) => pts.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={c} />);

/* ---------- 1. Juggler (sticky notes, phone, coffee) ---------- */
export function Juggler() {
  const cfg: PersonCfg = {
    root: [200, 425],
    torso: { d: torso(200, 210, 96, 95), c: C.y, pivot: [200, 300], detail: <><path d="M184 203Q200 216 216 203" fill="none" stroke={ink} strokeWidth={2.2} strokeLinecap="round" /><path d="M172 280q14 6 26 0" fill="none" stroke={ink} strokeWidth={1.6} strokeLinecap="round" opacity={0.6} /></> },
    head: {
      cx: 200, cy: 148, rx: 38, ry: 42, skin: C.s4,
      back: <>{curls([[200, 112, 50], [158, 128, 32], [242, 128, 32], [168, 96, 28], [232, 96, 28], [200, 80, 30]])}</>,
      face: { eyes: [[186, 150], [214, 150]], white: true, mouth: [200, 172], m: 11, cheeks: true, brows: true },
    },
    arms: {
      L: { sh: [160, 222], h: [116, 256], len: 90, c: C.y, bow: 1 },
      R: { sh: [240, 222], h: [284, 256], len: 90, c: C.y, bow: -1 },
    },
    legs: {
      L: { hip: [182, 300], f: [154, 412], len: 120, c: C.r, shoe: C.b, flip: true, bow: 1 },
      R: { hip: [218, 300], f: [246, 412], len: 120, c: C.r, shoe: C.b, bow: -1 },
    },
    over: (
      <g>
        <g data-ball="0"><rect x={-14} y={-14} width={28} height={28} rx={3} fill={C.p} /><path d="M-8 -4h16M-8 3h11" stroke={ink} strokeWidth={1.6} strokeLinecap="round" /></g>
        <g data-ball="1"><rect x={-10} y={-17} width={20} height={34} rx={5} fill={ink} /><rect x={-7} y={-13} width={14} height={23} rx={2} fill={C.b} /></g>
        <g data-ball="2"><path d="M-11 -12h22l-3 24h-16z" fill={C.w} stroke={ink} strokeWidth={1.8} /><path d="M-12 -14h24v5h-24z" fill={C.r} /><path d="M11 -4q8 0 6 8q-2 5 -8 4" fill="none" stroke={ink} strokeWidth={1.8} /></g>
      </g>
    ),
  };
  const { node, joints } = person(cfg);
  return <Fig vb={[400, 440]} joints={joints} label="A juggler keeping sticky notes, a phone and a coffee in the air">{node}{cfg.over}</Fig>;
}

/* ---------- 2. Pilot (kneels, throws paper planes) ---------- */
const Plane = () => (
  <g>
    <path d="M-30 4L34 -16L-6 10Z" fill={C.w} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
    <path d="M-6 10L34 -16L-2 18Z" fill={C.beige} stroke={ink} strokeWidth={1.8} strokeLinejoin="round" />
  </g>
);
export function Pilot() {
  const cfg: PersonCfg = {
    root: [205, 392],
    torso: { d: torso(205, 200, 92, 96), c: C.p, pivot: [205, 292], detail: <><path d="M178 204Q205 180 232 204" fill="none" stroke={C.p2} strokeWidth={10} strokeLinecap="round" /><path d="M186 262h38" stroke={ink} strokeWidth={1.8} strokeLinecap="round" /><path d="M198 212v18M212 212v18" stroke={ink} strokeWidth={1.6} strokeLinecap="round" /></> },
    head: {
      cx: 205, cy: 148, rx: 38, ry: 40, skin: C.s2,
      front: <path d="M166 140L171 108L184 121L191 96L204 114L215 92L223 114L237 100L239 124L249 118L245 142Q205 118 166 140Z" fill={C.y} />,
      face: { eyes: [[191, 152], [219, 152]], mouth: [205, 172], m: 10, cheeks: true },
    },
    arms: {
      L: { sh: [170, 216], h: [158, 292], len: 92, c: C.p, bow: 1 },
      R: { sh: [240, 214], h: [292, 150], len: 96, c: C.p, bow: -1, front: true, hand: <g data-held=""><g transform="translate(4 -16) rotate(-18)"><Plane /></g></g> },
    },
    legs: {
      L: { hip: [190, 290], f: [118, 384], len: 152, c: C.b, shoe: C.r, flip: true, bow: 1 },
      R: { hip: [222, 290], f: [282, 384], len: 132, c: C.b, shoe: C.r, bow: 1, front: true },
    },
  };
  const { node, joints } = person(cfg);
  return (
    <Fig vb={[440, 400]} joints={joints} label="A kid throwing paper planes">
      {node}
      <g data-fly="" opacity={0}><Plane /></g>
    </Fig>
  );
}

/* ---------- 3. Drummer (bucket drum and a wobbly cymbal) ---------- */
const Stick = () => <path d="M0 0L52 -6" stroke="#E9B872" strokeWidth={6} strokeLinecap="round" />;
export function Drummer() {
  const cfg: PersonCfg = {
    root: [215, 405],
    torso: { d: torso(205, 214, 88, 98), c: C.b, pivot: [205, 308], detail: <><path d="M186 206Q205 230 224 206" fill={C.s5} /><path d="M178 214v28M232 214v28" stroke={C.b2} strokeWidth={6} strokeLinecap="round" /></> },
    head: {
      cx: 205, cy: 156, rx: 37, ry: 41, skin: C.s5,
      front: <path d="M195 118Q197 86 214 72Q213 92 224 82Q220 104 230 98Q222 114 216 122Z" fill={C.r} />,
      face: { eyes: [[192, 158], [219, 158]], white: true, mouth: [206, 180], m: 10 },
    },
    arms: {
      L: { sh: [174, 228], h: [292, 288], len: 132, c: C.s5, w: 22, bow: -1, orient: true, hand: <Stick />, front: true },
      R: { sh: [236, 228], h: [348, 284], len: 124, c: C.s5, w: 22, bow: -1, orient: true, hand: <Stick />, front: true },
    },
    legs: {
      L: { hip: [192, 306], f: [146, 398], len: 112, c: C.y, shoe: C.ink, flip: true, bow: 1 },
      R: { hip: [222, 306], f: [262, 398], len: 112, c: C.y, shoe: C.ink, bow: -1 },
    },
    back: (
      <g>
        <rect x={160} y={300} width={92} height={98} rx={6} fill="#D9A066" />
        <path d="M160 332h92M160 364h92" stroke={ink} strokeWidth={1.6} opacity={0.5} />
      </g>
    ),
  };
  const { node, joints } = person(cfg);
  return (
    <Fig vb={[460, 420]} joints={joints} label="A drummer playing a bucket drum">
      <g data-cymbal-stand=""><path d="M412 252V402M396 402h32" stroke={ink} strokeWidth={4} strokeLinecap="round" /></g>
      {node}
      <g data-drum="">
        <path d="M282 300L378 300L366 400L294 400Z" fill={C.r} />
        <path d="M288 340L372 340M291 370L369 370" stroke={C.r2} strokeWidth={5} />
        <ellipse cx={330} cy={300} rx={50} ry={11} fill="#FFD3C9" stroke={ink} strokeWidth={2} />
      </g>
      <g data-cymbal=""><ellipse cx={412} cy={250} rx={44} ry={9} fill={C.y} stroke={ink} strokeWidth={2} /><circle cx={412} cy={247} r={4} fill={ink} /></g>
      <g data-note="0" opacity={0}><path d="M0 0v-26l16 -5v24" fill="none" stroke={ink} strokeWidth={3} /><ellipse cx={-4} cy={1} rx={6} ry={4.5} fill={ink} /><ellipse cx={12} cy={-4} rx={6} ry={4.5} fill={ink} /></g>
      <g data-note="1" opacity={0}><path d="M0 0v-24q10 4 12 12" fill="none" stroke={ink} strokeWidth={3} /><ellipse cx={-4} cy={1} rx={6} ry={4.5} fill={ink} /></g>
      <g data-burst="" opacity={0}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -30v-16" stroke={ink} strokeWidth={3} strokeLinecap="round" transform={`translate(412 250) rotate(${-80 + i * 40})`} />)}</g>
    </Fig>
  );
}

/* ---------- 4. Megaphone (voices) ---------- */
export function Megaphone() {
  const cfg: PersonCfg = {
    root: [200, 428],
    torso: { d: `M158 206Q200 184 242 206Q262 270 252 330Q200 346 148 330Q138 270 158 206Z`, c: C.r, pivot: [200, 322], detail: <><path d="M200 206V334" stroke={C.r2} strokeWidth={2.4} /><circle cx={190} cy={240} r={3.4} fill={ink} /><circle cx={190} cy={270} r={3.4} fill={ink} /><circle cx={190} cy={300} r={3.4} fill={ink} /><path d="M178 202l22 22 22 -22" fill={C.w} /></> },
    head: {
      cx: 200, cy: 146, rx: 37, ry: 43, skin: C.s1,
      back: <path d="M150 150Q146 92 200 90Q254 92 250 150L252 188Q234 194 226 184L226 140H174L174 184Q166 194 148 188Z" fill={ink} />,
      front: <path d="M162 136Q170 100 200 100Q232 100 240 136Q214 122 200 128Q184 120 162 136Z" fill={ink} />,
      face: { eyes: [[187, 148], [213, 148]], mouth: [200, 172], m: 9, glasses: ink, eyeR: 4 },
    },
    arms: {
      L: { sh: [164, 222], h: [236, 186], len: 108, c: C.r, bow: -1, front: true },
      R: { sh: [238, 218], h: [262, 168], len: 84, c: C.r, bow: -1, hand: <g data-horn=""><path d="M-4 -10L54 -34L54 26L-4 10Z" fill={C.y} /><ellipse cx={54} cy={-4} rx={8} ry={30} fill={C.y2} stroke={ink} strokeWidth={2} /><path d="M6 10l-4 18h12l2 -16" fill={ink} /></g> },
    },
    legs: {
      L: { hip: [186, 318], f: [166, 418], len: 104, c: ink, shoe: C.r, flip: true, bow: 1 },
      R: { hip: [214, 318], f: [238, 418], len: 104, c: ink, shoe: C.r, bow: -1 },
    },
  };
  const { node, joints } = person(cfg);
  return (
    <Fig vb={[440, 440]} joints={joints} label="Someone calling out through a megaphone">
      {node}
      <g data-rings="">{[0, 1, 2].map((i) => <path key={i} data-ring={i} d="M0 -26Q16 0 0 26" fill="none" stroke={ink} strokeWidth={3.4} strokeLinecap="round" opacity={0} />)}</g>
      <g data-shout="" opacity={0}>
        <path d="M0 -40h96q12 0 12 12v34q0 12 -12 12h-58l-18 16l2 -16h-22q-12 0 -12 -12v-34q0 -12 12 -12z" fill={C.w} stroke={ink} strokeWidth={2} />
        <text x={48} y={-6} textAnchor="middle" fontSize={24} fontWeight={600} fill={ink} fontFamily="inherit">Hello?</text>
      </g>
    </Fig>
  );
}

/* ---------- 5. Skater ---------- */
export function Skater() {
  const cfg: PersonCfg = {
    root: [240, 385],
    torso: { d: torso(236, 192, 98, 98, 10), c: C.p, pivot: [236, 290], detail: <><path d="M220 186Q236 200 252 186" fill="none" stroke={ink} strokeWidth={2} /><circle cx={236} cy={238} r={13} fill={C.y} /><path d="M231 238l4 4 7 -8" fill="none" stroke={ink} strokeWidth={2} /></> },
    head: {
      cx: 236, cy: 140, rx: 37, ry: 40, skin: C.s2,
      back: <path d="M206 150Q200 128 214 118L262 118Q272 128 268 150Z" fill={C.s4} />,
      front: <><path d="M199 128Q200 92 238 92Q276 94 274 128Z" fill={C.y} /><path d="M201 124Q180 118 172 130Q188 138 202 132Z" fill={C.y2} /><circle cx={238} cy={95} r={4} fill={C.y2} /></>,
      face: { eyes: [[224, 143], [250, 143]], mouth: [238, 164], m: 10, cheeks: true },
    },
    arms: {
      L: { sh: [196, 206], h: [118, 236], len: 102, c: C.s2, w: 22, bow: -1 },
      R: { sh: [274, 206], h: [356, 192], len: 102, c: C.s2, w: 22, bow: 1 },
    },
    legs: {
      L: { hip: [222, 286], f: [176, 348], len: 112, c: C.b, shoe: C.y, flip: true, bow: -1, footParent: "board" },
      R: { hip: [252, 286], f: [304, 348], len: 112, c: C.b, shoe: C.y, bow: 1, footParent: "board" },
    },
    back: (
      <g data-part="board" data-pivot="240 366">
        <path d="M118 352Q126 368 148 368L332 368Q354 368 362 352L340 360H140Z" fill={C.r} stroke={ink} strokeWidth={2} strokeLinejoin="round" />
        <g data-wheel=""><circle cx={168} cy={378} r={11} fill={ink} /><path d="M163 378h10" stroke={C.w} strokeWidth={2.4} /></g>
        <g data-wheel=""><circle cx={312} cy={378} r={11} fill={ink} /><path d="M307 378h10" stroke={C.w} strokeWidth={2.4} /></g>
      </g>
    ),
  };
  const { node, joints } = person(cfg);
  return <Fig vb={[480, 400]} joints={joints} label="A skateboarder">{node}</Fig>;
}

/* ---------- 6. Gardener (plant grows with scroll) ---------- */
export function Gardener() {
  const cfg: PersonCfg = {
    root: [180, 405],
    torso: { d: torso(180, 206, 96, 98), c: C.y, pivot: [180, 300], detail: <><path d="M150 240L210 240L215 304Q180 314 145 304Z" fill={C.r} /><path d="M152 240L162 208M208 240L198 208" stroke={C.r} strokeWidth={4} /><path d="M165 270h30" stroke={ink} strokeWidth={1.6} opacity={0.6} /></> },
    head: {
      cx: 180, cy: 150, rx: 37, ry: 41, skin: C.s1,
      back: <><circle cx={180} cy={100} r={20} fill="#BDB8AC" /><path d="M140 160Q136 108 180 106Q224 108 220 160Q214 126 180 124Q146 126 140 160Z" fill="#BDB8AC" /></>,
      face: { eyes: [[167, 152], [193, 152]], mouth: [180, 174], m: 9, glasses: ink, eyeR: 3.8, cheeks: true },
    },
    arms: {
      L: { sh: [140, 220], h: [126, 300], len: 90, c: C.y, bow: 1 },
      R: { sh: [220, 216], h: [272, 252], len: 82, c: C.y, bow: -1, front: true, hand: (
        <g data-can="">
          <path d="M2 -16L42 -16L46 20L-2 20Z" fill={C.b} />
          <path d="M42 -6L80 -30" stroke={C.b} strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={82} cy={-31} rx={5} ry={8} fill={C.b2} transform="rotate(-32 82 -31)" />
          <path d="M6 -16Q22 -38 38 -16" fill="none" stroke={C.b2} strokeWidth={5} />
        </g>
      ) },
    },
    legs: {
      L: { hip: [168, 300], f: [150, 398], len: 100, c: C.b, shoe: ink, flip: true, bow: 1 },
      R: { hip: [194, 300], f: [214, 398], len: 100, c: C.b, shoe: ink, bow: -1 },
    },
  };
  const { node, joints } = person(cfg);
  return (
    <Fig vb={[480, 420]} joints={joints} label="A gardener watering a plant">
      {node}
      <g data-drops="">{[0, 1, 2, 3].map((i) => <ellipse key={i} data-drop={i} cx={0} cy={0} rx={3.4} ry={5} fill={C.b} opacity={0} />)}</g>
      <g data-plant="">
        <path d="M356 300C352 250 340 220 320 200M362 300C366 240 380 214 404 196M359 300V178" fill="none" stroke="#3E9A3A" strokeWidth={5} strokeLinecap="round" />
        <path d="M320 200q-24 -8 -30 -28q24 2 30 28zM404 196q22 -10 30 -30q-26 4 -30 30zM359 230q-20 -14 -18 -34q18 12 18 34zM359 250q20 -12 22 -32q-20 10 -22 32z" fill={C.g} stroke="#3E9A3A" strokeWidth={2} />
        <g data-bloom="" transform="translate(359 172)"><circle r={13} fill={C.p} /><circle r={5} fill={C.y} /></g>
        <g data-bloom="" transform="translate(318 196)"><circle r={10} fill={C.r} /><circle r={4} fill={C.y} /></g>
        <g data-bloom="" transform="translate(406 192)"><circle r={10} fill={C.y} /><circle r={4} fill={C.r} /></g>
      </g>
      <path d="M326 300H394L384 400H336Z" fill="#E07A4F" /><path d="M320 296H400V316H320Z" fill="#C9643F" />
    </Fig>
  );
}

/* ---------- 7. Taster (chef with a pot) ---------- */
export function Taster() {
  const cfg: PersonCfg = {
    root: [240, 445],
    torso: { d: torso(240, 232, 98, 102), c: C.b, pivot: [240, 332], detail: <><circle cx={226} cy={262} r={3.4} fill={C.w} /><circle cx={254} cy={262} r={3.4} fill={C.w} /><circle cx={226} cy={292} r={3.4} fill={C.w} /><circle cx={254} cy={292} r={3.4} fill={C.w} /><path d="M222 226l18 16 18 -16" fill={C.w} /></> },
    head: {
      cx: 240, cy: 172, rx: 37, ry: 41, skin: C.s4,
      front: <g><path d="M204 132H276V150H204Z" fill={C.w} stroke={ink} strokeWidth={2} /><circle cx={214} cy={112} r={22} fill={C.w} stroke={ink} strokeWidth={2} /><circle cx={266} cy={112} r={22} fill={C.w} stroke={ink} strokeWidth={2} /><circle cx={240} cy={96} r={27} fill={C.w} stroke={ink} strokeWidth={2} /><path d="M196 130H284V136H196Z" fill={C.w} /></g>,
      face: { eyes: [[227, 172], [253, 172]], mouth: [240, 196], m: 9, brows: true, cheeks: true },
      extra: <path d="M226 186q14 8 28 0q-6 6 -14 6t-14 -6z" fill={C.ink} />,
    },
    arms: {
      L: { sh: [198, 246], h: [222, 196], len: 102, c: C.b, bow: 1, front: true, hand: <g data-spoon=""><path d="M0 0L-58 22" stroke="#B9B2A2" strokeWidth={5} strokeLinecap="round" /><ellipse cx={-64} cy={25} rx={10} ry={6} fill="#B9B2A2" transform="rotate(-22 -64 25)" /></g> },
      R: { sh: [282, 246], h: [300, 322], len: 92, c: C.b, bow: -1 },
    },
    legs: {
      L: { hip: [226, 330], f: [202, 438], len: 110, c: ink, shoe: C.r, flip: true, bow: 1 },
      R: { hip: [254, 330], f: [278, 438], len: 110, c: ink, shoe: C.r, bow: -1 },
    },
  };
  const { node, joints } = person(cfg);
  return (
    <Fig vb={[440, 460]} joints={joints} label="A chef tasting soup">
      <g data-steam="">{[0, 1, 2].map((i) => <path key={i} data-wisp={i} d={`M${82 + i * 26} 300q-10 -18 0 -36t0 -36`} fill="none" stroke="#BDB8AC" strokeWidth={4} strokeLinecap="round" opacity={0.8} />)}</g>
      <g>
        <path d="M50 310H170L160 420Q110 430 60 420Z" fill={ink} />
        <ellipse cx={110} cy={310} rx={62} ry={12} fill="#FFB199" stroke={ink} strokeWidth={2.4} />
        <path d="M44 330h-14M176 330h14" stroke={ink} strokeWidth={8} strokeLinecap="round" />
      </g>
      {node}
      <g data-hearts="">{[0, 1, 2].map((i) => <path key={i} data-heart={i} d="M0 6C-14 -4 -10 -16 0 -9C10 -16 14 -4 0 6Z" fill={C.r} opacity={0} />)}</g>
    </Fig>
  );
}

/* ---------- 8. Kite flyer (kite climbs with scroll) ---------- */
export function KiteFlyer() {
  const cfg: PersonCfg = {
    root: [150, 545],
    torso: { d: torso(150, 352, 92, 106), c: C.r, pivot: [150, 456], detail: <><path d="M120 352Q150 330 180 352" fill="none" stroke={C.r2} strokeWidth={8} strokeLinecap="round" /><path d="M150 360V462" stroke={C.r2} strokeWidth={2.2} /><circle cx={140} cy={392} r={3} fill={ink} /><circle cx={140} cy={420} r={3} fill={ink} /></> },
    head: {
      cx: 150, cy: 300, rx: 35, ry: 38, skin: C.s3,
      back: <>{curls([[110, 292, 17], [190, 292, 17]])}<path d="M116 300Q112 258 150 256Q188 258 184 300Q178 276 150 276Q122 276 116 300Z" fill={ink} /></>,
      face: { eyes: [[138, 304], [162, 304]], mouth: [150, 324], m: 9, cheeks: true, lashes: true },
    },
    arms: {
      L: { sh: [114, 366], h: [98, 440], len: 84, c: C.r, bow: 1 },
      R: { sh: [186, 364], h: [226, 300], len: 88, c: C.r, bow: -1 },
    },
    legs: {
      L: { hip: [138, 452], f: [118, 538], len: 92, c: C.b, shoe: C.y, flip: true, bow: 1 },
      R: { hip: [162, 452], f: [184, 538], len: 92, c: C.b, shoe: C.y, bow: -1 },
    },
  };
  const { node, joints } = person(cfg);
  joints.k = [360, 168, "kite"];
  return (
    <Fig vb={[440, 560]} joints={joints} label="A child flying a kite">
      <path data-limb="string" data-a="hR" data-b="k" data-len={330} data-bow={1} fill="none" stroke={ink} strokeWidth={1.6} />
      <g data-part="kite" data-pivot="360 100">
        <path data-tail="" d="M360 168q-14 22 0 44t0 44t0 44" fill="none" stroke={ink} strokeWidth={2} />
        <path d="M352 210l16 -6 -2 14zM352 254l16 -6 -2 14z" fill={C.r} />
        <path d="M360 32L404 100L360 168L316 100Z" fill={C.y} stroke={ink} strokeWidth={2} strokeLinejoin="round" />
        <path d="M360 32V168M316 100H404" stroke={ink} strokeWidth={1.6} />
        <path d="M360 32L404 100L360 100Z" fill={C.b} />
        <path d="M316 100L360 168L360 100Z" fill={C.b} />
      </g>
      {node}
    </Fig>
  );
}

/* ---------- 9. Pogo ---------- */
export function Pogo() {
  const cfg: PersonCfg = {
    root: [190, 470],
    torso: { d: torso(190, 218, 86, 98), c: C.lil, pivot: [190, 312], detail: <><path d="M170 214Q190 228 210 214" fill="none" stroke={ink} strokeWidth={2} /><path d="M170 250h40M170 268h40" stroke={C.p2} strokeWidth={6} /></> },
    head: {
      cx: 190, cy: 160, rx: 35, ry: 39, skin: C.s2,
      back: <>{curls([[158, 132, 18], [176, 118, 20], [200, 114, 20], [222, 126, 18], [228, 148, 12], [152, 150, 12]], C.r2)}</>,
      face: { eyes: [[177, 164], [203, 164]], white: true, mouth: [190, 186], m: 9, cheeks: true },
    },
    arms: {
      L: { sh: [158, 232], h: [164, 258], len: 64, c: C.lil, bow: 1, handParent: "pogo" },
      R: { sh: [222, 232], h: [216, 258], len: 64, c: C.lil, bow: -1, handParent: "pogo" },
    },
    legs: {
      L: { hip: [178, 312], f: [168, 398], len: 98, c: C.y, shoe: C.b, flip: true, bow: 1, footParent: "pogo" },
      R: { hip: [202, 312], f: [212, 398], len: 98, c: C.y, shoe: C.b, bow: -1, footParent: "pogo" },
    },
    back: (
      <g data-part="pogo" data-pivot="190 470">
        <rect x={186} y={252} width={8} height={168} rx={3} fill={ink} />
        <path d="M156 256H224" stroke={C.r} strokeWidth={10} strokeLinecap="round" />
        <path d="M160 404H220" stroke={ink} strokeWidth={7} strokeLinecap="round" />
        <g data-spring=""><path d="M190 418l-10 8 20 8 -20 8 20 8 -10 8" fill="none" stroke={C.b} strokeWidth={4} strokeLinejoin="round" /><rect x={186} y={456} width={8} height={14} rx={3} fill={ink} /></g>
      </g>
    ),
  };
  const { node, joints } = person(cfg);
  return <Fig vb={[380, 480]} joints={joints} label="Someone bouncing on a pogo stick">{node}</Fig>;
}

/* ---------- 10. Rope skipper ---------- */
export function Skipper() {
  const cfg: PersonCfg = {
    root: [200, 450],
    torso: { d: "M168 226Q200 208 232 226L256 330Q200 346 144 330Z", c: C.y, pivot: [200, 330], detail: <><path d="M186 222Q200 236 214 222" fill="none" stroke={ink} strokeWidth={2} /><path d="M150 312Q200 326 250 312" stroke={C.y2} strokeWidth={6} fill="none" /></> },
    head: {
      cx: 200, cy: 166, rx: 35, ry: 39, skin: C.s3,
      back: <g data-part="tail" data-pivot="228 140"><path d="M226 134Q270 140 266 196Q262 230 248 236Q254 196 222 160Z" fill={C.s5} /></g>,
      front: <path d="M164 160Q160 124 200 122Q240 124 236 160Q226 138 200 140Q176 138 164 160Z" fill={C.s5} />,
      face: { eyes: [[188, 170], [212, 170]], mouth: [200, 190], m: 9, lashes: true, cheeks: true },
    },
    arms: {
      L: { sh: [170, 240], h: [124, 330], len: 102, c: C.s3, w: 20, bow: 1 },
      R: { sh: [230, 240], h: [276, 330], len: 102, c: C.s3, w: 20, bow: -1 },
    },
    legs: {
      L: { hip: [188, 326], f: [180, 440], len: 116, c: C.s3, w: 22, shoe: C.b, flip: true, bow: 1 },
      R: { hip: [212, 326], f: [220, 440], len: 116, c: C.s3, w: 22, shoe: C.b, bow: -1 },
    },
  };
  const { node, joints } = person(cfg);
  return (
    <Fig vb={[400, 460]} joints={joints} label="A girl skipping rope">
      <path data-rope="back" fill="none" stroke={C.r} strokeWidth={4} strokeLinecap="round" />
      {node}
      <path data-rope="front" fill="none" stroke={C.r} strokeWidth={4} strokeLinecap="round" />
    </Fig>
  );
}

/* ---------- 11. Scout (binoculars aim at the pointer) ---------- */
export function Scout() {
  const cfg: PersonCfg = {
    root: [210, 428],
    torso: { d: torso(210, 214, 96, 100), c: C.b, pivot: [210, 308], detail: <><path d="M210 214V316" stroke={C.b2} strokeWidth={2.4} /><path d="M182 240h18v18h-18zM220 240h18v18h-18z" fill={C.b2} /></> },
    head: {
      cx: 210, cy: 150, rx: 37, ry: 41, skin: C.s1,
      back: <path d="M176 150Q174 120 210 116Q246 120 244 150Z" fill="#E07A3F" />,
      front: <g><path d="M166 122Q170 86 210 86Q250 86 254 122Z" fill={C.y} /><path d="M150 124Q210 106 270 124Q272 132 260 132Q210 122 160 132Q148 132 150 124Z" fill={C.y2} /></g>,
      face: { eyes: [[197, 150], [223, 150]], mouth: [210, 176], m: 9, cheeks: true },
      extra: (
        <g data-bino="">
          <rect x={180} y={136} width={22} height={30} rx={6} fill={ink} />
          <rect x={218} y={136} width={22} height={30} rx={6} fill={ink} />
          <rect x={200} y={144} width={20} height={10} fill={ink} />
          <ellipse cx={191} cy={137} rx={12} ry={5} fill={C.y} stroke={ink} strokeWidth={2} />
          <ellipse cx={229} cy={137} rx={12} ry={5} fill={C.y} stroke={ink} strokeWidth={2} />
        </g>
      ),
    },
    arms: {
      L: { sh: [170, 226], h: [184, 168], len: 100, c: C.b, bow: 1, handParent: "head", front: true },
      R: { sh: [250, 226], h: [236, 168], len: 100, c: C.b, bow: -1, handParent: "head", front: true },
    },
    legs: {
      L: { hip: [196, 306], f: [174, 418], len: 112, c: "#9C7B5A", shoe: ink, flip: true, bow: 1 },
      R: { hip: [224, 306], f: [248, 418], len: 112, c: "#9C7B5A", shoe: ink, bow: -1 },
    },
  };
  const { node, joints } = person(cfg);
  return <Fig vb={[420, 440]} joints={joints} label="A lookout with binoculars">{node}</Fig>;
}

/* ---------- Pop-up fan (peeks up behind the call-out button) ---------- */
export function Fan() {
  const cfg: PersonCfg = {
    root: [300, 500],
    torso: { d: "M140 520Q150 352 300 334Q450 352 460 520Z", c: C.r, pivot: [300, 500], detail: <><path d="M250 340Q300 392 350 340" fill={C.s3} /><path d="M196 430q20 14 40 0M364 430q20 14 40 0" stroke={C.r2} strokeWidth={5} fill="none" strokeLinecap="round" /></> },
    head: {
      cx: 300, cy: 226, rx: 96, ry: 104, skin: C.s3,
      back: <path d="M196 220Q190 104 300 100Q410 104 404 220L398 160Q300 128 202 160Z" fill={ink} />,
      front: <path d="M204 162Q210 96 300 92Q390 96 396 162L392 150Q300 116 208 150Z" fill={ink} />,
      face: { eyes: [[262, 228], [338, 228]], white: true, eyeR: 15, mouth: [300, 282], m: 28, glasses: ink, brows: true },
    },
    arms: {
      L: { sh: [190, 400], h: [96, 150], len: 290, c: C.r, w: 46, bow: -1 },
      R: { sh: [410, 400], h: [504, 150], len: 290, c: C.r, w: 46, bow: 1 },
    },
    legs: {
      L: { hip: [260, 500], f: [260, 520], len: 10, c: C.r, shoe: C.r, noShoe: true },
      R: { hip: [340, 500], f: [340, 520], len: 10, c: C.r, shoe: C.r, noShoe: true },
    },
  };
  const { node, joints } = person(cfg);
  return <Fig vb={[600, 520]} joints={joints} label="A cheering fan">{node}</Fig>;
}

/* ---------- Hero: four panellists riding a giant speech bubble ---------- */
function rider(x: number, k: "a" | "b" | "c" | "d") {
  const y = 300;
  const look = {
    a: { shirt: C.r, skin: C.s1, pants: C.b, shoe: C.y },
    b: { shirt: C.p, skin: C.s4, pants: C.r, shoe: C.b },
    c: { shirt: C.b, skin: C.s2, pants: C.y, shoe: C.r },
    d: { shirt: C.w, skin: C.s5, pants: C.lil, shoe: ink },
  }[k];
  const hair = {
    a: <><path d={`M${x - 36} ${y - 74}Q${x - 34} ${y - 118} ${x} ${y - 118}Q${x + 36} ${y - 118} ${x + 36} ${y - 74}Q${x + 20} ${y - 98} ${x} ${y - 96}Q${x - 20} ${y - 98} ${x - 36} ${y - 74}Z`} fill={C.s4} /><path d={`M${x - 37} ${y - 86}Q${x} ${y - 104} ${x + 37} ${y - 86}`} stroke={C.y} strokeWidth={9} fill="none" strokeLinecap="round" /></>,
    b: <>{curls([[x - 28, y - 100, 16], [x - 10, y - 114, 18], [x + 12, y - 114, 18], [x + 30, y - 100, 16], [x + 36, y - 82, 10], [x - 36, y - 82, 10]])}</>,
    c: <path d={`M${x - 40} ${y - 60}Q${x - 46} ${y - 120} ${x} ${y - 120}Q${x + 46} ${y - 120} ${x + 40} ${y - 60}L${x + 30} ${y - 60}Q${x + 30} ${y - 96} ${x} ${y - 98}Q${x - 30} ${y - 96} ${x - 30} ${y - 60}Z`} fill={C.r2} />,
    d: <><path d={`M${x - 34} ${y - 90}Q${x} ${y - 132} ${x + 34} ${y - 90}Z`} fill={C.y} /><path d={`M${x - 42} ${y - 90}H${x + 44}`} stroke={C.y2} strokeWidth={7} strokeLinecap="round" /></>,
  }[k];
  const arms = {
    a: { L: { sh: [x - 30, y + 8] as [number, number], h: [x + 40, y + 70] as [number, number], len: 90 }, R: { sh: [x + 30, y + 6] as [number, number], h: [x + 150, y - 70] as [number, number], len: 150 } },
    b: { L: { sh: [x - 30, y + 8] as [number, number], h: [x - 60, y - 110] as [number, number], len: 120 }, R: { sh: [x + 30, y + 8] as [number, number], h: [x + 56, y - 118] as [number, number], len: 120 } },
    c: { L: { sh: [x - 30, y + 8] as [number, number], h: [x + 60, y + 60] as [number, number], len: 100 }, R: { sh: [x + 30, y + 8] as [number, number], h: [x + 70, y - 90] as [number, number], len: 112 } },
    d: { L: { sh: [x - 30, y + 8] as [number, number], h: [x - 90, y - 60] as [number, number], len: 110 }, R: { sh: [x + 30, y + 8] as [number, number], h: [x + 60, y + 60] as [number, number], len: 90 } },
  }[k];
  const hand = {
    a: <path d="M10 -6l26 -10" stroke={C.s1} strokeWidth={8} strokeLinecap="round" />,
    b: null,
    c: <g data-clip=""><rect x={-8} y={-52} width={44} height={56} rx={4} fill={C.beige} stroke={ink} strokeWidth={2} /><rect x={6} y={-56} width={16} height={8} rx={2} fill={ink} /><path d="M0 -36h28M0 -26h28M0 -16h18" stroke={ink} strokeWidth={2} /></g>,
    d: <g data-cup=""><path d="M-14 -40h28l-4 34h-20z" fill={C.w} stroke={ink} strokeWidth={2} /><path d="M-16 -44h32v6h-32z" fill={C.r} /></g>,
  }[k];
  const cfg: PersonCfg = {
    root: [x, y + 80],
    torso: { d: torso(x, y - 10, 82, 92), c: look.shirt, pivot: [x, y + 78], detail: k === "d" ? <path d={torso(x, y - 10, 82, 92)} fill="none" stroke={ink} strokeWidth={2} /> : <path d={`M${x - 12} ${y - 14}Q${x} ${y - 2} ${x + 12} ${y - 14}`} fill="none" stroke={ink} strokeWidth={2} /> },
    head: {
      cx: x, cy: y - 62, rx: 34, ry: 38, skin: look.skin, pivot: [x, y - 26],
      back: k === "c" || k === "b" ? hair : undefined, front: k === "c" || k === "b" ? undefined : hair,
      face: { eyes: [[x - 11, y - 60], [x + 15, y - 60]], white: k === "b" || k === "d", eyeR: 6, mouth: [x + 3, y - 38], m: 10, cheeks: true },
    },
    arms: {
      L: { ...arms.L, c: look.shirt, w: 22, bow: k === "b" || k === "d" ? -1 : 1, front: k === "a" || k === "c", hand: undefined },
      R: { ...arms.R, c: look.shirt, w: 22, bow: k === "b" ? 1 : -1, front: true, hand, orient: k === "a" },
    },
    legs: {
      L: { hip: [x - 14, y + 74], f: [x + 84, y + 98], len: 110, c: look.pants, shoe: look.shoe, bow: -1, w: 26 },
      R: { hip: [x + 14, y + 74], f: [x + 104, y + 92], len: 104, c: look.pants, shoe: look.shoe, bow: -1, w: 26, front: true },
    },
  };
  return person(cfg, k);
}

export function Panel() {
  const rs = [rider(250, "d"), rider(410, "c"), rider(570, "b"), rider(730, "a")];
  const joints = Object.assign({}, ...rs.map((r) => r.joints));
  return (
    <Fig vb={[840, 520]} o={[120, 110]} joints={joints} className="panel" label="Four Thinkwell panellists riding a giant speech bubble">
      <g data-part="ride" data-pivot="520 470">
        <g data-part="bubble" data-pivot="520 470">
          <path d="M126 470Q104 396 214 384L820 352Q936 346 938 430Q940 512 824 514L330 528L238 600L252 528Q140 532 126 470Z" fill={C.y} />
          <path d="M150 486Q170 512 250 512" fill="none" stroke={C.y2} strokeWidth={10} strokeLinecap="round" />
          <circle cx={846} cy={436} r={9} fill={ink} /><circle cx={876} cy={436} r={9} fill={ink} /><circle cx={906} cy={436} r={9} fill={ink} />
        </g>
        {rs.map((r, i) => <g key={i}>{r.node}</g>)}
      </g>
    </Fig>
  );
}

/* ---------- small face used in the quote button and the mobile menu ---------- */
export function QuoteFace() {
  return (
    <svg className="tw-qface" viewBox="0 0 40 40" data-joints="{}" aria-hidden="true" overflow="visible">
      <circle cx={20} cy={20} r={19} fill={C.b} />
      <path d="M2 17Q3 2 20 2Q37 2 38 17Q30 11 20 11Q10 11 2 17Z" fill={ink} />
      <path d="M5 12Q20 4 35 12" stroke={C.y} strokeWidth={2.6} fill="none" />
      <g data-eyes=""><circle data-pupil="1.6" cx={14} cy={20} r={2.4} fill={ink} /><circle data-pupil="1.6" cx={26} cy={20} r={2.4} fill={ink} /></g>
      <g data-mouth="flat"><path d="M15 28.5h10" stroke={ink} strokeWidth={2} strokeLinecap="round" /></g>
      <g data-mouth="open"><path d="M13 26Q20 36 27 26Z" fill={ink} /><path d="M14.5 26.6h11l-.8 1.6h-9.4z" fill={C.w} /><ellipse cx={20.5} cy={30.3} rx={2.8} ry={1.5} fill={C.r} /></g>
    </svg>
  );
}
