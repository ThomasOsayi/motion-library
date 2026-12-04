import type { ReactNode } from "react";

/* split-tail arrow: a stem whose head is two curves meeting at the tip (points down by default) */
export function Arrow({ dir = "down", className }: { dir?: "down" | "right" | "left" | "up"; className?: string }) {
  const rot = { down: 0, left: 90, up: 180, right: -90 }[dir];
  return (
    <svg className={`vo-arrow ${className ?? ""}`} viewBox="0 0 40 40" fill="none" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M20 5V35" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 24.5C14 24.5 20 29 20 35C20 29 26 24.5 33 24.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* label + round button; tone: red (filled), line (outline) */
export function RoundCta({ label, tone = "red", dir = "down", href = "#", className, onClick }: { label: string; tone?: "red" | "line"; dir?: "down" | "right"; href?: string; className?: string; onClick?: () => void }) {
  return (
    <a className={`vo-cta is-${tone} ${className ?? ""}`} href={href} onClick={(e) => { if (onClick) { e.preventDefault(); onClick(); } }}>
      <strong className="vo-cta_l">{label}</strong>
      <span className="vo-cta_r" data-magic={tone === "red" ? "ring" : ""}><Arrow dir={dir} /></span>
    </a>
  );
}

export const Oval = ({ children }: { children: ReactNode }) => <span className="vo-oval">{children}</span>;

export function Ham() {
  return (
    <svg className="vo-ham" viewBox="0 0 32 26" aria-hidden="true">
      <rect className="l1" x="2" y="2" width="28" height="2" />
      <rect className="l2" x="2" y="12" width="28" height="2" />
      <rect className="l3" x="2" y="22" width="28" height="2" />
    </svg>
  );
}

/* an original heraldic crest: crown, shield quartered with a fox mask, vines and scroll curls */
export function Crest({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 232" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      {/* crown */}
      <path d="M44 40 L52 14 L66 30 L80 6 L94 30 L108 14 L116 40 Z" />
      <path d="M44 40 H116 V50 H44 Z" />
      {[52, 66, 80, 94, 108].map((x) => <circle key={x} cx={x} cy={45} r="2.2" />)}
      <circle cx="80" cy="6" r="3" /><circle cx="52" cy="14" r="2.4" /><circle cx="108" cy="14" r="2.4" />
      {/* mantling curls */}
      <path d="M40 62 C14 60 8 86 22 98 C30 105 40 98 36 90 C33 84 24 88 28 93" />
      <path d="M120 62 C146 60 152 86 138 98 C130 105 120 98 124 90 C127 84 136 88 132 93" />
      <path d="M30 120 C6 128 8 160 26 166 C38 170 44 158 36 152 C30 148 24 156 30 160" />
      <path d="M130 120 C154 128 152 160 134 166 C122 170 116 158 124 152 C130 148 136 156 130 160" />
      <path d="M36 196 C30 210 42 222 56 214 M124 196 C130 210 118 222 104 214" />
      {/* shield */}
      <path d="M40 56 H120 V128 C120 168 100 188 80 200 C60 188 40 168 40 128 Z" />
      <path d="M46 62 H114 V128 C114 162 97 180 80 192 C63 180 46 162 46 128 Z" />
      <path d="M80 62 V192 M46 120 H114" />
      {/* fox mask (top left) */}
      <path d="M54 74 L60 92 L64 84 L68 92 L74 74 L68 100 L64 108 L60 100 Z" />
      <circle cx="61" cy="95" r="1" /><circle cx="67" cy="95" r="1" />
      {/* vine leaf (top right) */}
      <path d="M97 72 C88 80 88 96 97 104 C106 96 106 80 97 72 Z M97 76 V112" />
      <path d="M91 88 L97 92 L103 88 M91 96 L97 100 L103 96" />
      {/* grapes (bottom left) */}
      {[[58, 132], [66, 132], [74, 132], [62, 139], [70, 139], [66, 146], [62, 153 - 1], [70, 152]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" />)}
      <path d="M66 128 C66 124 70 122 73 124" />
      {/* tower (bottom right) */}
      <path d="M88 168 V136 H106 V168 M88 136 V130 H92 V134 H96 V130 H100 V134 H104 V130 H106 V136 M95 168 V156 C95 152 99 152 99 156 V168" />
      {/* ribbon */}
      <path d="M30 206 C50 198 64 214 80 206 C96 198 110 214 130 206 L136 220 C116 228 100 212 80 220 C60 228 44 212 24 220 Z" />
    </svg>
  );
}

/* topographic contour lines, deterministic */
export function Contours({ className }: { className?: string }) {
  const lines: string[] = [];
  for (let i = 0; i < 16; i++) {
    const y0 = 60 + i * 16;
    let d = `M-20 ${y0}`;
    for (let x = 0; x <= 1220; x += 40) {
      const y = y0 + Math.sin(x / 140 + i * 0.6) * (14 + i) + Math.sin(x / 57 + i * 1.7) * 6;
      d += ` L${x} ${y.toFixed(1)}`;
    }
    lines.push(d);
  }
  const rings = [0, 1, 2, 3, 4].map((k) => ({ cx: 300 + k * 0, cy: 230, rx: 30 + k * 22, ry: 14 + k * 11 }));
  return (
    <svg className={className} viewBox="0 0 1200 360" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      {lines.map((d, i) => <path key={i} d={d} />)}
      {rings.map((r, i) => <ellipse key={i} {...r} />)}
      {rings.slice(0, 3).map((r, i) => <ellipse key={`b${i}`} cx={880} cy={300} rx={r.rx * 0.8} ry={r.ry * 0.7} />)}
    </svg>
  );
}

/* compass rose ring with ticks, cardinal letters and dots around a photo disc */
export function Compass({ src, label, meta }: { src: string; label: string; meta: string }) {
  const ticks = Array.from({ length: 8 }, (_, i) => i * 45 + 22.5);
  const dots = [200, 228, 256, 290, 318, 120, 150];
  return (
    <div className="vo-compass">
      <svg className="vo-compass_ring" viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle cx="200" cy="200" r="150" stroke="currentColor" strokeWidth="1" />
        <circle cx="200" cy="200" r="134" stroke="currentColor" strokeWidth="1" />
        {ticks.map((a) => {
          const r = (a * Math.PI) / 180;
          return <line key={a} x1={200 + Math.cos(r) * 134} y1={200 + Math.sin(r) * 134} x2={200 + Math.cos(r) * 150} y2={200 + Math.sin(r) * 150} stroke="currentColor" />;
        })}
        {dots.map((a) => { const r = (a * Math.PI) / 180; return <circle key={a} cx={200 + Math.cos(r) * 178} cy={200 + Math.sin(r) * 178} r="2.6" fill="currentColor" />; })}
        <text x="200" y="28" className="ltr">N</text>
        <text x="382" y="208" className="ltr">E</text>
        <text x="200" y="392" className="ltr">S</text>
        <text x="16" y="208" className="ltr">W</text>
      </svg>
      <div className="vo-compass_disc">
        <img src={src} alt="" loading="lazy" />
        <div className="vo-compass_txt">
          <strong>{label}</strong>
          <i />
          <span>{meta}</span>
        </div>
      </div>
    </div>
  );
}

export function Close() {
  return (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
      <path d="M8 8L32 32M32 8L8 32" />
    </svg>
  );
}
