// Small building blocks: mono labels, buttons, arrows and the generated "sample work" panels.
import type { ReactNode } from "react";
import type { Tile } from "./content";

export const Arrow = () => (
  <svg className="arw" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 8 8 2M3.2 2H8v4.8" fill="none" stroke="currentColor" strokeWidth="1.1" /></svg>
);

/** mono label that types in with the scramble effect */
export const M = ({ children, className = "", label, delay }: { children: string; className?: string; label?: string; delay?: number }) => (
  <span className={`mono ${className}`} data-scr="" data-label={label} data-delay={delay}>{children}</span>
);

export function Btn({ children, href = "#", arrow = true, className = "", fill = false, data }: { children: string; href?: string; arrow?: boolean; className?: string; fill?: boolean; data?: Record<string, string> }) {
  return (
    <a href={href} className={`btn ${fill ? "btn-fill" : ""} ${className}`} data-btn="" {...data}>
      <i className="btn-bg" />
      <span className="btn-t" data-scr-hover="">{children}</span>
      {arrow && <Arrow />}
    </a>
  );
}

export function ContactCard({ text, dark = false, href = "#" }: { text: string; dark?: boolean; href?: string }) {
  return (
    <a href={href} className={`ccard ${dark ? "ccard-dark" : ""}`} data-ccard="">
      <i className="ccard-bg" /><i className="ccard-hi" />
      <span className="ccard-av"><img src="/bonebox/avatar.jpg" alt="" /></span>
      <span className="ccard-t" data-scr-hover="">{text}</span>
    </a>
  );
}

const P = ({ children, className }: { children: ReactNode; className: string }) => <div className={`pnl ${className}`}>{children}</div>;

export function Panel({ id }: { id: string }) {
  switch (id) {
    case "halden-mark": return <P className="p-halden-mark"><span>hal<br />den</span></P>;
    case "halden-box": return <P className="p-halden-box"><div className="hb-box"><b>halden</b><i /></div><div className="hb-box hb-2"><b>halden</b></div></P>;
    case "northwake-site": return (
      <P className="p-site p-northwake"><div className="ps-bar"><i /><i /><i /></div><div className="ps-nav"><b>NORTHWAKE</b><span>Projects</span><span>Studio</span><span>Journal</span></div>
        <div className="ps-hero"><h4>Buildings for<br />slow cities</h4><div className="ps-img" /></div></P>);
    case "quanta-mark": return <P className="p-quanta-mark"><span><b>◆</b> Quanta<br />Grid</span></P>;
    case "quanta-site": return (
      <P className="p-site p-quanta"><div className="ps-bar"><i /><i /><i /></div><div className="ps-nav"><b>Quanta Grid</b><span>Platform</span><span>Cases</span></div>
        <div className="ps-hero"><h4>Own the stack<br />your AI runs on.</h4><div className="ps-cards"><i /><i /><i /></div></div></P>);
    case "clear-poster": return <P className="p-clear-poster"><span>SAY NO<br />LIKE YOU<br />MEAN IT.</span><em>clear air</em></P>;
    case "clear-type": return <P className="p-clear-type"><span>CLEAR<br />AIR</span><em>a generation<br />without smoke</em></P>;
    case "rua-crest": return <P className="p-rua"><div className="rua-crest"><b>RUA</b><i>UNITED</i><em>est. 2014</em></div></P>;
    case "hearth-type": return <P className="p-hearth"><span>hearth.</span><em>stories from<br />the inside out</em></P>;
    case "volt-phone": return <P className="p-volt-phone"><div className="vp"><i className="vp-notch" /><b>VOLT</b><span>HOME 84</span><span>AWAY 79</span><em>Q4 02:13</em></div></P>;
    case "volt-ticket": return <P className="p-volt-ticket"><b>VOLT<br />ARENA</b><span>ROW 31 / SEAT 12</span><i /></P>;
    default: return <P className="p-plain"><span /></P>;
  }
}

export function TileEl({ t, alt }: { t: Tile; alt: string }) {
  return (
    <div className={`tile tile-${t.w}`} data-tile="">
      <div className={`tile-in ${t.kind === "img" && t.kb ? "kb" : ""}`}>
        {t.kind === "img" ? <img src={`/bonebox/${t.src}.jpg`} alt={alt} style={{ objectPosition: t.pos ?? "50% 50%" }} loading="lazy" /> : <Panel id={t.panel} />}
      </div>
      <canvas className="tile-px" aria-hidden="true" />
    </div>
  );
}
