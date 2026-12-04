// Original line-drawn tattoo flash, drawn for this replica.
type P = { className?: string };
const S = ({ children, className = "", vb = "0 0 200 260" }: { children: React.ReactNode; className?: string; vb?: string }) => (
  <svg className={`vs-flash ${className}`} viewBox={vb} aria-hidden>{children}</svg>
);

export const Rose = ({ className }: P) => (
  <S className={className}>
    <path d="M100 70c-22 0-40 16-40 38s18 40 40 40 40-18 40-40-18-38-40-38z" />
    <path d="M100 86c-12 0-22 9-22 22s10 22 22 22 22-10 22-22-10-22-22-22zM100 98c-6 0-10 5-10 10s4 10 10 10 10-4 10-10" />
    <path d="M62 100c-10-14-6-30 8-36M138 100c10-14 6-30-8-36M72 136c-8 12-6 24 4 30M128 136c8 12 6 24-4 30" />
    <path d="M100 148v100M100 190c-18-4-30 2-36 14 14 4 28 0 36-14zM100 214c16-6 30-2 38 10-14 6-30 4-38-10zM92 170l-8-6M108 230l8-4" />
  </S>
);

export const Dagger = ({ className }: P) => (
  <S className={className}>
    <path d="M100 20l12 30v120h-24V50z" />
    <path d="M100 30v136M70 170h60v12H70zM90 182h20v40H90zM100 222c-10 0-14 8-14 14s6 14 14 14 14-6 14-14-4-14-14-14z" />
    <path d="M60 120c20-20 60-20 80 0M54 128c26-24 66-24 92 0" />
    <path d="M78 100c-20 8-30 26-26 44M122 100c20 8 30 26 26 44" />
  </S>
);

export const Swallow = ({ className }: P) => (
  <S className={className} vb="0 0 260 200">
    <path d="M40 120c30-10 60-12 90 0 20-30 50-50 90-60-24 24-38 48-44 72 20 4 36 14 44 30-30-6-56-6-80 2-30 10-70 6-100-44z" />
    <path d="M130 120c-10-20-30-40-60-52 10 18 14 34 12 50M168 132l40-40M176 140l42-24M60 128c10 4 20 6 30 6M150 160l-14 26M168 160l2 30" />
    <circle cx="68" cy="116" r="3" />
  </S>
);

export const Heart = ({ className }: P) => (
  <S className={className}>
    <path d="M100 236C60 200 30 160 30 120c0-30 22-52 48-52 10 0 18 4 22 10 4-6 12-10 22-10 26 0 48 22 48 52 0 40-30 80-70 116z" />
    <path d="M86 70c-2-20 6-36 20-44M114 70c4-16 14-28 28-30M80 40l12 12M120 28l-4 16" />
    <path d="M60 120c10 20 30 36 40 70M140 110c-14 20-24 40-28 80M70 160c14-4 24-14 30-26" />
  </S>
);

export const Moth = ({ className }: P) => (
  <S className={className} vb="0 0 260 220">
    <path d="M130 50c-8 0-12 10-12 30v80c0 10 6 20 12 20s12-10 12-20V80c0-20-4-30-12-30z" />
    <path d="M118 80c-40-40-90-40-104-16 14 34 54 50 104 44M142 80c40-40 90-40 104-16-14 34-54 50-104 44M118 120c-30 10-50 36-46 70 26-6 42-30 46-50M142 120c30 10 50 36 46 70-26-6-42-30-46-50" />
    <path d="M124 52c-6-16-16-26-28-30M136 52c6-16 16-26 28-30M60 80c14 6 28 10 40 12M200 80c-14 6-28 10-40 12" />
    <circle cx="70" cy="70" r="8" /><circle cx="190" cy="70" r="8" />
  </S>
);

export const Snake = ({ className }: P) => (
  <S className={className}>
    <path d="M60 230c40 0 70-20 70-50s-60-30-60-60 30-40 60-40 40 20 40 20" />
    <path d="M78 230c40-4 66-24 66-50s-60-34-60-60 20-28 46-28c20 0 30 12 30 12" />
    <path d="M168 66c10-10 18-10 22-4s-4 16-16 20l-12 2zM190 62l12-6M190 66l12 4" />
    <path d="M100 196l10-8M98 150l12 4M124 124l4 12M150 96l2 12" />
  </S>
);

export const Eye = ({ className }: P) => (
  <S className={className} vb="0 0 240 200">
    <path d="M20 100c30-44 70-66 100-66s70 22 100 66c-30 44-70 66-100 66S50 144 20 100z" />
    <circle cx="120" cy="100" r="34" /><circle cx="120" cy="100" r="14" />
    <path d="M120 20V4M80 28l-8-14M160 28l8-14M50 44L36 32M190 44l14-12M120 166v26M100 170l-6 20M140 170l6 20" />
  </S>
);

export const Mandala = ({ className }: P) => {
  const petals = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    const x = (100 + Math.cos(a) * 62).toFixed(1);
    const y = (130 + Math.sin(a) * 62).toFixed(1);
    return <ellipse key={i} cx={x} cy={y} rx="12" ry="26" transform={`rotate(${i * 30 + 90} ${x} ${y})`} />;
  });
  return (
    <S className={className}>
      <circle cx="100" cy="130" r="90" /><circle cx="100" cy="130" r="36" /><circle cx="100" cy="130" r="18" />
      {petals}
    </S>
  );
};

export const FLASH = [Rose, Dagger, Swallow, Heart, Moth, Snake, Eye, Mandala];
