// Original marks for Les Garances: a little house under a rising sun for the logo, a heart, arrows and a
// spray of madder-red wild flowers for the footer. None of these copy the reference's artwork.

export function HouseMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#b4cdf0" />
      <g fill="#121d5e">
        {[-60, -40, -20, 0, 20, 40, 60].map((a) => (
          <rect key={a} x="30.6" y="8" width="2.8" height="11" rx="1.4" transform={`rotate(${a} 32 32)`} />
        ))}
        <path d="M14 46 32 30l18 16v4H14z" />
      </g>
      <path className="gr-house-door" d="M28.5 50v-7.5a3.5 3.5 0 0 1 7 0V50z" fill="#f0e87e" />
    </svg>
  );
}

export function Arrow({ className, left }: { className?: string; left?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={left ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M3 10h14M11 4l6 6-6 6" />
    </svg>
  );
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 130" aria-hidden="true">
      <path d="M58 122C40 98 8 74 8 44 8 24 22 12 37 12c11 0 19 7 23 16 4-9 12-16 23-16 16 0 29 12 29 32 0 30-32 54-54 78z" fill="#f6c6c2" transform="rotate(-24 60 66)" />
    </svg>
  );
}

export function WildFlowers({ className }: { className?: string }) {
  const flower = (cx: number, cy: number, r: number, rot: number, petal: string, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r * 0.55} rx={r * 0.42} ry={r * 0.58} fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.24} fill="#1c402d" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={(Math.cos((a * Math.PI) / 180) * r * 0.3).toFixed(2)} cy={(Math.sin((a * Math.PI) / 180) * r * 0.3).toFixed(2)} r={(r * 0.05).toFixed(2)} fill="#f0e87e" />
      ))}
    </g>
  );
  return (
    <svg className={className} viewBox="0 0 600 420" aria-hidden="true">
      <g stroke="#1c402d" strokeWidth="9" fill="none" strokeLinecap="round">
        <path d="M300 420C298 330 260 260 200 200" />
        <path d="M300 420C305 320 340 240 410 170" />
        <path d="M300 420c-2-90 10-180 0-270" />
      </g>
      <g fill="#1c402d">
        <path d="M250 300c-40-10-70-40-80-80 40 6 70 34 80 80z" />
        <path d="M350 290c40-14 66-46 70-86-40 10-64 40-70 86z" />
        <path d="M296 230c-28-20-40-52-34-84 28 20 40 50 34 84z" />
      </g>
      {flower(200, 190, 92, -14, "#f2735d", "a")}
      {flower(410, 160, 104, 18, "#f59a82", "b")}
      {flower(300, 120, 78, 4, "#f7c2b2", "c")}
      {flower(120, 280, 54, -30, "#f59a82", "d")}
      {flower(490, 280, 50, 26, "#f2735d", "e")}
    </svg>
  );
}
