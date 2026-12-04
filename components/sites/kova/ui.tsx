// Small UI pieces for the Kova replica: wordmark, icons, store buttons, phone screens, art. All drawn here.
import type { CSSProperties, ReactNode } from "react";
import { APP } from "./content";

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 356 120" fill="none" stroke="currentColor" strokeWidth="26" aria-hidden="true">
      <path d="M13 0v120M13 90 70 40M38 68l42 52" strokeLinejoin="bevel" />
      <circle cx="132" cy="80" r="27" />
      <path d="M180 40 216 116 252 40" strokeLinejoin="bevel" />
      <circle cx="303" cy="80" r="27" />
      <path d="M343 38v82" />
    </svg>
  );
}

export const Ico = {
  plus: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>,
  send: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M20 4 3.5 10.6l6.8 2.9L20 4Zm0 0-6.6 16.5-3.1-7" /></svg>,
  swap: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9h13l-3.5-3.5M19 15H6l3.5 3.5" /></svg>,
  chev: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>,
  close: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  chat: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3.5c-4.9 0-8.5 3.3-8.5 7.6 0 2.3 1.1 4.3 2.8 5.7L5.6 20l3.9-2c.8.2 1.6.3 2.5.3 4.9 0 8.5-3.3 8.5-7.6S16.9 3.5 12 3.5Z" /><circle cx="8.3" cy="11.2" r="1.25" fill="#f73b20" /><circle cx="12" cy="11.2" r="1.25" fill="#f73b20" /><circle cx="15.7" cy="11.2" r="1.25" fill="#f73b20" /></svg>,
  eye: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="3" /></svg>,
  down: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14m-5-5 5 5 5-5" /></svg>,
  home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 10.5 12 4l8 6.5V20h-5.5v-5h-5v5H4z" /></svg>,
  card: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="6" width="18" height="12" rx="2.5" /><path d="M3 10h18" /></svg>,
  grid: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="7.5" cy="7.5" r="2.5" /><circle cx="16.5" cy="7.5" r="2.5" /><circle cx="7.5" cy="16.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" /></svg>,
  lock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="5" y="10.5" width="14" height="10" rx="2" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></svg>,
  note: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4.5" y="4" width="15" height="16.5" rx="2" /><path d="M8 9h8M8 13h8M8 4V2.5M16 4V2.5" /></svg>,
  phone: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 2h8a2.5 2.5 0 0 1 2.5 2.5v15A2.5 2.5 0 0 1 16 22H8a2.5 2.5 0 0 1-2.5-2.5v-15A2.5 2.5 0 0 1 8 2Zm0 2v16h8V4H8Zm2.5 13.5h3v1.5h-3z" /></svg>,
  play: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3.2c0-.8.9-1.3 1.6-.9l14.1 8.8c.6.4.6 1.4 0 1.8L6.6 21.7c-.7.4-1.6-.1-1.6-.9V3.2Zm2 2.6v12.4L16.9 12 7 5.8Z" /></svg>,
  globe: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" /></svg>,
  ig: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.8" cy="7.2" r=".9" fill="currentColor" /></svg>,
  fb: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.3 20v-6.6h2.3l.4-2.7h-2.7V9c0-.8.3-1.3 1.4-1.3H16V5.3c-.3 0-1.1-.1-2.1-.1-2.1 0-3.4 1.2-3.4 3.5v2h-2.3v2.7h2.3V20h2.8Z" /></svg>,
  x: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 4.5h2.6l-5.6 6.4 6.6 8.6h-5.2l-4-5.3-4.6 5.3H3.8l6-6.9L3.5 4.5h5.3l3.6 4.8 4.2-4.8Zm-.9 13.5h1.4L8.4 6H6.9l8.8 12Z" /></svg>,
};

/** label that rolls up to a copy of itself on hover (characters staggered via CSS custom property) */
export function Roll({ children }: { children: string }) {
  const chars = (s: string) => [...s].map((c, i) => <span key={i} className="c" style={{ "--i": i } as CSSProperties}>{c === " " ? " " : c}</span>);
  return (
    <span className="roll" aria-label={children}>
      <span className="roll_a" aria-hidden="true">{chars(children)}</span>
      <span className="roll_b" aria-hidden="true">{chars(children)}</span>
    </span>
  );
}

export function StoreBtns({ className = "" }: { className?: string }) {
  return (
    <div className={`stores ${className}`}>
      <a className="store" href="#top" aria-label="App Store (sample link)">
        <i>{Ico.phone}</i><span><small>Download on the</small><b>App Store</b></span>
      </a>
      <a className="store" href="#top" aria-label="Google Play (sample link)">
        <i>{Ico.play}</i><span><small>GET IT ON</small><b>Google Play</b></span>
      </a>
    </div>
  );
}

export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone_scr">
        <div className="phone_bar"><b>9:41</b><i className="phone_isl" /><span className="phone_sig"><i /><i /><i /><em /></span></div>
        {children}
      </div>
    </div>
  );
}

const Coin = ({ s, x, y, r }: { s: number; x: string; y: string; r: number }) => (
  <i className="coin3d" style={{ width: `${(s / 3.4).toFixed(1)}cqw`, height: `${(s / 3.4).toFixed(1)}cqw`, left: x, top: y, transform: `rotate(${r}deg)` } as CSSProperties}><Wordmark /></i>
);

/** onboarding screen: tabs, coin art, slogan, sign up / log in (all sample) */
export function OnboardScreen() {
  return (
    <div className="onb">
      <div className="onb_tabs"><span className="is-on">Personal</span><span>Business</span></div>
      <div className="onb_art">
        <i className="onb_wave" />
        <Coin s={74} x="58%" y="4%" r={-18} />
        <Coin s={58} x="8%" y="22%" r={24} />
        <Coin s={86} x="46%" y="36%" r={10} />
        <Coin s={64} x="6%" y="58%" r={-30} />
        <div className="onb_t">Ready to rethink<br />how you move money</div>
      </div>
      <div className="onb_dots"><i /><i className="is-on" /><i /><i /></div>
      <div className="onb_btn is-fill">Sign up</div>
      <div className="onb_btn">Log in</div>
      <i className="phone_home" />
    </div>
  );
}

const TX = [
  { a: "EUR → GBP", t: "14:40", v: "+£12.90", s: "−€15", up: true, f: ["#2f5bd3", "#c8102e"] },
  { a: "GBP → EUR", t: "11:02", v: "−£40", s: "+€46.40", f: ["#c8102e", "#2f5bd3"] },
  { a: "Top up · card 4021", t: "Yesterday", v: "+€60", s: "Sample", up: true, f: ["#f73b20", "#ffb4a6"] },
  { a: "Coffee Corner", t: "Yesterday", v: "−€3.80", s: "Card", f: ["#7a4b2c", "#e8c49a"] },
  { a: "Rent split · Ana", t: "Mon", v: "+€410", s: "Transfer", up: true, f: ["#34c771", "#c9f5d2"] },
  { a: "Train ticket", t: "Mon", v: "−€22.50", s: "Card", f: ["#477ee9", "#cdd8ff"] },
];

/** home screen: balance card, actions, transactions, tab bar (all sample figures) */
export function HomeScreen({ withBar = true }: { withBar?: boolean }) {
  return (
    <div className="hs">
      <div className="hs_top">
        <div className="hs_bal">
          <div className="hs_row"><i className="kdot">K</i><span>All accounts</span><i className="hs_eye">{Ico.eye}</i></div>
          <small>Total balance</small>
          <b>€3,812<em>.60</em></b>
        </div>
        <i className="hs_grab" />
      </div>
      <div className="hs_acts">
        <span><i>{Ico.down}</i>Top up</span><span><i>{Ico.send}</i>Send</span><span><i>{Ico.swap}</i>Swap</span>
      </div>
      <div className="hs_list">
        <div className="hs_h"><b>Activity</b><u>See all</u></div>
        <small className="hs_d">Today</small>
        {TX.map((t, i) => (
          <div className="hs_tx" key={i}>
            <i className="hs_f" style={{ background: `linear-gradient(135deg, ${t.f[0]} 50%, ${t.f[1]} 50%)` }} />
            <span><b>{t.a}</b><small>{t.t}</small></span>
            <span className="hs_v"><b className={t.up ? "up" : ""}>{t.v}</b><small>{t.s}</small></span>
          </div>
        ))}
      </div>
      {withBar && (
        <div className="hs_tab"><span className="is-on"><i>{Ico.home}</i>Home</span><span><i>{Ico.card}</i></span><span><i>{Ico.swap}</i></span><span><i>{Ico.grid}</i></span></div>
      )}
    </div>
  );
}

export function AccountCard({ a, className = "", style }: { a: (typeof APP.accounts)[number]; className?: string; style?: CSSProperties }) {
  return (
    <div className={`acc ${a.total ? "is-total" : ""} ${className}`} style={style}>
      <div className="acc_row"><i className="kdot">{a.c}</i><span>{a.n}</span>{!a.total && <i className="acc_eye">{Ico.eye}</i>}</div>
      <small>Total balance</small>
      <b>{a.b}<em>{a.d}</em></b>
    </div>
  );
}

/* token stickers for the exchange pile: generic striped and symbol discs (not tied to any real currency claim) */
const PAL = [
  ["#c8102e", "#fff", "#2f5bd3"], ["#ffcd00", "#2f5bd3", "#c8102e"], ["#009b48", "#fff", "#e03c31"], ["#111", "#dd0000", "#ffce00"],
  ["#fff", "#c8102e", "#fff"], ["#0055a4", "#fff", "#ef4135"], ["#006847", "#fff", "#ce1126"], ["#d52b1e", "#fff", "#d52b1e"],
  ["#7a1f3d", "#fff", "#7a1f3d"], ["#0a3d91", "#ffd100", "#0a3d91"], ["#e8112d", "#fff", "#e8112d"], ["#2fa84f", "#fff", "#2fa84f"],
];
export function Token({ i }: { i: number }) {
  const p = PAL[i % PAL.length], kind = i % 6;
  return (
    <svg viewBox="0 0 60 60" className="tok" aria-hidden="true">
      <defs><clipPath id={`tk${i}`}><circle cx="30" cy="30" r="30" /></clipPath></defs>
      <g clipPath={`url(#tk${i})`}>
        {kind === 0 && <><rect width="20" height="60" fill={p[0]} /><rect x="20" width="20" height="60" fill={p[1]} /><rect x="40" width="20" height="60" fill={p[2]} /></>}
        {kind === 1 && <><rect width="60" height="20" fill={p[0]} /><rect y="20" width="60" height="20" fill={p[1]} /><rect y="40" width="60" height="20" fill={p[2]} /></>}
        {kind === 2 && <><rect width="60" height="60" fill={p[0]} /><rect x="18" width="10" height="60" fill={p[1]} /><rect y="25" width="60" height="10" fill={p[1]} /></>}
        {kind === 3 && <><rect width="60" height="60" fill={p[1] === "#fff" ? "#f2f2f2" : p[1]} /><circle cx="30" cy="30" r="13" fill={p[0]} /></>}
        {kind === 4 && <><rect width="60" height="60" fill={p[0]} /><path d="M0 60 60 0v60z" fill={p[2]} /><path d="M-4 56 56-4l8 8L4 64z" fill={p[1]} /></>}
        {kind === 5 && <><rect width="60" height="60" fill={p[0]} /><path d="m30 14 4.7 10.5 11.4 1.2-8.5 7.7 2.4 11.2L30 38.8l-10 5.8 2.4-11.2-8.5-7.7 11.4-1.2z" fill={p[1] === "#fff" ? "#ffd100" : p[1]} /></>}
      </g>
    </svg>
  );
}

/** soft 3D-looking coral cylinders with a tilted card (Card section) */
export function CardArt() {
  return (
    <div className="cart" aria-hidden="true">
      <i className="cyl c1"><b /></i>
      <i className="cyl c2"><b /></i>
      <i className="cyl c3"><b /></i>
      <i className="cyl c4"><b /></i>
      <div className="cart_card" data-card-tilt><i /><Wordmark /></div>
      <i className="cyl c5"><b /></i>
    </div>
  );
}

/** floating discs for the hero (soft coral coins with a light rim) */
export function HeroDiscs() {
  return (
    <div className="discs" aria-hidden="true" data-discs>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`disc d${i}`} data-disc><i /></div>)}
    </div>
  );
}

/** small square art for menu rows */
export function MenuArt({ k }: { k: string }) {
  if (k === "p1" || k === "p2") return <i className={`mart is-photo ${k}`} />;
  return <i className={`mart m-${k}`}><b /></i>;
}
