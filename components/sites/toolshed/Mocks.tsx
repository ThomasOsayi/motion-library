// Small animated UI mockups (pure CSS loops) used as resource thumbnails, update cards, product
// visuals and showcase sites. All original drawings; photos are Unsplash (see CREDITS.md).
import type { CSSProperties, ReactNode } from "react";
import { img, type MockKind, SHED_CATS, SHED_CARDS, FACES } from "./content";

const st = (o: Record<string, string | number>) => o as CSSProperties;

export function Mock({ k }: { k: MockKind }) {
  switch (k) {
    case "counter":
      return (
        <div className="mk mk-counter">
          <span className="mk-cur">$</span>
          {[3, 7, 2, 9, 1].map((d, i) => (
            <span key={i} className="mk-col" style={st({ "--d": i })}>
              <span className="mk-roll" style={st({ "--n": d })}>
                {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
              </span>
            </span>
          ))}
        </div>
      );
    case "timeline":
      return (
        <div className="mk mk-timeline">
          <div className="mk-tl-line"><i /></div>
          {["Strategy", "Design", "Build"].map((t, i) => (
            <div key={t} className="mk-tl-step" style={st({ "--i": i })}>
              <b /><div><em>{t}</em><span /><span /><span className="s" /></div>
            </div>
          ))}
        </div>
      );
    case "grid":
      return (
        <div className="mk mk-grid">
          <img src={img("m1.jpg")} alt="" loading="lazy" />
          <div className="mk-grid-cols">{Array.from({ length: 8 }, (_, i) => <i key={i} style={st({ "--i": i })} />)}</div>
          <strong>The Grid</strong>
          <small>Twelve columns,<br />one calm system.</small>
        </div>
      );
    case "stack":
      return (
        <div className="mk mk-stack">
          {["m2.jpg", "m3.jpg", "m1.jpg"].map((s, i) => (
            <div key={s} className="mk-st-card" style={st({ "--i": i })}><img src={img(s)} alt="" loading="lazy" /></div>
          ))}
        </div>
      );
    case "menu":
      return (
        <div className="mk mk-menu">
          <div className="mk-menu-bar"><b /><span>Work</span><span className="on">Studio</span><span>Shop</span><i /></div>
          <div className="mk-menu-panel">
            <div><span /><span /><span /><span /></div>
            <div className="mk-menu-img"><img src={img("m2.jpg")} alt="" loading="lazy" /></div>
          </div>
        </div>
      );
    case "magnet":
      return (
        <div className="mk mk-magnet">
          <div className="mk-mag-btn"><span>Get started</span></div>
          <svg className="mk-ptr" viewBox="0 0 24 24"><path d="M4 2l15 9-7 1.5L9 20z" fill="#151313" stroke="#fff" strokeWidth="1.4" /></svg>
        </div>
      );
    case "scramble":
      return (
        <div className="mk mk-scramble">
          <div className="mk-scr-row">
            {"DECODE".split("").map((c, i) => (
              <span key={i} style={st({ "--i": i })}><b>{c}</b><i>{"#%&$@*"[i]}</i><i>{"X7Q2K9"[i]}</i></span>
            ))}
          </div>
          <small>scramble on enter</small>
        </div>
      );
    case "trail":
      return (
        <div className="mk mk-trail">
          {["m1.jpg", "m2.jpg", "m3.jpg", "f1.jpg", "m2.jpg"].map((s, i) => (
            <div key={i} className="mk-tr-img" style={st({ "--i": i })}><img src={img(s)} alt="" loading="lazy" /></div>
          ))}
        </div>
      );
    case "sticky":
      return (
        <div className="mk mk-sticky">
          {["#6840ff", "#a1ff62", "#f84131", "#201d1d"].map((c, i) => (
            <div key={c} className="mk-sk-card" style={st({ "--i": i, "--c": c })}><span>0{i + 1}</span><b /></div>
          ))}
        </div>
      );
    case "glitch":
      return (
        <div className="mk mk-glitch">
          <div className="mk-gl-base"><img src={img("f2.jpg")} alt="" loading="lazy" /></div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="mk-gl-slice" style={st({ "--i": i })}><img src={img("f2.jpg")} alt="" loading="lazy" /></div>
          ))}
        </div>
      );
    case "form":
      return (
        <div className="mk mk-form">
          <div className="mk-form-card">
            <div className="mk-form-steps"><i className="on" /><i /><i /></div>
            <span className="mk-form-l" /><span className="mk-form-in"><em /></span>
            <span className="mk-form-l s" /><span className="mk-form-in" />
            <span className="mk-form-btn">Next step</span>
          </div>
        </div>
      );
    case "tabs":
      return (
        <div className="mk mk-tabs">
          <div className="mk-tabs-row"><i /><span>Day</span><span>Week</span><span>Month</span></div>
        </div>
      );
    case "drawer":
      return (
        <div className="mk mk-drawer">
          <div className="mk-dr-l" /><div className="mk-dr-l b" />
          <div className="mk-dr-panel"><span>Index</span><span>Projects</span><span>Studio</span><span>Contact</span></div>
        </div>
      );
    case "palette":
      return (
        <div className="mk mk-palette">
          <div className="mk-pal-bg">Field<br />the s</div>
          <div className="mk-pal">
            <div className="mk-pal-in"><i />Search<b /></div>
            {["Pages", "Projects", "Changelog", "Theme", "Help"].map((t, i) => (
              <div key={t} className={`mk-pal-row${i === 0 ? " on" : ""}`} style={st({ "--i": i })}><i />{t}</div>
            ))}
          </div>
        </div>
      );
    case "marquee":
      return (
        <div className="mk mk-marquee">
          <div className="mk-mq-track">{[0, 1].map((n) => <div key={n}>{["Northwind", "pixelmoss", "HALCYON", "kiteline"].map((t) => <span key={t}>{t}</span>)}</div>)}</div>
        </div>
      );
    case "hours":
      return (
        <div className="mk mk-hours">
          <div className="mk-hr-card">
            <div className="mk-hr-h"><b>Opening hours</b><em>Open</em></div>
            {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((d, i) => (
              <div key={d} className={i === 0 ? "on" : ""}><span>{d}</span><span>{i === 6 ? "Closed" : i === 5 ? "10:00 - 16:00" : "09:00 - 18:00"}</span></div>
            ))}
          </div>
          <div className="mk-hr-tip"><em>Closed</em><span /><span /><span /></div>
        </div>
      );
    case "tilt":
      return (
        <div className="mk mk-tilt">
          <div className="mk-tilt-card"><img src={img("a8.jpg")} alt="" loading="lazy" /><span>Portrait 04</span></div>
          <div className="mk-tilt-dot" />
        </div>
      );
    case "split":
      return (
        <div className="mk mk-split">
          <div>{"Hello there".split("").map((c, i) => <span key={i} style={st({ "--i": i })}>{c === " " ? " " : c}</span>)}</div>
        </div>
      );
    case "loader":
      return (
        <div className="mk mk-loader">
          {["#6840ff", "#a1ff62", "#f84131", "#201d1d", "#d8d8d8"].map((c, i) => <i key={c} style={st({ "--i": i, "--c": c })} />)}
        </div>
      );
  }
  return null;
}

/* The members' dashboard ("the Shed"), used in the platform section, the product card and the demo. */
export function Dashboard({ variant = "full", user = "Sam" }: { variant?: "full" | "free"; user?: string }) {
  const free = variant === "free";
  return (
    <div className={`dash${free ? " dash-free" : ""}`} data-dash>
      <aside className="dash-side">
        <div className="dash-logo"><Wordmark /><Spark className="dash-spark" /></div>
        <div className="dash-nav-on"><i className="dash-ic-shed" />The Shed<b>›</b></div>
        {free && <div className="dash-free-row"><span>20</span>Free <em className="scr">for you!</em></div>}
        <ul className="dash-cats">
          {SHED_CATS.map(([n, t]) => (
            <li key={t} data-dash-cat><span>{n}</span>{t}{free && <i className="dash-lock" />}</li>
          ))}
        </ul>
        <div className="dash-links">
          {["Snippets", "Icons", "Learn", "Easings"].map((t, i) => (
            <div key={t}><i className={`dash-ic dash-ic-${i}`} />{t}{t === "Easings" && !free && <em>Soon</em>}{t === "Snippets" && <em>Beta</em>}</div>
          ))}
        </div>
        <div className="dash-user">
          {free ? <div className="dash-dark"><i />Dark mode<b data-dash-switch /></div> : <><img src={img("a10.jpg")} alt="" />{user} Rivera<b>⋮</b></>}
        </div>
      </aside>
      <div className="dash-main">
        <div className="dash-top">
          <span className="dash-crumb">‹</span><span className="dash-pill">{free ? "Demo Shed" : "The Shed"}</span>
          {free && <><span className="dash-crumb">›</span><span className="dash-pill">Free</span></>}
          <div className="dash-search-sm"><i />Search<kbd>⌘K</kbd></div><span className="dash-bm" />
        </div>
        {free ? (
          <div className="dash-hello is-free"><h4>Free Resources<sup>20</sup></h4></div>
        ) : (
          <div className="dash-hello">
            <p>Hey {user}, welcome back</p>
            <h4>Welcome to<br />the Shed</h4>
            <div className="dash-search"><i /><span data-dash-type>Search 140 resources</span><b className="dash-caret" /></div>
            <div className="dash-scribble scr">Type and find!</div>
          </div>
        )}
        <div className="dash-grid">
          {(free ? [...SHED_CARDS.slice(3), ...SHED_CARDS.slice(0, 3)] : SHED_CARDS).map((c, i) => (
            <div key={i} className="dash-card" data-dash-card>
              <div className="dash-card-vis">
                {c.k === "photo" ? <div className="mk mk-photo"><img src={img(c.img!)} alt="" loading="lazy" /><span>Patagon</span></div> : <Mock k={c.k} />}
                {c.tag && !free && <em>{c.tag}</em>}
                {free && <em className="play">▶</em>}
              </div>
              <p>{c.t}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Spark({ className = "" }: { className?: string }) {
  // Toolshed mark: a four-armed spark with one long diagonal, drawn for this replica.
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 3v34M5 20h30" stroke="currentColor" strokeWidth="5.2" strokeLinecap="square" />
      <path d="M9.5 30.5 30.5 9.5" stroke="currentColor" strokeWidth="5.2" strokeLinecap="square" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`wordmark ${className}`} aria-label="Toolshed">TOOLSHED</span>;
}

/* Product card visuals for the arc slider. */
export function ProductVis({ vis }: { vis: string }) {
  if (vis === "dash") return <div className="pv pv-dash"><Dashboard /></div>;
  if (vis === "course")
    return (
      <div className="pv pv-course">
        {["m3.jpg", "m2.jpg", "m1.jpg", "f1.jpg"].map((s, i) => <div key={i} className="pv-c-card" style={st({ "--i": i })}><img src={img(s)} alt="" loading="lazy" /></div>)}
      </div>
    );
  if (vis === "buttons")
    return (
      <div className="pv pv-buttons">
        {["Join now", "Explore", "Book a call", "Download", "Next", "Shop"].map((t, i) => <span key={t} className={`pv-b pv-b${i}`}>{t}</span>)}
      </div>
    );
  if (vis === "easings")
    return (
      <div className="pv pv-ease">
        {["M0,60 C30,60 20,0 60,0", "M0,60 C40,60 40,0 60,0", "M0,60 C10,20 20,0 60,0", "M0,60 C35,60 0,-10 60,0"].map((d, i) => (
          <div key={i}><svg viewBox="-4 -6 68 72"><path d={d} /><circle r="3.5" className="pv-e-dot" style={st({ offsetPath: `path('${d}')`, "--i": i })} /></svg><span>{["calm", "glide", "snap", "spring"][i]}</span></div>
        ))}
      </div>
    );
  if (vis === "icons")
    return (
      <div className="pv pv-icons">
        {Array.from({ length: 12 }, (_, i) => <i key={i} className={`pv-i pv-i${i % 6}`} />)}
      </div>
    );
  return (
    <div className="pv pv-faces">
      {FACES.slice(0, 7).map((f, i) => <img key={f} src={img(f)} alt="" loading="lazy" style={st({ "--i": i })} />)}
    </div>
  );
}

/* Showcase site mockups (fictional client sites). */
export function SiteMock({ kind, name }: { kind: string; name: string }): ReactNode {
  const nav = (dark = false) => (
    <div className={`sm-nav${dark ? " dk" : ""}`}><b>{name}</b><span>Why us</span><span>Features</span><span>Pricing</span><em>Sign up free</em></div>
  );
  switch (kind) {
    case "ledger":
      return (
        <div className="sm sm-ledger">
          {nav()}
          <div className="sm-led-h"><h5>One app for<br />all your invoices</h5><p>Quotes, invoices and time tracking for freelancers in one tidy place.</p></div>
          <div className="sm-led-grid">
            {Array.from({ length: 33 }, (_, i) => <i key={i} className={`s${(i * 7) % 6}`} style={st({ "--i": i })} />)}
          </div>
        </div>
      );
    case "club":
      return (
        <div className="sm sm-club">
          <div className="sm-club-l"><b>BRNDL<br />CLUB</b><span>Season 06</span></div>
          <div className="sm-club-r"><h5>IDEAS<br />WORTH<br />SAYING</h5><i /></div>
        </div>
      );
    case "field":
      return (
        <div className="sm sm-field">
          {nav()}
          <h5>Field<em>note</em></h5>
          <div className="sm-field-row"><img src={img("m2.jpg")} alt="" loading="lazy" /><p>Stories from the edges of the map, told slowly.</p></div>
        </div>
      );
    case "orbit":
      return (
        <div className="sm sm-orbit">
          <div className="sm-orbit-disc"><i /></div>
          <h5>ORBIT<br />RECORDS</h5><span className="sm-orbit-t">Tickets 12</span>
        </div>
      );
    case "kiln":
      return (
        <div className="sm sm-kiln">
          <img src={img("m3.jpg")} alt="" loading="lazy" />
          <h5>Kiln<br />Studio</h5><span>Made by hand in small runs</span>
        </div>
      );
    case "salt":
      return (
        <div className="sm sm-salt">
          <img src={img("m1.jpg")} alt="" loading="lazy" />
          {nav(true)}
          <h5>Saltwater</h5>
        </div>
      );
    case "north":
      return (
        <div className="sm sm-north">
          <img src={img("m2.jpg")} alt="" loading="lazy" />
          <h5>North<br />bound</h5><span>Expeditions 2027</span>
        </div>
      );
    default:
      return (
        <div className="sm sm-pomelo">
          {nav()}
          <h5>Juice that<br />tastes like June</h5>
          <div className="sm-pom-circles"><i /><i /><i /></div>
        </div>
      );
  }
}
