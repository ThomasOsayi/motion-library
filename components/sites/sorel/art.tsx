// Original line art for the Sorel replica: mark, swallow, swoosh, signature flourish, the three session
// emblems and the footer wordmark. All drawn for this replica (no tracing of the reference's drawings).

export function Mark({ className }: { className?: string }) {
  // two arches (an a and an s leaning together) over a dot
  return (
    <svg className={className} viewBox="0 0 48 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 37 C5 18 9 9 15 9 C21 9 24 18 24 37" />
      <path d="M24 37 C24 24 28 15 34 15 C40 15 43 24 43 37" strokeWidth="1.4" />
      <circle cx="15" cy="3.5" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A swallow in flight, drawn in a few sweeping strokes; wings flap through CSS (.sr-wing). */
export function Swallow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 170" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g className="sr-wing sr-wing-back" strokeWidth="1.2">
        <path d="M134 80 C112 70 80 58 40 50 C74 62 104 78 126 92" />
        <path d="M122 80 C100 72 78 66 58 60 M112 84 C96 80 82 76 70 74" strokeWidth=".8" />
      </g>
      <path d="M174 56 C166 52 156 54 148 62 C134 76 118 96 102 112 C92 122 76 136 54 152" strokeWidth="1.5" />
      <path d="M178 64 C172 76 156 90 140 102 C128 110 118 116 108 120 C96 130 84 146 70 164" strokeWidth="1.3" />
      <path d="M54 152 C66 142 80 134 92 128 M70 164 C76 150 84 138 92 128" strokeWidth="1" />
      <path d="M174 56 C180 56 184 58 190 57 C184 61 180 63 178 64" strokeWidth="1.3" />
      <circle cx="168" cy="60" r="1.7" fill="currentColor" stroke="none" />
      <path d="M160 72 C152 80 146 84 140 86" strokeWidth=".8" />
      <g className="sr-wing sr-wing-front" strokeWidth="1.5">
        <path d="M148 70 C128 46 104 24 66 6 C96 28 120 54 138 84" />
        <path d="M140 70 C122 50 104 34 84 22 M132 74 C118 60 102 48 88 40 M126 80 C114 70 102 62 92 58" strokeWidth=".8" />
      </g>
    </svg>
  );
}

export function Swoosh({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 12" fill="none" aria-hidden="true">
      <path d="M1 10 C30 1 70 0 119 6 C80 3 40 4 1 10 Z" fill="currentColor" />
    </svg>
  );
}

/** Loose signature flourish (two looping initials), stroked so it can draw itself on scroll. */
export function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 640 300" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
      <path pathLength={1} className="sr-draw" strokeWidth="1.4"
        d="M40 250 C80 200 120 120 150 60 C160 40 170 30 176 36 C184 46 170 110 160 170 C154 206 150 236 160 246 C176 262 214 214 232 170 C246 136 246 100 226 96 C200 92 180 140 196 176 C214 214 280 224 340 204 C400 184 450 150 470 120 C486 96 474 76 452 84 C420 96 410 150 440 178 C470 206 540 214 610 196" />
      <path pathLength={1} className="sr-draw" strokeWidth="1"
        d="M60 262 C140 236 260 232 380 244 C450 251 520 246 600 230" />
      <path pathLength={1} className="sr-draw" strokeWidth=".8"
        d="M120 90 C150 64 190 58 214 70 C236 82 226 110 204 112" />
    </svg>
  );
}

function Ring({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 280 260" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* hand-drawn ring with a brush swash and a drip on its lower side */}
      <path d="M212 48 C186 24 146 16 110 28 C64 44 36 92 44 140 C52 190 98 228 150 226 C196 224 234 190 240 146" strokeWidth="2.6" />
      <path d="M92 218 C120 236 170 238 206 214 C218 206 226 196 232 184 C228 206 214 224 190 234 C160 246 120 240 92 218 Z" fill="currentColor" stroke="none" />
      <path d="M236 160 C240 170 238 180 232 186" strokeWidth="4" />
      <path d="M214 40 C226 30 240 28 252 34 M222 52 C236 46 250 50 258 60" strokeWidth="1.2" />
      {children}
    </svg>
  );
}

/** Children and teens: a kite on a long, looping string. */
export function KiteEmblem() {
  return (
    <Ring>
      <g strokeWidth="1.8">
        <path d="M150 52 L190 96 L150 150 L112 96 Z" />
        <path d="M150 52 L150 150 M112 96 L190 96" strokeWidth="1.1" />
        <path d="M150 150 C140 170 160 180 146 196 C136 208 118 204 108 214" strokeWidth="1.3" />
        <path d="M144 170 l-8 -4 l2 8 Z M132 196 l-8 -2 l4 7 Z" strokeWidth="1.1" />
      </g>
    </Ring>
  );
}

/** Adults and expecting parents: two cupped hands holding a sprouting seed. */
export function SproutEmblem() {
  return (
    <Ring>
      <g strokeWidth="1.8">
        <path d="M84 150 C96 178 124 192 150 192 C176 192 204 178 216 150" />
        <path d="M84 150 C92 146 102 150 108 158 C118 170 134 176 150 176" strokeWidth="1.3" />
        <path d="M216 150 C208 146 198 150 192 158 C182 170 166 176 150 176" strokeWidth="1.3" />
        <path d="M150 176 C150 150 150 124 152 100" />
        <path d="M152 112 C132 110 118 94 116 74 C138 74 152 90 152 112 Z" strokeWidth="1.5" />
        <path d="M152 100 C168 96 184 80 186 60 C164 62 152 78 152 100 Z" strokeWidth="1.5" />
        <path d="M152 112 C142 100 132 90 124 82 M152 100 C162 88 172 76 180 68" strokeWidth=".9" />
      </g>
    </Ring>
  );
}

/** Animals: a sitting cat seen from the front, tail curled round its paws. */
export function CatEmblem() {
  return (
    <Ring>
      <g strokeWidth="1.8">
        <path d="M118 84 L112 52 L134 70 C144 66 158 66 168 70 L190 52 L184 84" />
        <path d="M118 84 C110 100 114 118 128 126 C140 132 162 132 174 126 C188 118 192 100 184 84" />
        <path d="M128 126 C112 146 108 176 116 200 M174 126 C190 146 194 176 186 200" />
        <path d="M116 200 C130 206 172 206 186 200" strokeWidth="1.3" />
        <path d="M186 200 C206 198 222 184 218 168 C214 156 200 160 202 170" strokeWidth="1.5" />
        <path d="M136 96 q5 -4 10 0 M158 96 q5 -4 10 0" strokeWidth="1.3" />
        <path d="M149 106 l3 3 l3 -3 M152 109 v5 M152 114 q-5 4 -9 1 M152 114 q5 4 9 1" strokeWidth="1.1" />
        <path d="M134 108 l-20 -3 M134 112 l-20 3 M170 108 l20 -3 M170 112 l20 3" strokeWidth=".8" />
        <path d="M140 200 v-14 M164 200 v-14" strokeWidth="1.1" />
      </g>
    </Ring>
  );
}

/** Giant footer wordmark: script capital, serif name; stretched to the column width. */
export function Wordmark({ first, last }: { first: string; last: string }) {
  return (
    <svg className="sr-wordmark" viewBox="0 0 1000 150" aria-label={`${first} ${last}`} role="img" preserveAspectRatio="xMidYMax meet">
      <text x="0" y="128" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor">
        <tspan className="sr-wm-script">{first[0]}</tspan>
        <tspan className="sr-wm-serif">{first.slice(1)} {last}</tspan>
      </text>
    </svg>
  );
}
