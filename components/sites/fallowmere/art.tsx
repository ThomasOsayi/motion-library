// Original SVG artwork for the Fallowmere Country Club design replica: cartouche logo, heron crest and small icons.
const SERIF = "var(--fm-serif-f), Georgia, serif";

/** Header mark: an oval cartouche with the club name on the upper arc and a tiny pin flag in the middle. */
export function Logo({ ink = "#f3eada", fill = "#213f30" }: { ink?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 132 60" width="132" height="60" aria-hidden="true">
      <defs>
        <path id="fm-arc-t" d="M17 36 A49 25 0 0 1 115 36" />
        <path id="fm-arc-b" d="M30 40 A38 15 0 0 0 102 40" />
      </defs>
      <ellipse cx="66" cy="30" rx="63" ry="27" fill={fill} stroke={ink} strokeWidth="1.4" />
      <ellipse cx="66" cy="30" rx="58.5" ry="22.8" fill="none" stroke={ink} strokeWidth=".7" />
      <text fill={ink} style={{ fontFamily: SERIF, fontSize: 12.6, letterSpacing: ".06em" }}>
        <textPath href="#fm-arc-t" startOffset="50%" textAnchor="middle">FALLOWMERE</textPath>
      </text>
      <text fill={ink} style={{ fontFamily: SERIF, fontSize: 5.6, letterSpacing: ".32em" }}>
        <textPath href="#fm-arc-b" startOffset="50%" textAnchor="middle">COUNTRY CLUB</textPath>
      </text>
      <g fill={ink}>
        <rect x="64.6" y="29" width="1.1" height="12" />
        <path d="M65.7 29.2 L72.4 31.4 L65.7 33.6 Z" />
        <ellipse cx="65.2" cy="41.6" rx="3.6" ry=".9" />
      </g>
      <circle cx="34" cy="38.6" r=".9" fill={ink} /><circle cx="98" cy="38.6" r=".9" fill={ink} />
    </svg>
  );
}

/** Footer crest: a shield with a heron in the reeds over three lines of water, two crossed pin flags behind,
 *  the club name on a ribbon above, the founding year either side and COUNTRY CLUB on a ribbon below. */
export function Crest({ ink = "#f3eada", ground = "#213f30" }: { ink?: string; ground?: string }) {
  return (
    <svg viewBox="0 0 283 294" className="fm-crest" role="img" aria-label="Fallowmere Country Club crest (original artwork)">
      <defs>
        <path id="fm-rib-t" d="M40 82 Q141.5 38 243 82" />
        <path id="fm-rib-b" d="M50 246 Q141.5 282 233 246" />
      </defs>
      {/* crossed pin flags */}
      <g stroke={ground} strokeWidth="2" fill={ink}>
        <path d="M52 36 L60 30 L236 262 L228 268 Z" />
        <path d="M231 36 L223 30 L47 262 L55 268 Z" />
        <path d="M58 32 C72 22 80 30 92 22 C88 34 92 40 98 44 C86 48 76 42 66 52 Z" />
        <path d="M225 32 C211 22 203 30 191 22 C195 34 191 40 185 44 C197 48 207 42 217 52 Z" />
        <ellipse cx="232" cy="268" rx="14" ry="5" /><ellipse cx="51" cy="268" rx="14" ry="5" />
      </g>
      {/* shield */}
      <path d="M86 88 H197 V170 C197 204 168 222 141.5 234 C115 222 86 204 86 170 Z" fill={ink} stroke={ground} strokeWidth="2.4" />
      <path d="M94 96 H189 V169 C189 198 164 214 141.5 225 C119 214 94 198 94 169 Z" fill="none" stroke={ground} strokeWidth="1.4" />
      {/* water */}
      <g fill="none" stroke={ground} strokeWidth="1.6" strokeLinecap="round">
        <path d="M104 186 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0" />
        <path d="M110 195 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0" />
        <path d="M120 204 q6 -4 12 0 t12 0 t12 0" />
      </g>
      {/* reeds */}
      <g fill="none" stroke={ground} strokeWidth="1.6" strokeLinecap="round">
        <path d="M108 182 C108 160 104 146 100 132" /><path d="M114 182 C115 162 114 150 112 138" />
        <path d="M176 182 C176 162 180 150 184 136" /><path d="M170 182 C170 166 171 156 173 146" />
      </g>
      <g fill={ground}>
        <ellipse cx="99.4" cy="128" rx="2.4" ry="7" transform="rotate(-16 99.4 128)" />
        <ellipse cx="184.6" cy="132" rx="2.4" ry="7" transform="rotate(16 184.6 132)" />
        {/* heron: body, neck, head, beak, legs */}
        <path d="M128 150 C134 138 150 136 160 142 C166 146 168 152 164 156 C156 162 140 162 128 150 Z" />
        <path d="M150 140 C148 130 144 124 146 116 C148 110 154 108 156 112 C152 114 150 118 152 124 C154 130 156 136 156 141 Z" />
        <circle cx="152" cy="111" r="4" />
        <path d="M154 109 L170 112 L154 113.4 Z" />
        <path d="M140 160 L139 183 M146 160 L148 183" stroke={ground} strokeWidth="1.6" />
        <path d="M128 150 L118 154 L129 153 Z" />
      </g>
      {/* ribbons */}
      <path d="M30 62 Q141.5 14 253 62 L262 84 Q141.5 38 21 84 Z" fill={ink} stroke={ground} strokeWidth="2" />
      <path d="M44 226 Q141.5 268 239 226 L246 250 Q141.5 290 37 250 Z" fill={ink} stroke={ground} strokeWidth="2" />
      <text fill={ground} style={{ fontFamily: SERIF, fontSize: 23, letterSpacing: ".06em" }}>
        <textPath href="#fm-rib-t" startOffset="50%" textAnchor="middle">FALLOWMERE</textPath>
      </text>
      <text fill={ground} style={{ fontFamily: SERIF, fontSize: 15, letterSpacing: ".12em" }}>
        <textPath href="#fm-rib-b" startOffset="50%" textAnchor="middle">COUNTRY CLUB</textPath>
      </text>
      <text x="68" y="152" fill={ink} textAnchor="middle" style={{ fontFamily: SERIF, fontSize: 22 }}>19</text>
      <text x="215" y="152" fill={ink} textAnchor="middle" style={{ fontFamily: SERIF, fontSize: 22 }}>08</text>
    </svg>
  );
}

export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 8h10M9 4.2 12.8 8 9 11.8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
);
export const LongArrow = () => (
  <svg width="50" height="40" viewBox="0 0 50 40" fill="none" aria-hidden="true"><path d="M8 21h31M33 15.5 39.5 21 33 26.5" stroke="currentColor" strokeWidth="2" /></svg>
);
export const MenuIcon = () => (
  <svg width="15" height="13" viewBox="0 0 15 13" aria-hidden="true"><rect width="15" height="2" fill="currentColor" /><rect y="5.5" width="15" height="2" fill="currentColor" /><rect y="11" width="9" height="2" fill="currentColor" /></svg>
);
export const CloseIcon = ({ s = 35 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 35 35" fill="none" aria-hidden="true"><path d="M12.5 12.5l10 10M22.5 12.5l-10 10" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.8" stroke="currentColor" strokeWidth="1.3" /><path d="M7.5 4.4v3.3l2.1 1.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
);
export const WindIcon = () => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true"><path d="M2 5.5h8M2 8.5h11M2 11.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
);
export const GlobeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="8.4" stroke="currentColor" strokeWidth="1.2" /><path d="M1.6 10h16.8M10 1.6c2.4 2.4 3.4 5.2 3.4 8.4s-1 6-3.4 8.4M10 1.6C7.6 4 6.6 6.8 6.6 10s1 6 3.4 8.4M3.4 5.4h13.2M3.4 14.6h13.2" stroke="currentColor" strokeWidth="1.1" /></svg>
);
export const Chevron = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.8" /></svg>
);
