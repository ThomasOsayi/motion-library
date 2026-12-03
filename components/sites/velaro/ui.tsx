import type { ReactNode } from "react";
import { RotatingBadge } from "@/lib/patterns/rotating-badge";
import { BRAND } from "./content";

/* Velaro mark: an arched doorway with a rising sun and two swells. Drawn for this replica. */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={`mark ${className}`} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 40V22a12 12 0 0 1 24 0v18" />
    <path d="M17 40V23.5a7 7 0 0 1 14 0V40" />
    <path d="M19.5 31.5a4.5 4.5 0 0 1 9 0" />
    <path d="M6 40h36" />
    <path d="M9 44.5c3 0 3-1.6 6-1.6s3 1.6 6 1.6 3-1.6 6-1.6 3 1.6 6 1.6 3-1.6 6-1.6" strokeWidth="1.2" />
    <circle cx="24" cy="5" r="1.6" fill="currentColor" stroke="none" />
  </svg>
);

export const Badge = () => (
  <RotatingBadge text={BRAND.badge} id="vl-badge" className="badge" fontSize={8.6} spacing={0.36}>
    <Mark />
  </RotatingBadge>
);

export const Ico = {
  arrowL: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5" /></svg>,
  arrowR: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" /></svg>,
  plus: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M8 2v12" data-v /><path d="M2 8h12" /></svg>,
  down: <svg viewBox="0 0 48 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M48 6H1M6 1 1 6l5 5" /></svg>,
  dots: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="6" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="12" cy="18" r="1.4" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>,
  quote: <svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><path d="M8 34c0-8 3.4-14.6 10.4-19.6l1.8 2.2C15.8 20 13.8 23.6 13.6 27.6c4 .2 6.6 2.6 6.6 6.2 0 3.6-2.8 6.2-6.4 6.2C10.2 40 8 37.6 8 34Zm18 0c0-8 3.4-14.6 10.4-19.6l1.8 2.2c-4.4 3.4-6.4 7-6.6 11 4 .2 6.6 2.6 6.6 6.2 0 3.6-2.8 6.2-6.4 6.2-3.6 0-5.8-2.4-5.8-6Z" /></svg>,
};

/** label shown twice for the vertical roll hover (CSS line roll, or JS char roll with data-roll="chars") */
export const Roll = ({ children, cls = "l2", chars = false }: { children: ReactNode; cls?: string; chars?: boolean }) => (
  <span className="roll" data-roll={chars ? "chars" : "line"}>
    <span className={`roll_t ${cls}`}>{children}</span>
    <span className={`roll_t is-2 ${cls}`} aria-hidden="true">{children}</span>
  </span>
);

/** underlined link: chars flip out and back in, underline wipes */
export const ULink = ({ children, href = "#", cls = "h6", onClick, data }: { children: ReactNode; href?: string; cls?: string; onClick?: () => void; data?: Record<string, string> }) => (
  <a className="ulink" href={href} data-ulink onClick={onClick ? (e) => { e.preventDefault(); onClick(); } : undefined} {...data}>
    <span className={`ulink_t ${cls}`}>{children}</span>
    <span className={`ulink_t is-2 ${cls}`} aria-hidden="true">{children}</span>
  </a>
);

export const CircleBtn = ({ label, href = "#homes", onClick, className = "" }: { label: string; href?: string; onClick?: () => void; className?: string }) => (
  <div className={`cbtn ${className}`} data-magnetic>
    <div className="cbtn_label" data-magnetic-inner>
      <Roll cls="l1" chars>{label}</Roll>
    </div>
    <svg className="cbtn_bg" viewBox="0 0 214 214" fill="none" aria-hidden="true">
      <circle className="cbtn_track" cx="107" cy="107" r="103.5" />
      <circle className="cbtn_arc" cx="107" cy="107" r="103.5" pathLength={100} transform="rotate(200 107 107)" />
      <circle className="cbtn_arc" cx="107" cy="107" r="103.5" pathLength={100} transform="rotate(20 107 107)" />
    </svg>
    <a className="cbtn_link" href={href} aria-label={label} onClick={onClick ? (e) => { e.preventDefault(); onClick(); } : undefined} />
  </div>
);

export const PillBtn = ({ label, href = "#homes" }: { label: string; href?: string }) => (
  <a className="pill" href={href}>
    <span className="pill_bg"><span className="pill_fill" /></span>
    <span className="pill_t l1">{label}</span>
  </a>
);

export const Pag = ({ light = false }: { light?: boolean }) => (
  <div className={`pag${light ? " is-light" : ""}`} data-s="pag">
    <button className="pag_prev" data-s="prev" aria-label="Previous">
      <i className="ico16">{Ico.arrowL}</i>
      <span className="pag_n l1" data-s="cur">1</span>
    </button>
    <span className="pag_bar"><span className="pag_fill" data-s="bar" /></span>
    <button className="pag_next" data-s="next" aria-label="Next">
      <span className="pag_n l1" data-s="nxt">2</span>
      <i className="ico16">{Ico.arrowR}</i>
    </button>
  </div>
);

/** thin frame with concave corners (preloader, cookie card, modals) */
export const Decor = ({ className = "" }: { className?: string }) => (
  <div className={`decor ${className}`} aria-hidden="true">
    <i className="decor_t" /><i className="decor_b" /><i className="decor_l" /><i className="decor_r" />
    <i className="decor_c tl" /><i className="decor_c tr" /><i className="decor_c bl" /><i className="decor_c br" />
  </div>
);
