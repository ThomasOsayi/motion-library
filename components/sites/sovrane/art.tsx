// Original SVG art for Sovrane Events: crest, dots, arrows, arches, sun, sample partner marks. Nothing here is traced.
import type { CSSProperties } from "react";

export function Crest({ className, draw }: { className?: string; draw?: boolean }) {
  const p = draw ? { pathLength: 1, className: "sv-draw" } : {};
  return (
    <svg className={className} viewBox="0 0 120 150" fill="none" aria-hidden>
      <path {...p} d="M60 5C42 5 23 7.5 6 12.5V76C6 122 52 140 60 144C68 140 114 122 114 76V12.5C97 7.5 78 5 60 5Z" stroke="currentColor" strokeWidth="3" />
      <path {...p} d="M60 14C45 14 30 16 16 19.5V76C16 113 52 129 60 133C68 129 104 113 104 76V19.5C90 16 75 14 60 14Z" stroke="currentColor" strokeWidth="1.4" />
      <path {...p} d="M77 52C72 44 50 43 47 56C44 70 76 69 74 88C72 104 48 104 42 93" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
      <path {...p} d="M44 36L52 30L60 37L68 30L76 36" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle className="sv-dot" cx="60" cy="114" r="2.6" fill="currentColor" />
      <circle className="sv-dot" cx="50" cy="111" r="1.8" fill="currentColor" />
      <circle className="sv-dot" cx="70" cy="111" r="1.8" fill="currentColor" />
    </svg>
  );
}

export const Dot = ({ c = "currentColor" }: { c?: string }) => (
  <svg width="6" height="6" viewBox="0 0 6 6" aria-hidden><circle cx="3" cy="3" r="3" fill={c} /></svg>
);

export const ArrowUR = ({ className }: { className?: string }) => (
  <svg className={className} width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
    <path d="M.6 10.4L10.3.7M1 .5h9.5V10" stroke="currentColor" />
  </svg>
);

export const ArrowDR = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 74 74" fill="none" aria-hidden>
    <path d="M4 4L70 70" stroke="currentColor" strokeWidth="4" />
    <path d="M72 8V72H8" stroke="currentColor" strokeWidth="4" />
  </svg>
);

export const Close = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden><path d="M2 2L26 26M26 2L2 26" stroke="currentColor" strokeWidth="2.4" /></svg>
);

export const Chevron = ({ dir }: { dir: 1 | -1 }) => (
  <svg width="29" height="28" viewBox="0 0 29 28" fill="none" aria-hidden style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
    <path d="M1 14H27M15 2L27 14L15 26" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/** Two soft wings of light meeting low in the middle, drawn for the navy statement section. */
export const Arches = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 1440 1475" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden>
    <path opacity=".1" fillRule="evenodd" fill="#849BB9"
      d="M0 -40C110 470 610 470 712 1250C814 470 1330 470 1440 -40V580C1200 650 812 920 772 1475H668C628 920 240 650 0 580Z" />
  </svg>
);

export function Bubble({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 151 151" aria-hidden>
      <defs>
        <radialGradient id={id} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(75.5 75.5) scale(75.5)">
          <stop stopColor="#1D2642" /><stop offset=".42" stopColor="#232E51" /><stop offset=".57" stopColor="#253053" />
          <stop offset=".67" stopColor="#2D3A5C" /><stop offset=".77" stopColor="#3B496B" /><stop offset=".85" stopColor="#4F6080" />
          <stop offset=".93" stopColor="#687C9B" /><stop offset="1" stopColor="#849BB9" />
        </radialGradient>
      </defs>
      <circle cx="75.5" cy="75.5" r="75.5" fill={`url(#${id})`} />
    </svg>
  );
}

export const Sun = ({ className, style }: { className?: string; style?: CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 846 846" aria-hidden>
    <defs>
      <radialGradient id="sv-sun" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(423 423) scale(423)">
        <stop offset=".37" stopColor="#4C181A" /><stop offset=".51" stopColor="#4E1919" /><stop offset=".61" stopColor="#581D19" />
        <stop offset=".7" stopColor="#672319" /><stop offset=".79" stopColor="#7E2D18" /><stop offset=".86" stopColor="#9A3917" />
        <stop offset=".94" stopColor="#BD4716" /><stop offset="1" stopColor="#DF5616" />
      </radialGradient>
    </defs>
    <circle cx="423" cy="423" r="423" fill="url(#sv-sun)" />
  </svg>
);

/** Neutral sample partner marks: invented names in generic type treatments, never real logos. */
export function Mark({ name, i }: { name: string; i: number }) {
  const k = i % 6;
  const initials = name.replace(/[^A-Z]/g, "").slice(0, 2) || name[0];
  return (
    <svg className="sv-mark" viewBox="0 0 150 90" role="img" aria-label={`${name} (sample mark)`}>
      {k === 0 && (<g><circle cx="75" cy="45" r="32" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="75" cy="45" r="26" fill="none" stroke="currentColor" strokeWidth=".8" />
        <text x="75" y="53" textAnchor="middle" fontFamily="Georgia, serif" fontSize="22" fill="currentColor">{initials}</text></g>)}
      {k === 1 && <text x="75" y="56" textAnchor="middle" fontFamily="Arial Black, Arial, sans-serif" fontWeight="900" fontSize="30" letterSpacing="-1.5" fill="currentColor">{name.toLowerCase().split(" ")[0]}</text>}
      {k === 2 && (<g><text x="75" y="44" textAnchor="middle" fontFamily="Georgia, serif" fontSize="9" letterSpacing="3" fill="currentColor">THE</text>
        <text x="75" y="62" textAnchor="middle" fontFamily="Georgia, serif" fontSize="17" letterSpacing="2" fill="currentColor">{name.toUpperCase()}</text>
        <path d="M45 70H105" stroke="currentColor" strokeWidth=".8" /></g>)}
      {k === 3 && (<g><path d="M30 30L42 60L54 30" fill="none" stroke="currentColor" strokeWidth="3" />
        <text x="62" y="54" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="20" fill="currentColor">{name.toUpperCase()}</text></g>)}
      {k === 4 && (<g><rect x="20" y="28" width="34" height="34" fill="currentColor" /><text x="37" y="51" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="14" fill="#ded9d7">{initials}</text>
        <text x="62" y="43" fontFamily="Arial, sans-serif" fontSize="12" fill="currentColor">{name.split(" ")[0].toUpperCase()}</text>
        <text x="62" y="58" fontFamily="Arial, sans-serif" fontSize="9" letterSpacing="2" fill="currentColor">{(name.split(" ")[1] || "STUDIO").toUpperCase()}</text></g>)}
      {k === 5 && (<g><path d="M75 18L102 33V57L75 72L48 57V33Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <text x="75" y="50" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="14" fill="currentColor">{name}</text></g>)}
    </svg>
  );
}
