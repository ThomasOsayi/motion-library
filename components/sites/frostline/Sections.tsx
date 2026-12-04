"use client";
// Markup for the Frostline replica (reference layout: kelvinzero.com). Motion lives in Site.tsx.

import { Fragment, useEffect, useState } from "react";
import { AUDIT, BENEFITS, CHANGED, FAQ, FEATURES, FOOTER, HERO, HOW, LOGOS, MASTER, NAV, QBR, SAFER, SHOWCASE } from "./content";
import { AuditPanel, ChartFigure, FlowDemo, Glyph, Logo, Mark, PhishDemo, RaceDemo } from "./Demos";
import type { GlyphKind } from "./glyphs";

export function Cta({ label, kind = "primary", href = "#demo", full, className = "", icon }: { label: string; kind?: "primary" | "clear" | "glass"; href?: string; full?: boolean; className?: string; icon?: boolean }) {
  return (
    <a href={href} className={`cta -${kind} ${full ? "-full" : ""} ${className}`}>
      <span className="cta-bg"><span className="ripple" /></span>
      <span className="stroke" />
      <span className="title"><span>{label}</span><span className="dupe" aria-hidden="true">{label}</span></span>
      {icon && <span className="cta-ico" aria-hidden="true"><Mark /></span>}
    </a>
  );
}

const Caption = ({ children, left }: { children: React.ReactNode; left?: boolean }) => (
  <div className={`caption ${left ? "-left" : ""}`} data-caption><span className="deco">/{"\u00a0"}</span>{children}</div>
);

const Chevron = () => <span className="chev" aria-hidden="true" />;
const Arr = () => <svg className="arr" viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="m6.75 4.2 2.96-2.97 1.06 1.06-2.96 2.96H12v1.5H7.8l2.97 2.96-1.06 1.06-2.96-2.96V12h-1.5V7.81l-2.96 2.96-1.06-1.06 2.96-2.96H0v-1.5h4.19L1.23 2.29l1.06-1.06 2.96 2.96V0h1.5v4.2Z" /></svg>;

/* ---------------- header ---------------- */
export function Header() {
  return (
    <header className="hdr" data-header>
      <a href="#top" className="hdr-logo" aria-label="Frostline home"><Logo /></a>
      <div className="strip" data-strip>
        <nav className="links" aria-label="Main">
          {NAV.map((n) => (
            <button key={n.id} className="link" data-nav-toggle={n.id} aria-expanded="false"><span>{n.label}</span><Chevron /></button>
          ))}
          <a className="link" href="#demo"><span>Contact</span><Arr /></a>
        </nav>
        <div className="langs"><a className="lang -active" href="#top">EN</a><a className="lang" href="#top">FR</a></div>
      </div>
      <div className="navs" data-navs>
        <div className="navs-inner">
          {NAV.map((n) => (
            <section className="nav" key={n.id} data-nav-group={n.id}>
              <button className="nav-toggle" aria-expanded="false"><span className="nav-title">{n.label}</span><Glyph kind={n.glyph as GlyphKind} className="nav-fig" zoom={1.1} /><Chevron /></button>
              <ul className="nav-items">{n.items.map((it) => <li key={it}><a className="nav-item" href="#top"><span>{it}</span></a></li>)}</ul>
            </section>
          ))}
        </div>
        <div className="navs-tail">
          <div className="langs"><a className="lang -active" href="#top">EN</a><a className="lang" href="#top">FR</a></div>
          <div className="navs-actions"><Cta label="Login" kind="clear" full href="#top" /><Cta label="Get started free" full /></div>
        </div>
      </div>
      <div className="actions">
        <div className="dropdown">
          <Cta label="Login" kind="glass" href="#top" className="dd-toggle" />
          <div className="dd-menu">
            <p className="dd-title">Login <Glyph kind="torus" className="dd-fig" /></p>
            <ul className="dd-items"><li><a className="dd-item" href="#top"><span>Tenant Portal</span></a></li><li><a className="dd-item" href="#top"><span>Admin Console</span></a></li></ul>
          </div>
        </div>
        <Cta label="Get started free" />
      </div>
      <button className="toggle" data-menu-toggle aria-expanded="false" aria-label="Menu"><span className="sr">Menu</span><span aria-hidden="true" /><span aria-hidden="true" /></button>
      <div className="backdrop" data-backdrop />
    </header>
  );
}

/* ---------------- hero ---------------- */
function Hero() {
  return (
    <section className="hero" id="top" data-hero>
      <div className="hero-top" data-hero-top>
        <div className="Container">
          <Caption>{HERO.caption}</Caption>
          <div className="header"><h1 data-chars><span className="h1a">{HERO.h1a}</span> <strong>{HERO.h1b}</strong></h1></div>
          <div className="text" data-up><p>{HERO.text}</p></div>
          <div className="hero-actions" data-up><Cta label={HERO.ctas[0]} /><Cta label={HERO.ctas[1]} kind="clear" /></div>
        </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-bg" aria-hidden="true"><div className="hero-bgin" data-parallax><canvas className="hero-wave" data-hero-wave /></div></div>
        <div className="hero-overlay" aria-hidden="true" />
        <div className="Container"><div className="hero-demo" data-hero-demo><FlowDemo /></div></div>
      </div>
    </section>
  );
}

/* ---------------- suite showcase (pinned) ---------------- */
function Showcase() {
  return (
    <section className="show" data-show>
      <div className="show-bound"><div className="show-bg" data-show-bg><div className="show-bgin" data-show-bgin><canvas className="show-cube" data-show-cube /></div></div></div>
      <div className="show-top" data-show-top>
        <div className="show-content">
          <div className="show-sec" data-show-sec><div className="Container"><Caption>{SHOWCASE.caption}</Caption><div className="header"><h2>{SHOWCASE.h2a}</h2></div></div></div>
          <div className="show-sec" data-show-sec><div className="Container"><div className="header"><h2>{SHOWCASE.h2b}</h2></div></div></div>
        </div>
      </div>
      <div className="show-bottom" data-show-bottom>
        <div className="show-content">
          <div className="Container">
            <div className="show-items">
              {SHOWCASE.items.map((it, i) => (
                <div className="sitem" key={it.title} data-sitem data-panel data-cut="0.27" data-notch="0.61" data-depth="0.096">
                  <div className="sitem-box" data-sitem-box>
                    <p className="sitem-num">{String(i + 1).padStart(2, "0")}</p>
                    <Glyph kind={it.glyph as GlyphKind} className="sitem-fig" zoom={1.05} spin={0.3 + i * 0.05} />
                    <h3 className="sitem-title">{it.title}</h3>
                  </div>
                  {i === 1 && <div className="sitem-logo" data-sitem-logo><Logo /></div>}
                </div>
              ))}
            </div>
            <div className="show-text" data-up><span className="marker" /><p>{SHOWCASE.text}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoReel() {
  const set = LOGOS.map((l, i) => <span className={`lg lg-${i % 4}`} key={i}>{i % 3 === 0 && <Mark className="lg-mark" />}{l}</span>);
  return (
    <section className="reel">
      <div className="Container"><h2 className="metal" data-chars>Trusted by providers and security teams</h2></div>
      <div className="reel-track"><div className="reel-items">{set}{set}{set}{set}</div></div>
    </section>
  );
}

function Features() {
  return (
    <section className="feat" data-feat>
      <div className="Container">
        <div className="feat-head">
          <Caption>{FEATURES.caption}</Caption>
          <h2 data-chars>{FEATURES.h2a} <span className="nl">{FEATURES.h2b}</span></h2>
          <p className="lede" data-up>{FEATURES.lede}</p>
        </div>
      </div>
      <div className="track-wrap" data-track-wrap>
        <div className="track" data-track>
          {FEATURES.items.map((it) => (
            <article className="fitem" key={it.title} data-panel data-cut="0.2" data-notch="0.6" data-depth="0.1">
              <h3 className="fitem-title metal">{it.title}</h3>
              <span className="fitem-marker" />
              <p className="fitem-text">{it.text.split("\n").map((s, i) => <Fragment key={i}>{i ? <br /> : null}{s}</Fragment>)}</p>
              <div className="fitem-fig"><ChartFigure kind={it.fig} /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Master() {
  return (
    <section className="master">
      <div className="Container grid2">
        <div>
          <Caption left>{MASTER.caption}</Caption>
          <h2 data-chars>{MASTER.h2}</h2>
          <div className="text" data-up><p>{MASTER.text}</p></div>
        </div>
        <div className="demo-col" data-up><PhishDemo /></div>
      </div>
    </section>
  );
}

function Changed() {
  return (
    <section className="changed">
      <div className="Container">
        <Caption left>{CHANGED.caption}</Caption>
        <h2 data-chars>{CHANGED.h2a}<br />{CHANGED.h2b}</h2>
        <div className="cards" data-stagger>
          {CHANGED.cards.map((c) => (
            <article className="ccard" key={c.title} data-panel data-cut="0.2" data-notch="0.6" data-depth="0.16">
              <h3 className="ccard-title"><span className="cmark" />{c.title}</h3>
              <p className="ccard-text">{c.text}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="changed-glow" aria-hidden="true" />
    </section>
  );
}

function How() {
  return (
    <section className="how">
      <div className="how-ring" aria-hidden="true"><canvas data-how-ring /></div>
      <div className="Container">
        <Caption left>{HOW.caption}</Caption>
        <h2 data-chars>{HOW.h2}</h2>
        <div className="text" data-up><p>{HOW.text}</p></div>
        <div className="steps" data-stagger>
          {HOW.steps.map((s, i) => (
            <article className="step" key={s.title} data-panel data-cut="0.27" data-notch="0.6" data-depth="0.09">
              <span className="step-num">{i + 1}</span>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-text">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Safer() {
  return (
    <section className="safer">
      <div className="wrap">
        <div className="head">
          <Caption>{SAFER.caption}</Caption>
          <h2 data-chars>{SAFER.h2a}<br />{SAFER.h2b}</h2>
          <div className="text" data-up><p>{SAFER.text}</p></div>
        </div>
        <div data-up><RaceDemo /></div>
      </div>
    </section>
  );
}

function Audit() {
  return (
    <section className="audit">
      <div className="Container">
        <Caption>{AUDIT.caption}</Caption>
        <h2 data-chars>{AUDIT.h2}</h2>
        <div className="text" data-up><p>{AUDIT.text}</p></div>
        <div data-up><AuditPanel /></div>
        <div className="audit-actions" data-up><Cta label={AUDIT.cta} kind="clear" href="#top" /></div>
      </div>
    </section>
  );
}

function Qbr() {
  return (
    <section className="qbr">
      <div className="Container grid2">
        <div>
          <Caption left>{QBR.caption}</Caption>
          <h2 data-chars>{QBR.h2}</h2>
          <div className="text" data-up><p>{QBR.text}</p></div>
        </div>
        <aside className="qcard" data-panel data-cut="0.2" data-notch="0.6" data-depth="0.07" data-up>
          <h3 className="qcard-title">{QBR.title}</h3>
          <p className="qcard-quote">{QBR.quote}</p>
          <ul className="qcard-points">{QBR.points.map((p) => <li key={p}><span className="qarrow">→</span>{p}</li>)}</ul>
          <div className="qcard-action"><Cta label={QBR.cta} full href="#top" /></div>
        </aside>
      </div>
    </section>
  );
}

const Tick = () => (
  <svg className="tick" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="tickg" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#91bdff" /><stop offset=".5" stopColor="#ff98ff" /><stop offset="1" stopColor="#f48445" /></linearGradient></defs><path d="M11 20.5 17.5 27 30 13.5" fill="none" stroke="url(#tickg)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

function Benefits() {
  return (
    <section className="benefits">
      <div className="benefits-fig" aria-hidden="true"><div className="arc" /></div>
      <div className="Container">
        <div className="bhead"><Caption>{BENEFITS.caption}</Caption><h2 data-chars>{BENEFITS.h2a}<br />{BENEFITS.h2b}</h2></div>
        <div className="bdemo" data-up>
          <div className="bmain">
            <div className="table">
              <div className="table-sel" aria-hidden="true"><div className="table-selin" /></div>
              <div className="trow -head"><div /><div className="tcol"><p className="theading">Frostline <strong>Passwordless</strong></p></div></div>
              {BENEFITS.rows.map((r) => (
                <div className="trow" key={r.t}>
                  <div className="ttext"><span className="tmarker" /><span><span className="trowtitle">{r.t}</span><span className="trowtext">{r.d}</span></span></div>
                  <div className="tcol"><Tick /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="faq">
      <div className="Container">
        <div className="fhead"><h2 data-chars>FAQ</h2></div>
        <span className="divider" data-divider />
        {FAQ.map((f) => (
          <Fragment key={f.q}>
            <details className="fq" data-fq>
              <summary className="fq-toggle"><span className="fq-arr" /><h3 className="fq-title">{f.q}</h3></summary>
              <div className="fq-body"><p className="fq-text">{f.a}</p></div>
            </details>
            <span className="divider" data-divider />
          </Fragment>
        ))}
      </div>
    </section>
  );
}

function Field({ label, req = true, type = "text", half }: { label: string; req?: boolean; type?: string; half?: boolean }) {
  return (
    <label className={`tf ${half ? "-half" : ""}`}>
      <input type={type} placeholder=" " required={req} name={label} />
      <span className="tf-label">{label}</span>
      {req && <span className="tf-req">*</span>}
    </label>
  );
}

function Schedule() {
  const [sent, setSent] = useState(false);
  return (
    <section className="sched -inverse" id="demo" data-inverse>
      <div className="Container">
        <div className="shead"><Caption>Book a Demo</Caption><h2 data-chars><strong>Ready</strong> to drop passwords?</h2></div>
        <form className="sform" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="srow"><Field label="First name" half /><Field label="Last name" half /></div>
          <Field label="Company name" />
          <fieldset className="types">
            <legend>Company type<span className="tf-req">*</span></legend>
            <div className="pills">{["MSP", "MSSP", "Distributor", "Internal IT Team", "Other"].map((t, i) => <label className="pill" key={t}><input type="radio" name="type" defaultChecked={i === 0} /><span>{t}</span></label>)}</div>
          </fieldset>
          <Field label="Other (please specify)" req={false} />
          <div className="srow"><Field label="Work email" type="email" half /><Field label="Phone number" type="tel" half /></div>
          <div className="sactions"><button type="submit" className="cta -primary"><span className="cta-bg"><span className="ripple" /></span><span className="title"><span>Request a demo</span><span className="dupe" aria-hidden="true">Request a demo</span></span></button></div>
          <p className="snote" role="status">{sent ? "Thanks. This is a design replica, so nothing was sent." : "Sample form for a design study. No data leaves this page."}</p>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot" data-foot>
      <div className="foot-bg" data-foot-bg aria-hidden="true">
        <div className="foot-art" data-foot-art />
        <div className="aura -warm" data-aura-warm />
        <div className="aura -cool" data-aura-cool />
      </div>
      <div className="foot-content">
        <div className="foot-container">
          <div className="foot-grid">
            <div>
              <p className="foot-header"><strong>Give</strong> attackers nothing to take.</p>
              <div className="foot-actions">
                <Cta label="Book a demo" className="foot-cta" />
                <a className="social" href="#top" aria-label="LinkedIn (sample)"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4V9.5Z" /></svg></a>
                <a className="social" href="#top" aria-label="X (sample)"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.9L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" /></svg></a>
              </div>
            </div>
            <nav className="ngrid" aria-label="Footer">
              {FOOTER.cols.map((c) => (
                <div className="ncol" key={c.h}><h3 className="ntitle">{c.h}</h3>{c.items.map((it) => <a className="nlink" href="#top" key={it}><span>{it}</span></a>)}</div>
              ))}
            </nav>
          </div>
          <div className="bgrid">
            <div className="flinks"><a className="flink" href="#top">Privacy Policy</a><a className="flink" href="#top">Terms</a><a className="flink -hl" href="#top">hello@frostline.example</a></div>
            <p className="copy">© 2026 Frostline Identity (fictional). Design replica of kelvinzero.com for study. Frostline is fictional; all names, prices and copy are sample content.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function Cookies() {
  const [state, setState] = useState<"hidden" | "open" | "done">("hidden");
  useEffect(() => {
    let v: string | null = null;
    try { v = localStorage.getItem("fl-consent"); } catch {}
    const skip = new URLSearchParams(location.search).get("cookies") === "0";
    setState(v || skip ? "done" : "open");
  }, []);
  const choose = (v: string) => { try { localStorage.setItem("fl-consent", v); } catch {} setState("done"); };
  return (
    <>
      {state === "open" && (
        <div className="ck" role="dialog" aria-label="Cookie preferences">
          <p className="ck-title">We respect your privacy</p>
          <p className="ck-text">This replica uses no tracking. The banner is part of the study of the reference&apos;s interface: choose any option to dismiss it.</p>
          <div className="ck-btns"><button onClick={() => choose("custom")}>Customise</button><button onClick={() => choose("no")}>Reject all</button><button className="-fill" onClick={() => choose("yes")}>Accept all</button></div>
        </div>
      )}
      {state === "done" && <button className="ck-badge" aria-label="Cookie preferences" onClick={() => setState("open")}><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3-3 3 3 0 0 1-3-3 3 3 0 0 1-3-3Z" fill="none" stroke="currentColor" strokeWidth="1.5" /><circle cx="9" cy="10" r="1.1" fill="currentColor" /><circle cx="14" cy="15" r="1.1" fill="currentColor" /><circle cx="8.5" cy="15.5" r="1" fill="currentColor" /></svg></button>}
    </>
  );
}

export function Main() {
  return (
    <>
    <main>
      <Hero />
      <Showcase />
      <LogoReel />
      <Features />
      <Master />
      <Changed />
      <How />
      <Safer />
      <Audit />
      <Qbr />
      <Benefits />
      <Faq />
      <Schedule />
    </main>
    <Footer />
    </>
  );
}
