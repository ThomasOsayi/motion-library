/* Marks and icons for the Halberg Lowe replica. All drawn for this replica. */

/** "H" with a dot: two heavy stems, a lowered crossbar and a full circle, on a 117 x 71 box */
export const Logo = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 117 71" aria-hidden="true">
    <path d="M0 0h21v27h22V0h21v71H43V44H21v27H0z" />
    <circle cx="94" cy="44" r="21" />
  </svg>
);

export const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`wordmark ${className}`}>HALBERG LOWE</span>
);

export const Ico = {
  ne: <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true"><path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" /></svg>,
  down: <svg viewBox="0 0 12 14" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><path d="M6 1v12M1.5 8.5 6 13l4.5-4.5" /></svg>,
  burger: <svg viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><path d="M2 3h16M2 9h16" /></svg>,
  close: <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" /></svg>,
};

/** fictional award mark, greyscale card (no real awards or brands) */
export const Award = ({ top, mid, year, dark, grey }: { top: string; mid: string; year: string; dark?: boolean; grey?: boolean }) => (
  <div className={`award${dark ? " is-dark" : ""}${grey ? " is-grey" : ""}`} aria-label={`${top} ${mid} ${year} (sample)`}>
    <span className="award_top">{top}</span>
    <span className="award_mid">{mid}</span>
    <span className="award_year">{year}</span>
  </div>
);
