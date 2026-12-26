/* Original SVG / CSS art for Sparkplum: logo, line icons, tick gauge, map and a CSS phone with app screens. */
import type { ReactNode } from "react";
import { MAP_CELLS } from "./mapdata";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function PlumMark({ size = 22 }: { size?: number }) {
  // a plum whose leaf is a spark
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M12 7.2c4.6 0 7.6 3.1 7.6 7.1 0 4.2-3.4 7.4-7.6 7.4s-7.6-3.2-7.6-7.4c0-4 3-7.1 7.6-7.1z" fill="currentColor" />
      <path d="M12 7.4V4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M13.2 3.4l3.4-1.6-1.4 2.6 2.8-.2-3.6 2.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M9.2 12.4c.7-1 1.7-1.6 2.9-1.8" stroke="#fff" strokeOpacity=".75" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Logo({ className = "sp-logo" }: { className?: string }) {
  return (
    <span className={className} aria-label="Sparkplum">
      <PlumMark />
      <span className="sp-logo-word">Sparkplum</span>
    </span>
  );
}

export type IconName = "car" | "receipt" | "login" | "burger" | "close" | "arrow" | "down" | "left" | "pin" | "check" | "shirt" | "doc" | "garage" | "warn" | "fuel" | "chev" | "euro" | "play" | "spark" | "insta" | "tiktok" | "x" | "in" | "up" | "plate";

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const p: Record<IconName, ReactNode> = {
    car: <><path d="M4 16v-4l2-5h12l2 5v4" {...S} /><path d="M3 16h18v3H3z" {...S} /><circle cx="7.5" cy="16" r="1" fill="currentColor" /><circle cx="16.5" cy="16" r="1" fill="currentColor" /><path d="M5 12h14" {...S} /></>,
    receipt: <><path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z" {...S} /><path d="M9 8h6M9 12h6M9 16h3" {...S} /></>,
    login: <><rect x="6" y="3" width="12" height="18" rx="2.5" {...S} /><path d="M3 12h8M8.5 9l3 3-3 3" {...S} /></>,
    burger: <path d="M5 7h14M8 12h11M11 17h8" {...S} />,
    close: <path d="M6 6l12 12M18 6L6 18" {...S} />,
    arrow: <path d="M5 12h14M13 6l6 6-6 6" {...S} />,
    left: <path d="M19 12H5M11 6l-6 6 6 6" {...S} />,
    down: <path d="M12 5v14M6 13l6 6 6-6" {...S} />,
    up: <path d="M12 19V5M6 11l6-6 6 6" {...S} />,
    pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" {...S} /><circle cx="12" cy="9.5" r="2.4" {...S} /></>,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" {...S} />,
    shirt: <path d="M8 4l-5 3 2 4 3-1.5V20h8V9.5L19 11l2-4-5-3c-.5 1.6-2 2.6-4 2.6S8.5 5.6 8 4z" {...S} />,
    doc: <><path d="M6 3h8l4 4v14H6z" {...S} /><path d="M14 3v4h4M9 12h6M9 16h6" {...S} /></>,
    garage: <><path d="M3 10l9-6 9 6v10H3z" {...S} /><path d="M7 20v-7h10v7M7 16h10" {...S} /></>,
    warn: <><path d="M12 3l10 18H2z" {...S} /><path d="M12 10v5" {...S} /><circle cx="12" cy="18" r=".9" fill="currentColor" /></>,
    fuel: <><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M7 8h6" {...S} /><path d="M15 9l3 2v7a1.5 1.5 0 0 0 3 0V9l-3-3" {...S} /></>,
    chev: <path d="M5 8l7 7 7-7" {...S} />,
    euro: <><circle cx="12" cy="12" r="9" {...S} /><path d="M15 8.5a4 4 0 1 0 0 7M7.5 11h6M7.5 13.5h6" {...S} /></>,
    play: <path d="M8 5l11 7-11 7z" fill="currentColor" />,
    spark: <path d="M12 3l1.8 5.6L19.5 10l-5.7 1.6L12 17l-1.8-5.4L4.5 10l5.7-1.4z" fill="currentColor" />,
    insta: <><rect x="4" y="4" width="16" height="16" rx="4.5" {...S} /><circle cx="12" cy="12" r="3.6" {...S} /><circle cx="16.8" cy="7.2" r=".9" fill="currentColor" /></>,
    tiktok: <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.6 2.2 4.2 5 4.4" {...S} />,
    x: <path d="M5 5l14 14M19 5L5 19" {...S} />,
    in: <><rect x="4" y="4" width="16" height="16" rx="2.5" {...S} /><path d="M8.5 10.5v5M8.5 8v.01M12 15.5v-5M12 13c0-1.6 1-2.5 2.2-2.5s1.8.8 1.8 2.3v2.7" {...S} /></>,
    plate: <><rect x="2.5" y="7" width="19" height="10" rx="2" {...S} /><path d="M6 12h3M11 12h7" {...S} /></>,
  };
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">{p[name]}</svg>;
}

/** Radial tick arc (the "gauge"), red strokes of varying length over 200 degrees. */
export function TickGauge() {
  const ticks = [];
  const n = 34, cx = 390, cy = 400, r0 = 330;
  for (let i = 0; i < n; i++) {
    const a = Math.PI + (i / (n - 1)) * Math.PI * 1.0 - 0.0;
    const a2 = a - Math.PI * 0.05 + (i / (n - 1)) * Math.PI * 0.1;
    const len = i % 3 === 0 ? 46 : i % 3 === 1 ? 30 : 22;
    const r = r0 + (i % 2 ? 6 : -4);
    const x1 = cx + Math.cos(a2) * r, y1 = cy + Math.sin(a2) * r;
    const x2 = cx + Math.cos(a2) * (r + len), y2 = cy + Math.sin(a2) * (r + len);
    ticks.push(<line key={i} x1={x1.toFixed(1)} y1={y1.toFixed(1)} x2={x2.toFixed(1)} y2={y2.toFixed(1)} stroke="#fe3144" strokeWidth={i % 3 === 0 ? 3.4 : 2.6} strokeLinecap="round" opacity={(0.35 + 0.65 * Math.sin((i / (n - 1)) * Math.PI)).toFixed(2)} />);
  }
  return <svg className="sp-gauge-img" viewBox="0 0 780 470" aria-hidden="true">{ticks}</svg>;
}

export function RegionMap() {
  return (
    <svg viewBox="0 0 720 690" className="sp-map-svg" aria-hidden="true">
      {MAP_CELLS.map((c, i) => (
        <path key={i} d={c.d} data-tier={c.tier} fill="#fcc3e6" stroke="#fcd7f3" strokeWidth="3" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/* ---------- CSS phone with app screens ---------- */

export type Screen = "home" | "chat" | "quote" | "garage" | "space" | "scan";

function AppHead() {
  return (
    <div className="ph-head">
      <div className="ph-status"><span>9:41</span><span className="ph-dots"><i /><i /><i /></span></div>
      <div className="ph-brand"><PlumMark size={16} /> Sparkplum</div>
    </div>
  );
}

function ScreenBody({ s }: { s: Screen }) {
  if (s === "chat")
    return (
      <div className="ph-body ph-chat">
        <div className="ph-b ph-b-me">My car shakes when I brake</div>
        <div className="ph-b ph-b-bot">Since when? Only at speed, or also at low speed?</div>
        <div className="ph-b ph-b-me">Mostly on the motorway</div>
        <div className="ph-b ph-b-bot ph-typing"><i /><i /><i /></div>
        <div className="ph-input">Describe the symptom<span /></div>
      </div>
    );
  if (s === "quote")
    return (
      <div className="ph-body">
        <div className="ph-h">Your estimate</div>
        <div className="ph-sub">Sample quote</div>
        {[["Front brake pads", "84"], ["Brake discs", "126"], ["Labour, 1.5 h", "90"]].map(([a, b]) => (
          <div className="ph-line" key={a}><span>{a}</span><b>£{b}</b></div>
        ))}
        <div className="ph-total"><span>Total</span><b>£300</b></div>
        <div className="ph-btn">Book this repair</div>
      </div>
    );
  if (s === "garage")
    return (
      <div className="ph-body">
        <div className="ph-h">Garages near you</div>
        {["Harrowfield Motors", "Millbrook Auto", "Northgate Service"].map((g, i) => (
          <div className="ph-garage" key={g}>
            <span className="ph-gico"><Icon name="garage" size={14} /></span>
            <span><b>{g}</b><small>{(0.8 + i * 0.7).toFixed(1)} km . sample</small></span>
            <em>{i === 0 ? "Open" : "Book"}</em>
          </div>
        ))}
        <div className="ph-mapchip" />
      </div>
    );
  if (s === "space")
    return (
      <div className="ph-body">
        <div className="ph-h">My car space</div>
        <div className="ph-card ph-card-red"><small>Next service</small><b>12 March</b></div>
        <div className="ph-grid">
          <div className="ph-card"><small>Diagnoses</small><b>4</b></div>
          <div className="ph-card"><small>Invoices</small><b>7</b></div>
        </div>
        <div className="ph-line"><span>Brake check</span><b>Done</b></div>
        <div className="ph-line"><span>Tyres</span><b>Soon</b></div>
      </div>
    );
  if (s === "scan")
    return (
      <div className="ph-body">
        <div className="ph-h">Health score</div>
        <div className="ph-ring"><b>86</b><small>sample</small></div>
        <div className="ph-line"><span>Battery</span><b>Good</b></div>
        <div className="ph-line"><span>Engine</span><b>Check</b></div>
      </div>
    );
  return (
    <div className="ph-body">
      <div className="ph-hello">Hello, Sam</div>
      <div className="ph-sub">What does your car need today?</div>
      <div className="ph-grid">
        {[["01", "Flash Diagnosis", "Free"], ["02", "Pro Diagnosis", "Pro"], ["03", "Servicing", "Free"], ["04", "Inspection", "Free"]].map(([n, t, tag]) => (
          <div className="ph-tile" key={n}><em>{tag}</em><small>{n}</small><b>{t}</b><span className="ph-go">Start</span></div>
        ))}
      </div>
    </div>
  );
}

export function Phone({ screen = "home", className = "" }: { screen?: Screen; className?: string }) {
  return (
    <div className={`ph ${className}`} aria-hidden="true">
      <div className="ph-screen">
        <div className="ph-notch" />
        <AppHead />
        <ScreenBody s={screen} />
      </div>
    </div>
  );
}
