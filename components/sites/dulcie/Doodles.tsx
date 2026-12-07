// Hand-drawn style bakery doodles for Dulcie (all original, ink line art with a pink accent)
const INK = "#112229", PINK = "#ffa7ee", RED = "#e8364f", CREAM = "#f8f8f2";

export const CakeSlice = ({ accent = RED }: { accent?: string }) => (
  <svg viewBox="0 0 170 150" aria-hidden fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
    {/* side of the slice: three dark layers with cream filling */}
    <path d="M14 66 L152 44 L156 116 L18 140 Z" fill={INK} />
    <path d="M17 89 C50 84 90 78 154 68" stroke={CREAM} strokeWidth="6" />
    <path d="M18 113 C55 107 98 100 155 92" stroke={CREAM} strokeWidth="6" />
    {/* frosted top */}
    <path d="M14 66 L104 18 C124 22 140 32 152 44 Z" fill={CREAM} />
    <path d="M40 58 L110 30 M52 60 L122 36 M64 58 L134 40" strokeWidth="2.4" />
    {/* frosting kisses along the back edge */}
    {[[110, 22], [126, 28], [141, 37]].map(([x, y], i) => (
      <path key={i} d={`M${x - 10} ${y + 6} C${x - 8} ${y - 6} ${x - 2} ${y - 14} ${x + 2} ${y - 18} C${x + 4} ${y - 10} ${x + 12} ${y - 4} ${x + 10} ${y + 6} Z`} fill={INK} />
    ))}
    {/* berry on the tip */}
    <path d="M26 58 C18 50 22 38 32 38 C42 38 46 50 38 58 C34 62 30 62 26 58 Z" fill={accent} />
    <path d="M28 38 L32 31 L36 38 M32 31 L26 29 M32 31 L38 28" strokeWidth="3" />
  </svg>
);

export const Cookie = ({ shadow = PINK }: { shadow?: string }) => (
  <svg viewBox="0 0 170 120" aria-hidden fill="none" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="90" cy="76" rx="74" ry="34" fill={shadow} stroke="none" />
    <path d="M14 62 C12 38 40 20 78 20 C118 18 152 32 154 56 C156 76 128 94 86 94 C46 96 16 84 14 62 Z" fill={CREAM} />
    <path d="M18 70 C30 86 58 94 88 93 C120 92 146 80 152 66" strokeWidth="3" />
    {[[48, 40], [78, 34], [112, 40], [60, 62], [96, 60], [130, 58], [36, 58]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} l9 -3 l4 8 l-8 5 l-7 -4 Z`} fill={INK} />
    ))}
  </svg>
);

export const Cupcake = ({ accent = PINK }: { accent?: string }) => (
  <svg viewBox="0 0 120 140" aria-hidden fill="none" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
    <path d="M22 72 L32 132 L88 132 L98 72 Z" fill={INK} />
    <path d="M40 76 L46 130 M60 76 L60 130 M80 76 L74 130" stroke={CREAM} strokeWidth="3" />
    <path d="M16 74 C6 70 8 56 20 54 C14 42 26 32 38 38 C40 24 60 20 66 32 C76 24 94 30 92 44 C106 44 112 62 100 72 Z" fill={CREAM} />
    <path d="M30 58 C44 64 70 64 92 56 M40 44 C52 50 66 50 78 42" strokeWidth="2.6" />
    <circle cx="62" cy="20" r="10" fill={accent} />
    <path d="M64 10 C66 4 72 2 76 2" strokeWidth="3" />
  </svg>
);

export const Cup = ({ accent = PINK }: { accent?: string }) => (
  <svg viewBox="0 0 140 130" aria-hidden fill="none" stroke={INK} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx="66" cy="112" rx="58" ry="12" fill={accent} />
    <path d="M24 56 L32 104 C34 110 40 112 48 112 L84 112 C92 112 98 110 100 104 L108 56 Z" fill={CREAM} />
    <path d="M106 66 C124 62 130 82 118 90 C112 94 104 94 100 92" />
    <path d="M30 78 C52 84 82 84 104 76" strokeWidth="3" />
    <path d="M50 44 C42 34 56 26 48 14 M68 44 C60 34 74 26 66 14 M86 44 C78 34 92 26 84 14" strokeWidth="3.5" />
  </svg>
);

export const ICONS = [Cookie, CakeSlice, Cupcake, Cup];
