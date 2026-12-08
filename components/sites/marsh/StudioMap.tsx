/* A drawn street map of the fictional Larchgate mews (no tiles, no embed). Everything here is invented. */
export function StudioMap() {
  const streets: Array<[string, number]> = [
    ["M-10 120 C 160 100, 300 140, 820 90", 14],
    ["M-10 330 C 200 310, 430 360, 820 300", 12],
    ["M140 -10 C 150 120, 120 260, 170 470", 12],
    ["M560 -10 C 540 140, 600 300, 580 470", 14],
    ["M300 140 L 360 470", 8],
    ["M170 230 L 560 210", 8],
    ["M600 220 L 820 250", 8],
    ["M-10 410 L 300 395", 8],
    ["M380 0 L 400 130", 7],
  ];
  return (
    <figure className="mp-map" aria-label="Illustrated map of the studio in Larchgate (fictional)">
      <svg viewBox="0 0 800 450" role="img" aria-hidden>
        <rect width="800" height="450" fill="#efe7de" />
        {/* blocks */}
        <g fill="#e6dccf">
          <rect x="175" y="140" width="110" height="80" rx="3" />
          <rect x="320" y="150" width="220" height="50" rx="3" />
          <rect x="190" y="245" width="100" height="70" rx="3" />
          <rect x="330" y="230" width="210" height="80" rx="3" />
          <rect x="600" y="120" width="180" height="90" rx="3" />
          <rect x="20" y="140" width="100" height="160" rx="3" />
          <rect x="610" y="270" width="190" height="20" rx="3" />
          <rect x="390" y="360" width="160" height="80" rx="3" />
        </g>
        {/* park and river */}
        <path d="M610 320 L 800 300 L 800 450 L 600 450 Z" fill="#dfe2cf" />
        <path d="M-10 20 C 120 60, 260 0, 420 40 S 700 70, 820 20" fill="none" stroke="#cbd5d6" strokeWidth="26" strokeLinecap="round" />
        {streets.map(([d, w], i) => (
          <path key={i} d={d} fill="none" stroke="#fbf8f4" strokeWidth={w} strokeLinecap="round" />
        ))}
        {/* labels */}
        <g fontFamily="var(--sans)" fontSize="12" fill="#9a8979" letterSpacing="1">
          <text x="600" y="30">LARCH WATER</text>
          <text x="20" y="112">BRAID STREET</text>
          <text x="640" y="380">MEWS GARDEN</text>
          <text x="30" y="322">SALTCOAT ROW</text>
        </g>
        {/* pin */}
        <g transform="translate(330 222)">
          <circle r="34" fill="#dc4033" opacity=".12" />
          <path d="M0 0 C -12 -16, -14 -22, -14 -28 A 14 14 0 1 1 14 -28 C 14 -22, 12 -16, 0 0 Z" fill="#dc4033" />
          <circle cy="-28" r="5" fill="#f7efe7" />
        </g>
        <g transform="translate(352 160)">
          <rect width="178" height="50" rx="4" fill="#fff" />
          <text x="14" y="22" fontFamily="var(--serif)" fontWeight="800" fontSize="15" fill="#312c38">Ilse Marsh Pilates</text>
          <text x="14" y="39" fontFamily="var(--sans)" fontSize="11" fill="#868686">4 Wester Larch Mews (sample)</text>
        </g>
      </svg>
      <figcaption>Illustrated map. Streets and address are fictional.</figcaption>
    </figure>
  );
}
