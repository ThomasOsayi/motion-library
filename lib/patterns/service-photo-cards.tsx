/* Pattern: service-photo-cards (see PATTERNS.md). No dependencies.
   "What do you need?" index for a professional service: a 3-up grid of plain photo cards (4:3 photo, title,
   one-line description, small spaced-caps link with a north-east arrow), each card one link. Hover nudges the
   photo to scale 1.015 (.5s) and turns the title the accent colour; the link stays accent. Under 800px the grid
   is one column and photos go 16:9. Pair with ledgerReveal() (credential-table) so each card's bottom rule
   draws in and its parts fade in on a per-section stagger, as on the reference.

   <ServicePhotoCards items={[{ title, desc, link, href, img, alt }]} accent="#b14d2b" ink="#131a24" />  */

import type { CSSProperties } from "react";

export type ServiceCard = { title: string; desc: string; link: string; href?: string; img: string; alt?: string };
export type ServicePhotoCardsProps = {
  items: ServiceCard[];
  accent?: string;
  ink?: string;
  body?: string;
  columns?: number;
  gap?: string;
  ratio?: string;        // desktop photo aspect ratio
  mobileRatio?: string;
  reveal?: boolean;      // adds data-ledger-row for ledgerReveal()
  line?: string;
  onNavigate?: (href: string) => void;
};

export const NorthEast = ({ size = 11 }: { size?: number }) => (
  <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true"><path d="M2.5 9.5l7-7M4 2.5h5.5V8" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
);

export function ServicePhotoCards({ items, accent = "#b14d2b", ink = "#131a24", body = "#414b58", columns = 3, gap = "clamp(1rem, 2.5vw, 1.75rem)", ratio = "4 / 3", mobileRatio = "16 / 9", reveal = true, line = "#e3e0d6", onNavigate }: ServicePhotoCardsProps) {
  const vars = { "--spc-accent": accent, "--spc-ink": ink, "--spc-body": body, "--spc-cols": columns, "--spc-gap": gap, "--spc-ratio": ratio, "--spc-mratio": mobileRatio } as CSSProperties;
  return (
    <div className="spc-grid" style={vars}>
      <style>{`
        .spc-grid { display: grid; grid-template-columns: repeat(var(--spc-cols), minmax(0, 1fr)); gap: var(--spc-gap); }
        .spc-card { display: flex; flex-direction: column; text-decoration: none; color: inherit; }
        .spc-media { display: block; aspect-ratio: var(--spc-ratio); overflow: hidden; border-radius: 2px; background: #e9e5dc; transition: transform .5s cubic-bezier(.22,1,.36,1); }
        .spc-media img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .spc-card:hover .spc-media { transform: scale(1.015); }
        .spc-title { margin-top: 1.05rem; font-weight: 500; letter-spacing: -.01em; font-size: 1.3rem; line-height: 1.65; color: var(--spc-ink); transition: color .2s; }
        .spc-card:hover .spc-title { color: var(--spc-accent); }
        .spc-desc { margin-top: .3rem; color: var(--spc-body); font-size: .95rem; line-height: 1.55; }
        .spc-go { margin-top: .55rem; display: inline-flex; align-items: center; gap: .4rem; padding-block: .6rem; font-size: .72rem; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; color: var(--spc-accent); white-space: nowrap; line-height: 1.65; }
        @media (max-width: 800px) { .spc-grid { grid-template-columns: 1fr; gap: 1.6rem; } .spc-media { aspect-ratio: var(--spc-mratio); } }
      `}</style>
      {items.map((it) => (
        <a key={it.title} className="spc-card" href={it.href ?? "#"} data-ledger-row={reveal ? "" : undefined} data-ledger-line={line}
          onClick={(e) => { if (onNavigate) { e.preventDefault(); onNavigate(it.href ?? "#"); } }}>
          <span className="spc-media" aria-hidden="true"><img src={it.img} alt={it.alt ?? ""} loading="lazy" decoding="async" /></span>
          <span className="spc-title">{it.title}</span>
          <span className="spc-desc">{it.desc}</span>
          <span className="spc-go">{it.link} <NorthEast /></span>
        </a>
      ))}
    </div>
  );
}
