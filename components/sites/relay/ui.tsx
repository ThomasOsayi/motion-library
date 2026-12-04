/* CSS/SVG product mockups for Relay. All sample content. */
import type { ReactNode } from "react";
import type { MockKind } from "./content";

export const Arrow = () => (
  <svg className="ic-arrow" viewBox="0 0 10 10" aria-hidden="true"><path d="M3 2.5h4.5V7M7.3 2.7 2.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);
export const Chevron = () => (
  <svg className="ic-chev" viewBox="0 0 10 10" aria-hidden="true"><path d="m2.5 3.8 2.5 2.5 2.5-2.5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);
export const SearchIc = () => (
  <svg className="ic-search" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="m10.4 10.4 3.4 3.4" stroke="currentColor" strokeWidth="1.6" /></svg>
);
export const Logo = () => (
  <svg className="ic-logo" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 3.5h7.2a4.6 4.6 0 0 1 1.6 8.9L16 17h-3.4l-2.8-4.1H7.3V17H4Z" fill="currentColor" />
    <path d="M7.3 6.4v3.8h3.6a1.9 1.9 0 0 0 0-3.8Z" fill="var(--logo-cut, #000)" />
  </svg>
);
export const Send = () => (
  <span className="send" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 9.5v-7M3 5.3 6 2.4l3 2.9" fill="none" stroke="#fff" strokeWidth="1.5" /></svg></span>
);
export const Spark = () => (
  <svg className="ic-spark" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0c.5 3.2 2.8 5.5 6 6-3.2.5-5.5 2.8-6 6-.5-3.2-2.8-5.5-6-6 3.2-.5 5.5-2.8 6-6Z" fill="currentColor" /></svg>
);

export function Btn({ children = "Read the guide", href = "#", dark }: { children?: ReactNode; href?: string; dark?: boolean }) {
  return (
    <a className={`chip${dark ? " chip--dark" : ""}`} href={href} onClick={(e) => e.preventDefault()}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

export function Composer({ text, typer, className = "" }: { text?: string; typer?: boolean; className?: string }) {
  return (
    <div className={`composer ${className}`}>
      <span className="composer__mark"><Spark /></span>
      <span className="composer__text" data-typer={typer ? "" : undefined}>{text}</span>
      <Send />
    </div>
  );
}

export function Win({ title, children, className = "", side }: { title?: string; children: ReactNode; className?: string; side?: string[] }) {
  return (
    <div className={`win ${className}`}>
      <div className="win__bar"><i /><i /><i />{title && <span>{title}</span>}</div>
      <div className="win__body">
        {side && (
          <div className="win__side">
            {side.map((s, i) => <span key={s} className={i === 1 ? "on" : ""}>{s}</span>)}
          </div>
        )}
        <div className="win__main">{children}</div>
      </div>
    </div>
  );
}

export function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone__top"><span>9:41</span><i /><span className="phone__sig">&#9679;&#9679;&#9679;</span></div>
      <div className="phone__screen">{children}</div>
    </div>
  );
}

const Bars = ({ n = 12, seed = 1 }: { n?: number; seed?: number }) => (
  <div className="bars">
    {Array.from({ length: n }, (_, i) => <i key={i} style={{ height: `${28 + ((i * 37 + seed * 17) % 60)}%` }} />)}
  </div>
);

const Spark3 = () => (
  <svg className="sparkline" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 48 C20 44 30 30 50 34 S80 50 100 30 S140 12 160 20 S190 8 200 4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M0 48 C20 44 30 30 50 34 S80 50 100 30 S140 12 160 20 S190 8 200 4 V60 H0Z" fill="currentColor" opacity=".12" />
  </svg>
);

/* the small product mock inside a feature card */
export function Mock({ kind, prompt }: { kind: MockKind; prompt?: string }) {
  switch (kind) {
    case "chart":
      return (
        <div className="mk mk-chart">
          <Win title="Report">
            <div className="mk-row"><b>Repeat customers</b><em>+18.4%</em></div>
            <Spark3 />
            <Bars n={14} />
          </Win>
          {prompt && <Composer text={prompt} />}
        </div>
      );
    case "segment":
      return (
        <div className="mk mk-seg">
          <Win title="New audience">
            <div className="mk-row"><b>2,184 people</b><em>12% of customers</em></div>
            <div className="pill-row"><span>Subscribed</span><span>Orders = 0</span><span>Last 90 days</span></div>
          </Win>
          {prompt && <Composer text={prompt} />}
        </div>
      );
    case "table":
      return (
        <div className="mk mk-table">
          <Win title="Products" side={["Home", "Products", "Orders", "Markets"]}>
            {["Felted slippers", "Wool mittens", "Ice skate laces", "Pewter mug", "Hot cider kit"].map((p, i) => (
              <div className="trow" key={p}><i style={{ background: `hsl(${30 + i * 40} 30% 70%)` }} /><span>{p}</span><em>{["Active", "Active", "Draft", "Active", "Hidden"][i]}</em></div>
            ))}
          </Win>
        </div>
      );
    case "phone":
      return (
        <div className="mk mk-phone">
          <Phone>
            <div className="ph-card"><i /><b>{prompt ?? "Your order is on its way"}</b><span>Just now</span></div>
            <div className="ph-grid"><i /><i /><i /><i /></div>
            <Composer text="Ask Copilot" />
          </Phone>
        </div>
      );
    case "receipt":
      return (
        <div className="mk mk-receipt">
          <div className="receipt">
            <b>FROST FAIR GOODS</b>
            {[["Wool mittens", "24.00"], ["Pewter mug", "18.50"], ["Cider kit", "32.00"]].map(([a, b]) => <div key={a}><span>{a}</span><span>{b}</span></div>)}
            <hr />
            <div className="tot"><span>Total</span><span>74.50</span></div>
            <div className="barcode" />
          </div>
        </div>
      );
    case "map":
      return (
        <div className="mk mk-map">
          <svg viewBox="0 0 300 160" aria-hidden="true">
            <path d="M20 90c30-30 60-50 90-40s40 40 80 20 60-50 90-30" fill="none" stroke="currentColor" strokeDasharray="3 4" opacity=".6" />
            {[[30, 92], [110, 52], [190, 70], [270, 42], [150, 120], [240, 118]].map(([x, y], i) => (
              <g key={i}><circle cx={x} cy={y} r="10" fill="currentColor" opacity=".12" /><circle cx={x} cy={y} r="3.5" fill="currentColor" /></g>
            ))}
          </svg>
          <div className="mk-tag">412 stockists nearby</div>
        </div>
      );
    case "toggles":
      return (
        <div className="mk mk-tog">
          <Win title="Settings">
            {["Auto-reconnect", "Print receipts", "Tap to pay", "Offline mode"].map((t, i) => (
              <div className="tog" key={t}><span>{t}</span><i className={i !== 2 ? "on" : ""} /></div>
            ))}
          </Win>
        </div>
      );
    case "card":
      return (
        <div className="mk mk-card">
          <div className="paycard"><b>Relay</b><span>&#8226;&#8226;&#8226;&#8226; 4108</span><em>M. Avercamp</em></div>
          {prompt && <Composer text={prompt} />}
        </div>
      );
    case "code":
      return (
        <div className="mk mk-code">
          <pre>{`<relay-cart\n  store="frost-fair"\n  theme="lantern" />\n\nawait relay.checkout({\n  items: cart.lines,\n  market: "nl",\n});`}</pre>
        </div>
      );
    case "calendar":
      return <div className="mk"><Win title="Schedule"><Bars n={7} /></Win></div>;
    case "email":
      return (
        <div className="mk mk-email">
          <div className="email">
            <div className="email__hero" />
            <b>The thaw sale is here</b>
            <span>Warm layers, cold prices. Today only.</span>
            <i>Shop now</i>
          </div>
          <Composer text="Make the headline shorter" />
        </div>
      );
    case "list":
    default:
      return (
        <div className="mk mk-list">
          <Win title="Transfers">
            {["Amsterdam to Utrecht", "Utrecht to Haarlem", "Haarlem to Leiden"].map((t, i) => (
              <div className="trow" key={t}><i style={{ background: i === 0 ? "#7a5cff" : "#c9c8bb" }} /><span>{t}</span><em>{["In transit", "Partial", "Ready"][i]}</em></div>
            ))}
          </Win>
        </div>
      );
  }
}
