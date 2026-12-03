import { Fragment } from "react";
import { Icon, Levels } from "./icons";
import { TABS, img, type Hot, type Screen } from "./content";

/* The app screen, laid out on a 393 x 852 grid. Every length is n * var(--u), so the same markup
   renders inside the photo (hero), the catalog phone and the hand at any size. */

export function Hotspot({ h, i }: { h: Hot; i: number }) {
  return (
    <div className="hr-hs" data-hotspot="" data-default={h.def ? "" : undefined} style={{ ["--cx" as string]: h.x, ["--cy" as string]: h.y, ["--i" as string]: i }}>
      <button type="button" className="hr-hs-dot" data-hotspot-dot="" aria-pressed="false" aria-label={`${h.name}, ${h.maker}, ${h.price}`}>
        <span className="hr-hs-pip" />
      </button>
      <div className="hr-hs-pop" aria-hidden="true">
        <div className="hr-callout" data-hotspot-card="">
          <img className="hr-callout-img" src={h.img} alt="" loading="lazy" decoding="async" />
          <div className="hr-callout-body">
            <p className="hr-callout-name">{h.name}</p>
            <p className="hr-callout-meta">{h.maker}</p>
            <div className="hr-callout-row">
              <p className="hr-callout-meta">{h.price}</p>
              <span className="hr-callout-chip">Details<Icon n="chev" sw={2} /></span>
            </div>
            <span className="hr-callout-heart"><Icon n="heart" sw={1.8} /></span>
          </div>
        </div>
        <div className="hr-callout-line" data-hotspot-line="" />
      </div>
    </div>
  );
}

function Chars({ t }: { t: string }) {
  return <>{t.split("").map((c, i) => <span key={i} className="hr-ba-char">{c}</span>)}</>;
}

function CardUi({ items = 5, eye = false }: { items?: number; eye?: boolean }) {
  return (
    <div className="hr-card-ui">
      <div className="hr-card-top">
        <span><Icon n="up" /><Icon n="down" /></span>
        <span><Icon n="save" /><Icon n="send" /></span>
      </div>
      <div className="hr-card-bottom">
        {eye ? (
          <button type="button" className="hr-glass hr-eye hr-ba-eye" aria-pressed="true" aria-label="Show pieces"><Icon n="eye" /></button>
        ) : (
          <span className="hr-glass hr-eye"><Icon n="scan" /></span>
        )}
        <span className="hr-glass hr-items">{items} items<Icon n="chev" sw={2} /></span>
      </div>
    </div>
  );
}

export function Card({ s, className = "", inert = false, live = false }: { s: Screen; className?: string; inert?: boolean; live?: boolean }) {
  const common = { "data-screen": "", inert: inert || undefined } as Record<string, unknown>;
  if (s.kind === "photo")
    return (
      <div className={`hr-card ${className}`} data-kind="photo" {...common}>
        <img className={`hr-card-media${s.video ? " is--kb" : ""}`} src={s.img} alt="" loading={live ? "eager" : "lazy"} decoding="async" />
        {s.video && (
          <div className="hr-vid-ui">
            <span className="hr-vid-badge"><Icon n="play" /> 0:42</span>
            <span className="hr-vid-bar"><i /></span>
          </div>
        )}
        <CardUi items={s.hots.length + 2} />
        {s.hots.map((h, i) => <Hotspot key={i} h={h} i={i} />)}
      </div>
    );
  if (s.kind === "ba")
    return (
      <div className={`hr-card hr-ba ${className}`} data-kind="ba" data-splitter="" {...common}>
        <div className="hr-ba-side is--after"><img className="hr-ba-img" src={s.after} alt="" loading="lazy" decoding="async" /></div>
        <div className="hr-ba-side is--before"><img className="hr-ba-img" src={s.before} alt="" loading="lazy" decoding="async" /></div>
        <p className="hr-ba-label" aria-hidden="true"><Chars t="Before" /></p>
        <p className="hr-ba-label is--after" aria-hidden="true"><Chars t="After" /></p>
        <div className="hr-ba-handle" data-splitter-handle="" role="slider" tabIndex={-1} aria-label="Before and after" aria-valuemin={6} aria-valuemax={94} aria-valuenow={39} />
        <div className="hr-ba-loading" aria-hidden="true">
          <p className="hr-ba-loading-text">{"Reading your room".split("").map((c, i) => <span key={i}>{c}</span>)}</p>
          <p className="hr-ba-loading-text">{"Placing real pieces".split("").map((c, i) => <span key={i}>{c}</span>)}</p>
        </div>
        <CardUi items={s.hots.length + 3} eye />
        {s.hots.map((h, i) => <Hotspot key={i} h={h} i={i} />)}
      </div>
    );
  if (s.kind === "board")
    return (
      <div className={`hr-card hr-board ${className}`} data-kind="board" {...common}>
        <img src={img("room6.jpg")} alt="" className="hr-board-hero" loading="lazy" />
        <img src={img("p-armchair.jpg")} alt="" className="hr-board-a" loading="lazy" />
        <img src={img("p-lamp.jpg")} alt="" className="hr-board-b" loading="lazy" />
        <img src={img("p-rug.jpg")} alt="" className="hr-board-c" loading="lazy" />
        <div className="hr-board-sw">
          {["#d9cbb6", "#a7774f", "#5d4a3c", "#e9e3d8", "#8f8f7a"].map((c) => <i key={c} style={{ background: c }} />)}
        </div>
        <p className="hr-board-t">Oat, walnut, linen</p>
        <CardUi items={9} />
      </div>
    );
  return (
    <div className={`hr-card hr-plan ${className}`} data-kind="plan" {...common}>
      <svg viewBox="0 0 377 503" className="hr-plan-svg" aria-hidden="true">
        <rect x="28" y="40" width="321" height="420" fill="#fbf8f2" stroke="#2a2420" strokeWidth="6" />
        <path d="M28 250h120M230 250h119M190 40v80" stroke="#2a2420" strokeWidth="4" />
        <path d="M148 250a40 40 0 0 1 40-40" stroke="#2a2420" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
        <rect x="60" y="300" width="150" height="60" rx="12" fill="#c9a27e" />
        <rect x="60" y="300" width="150" height="16" rx="8" fill="#b48a64" />
        <rect x="95" y="380" width="80" height="40" rx="4" fill="#8a6446" />
        <circle cx="290" cy="320" r="28" fill="#e3d6c4" stroke="#b9a68d" />
        <rect x="50" y="280" width="250" height="160" rx="6" fill="none" stroke="#c7b9a5" strokeWidth="2" strokeDasharray="6 5" />
        <rect x="70" y="80" width="100" height="130" rx="6" fill="#d8c8b2" />
        <rect x="240" y="70" width="80" height="60" rx="30" fill="#9c7b5d" />
        {[0, 1, 2, 3].map((k) => <circle key={k} cx={230 + (k % 2) * 100} cy={150 + Math.floor(k / 2) * 60} r="12" fill="#cdb89d" />)}
        <rect x="245" y="160" width="70" height="40" rx="4" fill="#a98563" />
        <text x="40" y="485" fontFamily="var(--hr-mono)" fontSize="13" fill="#6d625a">LIVING · 4.2 × 5.6 M</text>
      </svg>
      <CardUi items={7} />
    </div>
  );
}

export function PhoneScreen({
  title, screens = [], tabOn = "DETAILS", cardY = 177, shell = "web", views = false, extra,
}: { title: string; screens?: Screen[]; tabOn?: string; cardY?: number; shell?: string; views?: boolean; extra?: React.ReactNode }) {
  return (
    <div className="hr-ph" data-phone="" data-ba-scope="" data-shell={shell} style={{ ["--card-y" as string]: cardY }}>
      <div className="hr-ph-chrome">
        <div className="hr-ph-status" aria-hidden="true">
          <span className="hr-ph-time">9:41</span>
          <span className="hr-ph-island" />
          <Levels />
        </div>
        <div className="hr-ph-header" aria-hidden="true">
          <span className="hr-ph-btn"><Icon n="back" sw={1.8} /></span>
          <p className="hr-ph-title" data-phone-title-el="">{title}</p>
          <span className="hr-ph-btn hr-ph-cart"><Icon n="bag" sw={1.6} /><span className="hr-ph-badge">3</span></span>
        </div>
        <div className="hr-ph-tabs">
          <div className="hr-ph-tabs-track" role="group" aria-label="Concept views">
            {TABS.map((t, i) => {
              const on = t.id === tabOn;
              const live = views && i < 2;
              const Tag = (live ? "button" : "span") as "button";
              return (
                <Tag key={t.id} type={live ? "button" : undefined} className={`hr-tab${on ? " is--on" : ""}`} data-tab={t.id} data-view-tab={live ? String(i) : undefined} aria-hidden={live ? undefined : true}>
                  <Icon n={t.icon} />
                  {t.id === "BEFORE & AFTER" && <span className="hr-tab-spin" />}
                  <span>{t.label}</span>
                </Tag>
              );
            })}
          </div>
        </div>
        <div className="hr-ph-ask" aria-hidden="true"><Icon n="chat" sw={1.6} /><i className="hr-ph-ask-dot" /><span>Ask Juniper</span></div>
        <Icon n="chevd" className="hr-ph-cue" sw={1.6} />
        <div className="hr-tabbar" aria-hidden="true">
          {[["home", "Home"], ["rooms", "Rooms"], ["heart", "Saved"], ["bag", "Cart"]].map(([n, l], i) => (
            <span key={l} className={`hr-tabbar-item${i === 0 ? " is--on" : ""}`}><Icon n={n} className="hr-tabbar-icon" sw={1.6} /><span className="hr-tabbar-label">{l}</span></span>
          ))}
          <span className="hr-tabbar-item"><span className="hr-tabbar-avatar">J</span><span className="hr-tabbar-label">Profile</span></span>
        </div>
      </div>
      {screens.map((s, i) => (
        <Fragment key={i}>
          <Card s={s} className="hr-ph-card" inert={i > 0} live={i === 0} />
        </Fragment>
      ))}
      {extra}
    </div>
  );
}
