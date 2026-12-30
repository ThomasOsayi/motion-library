// Original SVG art for the June Bright replica: two invented book covers. Nothing here is taken from the reference.

export function PipCover({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 500" role="img" aria-label="Cover of Pip and the Very Early Bird, a sample picture book by June Bright (original illustration)">
      <defs>
        <linearGradient id="jb-pip-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe3e6" />
          <stop offset=".62" stopColor="#fde6c4" />
          <stop offset="1" stopColor="#f9d39a" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#jb-pip-sky)" />
      {/* sun and rays */}
      <g transform="translate(292 318)">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x="-4" y="-118" width="8" height="34" rx="4" fill="#f7bc35" opacity=".75" transform={`rotate(${i * 15 - 82})`} />
        ))}
        <circle r="72" fill="#f7bc35" />
        <circle r="72" fill="none" stroke="#e7a21d" strokeWidth="4" />
      </g>
      {/* clouds */}
      <g fill="#fff" opacity=".9">
        <ellipse cx="72" cy="210" rx="44" ry="14" /><ellipse cx="94" cy="200" rx="26" ry="16" />
        <ellipse cx="330" cy="168" rx="34" ry="10" /><ellipse cx="344" cy="160" rx="18" ry="12" />
      </g>
      {/* hills */}
      <path d="M0 362 C80 318 170 330 238 356 S360 380 400 350 V500 H0Z" fill="#8cc17a" />
      <path d="M0 410 C90 376 210 392 300 414 S380 424 400 412 V500 H0Z" fill="#5e9f5a" />
      {/* tree with branch */}
      <path d="M58 430 V318" stroke="#7a4b2a" strokeWidth="10" strokeLinecap="round" />
      <path d="M58 352 L112 330" stroke="#7a4b2a" strokeWidth="6" strokeLinecap="round" />
      <circle cx="44" cy="300" r="34" fill="#4f8d4d" /><circle cx="76" cy="288" r="28" fill="#5e9f5a" />
      {/* the early bird */}
      <g transform="translate(112 316)">
        <ellipse cx="0" cy="0" rx="17" ry="13" fill="#9a6a44" />
        <circle cx="13" cy="-9" r="9" fill="#9a6a44" />
        <path d="M21 -10 L31 -7 L21 -5Z" fill="#f2a12e" />
        <circle cx="15" cy="-11" r="1.8" fill="#222" />
        <path d="M-6 -2 Q4 -14 10 0Z" fill="#7c5133" />
        <path d="M-16 2 L-28 -4 L-26 6Z" fill="#7c5133" />
        <ellipse cx="3" cy="4" rx="8" ry="6" fill="#e9c8a4" />
      </g>
      {/* Pip in a yellow raincoat */}
      <g transform="translate(196 392)">
        <path d="M-26 52 L-18 -6 Q0 -16 18 -6 L26 52Z" fill="#f2b632" />
        <path d="M-4 -6 V52" stroke="#d89a1c" strokeWidth="2" />
        <circle cx="-2" cy="12" r="2.4" fill="#d89a1c" /><circle cx="-2" cy="28" r="2.4" fill="#d89a1c" />
        <rect x="-15" y="52" width="9" height="16" rx="3" fill="#3b5d8a" /><rect x="6" y="52" width="9" height="16" rx="3" fill="#3b5d8a" />
        <path d="M18 4 Q40 -6 52 -30" stroke="#f2b632" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="0" cy="-26" r="20" fill="#8a5a3c" />
        <path d="M-21 -30 Q-18 -54 2 -52 Q22 -52 21 -28 Q12 -40 -2 -40 Q-14 -38 -21 -30Z" fill="#2c1d15" />
        <circle cx="-18" cy="-44" r="8" fill="#2c1d15" /><circle cx="18" cy="-44" r="8" fill="#2c1d15" />
        <circle cx="-7" cy="-24" r="2" fill="#1a110c" /><circle cx="7" cy="-24" r="2" fill="#1a110c" />
        <path d="M-6 -15 Q0 -10 6 -15" stroke="#1a110c" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* title */}
      <text x="200" y="66" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="800" fontSize="58" fill="#24476b" letterSpacing="-1">Pip</text>
      <text x="200" y="104" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="700" fontSize="27" fill="#24476b">and the Very Early Bird</text>
      <text x="200" y="476" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="700" fontSize="12" fill="#fff" letterSpacing="2">WORDS AND PICTURES BY JUNE BRIGHT</text>
    </svg>
  );
}

export function FreshCover({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 605" role="img" aria-label="Cover of Fresh Page: A Teacher's Second Act, a sample memoir by June Bright (original design)">
      <rect width="400" height="605" fill="#fbf4e4" />
      <text x="200" y="104" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="800" fontSize="84" fill="#1d1d1d" letterSpacing="-3">FRESH</text>
      <text x="200" y="182" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="800" fontSize="84" fill="#1d1d1d" letterSpacing="-3">PAGE</text>
      <text x="200" y="222" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="500" fontSize="15" fill="#1d1d1d" letterSpacing="5">A TEACHER&apos;S SECOND ACT</text>
      {/* half sun */}
      <path d="M40 540 A160 160 0 0 1 360 540Z" fill="#f7bc35" />
      {/* open notebook with a sprout */}
      <g transform="translate(200 474)" stroke="#1d1d1d" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#fffdf6">
        <path d="M0 0 C-36 -16 -78 -16 -112 -4 V-104 C-78 -116 -36 -116 0 -100Z" />
        <path d="M0 0 C36 -16 78 -16 112 -4 V-104 C78 -116 36 -116 0 -100Z" />
        <path d="M0 -100 V0" fill="none" />
        <g fill="none" strokeWidth="2.5" opacity=".55">
          <path d="M-92 -84 C-66 -92 -40 -92 -18 -84" /><path d="M-92 -64 C-66 -72 -40 -72 -18 -64" /><path d="M-92 -44 C-66 -52 -40 -52 -18 -44" />
          <path d="M18 -84 C40 -92 66 -92 92 -84" /><path d="M18 -64 C40 -72 60 -72 74 -66" />
        </g>
        <path d="M0 -100 C0 -130 2 -150 6 -170" fill="none" stroke="#3c7a3e" />
        <path d="M5 -160 C24 -184 52 -180 56 -170 C40 -156 20 -152 5 -160Z" fill="#7bb36a" stroke="#3c7a3e" />
        <path d="M2 -134 C-14 -156 -40 -154 -44 -144 C-30 -130 -12 -128 2 -134Z" fill="#7bb36a" stroke="#3c7a3e" />
      </g>
      <rect y="540" width="400" height="65" fill="#1d1d1d" />
      <text x="200" y="580" textAnchor="middle" fontFamily="var(--jb-sans), Figtree, sans-serif" fontWeight="700" fontSize="17" fill="#fbf4e4" letterSpacing="7">JUNE BRIGHT</text>
    </svg>
  );
}
