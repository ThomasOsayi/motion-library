import type { ReactNode } from "react";

/* Dockline mark: a rounded block with three dock-door slits. Original, not the reference's mark. */
export const Mark = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="currentColor" fillRule="evenodd" d="M12 0h24c6.6 0 12 5.4 12 12v24c0 6.6-5.4 12-12 12H12C5.4 48 0 42.6 0 36V12C0 5.4 5.4 0 12 0Zm-1 12.5v5.5h17.5c3.1 0 5.5 2.4 5.5 5.5v1c0 3.1-2.4 5.5-5.5 5.5H11v5.5h17.5c6.1 0 11-4.9 11-11v-1c0-6.1-4.9-11-11-11H11Zm0 9v5h16.5a2.5 2.5 0 0 0 0-5H11Z" />
  </svg>
);

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`logo ${className}`}><Mark className="logo-mark" /><span className="logo-word">Dockline</span></span>
);

/* The curved "tab" between sections. `hang`: a tab in the colour of the section above, hanging into
   the next one. `cut`: the inverse, drawn in the top band of the section below (whose own background
   starts under the band), so whatever sits behind (a parallaxed film, a photo) shows through the tab. */
export const Notch = ({ cut = false, className = "" }: { cut?: boolean; className?: string }) => (
  <svg className={`notch ${cut ? "is-cut" : "is-hang"} ${className}`} viewBox="0 0 1280 28" preserveAspectRatio="none" aria-hidden="true">
    <path fill="currentColor" d={cut ? "M0 0H214C242 0 248 28 278 28H1002C1032 28 1038 0 1066 0H1280V28.5H0Z" : "M0 0H1280L1066 0C1038 0 1032 28 1002 28H278C248 28 242 0 214 0Z"} />
  </svg>
);

type IconName = "chev" | "chevR" | "chevL" | "arrow" | "plus" | "back" | "in" | "x" | "yt";
export const Icon = ({ n, className = "" }: { n: IconName; className?: string }) => {
  const p: Record<IconName, ReactNode> = {
    chev: <path d="M3 5.5 7 9.5l4-4" />,
    chevR: <path d="m5.5 3 4 4-4 4" />,
    chevL: <path d="m8.5 3-4 4 4 4" />,
    arrow: <path d="M4 10 10 4M5 4h5v5" />,
    plus: <path d="M7 1v12M1 7h12" />,
    back: <path d="m8.5 3-4 4 4 4" />,
    in: <><rect x="1.5" y="1.5" width="11" height="11" rx="1.5" fill="currentColor" stroke="none" /><path d="M4.5 6v4M4.5 4.2v.1M6.8 10V6m0 1.6c0-1 .7-1.6 1.6-1.6.9 0 1.4.6 1.4 1.6V10" stroke="#052424" /></>,
    x: <path d="m2 2 10 10M12 2 2 12" />,
    yt: <><rect x="1" y="3" width="12" height="8" rx="2.2" fill="currentColor" stroke="none" /><path d="m6 5.4 2.8 1.6L6 8.6Z" fill="#052424" stroke="none" /></>,
  };
  return (
    <svg className={`ico ${className}`} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p[n]}</svg>
  );
};

/* rolling link label with the lime underline the reference uses on hover */
export const Label = ({ children }: { children: ReactNode }) => <span className="ul">{children}</span>;
