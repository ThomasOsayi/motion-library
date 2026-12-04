/* Markup pieces for Moko Mania (DOM chrome over the WebGL canvas). */
import { CHAPTERS, UI, type Lang } from "./content";

export const L = (k: keyof typeof UI, lang: Lang) => UI[k][lang];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className={`mk-logo${dark ? " is-dark" : ""}`} aria-label="Moko Mania">
      <span className="mk-logo__row">{"moko".split("").map((c, i) => <span key={i} className="mk-logo__l" data-l>{c}</span>)}</span>
      <span className="mk-logo__row">{"mania".split("").map((c, i) => <span key={i} className="mk-logo__l" data-l>{c}</span>)}</span>
    </span>
  );
}

/* the frog-head loader icon: black disc, cream head, parts that pop in turn */
export function FrogIcon() {
  return (
    <svg className="mk-pre__frog" viewBox="-110 -110 220 220" aria-hidden>
      <circle r="100" fill="#171717" />
      <g data-wiggle>
        <path data-part d="M-76,22C-80,-12 -66,-26 -56,-30C-64,-62 -36,-80 -22,-64C-10,-54 10,-54 22,-64C36,-80 64,-62 56,-30C66,-26 80,-12 76,22C72,62 40,74 0,74C-40,74 -72,62 -76,22Z" fill="#fde9df" />
        <circle data-part cx="-38" cy="-42" r="11" fill="#171717" />
        <circle data-part cx="38" cy="-42" r="11" fill="#171717" />
        <path data-part d="M-26,22Q0,44 26,22" fill="none" stroke="#171717" strokeWidth="9" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Vinyl() {
  const text = "MOKO MANIA ! YOUR INTERACTIVE COMIC ! MOKO MANIA ! ";
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden>
      <defs><path id="mkvc" d="M0,-66A66,66 0 1 1 -0.1,-66Z" /></defs>
      <circle r="98" fill="#1d1d1d" />
      {[88, 80, 72].map((r) => <circle key={r} r={r} fill="none" stroke="#2c2c2c" strokeWidth="1.5" />)}
      <text fill="#feece3" fontSize="13.5" fontWeight="700" letterSpacing="1.6"><textPath href="#mkvc">{text}</textPath></text>
      <circle r="44" fill="#ff7a12" stroke="#171717" strokeWidth="3" />
      <path d="M-30,6C-32,-6 -26,-12 -20,-14C-24,-28 -12,-36 -6,-28C-2,-24 2,-24 6,-28C12,-36 24,-28 20,-14C26,-12 32,-6 30,6C28,22 14,28 0,28C-14,28 -28,22 -30,6Z" fill="#f08fc4" stroke="#171717" strokeWidth="3" />
      <circle r="6" fill="#feece3" stroke="#171717" strokeWidth="2" />
    </svg>
  );
}

export const IconPlay = () => <svg viewBox="0 0 24 24" aria-hidden><path d="M6 3.5v17l14-8.5z" fill="currentColor" /></svg>;
export const IconPause = () => <svg viewBox="0 0 24 24" aria-hidden><path d="M5 3h5v18H5zM14 3h5v18h-5z" fill="currentColor" /></svg>;
export const IconPrev = () => <svg viewBox="0 0 12 12" aria-hidden><path d="M2 1h1.6v10H2zM11 1v10L4.6 6z" fill="currentColor" /></svg>;
export const IconNext = () => <svg viewBox="0 0 12 12" aria-hidden><path d="M10 1H8.4v10H10zM1 1v10l6.4-5z" fill="currentColor" /></svg>;
export const IconLock = () => <svg viewBox="0 0 24 30" aria-hidden><path d="M6 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="currentColor" strokeWidth="3" /><rect x="2" y="12" width="20" height="16" rx="4" fill="currentColor" /></svg>;
export const IconFull = () => (
  <svg viewBox="0 0 20 20" aria-hidden><path d="M0 0h6v2.4H2.4V6H0zM14 0h6v6h-2.4V2.4H14zM0 14h2.4v3.6H6V20H0zM17.6 14H20v6h-6v-2.4h3.6z" /></svg>
);
export const Chevron = ({ left = false }: { left?: boolean }) => (
  <svg viewBox="0 0 10 16" aria-hidden><path d={left ? "M8 1L2 8l6 7" : "M2 1l6 7-6 7"} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const trackName = (i: number, lang: Lang) => `${String(i + 1).padStart(2, "0")}.${CHAPTERS[i].title[lang]}`;
