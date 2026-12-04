import type { CatKey } from "./content";

/* Brand mark: a chair in profile reduced to one stroke of an L (back, seat, front leg). */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M2 1h5v13h9.5l5.5 9h-5.4l-3.4-5.4H7V23H2z" fill="currentColor" />
  </svg>
);

export const Logo = () => (
  <span className="lg-logo">
    <Mark className="lg-logo__mark" />
    <span className="lg-logo__word">Lindgren</span>
    <sup className="lg-logo__r">®</sup>
  </span>
);

const S = ({ d, w = 1.3, vb = "0 0 16 16" }: { d: string; w?: number; vb?: string }) => (
  <svg viewBox={vb} fill="none" aria-hidden="true"><path d={d} stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Search = () => <S d="M7 12.2A5.2 5.2 0 1 0 7 1.8a5.2 5.2 0 0 0 0 10.4zM10.8 10.8l3.7 3.7" />;
export const Chev = () => <S d="M4.5 6.5L8 10l3.5-3.5" w={1.6} />;
export const Down = () => <S d="M8 2.5v11M4 9.5l4 4 4-4" />;
export const Right = () => <S d="M2.5 8h11M9.5 4l4 4-4 4" />;
export const Burger = () => <S d="M2.5 5h11M2.5 8h11M2.5 11h11" />;
export const Close = () => <S d="M3.5 3.5l9 9M12.5 3.5l-9 9" />;
export const Dl = () => <S d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10" />;
export const Plus = () => <S d="M8 3v10M3 8h10" />;
export const Check = () => <S d="M3 8.5l3.2 3L13 4.5" />;

/* collection icons (line, 16px grid) */
export function CatIcon({ k }: { k: CatKey }) {
  const d: Record<CatKey, string> = {
    seating: "M4 1.5v12.5M4 8.5h8v5.5M4 8.5V5.5h0M12 8.5V6",
    tables: "M1.5 5h13M3.5 5v9M12.5 5v9M3.5 8.5h9",
    lighting: "M8 1.5v3M4 9a4 4 0 0 1 8 0zM6.5 11.5h3M8 9v2.5M4.5 14.5h7",
    storage: "M2 2.5h12v11H2zM2 8h12M8 2.5v11M6 5.2h.01M10 5.2h.01M6 10.8h.01M10 10.8h.01",
    editions: "M8 1.5l1.9 4 4.4.5-3.3 3 .9 4.4L8 11.2l-3.9 2.2.9-4.4-3.3-3 4.4-.5z",
  };
  return <S d={d[k]} w={1.2} />;
}

/* catalogue cover: a flat geometric drawing on a coloured card */
export const Cover = ({ color, k }: { color: string; k: CatKey }) => (
  <svg viewBox="0 0 60 80" aria-hidden="true">
    <rect width="60" height="80" fill={color} />
    <text x="5" y="9" fontSize="4" fill="#241f21" fontFamily="sans-serif">Lindgren</text>
    {k === "seating" && <path d="M14 30h8v24h22v14h-7v-7H22v7h-8z" fill="#241f21" />}
    {k === "lighting" && <path d="M30 22a16 16 0 0 1 16 16H14a16 16 0 0 1 16-16zM28 38h4v26h8v4H20v-4h8z" fill="#241f21" />}
    {k === "editions" && <path d="M12 60c4-22 12-34 22-34s14 8 14 18-6 16-14 16zM16 64h32v4H16z" fill="#241f21" />}
    {(k === "tables" || k === "storage") && <path d="M10 34h40v6H46v28h-6V40H20v28h-6V40h-4z" fill="#241f21" />}
  </svg>
);

/* line drawings for the footer */
export const DrawChair = () => (
  <svg viewBox="0 0 120 150" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.2">
    <path d="M20 10l10 70M30 80h70M100 80l4 66M30 80l-4 66M40 80l-2 40h56l-2-40M20 10l12-4 10 72" />
    <path d="M26 30l14-2M28 46l14-2M30 62l14-2M44 92h50M44 104h50" />
  </svg>
);
export const DrawLamp = () => (
  <svg viewBox="0 0 120 220" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.2">
    <path d="M30 10h60l14 46H16zM60 56v150M30 206h60M24 214h72M60 56c10 0 14 6 14 14" />
    <path d="M36 10l-6 46M48 10l-4 46M72 10l4 46M84 10l6 46" />
  </svg>
);
export const DrawTable = () => (
  <svg viewBox="0 0 260 120" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.2">
    <path d="M4 20h252v10H4zM20 30l-6 86M240 30l6 86M40 30l-4 60M220 30l4 60M30 60h200" />
    <path d="M70 20l10-12h100l10 12M90 8V2h80v6" />
  </svg>
);
export const DrawShelf = () => (
  <svg viewBox="0 0 120 240" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.2">
    <path d="M10 6h100v228H10zM10 62h100M10 118h100M10 174h100M18 234v4M102 234v4" />
    <path d="M24 30h16v32H24zM46 40h10v22H46zM70 90h24v28H70zM24 146h30v28H24zM78 200a10 10 0 1 1 0 .1" />
  </svg>
);

export const Social = ({ k }: { k: "in" | "ig" | "pin" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="12" fill="currentColor" />
    {k === "in" && <path d="M7.5 10h2v6.5h-2zM8.5 7.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM11 10h1.9v.9c.3-.6 1-1.1 2.1-1.1 2 0 2.4 1.3 2.4 3v3.7h-2v-3.3c0-.8 0-1.8-1.1-1.8s-1.3.9-1.3 1.7v3.4h-2z" fill="var(--yellow)" />}
    {k === "ig" && <><rect x="7" y="7" width="10" height="10" rx="3" fill="none" stroke="var(--yellow)" strokeWidth="1.4" /><circle cx="12" cy="12" r="2.4" fill="none" stroke="var(--yellow)" strokeWidth="1.4" /></>}
    {k === "pin" && <path d="M12.3 6.5c-3 0-4.6 2.1-4.6 3.9 0 1.1.4 2 1.3 2.4.1.1.3 0 .3-.1l.1-.6c0-.2 0-.2-.1-.4-.3-.3-.4-.8-.4-1.4 0-1.8 1.3-3.4 3.5-3.4 1.9 0 2.9 1.1 2.9 2.7 0 2-.9 3.7-2.2 3.7-.7 0-1.3-.6-1.1-1.4.2-.9.6-1.9.6-2.5 0-.6-.3-1.1-1-1.1-.8 0-1.4.8-1.4 1.9 0 .7.2 1.2.2 1.2l-1 4c-.2 1-.1 2.1 0 2.6h.2c.3-.4 1.1-1.5 1.3-2.2l.5-2c.3.5 1 .9 1.8.9 2.4 0 4-2.2 4-5.1 0-2.2-1.9-4.3-4.8-4.3z" fill="var(--yellow)" />}
  </svg>
);
