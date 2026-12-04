import type { ReactNode } from "react";

/* Calder mark: a thin open "C" ring resting on a smile line, drawn for this replica. */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={`mark ${className}`} viewBox="0 0 66 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M27 6.2a8 8 0 1 0 0 11.6" />
    <path d="M35 17.5V6.5h3.4a5.5 5.5 0 0 1 0 11H35Z" />
    <path d="M3 18c8 9.5 19 13.5 30 13.5S55 27.5 63 18" />
  </svg>
);

export const Logo = ({ className = "" }: { className?: string }) => (
  <a className={`logo ${className}`} href="#top" aria-label="Calder Dental Atelier, back to top">
    <Mark />
    <span className="logo_t"><span>Calder</span><span>Dental Atelier</span></span>
  </a>
);

export const Ico = {
  plus: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M8 1.5v13M1.5 8h13" /></svg>,
  cross: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>,
  burger: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" /></svg>,
  arrowUR: <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M3 9 9 3M4 3h5v5" /></svg>,
  chev: <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>,
  arrowL: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M13 8H3M7 4 3 8l4 4" /></svg>,
  arrowR: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>,
  phone: <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.3 1.8 6 3.6c.4.4.4 1 .1 1.4l-.9 1.1a8 8 0 0 0 4.7 4.7l1.1-.9c.4-.3 1-.3 1.4.1l1.8 1.7c.4.4.4 1.1 0 1.5l-1 1c-.7.7-1.8.9-2.7.5A12.5 12.5 0 0 1 1.3 5.5c-.4-.9-.2-2 .5-2.7l1-1c.4-.4 1.1-.4 1.5 0Z" /></svg>,
  insta: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="2.5" y="2.5" width="11" height="11" rx="3" /><circle cx="8" cy="8" r="2.6" /><circle cx="11.4" cy="4.6" r=".6" fill="currentColor" /></svg>,
  linked: <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 6h2.2v7H3zM4.1 2.5a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6ZM6.6 6h2.1v1c.3-.6 1.1-1.2 2.3-1.2 2.4 0 2.8 1.5 2.8 3.5V13h-2.2V9.8c0-.8 0-1.8-1.1-1.8s-1.3.9-1.3 1.8V13H6.6Z" /></svg>,
  send: <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg>,
};

/** label that rolls up to a copy of itself on hover */
export const Roll = ({ children, cls = "" }: { children: ReactNode; cls?: string }) => (
  <span className={`roll ${cls}`}>
    <span className="roll_t">{children}</span>
    <span className="roll_t" aria-hidden="true">{children}</span>
  </span>
);

/** pill button: label rolls, plus icon turns */
export const Btn = ({ label, href = "#book", dark = false, className = "", open, type }: { label: string; href?: string; dark?: boolean; className?: string; open?: string; type?: "submit" }) => {
  const inner = (
    <>
      <Roll cls="btn_t">{label}</Roll>
      <i className="btn_i">{Ico.plus}</i>
    </>
  );
  if (type) return <button className={`btn${dark ? " is-dark" : ""} ${className}`} type="submit">{inner}</button>;
  return <a className={`btn${dark ? " is-dark" : ""} ${className}`} href={href} data-open={open}>{inner}</a>;
};

/** text link with the two-copy roll and an optional underline wipe */
export const ULink = ({ children, href = "#", under = false, className = "" }: { children: ReactNode; href?: string; under?: boolean; className?: string }) => (
  <a className={`ulink${under ? " is-under" : ""} ${className}`} href={href}><Roll>{children}</Roll></a>
);

/** corner arrow that leaves to the top right and a new one slides in */
export const CornerArrow = () => (
  <i className="carrow" aria-hidden="true"><span>{Ico.arrowUR}</span><span>{Ico.arrowUR}</span></i>
);

/** chevron that drops out and a copy falls in */
export const Chev = () => (
  <i className="chev" aria-hidden="true"><span>{Ico.chev}</span><span>{Ico.chev}</span></i>
);
