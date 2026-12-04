/* Original flat illustrations for the Nook 24 replica, all drawn here as inline SVG.
   The street scene is split into four registered layers (same 1280x1200 viewBox) so the hero can
   drift them apart on scroll. Nothing here is traced from the reference. */

import type { ReactNode } from "react";

const C = {
  orange: "#ff5f00", orange2: "#e84f00", orange3: "#ff7a1f", mustard: "#f6c97d", brown: "#462617",
  green: "#0d6b45", green2: "#2f8a3a", sky: "#bfe2e8", wall: "#e8944b", wallD: "#d9813a", stone: "#f2d6a6", stoneD: "#dfb97f",
  yellow: "#ffb000", brick: "#ffbc2a", brickL: "#e89a12", tile: "#ff6a1a", tileD: "#d9470c", grey: "#c9c9c9", greyD: "#a3a3a3", greyL: "#e3e3e3", glass: "#b7cffd",
};

function Svg({ children, className, vb = "0 0 1280 1200", par = "xMidYMax slice" }: { children: ReactNode; className?: string; vb?: string; par?: string }) {
  return <svg className={className} viewBox={vb} preserveAspectRatio={par} aria-hidden="true" focusable="false">{children}</svg>;
}

/* ---------------- logo ---------------- */
export function Logo({ className, light = true }: { className?: string; light?: boolean }) {
  const f = light ? "#fff" : C.brown;
  return (
    <svg className={className} viewBox="0 0 132 40" aria-label="Nook 24" role="img">
      <path d="M6 13 L14 4 H118 L126 13 Z" fill={light ? "rgba(255,255,255,.25)" : C.orange} />
      <path d="M6 13 H126" stroke={f} strokeWidth="2.4" strokeLinecap="round" />
      <text x="10" y="35" fill={f} fontFamily="var(--nk-display)" fontWeight="900" fontSize="25" letterSpacing="-1">nook</text>
      <circle cx="77" cy="27" r="2.6" fill={light ? C.mustard : C.orange} />
      <text x="83" y="35" fill={f} fontFamily="var(--nk-display)" fontWeight="900" fontSize="25" letterSpacing="-1">24</text>
    </svg>
  );
}

/* ---------------- street scene ---------------- */
const tilesPattern = (id: string) => (
  <pattern id={id} width="30" height="36" patternUnits="userSpaceOnUse">
    <rect width="30" height="36" fill={C.tile} />
    <rect x="1" y="-6" width="24" height="40" rx="12" fill="#ff7d33" />
    <rect x="18" y="0" width="5" height="36" rx="2.5" fill={C.tileD} opacity=".55" />
    <rect x="0" y="32" width="30" height="4" fill={C.tileD} opacity=".6" />
  </pattern>
);

export function SceneSky() {
  return (
    <Svg className="lyr lyr-sky">
      <rect width="1280" height="1200" fill={C.sky} />
      <g fill="#fff">
        <path d="M985 470 q10 -40 52 -36 q20 -34 60 -16 q40 -10 52 26 q30 4 26 26 H985 z" />
        <path d="M60 520 q8 -24 34 -22 q14 -22 40 -10 q26 -6 34 18 H60 z" opacity=".85" />
        <path d="M520 360 q8 -22 32 -20 q14 -20 38 -8 q24 -4 30 18 H520 z" opacity=".8" />
      </g>
      <path d="M1170 560 q20 -60 80 -64 q60 4 70 64 z" fill={C.green} />
      <path d="M1215 540 q8 -22 30 -24" stroke="#1f8a55" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-40 600 q30 -70 90 -60 q40 20 30 60 z" fill={C.green2} />
    </Svg>
  );
}

export function SceneHouses() {
  return (
    <Svg className="lyr lyr-houses">
      <defs>{tilesPattern("nk-tiles-a")}
        <pattern id="nk-brick" width="40" height="22" patternUnits="userSpaceOnUse">
          <rect width="40" height="22" fill={C.brick} />
          <path d="M0 10.5 H40 M0 21.5 H40 M20 0 V10.5 M0 11 V21.5 M40 11 V21.5" stroke={C.brickL} strokeWidth="2" />
        </pattern>
      </defs>
      {/* left house */}
      <rect x="-30" y="560" width="325" height="120" fill="url(#nk-tiles-a)" />
      <rect x="-30" y="672" width="325" height="12" fill={C.tileD} />
      <rect x="-30" y="684" width="325" height="420" fill={C.yellow} />
      <rect x="-30" y="684" width="325" height="16" fill={C.stone} />
      <rect x="28" y="748" width="166" height="352" fill={C.stone} />
      <rect x="28" y="748" width="166" height="10" fill={C.stoneD} />
      <rect x="86" y="756" width="50" height="18" rx="6" fill={C.green} />
      <rect x="50" y="782" width="122" height="318" fill={C.green} />
      <g fill={C.glass}>
        <rect x="64" y="800" width="40" height="70" /><rect x="118" y="800" width="40" height="70" />
        <rect x="64" y="886" width="40" height="70" /><rect x="118" y="886" width="40" height="70" />
      </g>
      <g fill="#dbe7ff"><path d="M64 846 q14 -14 30 -6 q8 -8 10 -4 V870 H64z" /><path d="M118 930 q14 -12 28 -4 q8 -6 12 0 V956 H118z" /></g>
      <rect x="108" y="790" width="6" height="310" fill="#0a5537" />
      {/* cup on the step */}
      <g transform="translate(118 965)">
        <path d="M0 0 H58 L52 72 H6 Z" fill={C.orange} />
        <rect x="-2" y="-5" width="62" height="8" rx="3" fill="#d8d8d8" />
        <text x="29" y="28" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="17">nook</text>
        <path d="M10 60 h6 v-10 h5 v6 h6 v-14 h5 v18 h5 v-8 h6 v8 h5" stroke="#fff" strokeWidth="1.6" fill="none" />
      </g>
      {/* right house */}
      <rect x="990" y="548" width="320" height="76" fill="url(#nk-tiles-a)" />
      <rect x="990" y="620" width="320" height="22" fill={C.stone} />
      <rect x="990" y="642" width="320" height="462" fill="url(#nk-brick)" />
      <rect x="990" y="642" width="48" height="462" fill={C.stone} />
      <rect x="1136" y="742" width="140" height="272" fill={C.stone} />
      <rect x="1154" y="768" width="106" height="236" fill="#fff" />
      <rect x="1160" y="774" width="94" height="128" fill={C.glass} stroke={C.green} strokeWidth="7" />
      <path d="M1207 774 V902 M1160 812 H1254" stroke={C.green} strokeWidth="6" />
      <path d="M1170 880 q6 -26 20 -22 q6 -20 18 -10" stroke="#fff" strokeWidth="5" fill="none" opacity=".7" />
      <rect x="1160" y="918" width="94" height="80" fill="#fff" stroke={C.green} strokeWidth="5" />
      <g stroke={C.green} strokeWidth="3" fill="none">
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={1174 + i * 22} cy="958" rx="9" ry="28" />)}
      </g>
      <rect x="1150" y="896" width="114" height="26" rx="4" fill={C.orange} />
      <g fill={C.green2}><circle cx="1166" cy="892" r="12" /><circle cx="1188" cy="886" r="14" /><circle cx="1228" cy="888" r="13" /><circle cx="1250" cy="893" r="10" /></g>
      <g fill="#ffd23a"><circle cx="1180" cy="880" r="5" /><circle cx="1232" cy="876" r="6" /><circle cx="1210" cy="884" r="5" /></g>
    </Svg>
  );
}

export function SceneShop() {
  const quoins = Array.from({ length: 24 }, (_, i) => i);
  return (
    <Svg className="lyr lyr-shop">
      <rect x="292" y="-20" width="700" height="1124" fill={C.wall} />
      <g>
        {quoins.map((i) => {
          const y = -10 + i * 47, w = i % 2 ? 46 : 58;
          return (
            <g key={i}>
              <rect x="292" y={y} width={w} height="43" rx="3" fill={C.stone} />
              <rect x="292" y={y + 37} width={w} height="6" rx="2" fill={C.stoneD} />
              <rect x={992 - w} y={y} width={w} height="43" rx="3" fill={C.stone} />
              <rect x={992 - w} y={y + 37} width={w} height="6" rx="2" fill={C.stoneD} />
            </g>
          );
        })}
      </g>
      {/* awning shadow on the wall */}
      <path d="M842 690 L896 784 L960 870 V1010 H880 V784 Z" fill="#000" opacity=".1" />
      {/* shopfront */}
      <rect x="438" y="676" width="408" height="430" fill="#545454" />
      <rect x="452" y="690" width="380" height="416" fill="#6a6a6a" />
      <rect x="462" y="776" width="360" height="330" fill={C.orange} />
      <rect x="462" y="776" width="360" height="40" fill="#5a5a5a" />
      <g fill="#3e3e3e">
        <rect x="476" y="782" width="44" height="28" /><rect x="530" y="782" width="44" height="28" /><rect x="700" y="782" width="44" height="28" /><rect x="756" y="782" width="52" height="28" />
      </g>
      {/* vending wall */}
      <rect x="612" y="820" width="84" height="136" fill="#3a2418" />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x="616" y={846 + r * 28} width="76" height="3" fill="#8a6a50" />
          {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={620 + k * 14} y={830 + r * 28} width="9" height="15" rx="1.5" fill={["#ff3b3b", "#ffd23a", "#ffffff", "#3fa9ff", "#ff9f1c"][(k + r) % 5]} />)}
        </g>
      ))}
      <rect x="722" y="826" width="62" height="62" fill="#3e3e3e" />
      <g fill="#7b7b7b">{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((k) => <rect key={`${r}${k}`} x={728 + k * 14} y={832 + r * 14} width="9" height="9" />))}</g>
      <rect x="730" y="910" width="46" height="18" fill="#3a2418" />
      <rect x="630" y="980" width="48" height="60" fill="#e05400" />
      <path d="M560 1106 V830 M700 1106 V830" stroke="#d65000" strokeWidth="4" />
      <text x="476" y="968" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="118" letterSpacing="-6">24</text>
      <rect x="476" y="978" width="62" height="20" fill="#fff" />
      <text x="507" y="994" textAnchor="middle" fill={C.orange} fontFamily="var(--nk-display)" fontWeight="800" fontSize="16">OPEN</text>
      <text x="476" y="1020" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="22" letterSpacing="1">HOURS</text>
      {/* awning */}
      <path d="M440 676 H844 L896 776 H388 Z" fill={C.orange} />
      <path d="M440 676 H844 L850 688 H434 Z" fill={C.orange2} />
      <path d="M520 676 L490 776 M600 676 L590 776 M684 676 L690 776 M764 676 L792 776" stroke={C.orange3} strokeWidth="14" opacity=".55" />
      <rect x="386" y="774" width="512" height="6" rx="3" fill="#fff" />
      <rect x="390" y="780" width="504" height="58" fill={C.orange2} />
      <g transform="translate(578 786) scale(1.0)">
        <text x="64" y="34" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="38" letterSpacing="-1.5">nook 24</text>
        <text x="64" y="47" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="700" fontSize="9" letterSpacing="2">SNACKS · GROCERY</text>
      </g>
      {/* bicycle */}
      <g transform="translate(872 930)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="62" cy="122" r="56" stroke="#5b5b5b" strokeWidth="5" />
        <circle cx="232" cy="122" r="56" stroke="#5b5b5b" strokeWidth="5" />
        <circle cx="62" cy="122" r="44" stroke="#8d8d8d" strokeWidth="1.5" />
        <circle cx="232" cy="122" r="44" stroke="#8d8d8d" strokeWidth="1.5" />
        <path d="M62 122 L118 40 L200 40 L232 122 M118 40 L148 122 L200 40 M148 122 L62 122" stroke={C.orange} strokeWidth="7" />
        <path d="M112 30 L124 30 M200 40 L192 8 L176 4" stroke={C.orange} strokeWidth="7" />
        <path d="M100 26 Q118 18 136 26" stroke={C.green} strokeWidth="9" />
        <path d="M182 4 h-14" stroke="#2c2c2c" strokeWidth="6" />
        <circle cx="148" cy="122" r="10" stroke="#5b5b5b" strokeWidth="4" />
        <path d="M200 40 q34 -2 46 14" stroke={C.green} strokeWidth="9" />
        <rect x="194" y="46" width="62" height="10" rx="4" fill={C.green} stroke="none" />
      </g>
      <circle cx="1040" cy="1044" r="16" fill={C.green} />
    </Svg>
  );
}

export function SceneRail() {
  const n = 22;
  return (
    <Svg className="lyr lyr-rail">
      <defs>
        <linearGradient id="nk-bal" x1="0" x2="1">
          <stop offset="0" stopColor="#d9d9d9" /><stop offset=".55" stopColor="#c6c6c6" /><stop offset=".56" stopColor="#adadad" /><stop offset="1" stopColor="#bdbdbd" />
        </linearGradient>
        <pattern id="nk-pave" width="160" height="96" patternUnits="userSpaceOnUse">
          <rect width="160" height="96" fill="#c3c3c3" />
          <path d="M0 96 L80 0 M80 96 L160 0" stroke="#b1b1b1" strokeWidth="2" />
          <path d="M0 48 H160" stroke="#b6b6b6" strokeWidth="1.5" />
        </pattern>
      </defs>
      <rect x="-20" y="1104" width="1320" height="110" fill="url(#nk-pave)" />
      <g>
        {Array.from({ length: n }, (_, i) => {
          const x = -14 + i * 62;
          return (
            <path key={i} transform={`translate(${x} 1046)`} fill="url(#nk-bal)"
              d="M8 0 H44 V6 H40 C40 12 30 14 30 20 C42 24 46 36 42 44 C38 52 32 54 34 58 H38 V62 H14 V58 H18 C20 54 14 52 10 44 C6 36 10 24 22 20 C22 14 12 12 12 6 H8 Z" />
          );
        })}
      </g>
      <rect x="-20" y="1022" width="1320" height="26" fill="#cfcfcf" />
      <rect x="-20" y="1022" width="1320" height="7" fill="#e6e6e6" />
      <rect x="-20" y="1044" width="1320" height="5" fill="#9f9f9f" />
      <rect x="-20" y="1106" width="1320" height="12" fill="#bababa" />
      <rect x="-20" y="1106" width="1320" height="3" fill="#dadada" />
      <path d="M220 1104 l40 -40" stroke="#9a9a9a" strokeWidth="2" opacity=".5" />
      <g fill={C.green2}><path d="M258 1102 q-6 -18 4 -26 q2 14 -2 26z" /><path d="M262 1102 q6 -16 14 -18 q-4 12 -12 18z" /></g>
    </Svg>
  );
}

export function Leaf({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 14" aria-hidden="true"><path d="M1 7 Q8 -1 23 4 Q16 14 1 7 Z" fill="#b5651d" /><path d="M2 7 Q12 5 22 4" stroke="#7a3f10" strokeWidth="1" fill="none" /></svg>;
}

/* ---------------- products ---------------- */
export function Cup({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 200" aria-hidden="true">
      <defs>
        <linearGradient id="nk-cupg" x1="0" x2="1"><stop offset="0" stopColor="#ff6d12" /><stop offset=".6" stopColor="#ff5f00" /><stop offset="1" stopColor="#e24f00" /></linearGradient>
      </defs>
      <path d="M10 14 H210 L190 196 H30 Z" fill="url(#nk-cupg)" />
      <rect x="4" y="4" width="212" height="16" rx="5" fill="#d9d9d9" />
      <rect x="4" y="4" width="212" height="5" rx="2.5" fill="#f2f2f2" />
      <text x="110" y="82" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="64" letterSpacing="-3">nook</text>
      <text x="110" y="106" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="15" letterSpacing="1">SNACKS / DRINKS</text>
      <g stroke="#fff" strokeWidth="2.2" fill="none" strokeLinejoin="round">
        <path d="M36 176 v-26 h12 v-10 h8 v10 h10 v26 M66 176 v-38 l10 -10 l10 10 v38 M86 176 v-20 h16 v20 M102 176 v-32 h8 v-8 h4 v8 h8 v32 M122 176 v-18 h14 v18 M136 176 v-28 l8 -6 l8 6 v28 M152 176 v-16 h14 v16 M166 176 v-24 h10 v24" />
        <path d="M30 176 H190" />
        <path d="M150 128 q10 -10 20 0 q-10 6 -20 0z" />
      </g>
    </svg>
  );
}

export function Sandwich({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="34" rx="44" ry="24" fill="#e9a24a" /><ellipse cx="60" cy="28" rx="40" ry="17" fill="#f3b964" />
      <g fill="#fff6d6"><circle cx="46" cy="22" r="2" /><circle cx="60" cy="18" r="2" /><circle cx="72" cy="24" r="2" /></g>
      <path d="M14 48 q12 -8 23 0 q12 -8 23 0 q12 -8 23 0 q12 -8 23 0 v8 H14z" fill="#45b649" />
      <rect x="14" y="56" width="92" height="12" rx="5" fill="#e0412d" />
      <rect x="16" y="68" width="88" height="10" rx="4" fill="#ffd04a" />
      <rect x="14" y="78" width="92" height="12" rx="5" fill="#7a3b1c" />
      <path d="M16 90 H104 q0 18 -44 18 q-44 0 -44 -18z" fill="#e9a24a" />
    </svg>
  );
}
export function Can({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 130" aria-hidden="true">
      <rect x="8" y="10" width="64" height="112" rx="10" fill="#2f7de1" /><rect x="12" y="4" width="56" height="10" rx="4" fill="#cfcfcf" />
      <rect x="12" y="116" width="56" height="10" rx="4" fill="#bdbdbd" />
      <path d="M8 60 q32 -16 64 0 v24 q-32 -16 -64 0z" fill="#fff" />
      <rect x="18" y="16" width="8" height="96" rx="4" fill="#fff" opacity=".25" />
    </svg>
  );
}
export function Chips({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 110 140" aria-hidden="true">
      <path d="M10 10 q45 10 90 0 l-6 120 q-39 10 -78 0z" fill="#ffcc1a" />
      <path d="M10 10 q45 10 90 0 v10 q-45 10 -90 0z M16 130 q39 10 78 0 v-8 q-39 10 -78 0z" fill="#e2a800" />
      <ellipse cx="55" cy="74" rx="30" ry="22" fill="#ff5f00" />
      <text x="55" y="80" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="18">CRISP</text>
    </svg>
  );
}
export function Bottle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 70 150" aria-hidden="true">
      <rect x="25" y="2" width="20" height="14" rx="3" fill="#2a7de1" />
      <path d="M24 16 h22 q0 14 12 22 v100 q0 10 -10 10 h-26 q-10 0 -10 -10 v-100 q12 -8 12 -22z" fill="#cfe9ff" opacity=".95" />
      <rect x="12" y="66" width="46" height="40" fill="#ff5f00" />
      <text x="35" y="91" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="13">AQUA</text>
      <rect x="18" y="40" width="6" height="94" rx="3" fill="#fff" opacity=".6" />
    </svg>
  );
}
export function Donut({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 90" aria-hidden="true">
      <ellipse cx="60" cy="52" rx="54" ry="34" fill="#d68b3e" />
      <path d="M8 46 q4 -30 52 -32 q48 2 52 32 q-6 8 -12 2 q-6 10 -14 2 q-10 10 -18 2 q-8 8 -16 0 q-10 8 -16 0 q-10 8 -16 0 q-6 6 -12 -6z" fill="#ff7eb3" />
      <ellipse cx="60" cy="44" rx="16" ry="8" fill="#a85f22" />
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round"><path d="M30 34 l6 -3" /><path d="M84 30 l5 4" /><path d="M48 24 l5 2" /><path d="M76 52 l6 -2" /><path d="M36 54 l4 3" /></g>
    </svg>
  );
}
export function Chip({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 120" aria-hidden="true">
      <path d="M12 70 Q20 20 80 14 Q140 12 150 56 Q148 96 90 108 Q30 112 12 70 Z" fill="#f4b443" />
      <path d="M30 66 Q40 36 80 32 Q122 30 130 58" stroke="#ffd47a" strokeWidth="10" fill="none" strokeLinecap="round" opacity=".8" />
      <g fill="#c98315"><circle cx="60" cy="70" r="4" /><circle cx="96" cy="80" r="3" /><circle cx="110" cy="54" r="3" /></g>
    </svg>
  );
}
export function Bill({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 110" aria-hidden="true">
      <rect x="2" y="2" width="216" height="106" rx="8" fill="#7cc576" />
      <rect x="12" y="12" width="196" height="86" rx="4" fill="none" stroke="#4e9a48" strokeWidth="3" />
      <circle cx="110" cy="55" r="30" fill="#a7dca0" stroke="#4e9a48" strokeWidth="3" />
      <text x="110" y="66" textAnchor="middle" fill="#2f6e2a" fontFamily="var(--nk-display)" fontWeight="900" fontSize="30">N</text>
      <text x="22" y="40" fill="#2f6e2a" fontFamily="var(--nk-display)" fontWeight="900" fontSize="22">100</text>
      <text x="198" y="92" textAnchor="end" fill="#2f6e2a" fontFamily="var(--nk-display)" fontWeight="900" fontSize="22">100</text>
    </svg>
  );
}
export function Coin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#e9b52e" /><circle cx="40" cy="40" r="28" fill="#ffd34d" stroke="#d09a1c" strokeWidth="3" />
      <text x="40" y="51" textAnchor="middle" fill="#b67f0c" fontFamily="var(--nk-display)" fontWeight="900" fontSize="30">2</text>
    </svg>
  );
}

/* ---------------- step stages ---------------- */
export function MapIllo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 520 470" aria-hidden="true">
      <path d="M40 120 Q70 60 150 70 L190 30 Q260 10 300 50 Q360 30 400 80 Q470 90 470 170 Q500 240 450 300 Q470 380 400 420 Q330 470 260 430 Q180 460 130 410 Q60 400 60 330 Q10 270 40 210 Q20 160 40 120 Z" fill="#ffa24d" />
      <path d="M60 330 Q90 320 120 350 Q150 390 210 390 Q240 400 250 440 Q190 460 130 410 Q70 400 60 330Z" fill={C.green2} />
      <g fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 160 H120 Q140 160 140 180 V330" />
        <path d="M120 120 V90 Q120 70 140 70 H300 V30" />
        <path d="M140 200 H420 V150" />
        <path d="M300 200 V320 H200" />
        <path d="M300 260 H430 V380" />
        <path d="M230 200 V110 H380" />
      </g>
      <g fill="#ffd9b3">
        <rect x="160" y="100" width="44" height="22" rx="3" /><rect x="250" y="120" width="34" height="18" rx="3" /><rect x="330" y="140" width="40" height="22" rx="3" />
        <rect x="170" y="230" width="34" height="40" rx="3" /><rect x="330" y="220" width="56" height="22" rx="3" /><rect x="170" y="290" width="44" height="18" rx="3" />
        <rect x="360" y="300" width="40" height="20" rx="3" /><rect x="330" y="340" width="30" height="40" rx="3" /><rect x="420" y="230" width="22" height="16" rx="3" />
      </g>
      <rect className="mp-site" x="226" y="226" width="58" height="52" fill={C.orange} />
      <text className="mp-site" x="255" y="257" textAnchor="middle" fill="#fff" fontFamily="var(--nk-body)" fontSize="9">min 30 m²</text>
      {[[90, 90], [250, 60], [420, 120], [100, 300], [470, 260], [200, 420]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}><rect x="-2" y="0" width="4" height="16" fill="#7a4a1d" /><circle cx="0" cy="-4" r="11" fill={C.green2} /><circle cx="-5" cy="-8" r="5" fill="#59b043" /></g>
      ))}
      <g className="mp-pin" transform="translate(290 196)">
        <path d="M0 40 C-8 26 -24 18 -24 0 a24 24 0 0 1 48 0 C24 18 8 26 0 40Z" fill={C.orange} />
        <circle cx="0" cy="0" r="12" fill="#fff" />
      </g>
    </svg>
  );
}

export function StoreIllo({ className, kiosk = false }: { className?: string; kiosk?: boolean }) {
  // pieces carry sb-1..sb-4 classes; a parent [data-build="n"] hides the ones above n (see CSS)
  return (
    <svg className={className} viewBox="0 0 520 330" aria-hidden="true">
      <defs>{tilesPattern("nk-tiles-b")}</defs>
      <rect x="0" y="318" width="520" height="12" fill="#cfa36a" opacity=".5" />
      {!kiosk && <rect x="8" y="22" width="504" height="58" fill="url(#nk-tiles-b)" className="sb sb-3" />}
      {!kiosk && <rect x="0" y="76" width="520" height="10" rx="3" fill={C.tileD} className="sb sb-3" />}
      {kiosk && <rect x="30" y="60" width="460" height="26" rx="8" fill={C.orange2} className="sb sb-3" />}
      <rect x={kiosk ? 40 : 20} y="86" width={kiosk ? 440 : 480} height="232" fill={kiosk ? C.orange : "#ffad4a"} />
      {!kiosk && <rect x="20" y="86" width="480" height="232" fill="none" stroke="#9a8c7a" strokeWidth="10" opacity=".5" />}
      <rect x="60" y="120" width="290" height="198" fill="#5c5c5c" />
      <g className="sb sb-1">
        <rect x="70" y="150" width="270" height="168" fill={C.orange} />
        <rect x="80" y="160" width="60" height="44" fill="#3e3e3e" />
        <g fill="#8a8a8a">{[0, 1, 2].map((r) => [0, 1, 2, 3].map((k) => <rect key={`${r}${k}`} x={86 + k * 13} y={166 + r * 13} width="8" height="8" />))}</g>
        {[0, 1].map((m) => (
          <g key={m}>
            <rect x={160 + m * 56} y="160" width="44" height="100" fill="#3a2418" />
            {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={164 + m * 56 + k * 13} y={166 + r * 18} width="9" height="12" rx="1" fill={["#ff3b3b", "#ffd23a", "#fff", "#3fa9ff"][(k + r + m) % 4]} />))}
          </g>
        ))}
        <rect x="280" y="160" width="46" height="150" fill="#e65300" />
        <rect x="292" y="178" width="22" height="16" fill="#3e3e3e" />
        <rect x="80" y="220" width="60" height="70" rx="6" fill="#ffb84d" />
        <path d="M86 260 q24 -30 48 0z" fill="#e0412d" />
        <text x="110" y="148" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="9">HOT FOOD</text>
        <text x="182" y="148" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="9">SNACKS</text>
        <text x="238" y="148" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="9">DRINKS</text>
        <text x="302" y="148" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="9">COFFEE</text>
      </g>
      <g className="sb sb-2">
        <rect x="380" y="140" width="96" height="110" fill={C.stone} />
        <rect x="392" y="152" width="72" height="86" fill={C.glass} stroke={C.green} strokeWidth="5" />
        <path d="M428 152 V238 M392 190 H464" stroke={C.green} strokeWidth="4" />
        <rect x="386" y="240" width="84" height="14" rx="3" fill={C.orange} />
        <g fill={C.green2}><circle cx="400" cy="238" r="7" /><circle cx="420" cy="236" r="8" /><circle cx="444" cy="237" r="7" /><circle cx="460" cy="239" r="6" /></g>
      </g>
      <g className="sb sb-4">
        <rect x="140" y="92" width="140" height="26" rx="4" fill={C.orange2} />
        <text x="210" y="111" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="18" letterSpacing="-.5">nook 24</text>
      </g>
      {(
        <g className="sb-scaf" stroke="#b9b9b9" strokeWidth="4" fill="none">
          <path d="M60 120 L350 318 M350 120 L60 318" opacity=".5" />
          <path d="M40 60 V318 M500 60 V318 M40 120 H500 M40 200 H500" />
        </g>
      )}
    </svg>
  );
}

/* ---------------- support media ---------------- */
export function Phone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 300" aria-hidden="true">
      <rect x="4" y="4" width="192" height="292" rx="30" fill="#d9c08f" />
      <rect x="10" y="10" width="180" height="280" rx="25" fill="#111" />
      <rect x="16" y="16" width="168" height="268" rx="20" fill="#fff" />
      <rect x="72" y="26" width="56" height="16" rx="8" fill="#111" />
      <text x="30" y="40" fontFamily="var(--nk-body)" fontSize="11" fill="#111">9:41</text>
      <text x="100" y="86" textAnchor="middle" fontFamily="var(--nk-body)" fontSize="17" fill="#111">Nook support</text>
      <circle cx="100" cy="150" r="34" fill={C.orange} />
      <path d="M86 140 q14 -18 28 0 v12 q-14 10 -28 0z" fill="#fff" />
      <rect x="40" y="210" width="120" height="36" rx="18" fill="#2fbf62" />
      <text x="100" y="233" textAnchor="middle" fontFamily="var(--nk-body)" fontSize="13" fill="#fff">Call now</text>
    </svg>
  );
}
export function Headset({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M20 66 a40 40 0 0 1 80 0" stroke="#f4f4f4" strokeWidth="10" fill="none" strokeLinecap="round" />
      <rect x="10" y="60" width="24" height="40" rx="10" fill="#fff" /><rect x="86" y="60" width="24" height="40" rx="10" fill="#fff" />
      <rect x="16" y="66" width="12" height="28" rx="6" fill="#ddd" /><rect x="92" y="66" width="12" height="28" rx="6" fill="#ddd" />
      <path d="M22 98 q6 16 34 16" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" /><circle cx="58" cy="114" r="5" fill={C.orange} />
    </svg>
  );
}
export function Badge({ className, tone = 0 }: { className?: string; tone?: number }) {
  const shirts = [C.orange, "#ff7a1f"], skins = ["#c98a5c", "#f0c39a"];
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true">
      <rect width="160" height="160" rx="14" fill={tone ? "#ffe2c4" : "#bfe2e8"} />
      <path d="M20 160 q0 -50 60 -50 q60 0 60 50z" fill={shirts[tone]} />
      <circle cx="80" cy="74" r="30" fill={skins[tone]} />
      <path d="M48 66 q2 -30 32 -30 q30 0 32 30 q-4 -10 -32 -10 q-28 0 -32 10z" fill={C.orange} />
      <rect x="44" y="60" width="72" height="8" rx="4" fill={C.orange2} />
      <path d="M68 86 q12 10 24 0" stroke="#5a2e12" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="70" cy="76" r="3" fill="#3a2418" /><circle cx="90" cy="76" r="3" fill="#3a2418" />
      <text x="80" y="146" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="13">nook</text>
    </svg>
  );
}
export function Post({ className, kind = 0 }: { className?: string; kind?: number }) {
  return (
    <svg className={className} viewBox="0 0 170 190" aria-hidden="true">
      <rect width="170" height="190" rx="10" fill="#fff" />
      <circle cx="18" cy="16" r="8" fill={C.orange} /><rect x="32" y="12" width="40" height="8" rx="4" fill="#ddd" />
      <rect x="8" y="30" width="154" height="150" rx="6" fill={kind ? "#ff7a1f" : C.orange} />
      {kind ? (
        <>
          <circle cx="85" cy="104" r="40" fill="#ffd34d" /><text x="85" y="122" textAnchor="middle" fill={C.orange2} fontFamily="var(--nk-display)" fontWeight="900" fontSize="52">5</text>
          <text x="85" y="56" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="16">YEARS OPEN!</text>
        </>
      ) : (
        <>
          <text x="85" y="58" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="17">NEW OPENING</text>
          <rect x="40" y="70" width="90" height="74" rx="45" fill="#5c5c5c" /><rect x="52" y="90" width="66" height="54" fill="#ffb84d" />
          <text x="26" y="170" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="22">24</text>
        </>
      )}
    </svg>
  );
}

/* ---------------- footer night scene ---------------- */
export function NightScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1280 620" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="nk-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6c9" stopOpacity=".7" /><stop offset="1" stopColor="#fff6c9" stopOpacity="0" /></linearGradient>
        <radialGradient id="nk-glow"><stop offset="0" stopColor="#ffe9a8" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
        <pattern id="nk-wave" width="120" height="40" patternUnits="userSpaceOnUse">
          <rect width="120" height="40" fill="#e9e5dc" />
          <path d="M0 20 q15 -18 30 0 t30 0 t30 0 t30 0 v20 h-120z" fill="#24211f" />
        </pattern>
      </defs>
      <g fill="#fff" opacity=".85"><path d="M220 210 q8 -16 26 -12 q10 -14 26 -4 q18 0 20 16z" /><path d="M960 160 q6 -12 20 -10 q8 -10 20 -2 q14 0 14 12z" /></g>
      <path d="M0 420 H1280 V470 H0z" fill="#2aa6c9" />
      <path d="M0 420 H1280 V430 H0z" fill="#7fd3e6" />
      <path d="M1150 420 q10 -70 40 -80 q20 30 30 80z M1210 420 q14 -50 40 -60 q14 30 30 60z" fill="#a8452c" />
      <rect x="0" y="470" width="1280" height="150" fill="url(#nk-wave)" />
      <rect x="0" y="466" width="1280" height="10" fill="#bdb6a6" />
      {/* palm */}
      <g transform="translate(250 180)">
        <path d="M30 300 Q40 160 20 40" stroke="#5b3a24" strokeWidth="18" fill="none" strokeLinecap="round" />
        <g fill="#1d5a3a">
          <path d="M20 40 Q-60 0 -130 40 Q-60 10 20 50z" /><path d="M20 40 Q90 -30 170 10 Q90 -10 20 52z" />
          <path d="M20 40 Q-30 -60 -90 -70 Q-30 -40 18 46z" /><path d="M20 40 Q60 -70 120 -60 Q60 -40 24 46z" />
          <path d="M20 40 Q-80 40 -110 110 Q-60 50 18 50z" /><path d="M20 40 Q110 50 140 120 Q80 60 22 50z" />
        </g>
      </g>
      {/* kiosk */}
      <g transform="translate(420 250)">
        <rect x="70" y="0" width="300" height="56" rx="8" fill={C.orange} stroke="#ffb35a" strokeWidth="5" />
        <text x="220" y="38" textAnchor="middle" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="32" letterSpacing="-1">nook 24</text>
        <rect x="0" y="66" width="470" height="230" rx="26" fill={C.orange} />
        <rect x="16" y="82" width="438" height="198" rx="16" fill="#ff8a1f" />
        <rect x="30" y="96" width="290" height="170" fill="#e65300" />
        {[0, 1, 2].map((m) => (
          <g key={m}>
            <rect x={100 + m * 64} y="112" width="48" height="110" fill="#3a2418" />
            {[0, 1, 2, 3, 4].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={104 + m * 64 + k * 14} y={118 + r * 20} width="10" height="13" rx="1" fill={["#ff3b3b", "#ffd23a", "#fff", "#3fa9ff"][(k + r + m) % 4]} />))}
          </g>
        ))}
        <rect x="40" y="112" width="48" height="40" fill="#3e3e3e" />
        <rect x="40" y="170" width="50" height="70" rx="6" fill="#ffb84d" />
        <circle cx="365" cy="110" r="44" fill="url(#nk-glow)" /><circle cx="420" cy="110" r="44" fill="url(#nk-glow)" />
        <text x="350" y="220" fill="#fff" fontFamily="var(--nk-display)" fontWeight="900" fontSize="74" letterSpacing="-4">24</text>
        <text x="352" y="246" fill="#fff" fontFamily="var(--nk-display)" fontWeight="800" fontSize="14" letterSpacing="1">OPEN HOURS</text>
      </g>
      {/* lamp */}
      <g transform="translate(1000 150)">
        <path d="M-10 70 L-120 330 H110 L30 70z" fill="url(#nk-cone)" />
        <rect x="6" y="60" width="8" height="270" fill="#1f5b3a" />
        <path d="M-6 44 h32 l-6 26 h-20z" fill="#1f5b3a" /><circle cx="10" cy="58" r="10" fill="#fff6c9" />
        <circle cx="10" cy="58" r="40" fill="url(#nk-glow)" opacity=".6" />
      </g>
      {/* bench, people, dog */}
      <rect x="30" y="440" width="150" height="30" rx="4" fill="#9a9a9a" />
      <g transform="translate(60 360)">
        <circle cx="30" cy="20" r="18" fill="#3a2418" /><path d="M8 80 q0 -44 24 -44 q24 0 24 44z" fill="#e65300" />
        <circle cx="66" cy="18" r="17" fill="#c98a5c" /><path d="M50 14 q16 -24 34 0z" fill="#2a1a10" /><path d="M44 80 q0 -44 24 -44 q24 0 26 44z" fill="#2f8a3a" />
      </g>
      <g transform="translate(190 420)" fill="#f2a43a"><ellipse cx="20" cy="30" rx="22" ry="12" /><circle cx="42" cy="16" r="10" /><path d="M48 8 l8 -8 l2 12z" /><path d="M0 26 q-12 -10 -8 -20" stroke="#f2a43a" strokeWidth="4" fill="none" /></g>
      <rect x="930" y="400" width="34" height="66" rx="4" fill={C.orange2} />
    </svg>
  );
}

/* ---------------- icons ---------------- */
export function Icon({ name, className }: { name: string; className?: string }) {
  const p: Record<string, ReactNode> = {
    case: <path d="M4 8h16v11H4z M9 8V5h6v3" />,
    shield: <path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z M8 12l3 3 5-6" />,
    bolt: <path d="M9 2h6v3h2v17H7V5h2z M12 9l-2 5h4l-2 5" />,
    clock: <path d="M12 3a9 9 0 1 0 0.01 0z M12 7v5l3 2" />,
    check: <path d="M12 3a9 9 0 1 0 0.01 0z M8 12l3 3 5-6" />,
    search: <path d="M10.5 4a6.5 6.5 0 1 0 0.01 0z M15.5 15.5L20 20" />,
    mail: <path d="M3 6h18v12H3z M3 7l9 6 9-6" />,
    arrow: <path d="M5 12h14 M13 6l6 6-6 6" />,
    down: <path d="M12 5v14 M6 13l6 6 6-6" />,
    play: <path d="M7 4l13 8-13 8z" />,
    close: <path d="M6 6l12 12 M18 6L6 18" />,
    dl: <path d="M12 4v11 M7 10l5 5 5-5 M5 20h14" />,
    speaker: <path d="M4 9h4l5-4v14l-5-4H4z" />,
    left: <path d="M19 12H5 M11 6l-6 6 6 6" />,
  };
  const filled = name === "play" || name === "speaker";
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke={filled ? "none" : "currentColor"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      {p[name]}
    </svg>
  );
}
