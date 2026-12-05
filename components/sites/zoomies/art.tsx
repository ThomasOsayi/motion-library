// Original line art for the Zoomies replica: brush-stroke shaggy dog, tennis balls, toys and flat scenes.
import type { CSSProperties } from "react";

/** tapered brush stroke: a crescent between two quadratic curves, pointed at both ends */
type S = [number, number, number, number, number, number, number];
function brush([x1, y1, cx, cy, x2, y2, w]: S) {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * w, ny = (dx / len) * w;
  const f = (n: number) => n.toFixed(1);
  return `M${f(x1)} ${f(y1)}Q${f(cx + nx)} ${f(cy + ny)} ${f(x2)} ${f(y2)}Q${f(cx - nx * 0.25)} ${f(cy - ny * 0.25)} ${f(x1)} ${f(y1)}Z`;
}
const Strokes = ({ list, fill = "#1c1b1a", className }: { list: S[]; fill?: string; className?: string }) => (
  <g className={className} fill={fill}>{list.map((s, i) => <path key={i} d={brush(s)} />)}</g>
);

/* ------------------------------------------------------------------ hero dog */
const FACE: S[] = [
  [300, 70, 270, 110, 245, 175, 7], [350, 52, 352, 95, 344, 150, 6], [395, 70, 420, 115, 432, 165, 7],
  [262, 150, 225, 230, 196, 300, 9], [318, 140, 300, 215, 288, 290, 8], [378, 135, 392, 205, 386, 280, 8],
  [430, 150, 470, 220, 500, 300, 9], [215, 210, 168, 270, 150, 350, 9], [480, 205, 530, 270, 548, 350, 9],
  [190, 300, 150, 360, 128, 450, 10], [512, 300, 556, 365, 572, 450, 10], [258, 300, 236, 370, 230, 450, 8],
  [440, 300, 466, 370, 470, 450, 8], [150, 160, 172, 140, 210, 140, 5], [490, 140, 525, 142, 548, 165, 5],
  [270, 395, 250, 470, 214, 540, 9], [430, 395, 452, 470, 486, 540, 9], [175, 470, 150, 540, 106, 600, 9],
  [525, 470, 552, 540, 594, 600, 9], [330, 240, 320, 270, 318, 300, 5], [370, 240, 378, 270, 380, 300, 5],
];
const BODY: S[] = [
  [130, 600, 110, 690, 116, 790, 9], [570, 600, 592, 690, 584, 790, 9], [212, 590, 190, 680, 196, 780, 8],
  [488, 590, 510, 680, 504, 780, 8], [300, 560, 286, 660, 300, 760, 7], [404, 560, 418, 660, 402, 760, 7],
  [96, 760, 82, 850, 98, 940, 9], [604, 760, 618, 850, 602, 940, 9], [160, 800, 150, 880, 172, 950, 7],
  [540, 800, 552, 880, 528, 950, 7], [250, 760, 240, 840, 252, 900, 6], [450, 760, 462, 840, 448, 900, 6],
];
const PAWS: S[] = [
  [200, 905, 180, 960, 228, 1000, 6], [265, 912, 278, 960, 252, 1004, 5], [440, 912, 422, 960, 448, 1004, 5],
  [500, 905, 520, 960, 472, 1000, 6], [236, 950, 236, 975, 236, 1000, 3], [464, 950, 464, 975, 464, 1000, 3],
];

const FUR_OUTLINE =
  "M350 46C300 46 262 64 236 98 210 104 186 128 176 160 150 176 132 210 128 248 104 286 92 330 96 380 70 420 62 470 74 520 52 560 46 610 62 660 44 720 44 790 60 850 50 920 54 1000 66 1070L634 1070C646 1000 650 920 640 850 656 790 656 720 638 660 654 610 648 560 626 520 638 470 630 420 604 380 608 330 596 286 572 248 568 210 550 176 524 160 514 128 490 104 464 98 438 64 400 46 350 46Z";

export function HeroDog({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 700 1300" fill="none" aria-hidden>
      <path d={FUR_OUTLINE} fill="#fff" />
      {/* loose wisps on the outline */}
      <Strokes className="zm-fur zm-fur-a" list={[[62, 520, 30, 560, 22, 620, 7], [638, 520, 670, 560, 680, 620, 7], [96, 380, 66, 410, 50, 470, 7], [604, 380, 634, 410, 650, 470, 7], [50, 850, 22, 880, 18, 930, 6], [650, 850, 678, 880, 684, 930, 6]]} />
      <Strokes className="zm-fur zm-fur-b" list={FACE} />
      <Strokes className="zm-fur zm-fur-c" list={BODY} />
      <Strokes list={PAWS} />
      {/* nose and mouth */}
      <path d="M296 318c8-22 34-30 56-30s48 8 56 30c6 18-14 38-36 44-12 3-28 3-40 0-22-6-42-26-36-44z" fill="#1c1b1a" />
      <path d="M352 360v26M320 394c14 12 50 12 64 0" stroke="#1c1b1a" strokeWidth="6" strokeLinecap="round" />
      {/* leash in the mouth: a loop that swings, and a long strand down past the body */}
      <g className="zm-leash-loop">
        <path d="M344 392c-6 70 2 170 16 236 10 48 40 50 46 4 8-70-10-170-40-240" stroke="#e8402c" strokeWidth="12" strokeLinecap="round" />
      </g>
      <path className="zm-leash" d="M360 392C330 520 300 640 282 760 262 900 250 1040 236 1120 226 1180 180 1176 170 1150 160 1124 186 1100 212 1108 236 1116 236 1150 220 1180 206 1210 196 1236 194 1262" stroke="#e8402c" strokeWidth="13" strokeLinecap="round" />
      <path d="M186 1262h16l-2 14c6 4 6 14 0 18-6 4-14 0-14-6l2-8z" stroke="#1c1b1a" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ balls */
export const Ball = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 60 60" aria-hidden>
    <circle cx="30" cy="30" r="29" fill="#fff500" />
    <path d="M4 22c14 6 38 6 54-2M14 52C26 40 46 32 58 36" fill="none" stroke="#a7a238" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M40 2c-8 14-8 38 2 56" fill="none" stroke="#a7a238" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);
export const BALL_SVG =
  '<svg viewBox="0 0 60 60" width="100%" height="100%"><circle cx="30" cy="30" r="29" fill="#fff500"/><path d="M4 22c14 6 38 6 54-2M14 52C26 40 46 32 58 36M40 2c-8 14-8 38 2 56" fill="none" stroke="#a7a238" stroke-width="1.2" stroke-linecap="round"/></svg>';

/** big cream ball with white seams, like a fuzzy toy ball seen up close */
export const Bubble = ({ className, style, seam = 0 }: { className?: string; style?: CSSProperties; seam?: number }) => (
  <svg className={className} style={style} viewBox="0 0 200 200" aria-hidden>
    <defs>
      <radialGradient id={`zmbg${seam}`} cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#fcfdf7" /><stop offset="1" stopColor="#f1f2e6" />
      </radialGradient>
    </defs>
    <circle cx="100" cy="100" r="99" fill={`url(#zmbg${seam})`} />
    <g transform={`rotate(${seam * 47} 100 100)`} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
      <path d="M18 54c40 26 120 26 166-8" /><path d="M34 178c22-46 84-80 150-66" />
    </g>
  </svg>
);

/* ------------------------------------------------------------------ logo */
export const RunDog = ({ className, color = "#e33529" }: { className?: string; color?: string }) => (
  <svg className={className} viewBox="0 0 96 46" aria-hidden>
    <path fill={color} d="M8 30c6-2 12-6 18-6 10 0 22 2 34 0 6-1 10-6 14-11l-4-6 6 2 4-6 2 7c6 1 10 4 12 8-3 2-8 2-12 1-2 6-6 10-12 12l10 9c-3 2-6 1-8-1l-9-7c-10 3-22 3-32 1l-7 9 9 2c-2 2-7 3-12 1l-6-4c-3 3-7 5-12 5 2-2 4-4 5-7-4 1-8 0-10-2 4 0 7-3 10-7z" />
  </svg>
);

/* ------------------------------------------------------------------ toys (service ring) */
export const ToyBone = () => (
  <svg viewBox="0 0 54 54" width="54" height="54" fill="none" stroke="#e33529" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M16 38L38 16M12 34c-4-1-7 3-5 6 1 2 4 2 5 1-1 1-1 4 1 5 3 2 7-1 6-5M42 20c4 1 7-3 5-6-1-2-4-2-5-1 1-1 1-4-1-5-3-2-7 1-6 5" />
  </svg>
);
export const ToyBall = () => (
  <svg viewBox="0 0 41 41" width="41" height="41" fill="none" stroke="#e33529" strokeWidth="2" aria-hidden>
    <circle cx="20.5" cy="20.5" r="19.5" /><path d="M6 12c8 5 22 6 30 0M8 32c7-6 18-8 26-4" strokeLinecap="round" />
  </svg>
);
export const ToyRope = () => (
  <svg viewBox="0 0 58 52" width="58" height="52" fill="none" stroke="#e33529" strokeWidth="2" strokeLinecap="round" aria-hidden>
    <path d="M6 10c10 2 14 10 22 12s14-6 24-2M6 30c10-2 14 6 22 6s14-8 24-6" /><circle cx="29" cy="28" r="7" />
    <path d="M4 6l-2 6 6 0M4 34l-2-6 6 0M54 16l2 6-6 0M54 36l2 6-6 0M24 44v6M34 44v6" />
  </svg>
);
export const TOYS = [ToyBone, ToyBall, ToyRope];

/* ------------------------------------------------------------------ service slides (flat dogs) */
export function SlideWalk() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden>
      <ellipse cx="200" cy="262" rx="150" ry="12" fill="#e9b9c2" opacity=".5" />
      <path d="M96 170c0-40 40-64 104-64 46 0 74 14 92 34l26-30c6-8 20-12 30-4l10 10-8 18 16 8c-2 14-16 22-30 20l-28 30c-2 30-12 56-30 66l-8-6 14-32c-20 8-56 10-86 4l-24 34-10-6 12-36c-18-10-30-24-34-40l-20 40-10-4 10-46c-10-6-16-16-16-30z" fill="#f4f1ef" />
      <path d="M96 170c-18 2-34-8-40-22 12 6 24 8 36 4" fill="#f4f1ef" />
      <path d="M150 128c30-8 70-8 100 4M140 196c24 10 60 12 94 4M300 120l6 14M330 112c4 4 10 4 14 0" stroke="#9aa6a0" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="336" cy="120" r="3.5" fill="#3b3330" />
      <path d="M352 130c4 0 8-2 10-6" stroke="#3b3330" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M316 150c-10 30-6 70 18 100" stroke="#e33529" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
export function SlideVisit() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden>
      <ellipse cx="200" cy="268" rx="140" ry="10" fill="#d98f9d" opacity=".35" />
      <path d="M150 262c-30 0-46-26-36-60 10-34 24-62 30-92-18-8-26-26-20-44 6-18 24-28 44-28 26 0 44 18 42 44 0 10-4 18-10 24 12 26 30 56 36 92 6 40-12 64-40 64z" fill="#9ea7a8" />
      <path d="M126 50c-14-4-30 4-34 22-4 16 4 34 14 40 4-22 12-44 20-62zM208 50c14-4 28 6 30 22 2 16-6 32-16 38-2-22-6-42-14-60z" fill="#7e8889" />
      <circle cx="152" cy="76" r="4" fill="#2b2624" /><circle cx="186" cy="76" r="4" fill="#2b2624" />
      <path d="M160 96c6 6 14 6 20 0" stroke="#2b2624" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M140 230c10 10 30 12 46 4M128 180c8-6 20-8 30-4" stroke="#c8cfcf" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M240 236h96l-10 30h-76z" fill="#e33529" /><ellipse cx="288" cy="236" rx="48" ry="9" fill="#a02b22" />
      <circle cx="274" cy="232" r="5" fill="#cfae3d" /><circle cx="292" cy="230" r="5" fill="#cfae3d" /><circle cx="306" cy="234" r="4" fill="#cfae3d" />
    </svg>
  );
}
export function SlideNight() {
  return (
    <svg viewBox="0 0 400 300" aria-hidden>
      <ellipse cx="200" cy="214" rx="176" ry="58" fill="#ead9ec" />
      <ellipse cx="200" cy="200" rx="150" ry="42" fill="#d8b3df" />
      <path d="M90 196c0-46 54-76 120-76 60 0 104 26 104 62 0 30-34 44-104 44-74 0-120-6-120-30z" fill="#f3efe9" />
      <path d="M90 196c-6-30 18-56 52-58 26-2 44 14 44 34 0 22-22 34-50 34-24 0-40-4-46-10z" fill="#e7e0d6" />
      <path d="M118 166c6 4 14 4 20 0M146 162c6 4 12 4 18 0" stroke="#3b3330" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M314 186c24 4 34 20 22 30-10 8-36 4-52-2" fill="#f3efe9" />
      <path d="M200 140c30-2 70 6 92 26M180 214c30 6 80 6 110-2" stroke="#cfc6ba" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <text x="250" y="96" fill="#e33529" fontFamily="var(--zm-display)" fontSize="34">z</text>
      <text x="276" y="70" fill="#e33529" fontFamily="var(--zm-display)" fontSize="26">z</text>
      <text x="296" y="50" fill="#e33529" fontFamily="var(--zm-display)" fontSize="18">z</text>
    </svg>
  );
}
export const SLIDES = [SlideWalk, SlideVisit, SlideNight];

/* ------------------------------------------------------------------ how it works scenes */
const skin = "#f1c7a6", ink = "#3b2a22";
export function StepForm() {
  return (
    <svg viewBox="0 0 310 250" aria-hidden>
      <path d="M70 250c0-60 30-96 80-96s80 36 80 96z" fill="#5a8fd8" />
      <path d="M120 250c4-40 14-66 30-80 16 14 26 40 30 80z" fill="#fff" opacity=".9" />
      <circle cx="150" cy="104" r="36" fill={skin} />
      <path d="M112 104c-4-40 22-62 50-58 30 4 42 30 36 58-8-18-30-26-52-24-14 2-26 10-34 24z" fill={ink} />
      <path d="M110 112c-10 20-6 44 6 58 0-20 2-40 6-56z" fill={ink} />
      <rect x="178" y="150" width="62" height="88" rx="8" fill="#2f2f38" transform="rotate(12 209 194)" />
      <rect x="184" y="158" width="50" height="70" rx="4" fill="#cfd8f5" transform="rotate(12 209 194)" />
      <path d="M150 196c20 4 36 0 48-10" stroke={skin} strokeWidth="14" strokeLinecap="round" fill="none" />
      <circle cx="240" cy="64" r="18" fill="none" stroke="#e33529" strokeWidth="2" /><path d="M232 64c4-6 12-6 16 0" stroke="#e33529" strokeWidth="2" fill="none" />
    </svg>
  );
}
export function StepCall() {
  return (
    <svg viewBox="0 0 310 250" aria-hidden>
      <rect x="64" y="40" width="96" height="170" rx="14" fill="#2f2f38" transform="rotate(-8 112 125)" />
      <rect x="72" y="52" width="80" height="146" rx="8" fill="#9fc6f0" transform="rotate(-8 112 125)" />
      <rect x="160" y="50" width="96" height="170" rx="14" fill="#2f2f38" transform="rotate(8 208 135)" />
      <rect x="168" y="62" width="80" height="146" rx="8" fill="#f6c9d4" transform="rotate(8 208 135)" />
      <circle cx="110" cy="110" r="16" fill={skin} /><path d="M92 150c4-20 32-20 36 0z" fill="#e33529" />
      <circle cx="206" cy="122" r="16" fill={skin} /><path d="M188 162c4-20 32-20 36 0z" fill="#5a8fd8" />
      <path d="M96 96c2-14 26-14 28 2-8-6-20-6-28-2z" fill={ink} /><path d="M192 108c2-14 26-14 28 2-8-6-20-6-28-2z" fill="#c98b4d" />
      <path d="M140 30c8-8 22-8 30 0M146 20c6-4 12-4 18 0" stroke="#e33529" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}
export function StepMeet() {
  return (
    <svg viewBox="0 0 310 250" aria-hidden>
      <path d="M60 250c0-58 34-92 90-92s90 34 90 92z" fill="#4c78c9" />
      <circle cx="140" cy="100" r="34" fill={skin} />
      <path d="M104 100c-6-42 26-64 56-56 26 8 34 34 26 56-6-20-26-30-46-26-16 2-30 12-36 26z" fill="#6b3f2a" />
      <path d="M100 104c-14 30-6 64 10 80 2-30 2-56 0-80z" fill="#6b3f2a" />
      <path d="M150 160c30-16 64-10 84 8 20 18 22 46 4 58-30 20-80 12-96-14-10-16-6-40 8-52z" fill="#8a4b24" />
      <path d="M220 150c6-14 22-18 32-8 8 8 4 24-8 28" fill="#8a4b24" />
      <circle cx="226" cy="168" r="3" fill="#1c1b1a" />
      <path d="M110 190c30 10 70 10 100-6" stroke={skin} strokeWidth="14" strokeLinecap="round" fill="none" />
    </svg>
  );
}
export function StepWalk() {
  return (
    <svg viewBox="0 0 310 250" aria-hidden>
      <path d="M70 160c0-30 30-46 80-46 30 0 54 8 70 22l24-26c8-8 20-8 28 0l8 10-8 12 12 8c0 10-12 18-24 16l-22 26c0 26-8 48-24 58l-8-6 10-26c-20 6-48 6-70 2l-20 30-8-6 10-30c-12-6-22-16-26-28l-16 30-8-4 8-36c-10-4-16-12-16-22z" fill="#8a4b24" />
      <path d="M70 160c-14 0-24-8-28-20 8 4 18 6 26 2" fill="#8a4b24" />
      <circle cx="256" cy="122" r="3.5" fill="#1c1b1a" />
      <path d="M244 140c-6 30 0 60 20 96" stroke="#e33529" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M120 140c20-6 48-6 70 2" stroke="#693413" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}
export const STEP_ART = [StepForm, StepCall, StepMeet, StepWalk];

/* ------------------------------------------------------------------ dog from behind (instagram block) */
const TAIL_FUR: S[] = [
  [520, 40, 500, 110, 470, 170, 4], [610, 60, 640, 140, 650, 220, 5], [470, 120, 430, 170, 420, 230, 5],
  [660, 160, 690, 220, 690, 290, 5], [380, 280, 340, 320, 330, 380, 6], [760, 300, 800, 340, 806, 400, 6],
  [300, 390, 260, 420, 240, 460, 6], [860, 380, 900, 410, 920, 450, 6], [600, 260, 596, 300, 604, 340, 3],
  [200, 440, 170, 460, 150, 490, 5], [960, 430, 990, 450, 1010, 480, 5], [440, 400, 430, 430, 440, 460, 4],
  [740, 410, 754, 436, 746, 466, 4], [100, 470, 80, 480, 60, 500, 4], [1080, 460, 1100, 470, 1120, 490, 4],
];
export function DogBehind({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 560" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <path d="M0 560V500c120-30 240-60 330-120 60-40 110-90 160-170 30-60 50-140 60-190 14 40 40 110 70 170 40 80 80 130 140 170 100 60 280 100 440 130v70z" fill="#f3f0ef" />
      <Strokes list={TAIL_FUR} fill="#7a5640" />
    </svg>
  );
}

/* ------------------------------------------------------------------ icons */
export const ArrowDown = ({ className, color = "currentColor" }: { className?: string; color?: string }) => (
  <svg className={className} viewBox="0 0 16 22" width="16" height="22" fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" aria-hidden>
    <path d="M8 1v20M2 14c3 0 6 3 6 7M14 14c-3 0-6 3-6 7" />
  </svg>
);
export const Insta = ({ c = "#e33529", bg = "#f3f3e9" }: { c?: string; bg?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden><circle cx="20" cy="20" r="20" fill={c} /><rect x="12" y="12" width="16" height="16" rx="4.5" fill="none" stroke={bg} strokeWidth="2" /><circle cx="20" cy="20" r="3.8" fill="none" stroke={bg} strokeWidth="2" /><circle cx="25" cy="15" r="1.1" fill={bg} /></svg>
);
export const Tiktok = ({ c = "#e33529", bg = "#f3f3e9" }: { c?: string; bg?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden><circle cx="20" cy="20" r="20" fill={c} /><rect x="12" y="12" width="16" height="16" rx="4.5" fill="none" stroke={bg} strokeWidth="2" /><path d="M21 15v8.2a2.4 2.4 0 11-2.4-2.4M21 15c.4 1.6 1.6 2.6 3.2 2.8" fill="none" stroke={bg} strokeWidth="1.8" strokeLinecap="round" /></svg>
);
export const Chat = ({ c = "#e33529", bg = "#f3f3e9" }: { c?: string; bg?: string }) => (
  <svg viewBox="0 0 40 40" aria-hidden><circle cx="20" cy="20" r="20" fill={c} /><path d="M12.5 27.5l1.2-4a8 8 0 113 3z" fill="none" stroke={bg} strokeWidth="2" strokeLinejoin="round" /><path d="M17 17.5c.4 2.4 2.6 4.6 5 5l1.3-1.3 2 1-.6 1.6c-4.4.2-9-4.4-8.8-8.8l1.6-.6 1 2z" fill={bg} /></svg>
);
export const Bone = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 60 26" aria-hidden><path d="M12 4c-6-4-12 0-11 5 1 3 4 4 4 4s-3 1-4 4c-1 5 5 9 11 5l2-3h32l2 3c6 4 12 0 11-5-1-3-4-4-4-4s3-1 4-4c1-5-5-9-11-5l-2 3H14z" fill="#f6f6ed" /></svg>
);
export const CurveText = ({ text, id, color, className, bend = 14 }: { text: string; id: string; color: string; className?: string; bend?: number }) => (
  <svg className={className} viewBox="0 0 300 60" aria-hidden>
    <path id={id} d={`M10 ${30 + bend}Q150 ${30 - bend * 1.4} 290 ${30 + bend}`} fill="none" />
    <text fill={color} fontFamily="var(--zm-display)" fontSize="30" letterSpacing="-0.4"><textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{text}</textPath></text>
  </svg>
);
