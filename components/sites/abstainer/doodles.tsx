// Original line doodles (white fill, black outline) used in place of letters and as decorations.
type P = { className?: string };
const S = (p: P & { children: React.ReactNode; vb?: string }) => <svg className={`ab-d ${p.className || ""}`} viewBox={p.vb || "0 0 100 100"} aria-hidden>{p.children}</svg>;

export const Eye = (p: P) => <S {...p}><circle cx="50" cy="50" r="40" /><circle cx="50" cy="50" r="22" className="ab-k" /><circle cx="50" cy="50" r="9" />{Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M50 50m${(46 * Math.cos(i * 0.3927)).toFixed(1)} ${(46 * Math.sin(i * 0.3927)).toFixed(1)}l${(8 * Math.cos(i * 0.3927)).toFixed(1)} ${(8 * Math.sin(i * 0.3927)).toFixed(1)}`} />)}</S>;
export const Disco = (p: P) => <S {...p}><circle cx="50" cy="52" r="38" />{[-24, -10, 4, 18, 32].map((y) => <path key={y} d={`M${(50 - Math.sqrt(38 * 38 - y * y)).toFixed(1)} ${52 + y}H${(50 + Math.sqrt(38 * 38 - y * y)).toFixed(1)}`} />)}{[-22, -8, 8, 22].map((x) => <path key={x} d={`M${50 + x} 16c${-x * 0.4} 20 ${-x * 0.4} 52 0 72`} />)}<path d="M50 14V2" /></S>;
export const Hive = (p: P) => <S {...p}><path d="M50 8c-8 0-12 6-12 10H30c-6 8-10 16-12 24h-4c-4 10-4 20-2 30h-2v20h80V72h-2c2-10 2-20-2-30h-4c-2-8-6-16-12-24h-8c0-4-4-10-12-10z" /><path d="M30 18h40M18 42h64M12 72h76M10 92h80" /><path d="M44 92V80a6 6 0 0 1 12 0v12" className="ab-k" /></S>;
export const Pyramid = (p: P) => <S {...p}><path d="M50 6L94 94H6z" />{[30, 46, 62, 78].map((y) => <path key={y} d={`M${50 - (y - 6) * 0.5} ${y}H${50 + (y - 6) * 0.5}`} />)}<path d="M50 6V94M50 6L28 94M50 6L72 94" /></S>;
export const Bird = (p: P) => <S {...p} vb="0 0 120 80"><path d="M10 50c10-20 40-30 60-24l20-14 4 10 16 4-16 8c-4 20-30 34-60 30l-14 10 2-14c-8-2-12-6-12-10z" /><circle cx="88" cy="22" r="3" className="ab-k" /><path d="M30 46c14 4 28 2 40-6" /></S>;
export const Flame = (p: P) => <S {...p}><path d="M50 4c10 20 34 30 34 56a34 34 0 0 1-68 0c0-14 8-22 14-30 2 10 6 14 10 14C40 30 42 16 50 4z" /><path d="M50 50c6 8 14 12 14 24a14 14 0 0 1-28 0c0-8 6-14 14-24z" /></S>;
export const Bug = (p: P) => <S {...p}><ellipse cx="50" cy="56" rx="30" ry="36" /><path d="M50 20v72" />{[[38, 40], [62, 40], [36, 62], [64, 62], [44, 80], [58, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" className="ab-k" />)}<circle cx="50" cy="18" r="10" className="ab-k" /><path d="M42 10l-8-8M58 10l8-8" /></S>;
export const Mask = (p: P) => <S {...p}><path d="M20 30c0-16 14-24 30-24s30 8 30 24v20c0 22-14 40-30 40S20 72 20 50z" /><path d="M32 42c4-4 10-4 14 0M54 42c4-4 10-4 14 0M38 66c8 6 16 6 24 0" /><circle cx="50" cy="8" r="6" /></S>;
export const Trident = (p: P) => <S {...p}><path d="M50 98V30M30 10v16c0 8 8 14 20 14s20-6 20-14V10M50 4v26" /><path d="M26 14l4-6 4 6M66 14l4-6 4 6M46 8l4-6 4 6" /></S>;
export const Crest = (p: P) => (
  <svg className={`ab-crest ${p.className || ""}`} viewBox="0 0 600 220" aria-hidden>
    <path d="M10 150c40-30 80-10 120-20s70-40 110-30M590 150c-40-30-80-10-120-20s-70-40-110-30" />
    <path d="M30 168c40-20 80-4 120-14s70-34 110-26M570 168c-40-20-80-4-120-14s-70-34-110-26" />
    <path d="M250 40h100v80c0 30-24 50-50 60-26-10-50-30-50-60z" />
    <path d="M250 90h100M300 40v140" /><circle cx="275" cy="65" r="10" /><path d="M318 58l20 16M338 58l-20 16" />
    <path d="M300 10l14 26h-28z" /><path d="M230 60c-20 10-30 40-14 70M370 60c20 10 30 40 14 70" />
    <path d="M220 190h160l-10 16H230z" />
  </svg>
);
