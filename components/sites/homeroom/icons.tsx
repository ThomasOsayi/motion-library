// Simple line icons drawn for this replica (24px grid, stroke = currentColor).
const P: Record<string, React.ReactNode> = {
  back: <path d="M14.5 6 8.5 12l6 6" />,
  bag: <><path d="M6 8h12l-1 12H7L6 8Z" /><path d="M9 8V7a3 3 0 0 1 6 0v1" /></>,
  spark: <path d="M12 4c.6 3.8 2.2 5.4 6 6-3.8.6-5.4 2.2-6 6-.6-3.8-2.2-5.4-6-6 3.8-.6 5.4-2.2 6-6Z" />,
  split: <><rect x="4.5" y="5" width="15" height="14" rx="2" /><path d="M12 3v18" /></>,
  film: <><rect x="4" y="6" width="16" height="12" rx="2" /><path d="M10 9.5v5l4.5-2.5L10 9.5Z" /></>,
  swatch: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="3.5" /><rect x="4" y="13" width="7" height="7" rx="3.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  plan: <><path d="M4 5h16v14H4z" /><path d="M11 5v6H4M15 19v-5h5" /></>,
  sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" /></>,
  up: <path d="M7.5 11v8.5H5V11h2.5Zm0 0 3.6-6.2a1.6 1.6 0 0 1 2.9 1.1l-.6 3.6h4.3a1.8 1.8 0 0 1 1.7 2.2l-1.4 6a2 2 0 0 1-2 1.6H7.5" />,
  down: <path d="M16.5 13V4.5H19V13h-2.5Zm0 0-3.6 6.2a1.6 1.6 0 0 1-2.9-1.1l.6-3.6H6.3a1.8 1.8 0 0 1-1.7-2.2l1.4-6A2 2 0 0 1 8 4.7h8.5" />,
  save: <><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><path d="M5 19h14" /></>,
  send: <path d="m4 11 16-7-6 16-2.5-6.5L4 11Z" />,
  eye: <><path d="M3 12s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6Z" /><circle cx="12" cy="12" r="2.6" /></>,
  scan: <><path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3" /><circle cx="12" cy="12" r="1.4" /></>,
  chev: <path d="m9.5 6 6 6-6 6" />,
  chevd: <path d="m6 9.5 6 6 6-6" />,
  heart: <path d="M12 19s-7-4.3-7-9.3A3.8 3.8 0 0 1 12 7.6a3.8 3.8 0 0 1 7 2.1C19 14.7 12 19 12 19Z" />,
  home: <><path d="M4.5 10.5 12 4.5l7.5 6V19a1 1 0 0 1-1 1h-4v-5.5h-5V20h-4a1 1 0 0 1-1-1v-8.5Z" /></>,
  rooms: <><path d="M5 19V8.5L12 5v14" /><path d="M12 9.5 19 7v12H5" /></>,
  chat: <><path d="M5 17.5V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H8.5L5 20v-2.5Z" /></>,
  play: <path d="M8 5.5v13L18.5 12 8 5.5Z" fill="currentColor" />,
  mute: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z" /><path d="m16 9.5 5 5M21 9.5l-5 5" /></>,
  loud: <><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4v-5Z" /><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" /></>,
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  prev: <path d="M14.5 6 8.5 12l6 6" />,
  next: <path d="m9.5 6 6 6-6 6" />,
  ig: <><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".6" fill="currentColor" /></>,
  fb: <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6H14v-6h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5Z" />,
  pin: <><circle cx="12" cy="12" r="8" /><path d="M11 9.5c2.5-1.5 5 .3 4 3-1 2.4-3.6 1.6-3.6.6m.6-2.6-2.5 8" /></>,
  tt: <path d="M13.5 4v10.5a3 3 0 1 1-3-3M13.5 4c.5 2.3 2 3.8 4.5 4" />,
  x: <path d="M5 5l14 14M19 5 5 19" />,
  apple: <path d="M15.6 4c.1 1.2-.4 2.3-1.1 3.1-.7.8-1.8 1.3-2.8 1.2-.1-1.1.4-2.3 1.1-3 .8-.8 1.9-1.3 2.8-1.3Zm2.8 12.6c-.5 1.1-.7 1.6-1.4 2.6-.9 1.4-2.2 3.1-3.8 3.1-1.4 0-1.8-.9-3.7-.9s-2.3.9-3.7.9c-1.6 0-2.8-1.6-3.7-2.9C-.1 15.6 0 10.7 2.6 9c1-.7 2.2-1.1 3.4-1.1 1.4 0 2.3.9 3.6.9 1.2 0 1.9-.9 3.6-.9 1.1 0 2.4.6 3.3 1.7-2.9 1.6-2.4 5.8.5 7Z" fill="currentColor" stroke="none" transform="translate(2 0) scale(.9)" />,
  droid: <><path d="M5 18V11a7 7 0 0 1 14 0v7H5Z" /><path d="M8 5 6.5 3M16 5l1.5-2" /><circle cx="9" cy="9.5" r=".6" fill="currentColor" /><circle cx="15" cy="9.5" r=".6" fill="currentColor" /></>,
};

export function Icon({ n, className, sw = 1.5 }: { n: string; className?: string; sw?: number }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[n]}
    </svg>
  );
}

/* status bar glyphs */
export function Levels() {
  return (
    <span className="hr-ph-levels">
      <svg viewBox="0 0 19 12" className="hr-sb-cell"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5.3" y="5.5" width="3" height="6.5" rx="1" /><rect x="10.6" y="3" width="3" height="9" rx="1" /><rect x="15.9" y="0" width="3" height="12" rx="1" /></svg>
      <svg viewBox="0 0 17 12" className="hr-sb-wifi"><path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.3-1.3A10.8 10.8 0 0 0 8.5.4 10.8 10.8 0 0 0 .9 3.5l1.3 1.3a9 9 0 0 1 6.3-2.5Zm0 3.7c1.4 0 2.7.5 3.7 1.5l1.3-1.3a7 7 0 0 0-10 0l1.3 1.3c1-1 2.3-1.5 3.7-1.5Zm0 3.6c.5 0 1 .2 1.3.5L8.5 11.4 7.2 10.1c.3-.3.8-.5 1.3-.5Z" /></svg>
      <svg viewBox="0 0 27 13" className="hr-sb-batt"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="20" height="9" rx="2" /><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" opacity=".5" /></svg>
    </span>
  );
}
