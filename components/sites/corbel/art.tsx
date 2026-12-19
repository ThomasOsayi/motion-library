/* Corbel Talent marks and icons, drawn for this replica. */

export function Logo({ className = "" }: { className?: string }) {
  // a stepped corbel bracket (three courses stepping out) beside a lowercase wordmark
  return (
    <svg className={className} viewBox="0 0 132 56" width="132" height="56" aria-hidden="true">
      <g fill="currentColor">
        <rect x="2" y="8" width="14" height="40" rx="3" />
        <rect x="19" y="8" width="20" height="11" rx="3" />
        <rect x="19" y="22" width="13" height="11" rx="3" />
        <rect x="19" y="36" width="6" height="12" rx="3" />
      </g>
      <text x="47" y="33" fill="currentColor" fontFamily="var(--cb-sans), Arial, sans-serif" fontWeight="700" fontSize="25" letterSpacing="-1.2">corbel</text>
      <text x="48" y="47" fill="currentColor" fontFamily="var(--cb-sans), Arial, sans-serif" fontWeight="500" fontSize="9.5" letterSpacing="3.1">TALENT</text>
    </svg>
  );
}

export const User = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="6.5" r="3.6" /><path d="M3 18c.8-3.8 3.6-5.6 7-5.6s6.2 1.8 7 5.6" strokeLinecap="round" /></svg>
);
export const Globe = () => (
  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="10" cy="10" r="8" /><ellipse cx="10" cy="10" rx="3.4" ry="8" /><path d="M2 10h16" /></svg>
);
export const Caret = () => (
  <svg viewBox="0 0 10 6" width="10" height="6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M1 1l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Plus = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><line x1="6" y1="1" x2="6" y2="11" /><line x1="1" y1="6" x2="11" y2="6" /></svg>
);
export const ArrowUR = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const ChevL = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M7.5 2L3.5 6l4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const ChevR = () => (
  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4.5 2l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** a rounded notch cut out of the portrait's bottom-right corner (filled with the page colour, with
 *  concave fillets where it meets the photo edges) holding two quote marks */
export const QuoteNotch = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
    <path className="qn-cut" d="M120 0C120 22 112 40 90 40H72C54 40 40 54 40 72V90C40 112 22 120 0 120H122V0Z" />
    <g className="qn-mark">
      <path d="M62 98V86c0-9 4-16 12-20l3 5c-4 3-6 6-6 9h6v18z" />
      <path d="M84 98V86c0-9 4-16 12-20l3 5c-4 3-6 6-6 9h6v18z" />
    </g>
  </svg>
);
