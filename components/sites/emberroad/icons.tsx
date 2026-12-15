// Line icons drawn for Ember Road (1.5px strokes, currentColor).
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const ArrowR = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path {...S} d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowL = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path {...S} d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const Heart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path {...S} d="M12 20s-7.5-4.6-9-9.6C2 6.9 4.3 4.5 7 4.5c2 0 3.6 1.2 5 3 1.4-1.8 3-3 5-3 2.7 0 5 2.4 4 5.9-1.5 5-9 9.6-9 9.6z" /></svg>
);
export const Search = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle {...S} cx="10.5" cy="10.5" r="7" /><path {...S} d="M15.8 15.8 21 21" /></svg>
);
export const Burger = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path {...S} d="M6 11h20M6 16h20M6 21h20" /></svg>
);
export const Close = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true"><path {...S} d="M9 9l14 14M23 9 9 23" /></svg>
);
export const Pin = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path {...S} d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" /><circle {...S} cx="12" cy="9.8" r="2.3" /></svg>
);
export const Sparkle = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path {...S} d="M10 3.5 11.6 8.4 16.5 10 11.6 11.6 10 16.5 8.4 11.6 3.5 10 8.4 8.4z" /><path {...S} d="M18 14.5l.8 2.2 2.2.8-2.2.8L18 20.5l-.8-2.2-2.2-.8 2.2-.8z" /></svg>
);
export const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z" /></svg>
);
export const Down = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path {...S} d="M12 4v15M6 13l6 6 6-6" /></svg>
);
/** Dashed ring used behind every round icon button (dash 1, gap 3, like the reference). */
export const Ring = () => (
  <svg viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="24" fill="none" stroke="currentColor" strokeDasharray="1 3" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
);
/** Ornate divider: hairlines either side of four small dots. */
export const Ornament = () => (
  <svg viewBox="0 0 200 10" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <path d="M0 5h84M116 5h84" stroke="currentColor" strokeWidth=".8" opacity=".55" />
    {[89, 96.3, 103.7, 111].map((x) => <path key={x} d={`M${x} 2.6 ${x + 2.4} 5 ${x} 7.4 ${x - 2.4} 5z`} fill="currentColor" />)}
  </svg>
);
export const Social = ({ k }: { k: string }) => {
  if (k === "Instagram") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...S} x="4" y="4" width="16" height="16" rx="4.5" /><circle {...S} cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".9" fill="currentColor" /></svg>;
  if (k === "Pinterest") return <svg viewBox="0 0 24 24" aria-hidden="true"><circle {...S} cx="12" cy="12" r="8.5" /><path {...S} d="M11 9.5c.6-1.3 3.8-1.4 4.1.9.3 2.4-1.6 4-3.2 3.3M11.6 10.5 9.6 19" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect {...S} x="3" y="6" width="18" height="12" rx="3.5" /><path fill="currentColor" d="M10.3 9.3v5.4L15 12z" /></svg>;
};
