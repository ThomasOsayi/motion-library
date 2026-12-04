import { CalloutChip, CornerBox, DotField, TechGrid } from "@/lib/patterns/tech-frame";
import { ADVANTAGE, BUSINESS, CHIPS, COMPANY, FEATURES, FUTURE, HERO, IMG, INDUSTRIES, METHOD, NAV, QUOTES, SOLUTION, STATEMENT, STEPS } from "./content";
import { Arrow, Burger, Chevron, Close, CoMark, FeatureIcon, FibreDiagram, Logo, Mark, Play } from "./ui";

/* ---------------- loader ---------------- */
export function Loader() {
  return (
    <div className="ts-loader" data-loader aria-hidden>
      <div className="ts-loader-dark" data-loader-dark />
      <Mark size={34} className="ts-loader-mark" />
    </div>
  );
}

/* ---------------- header, dropdown, mobile menu, contact ---------------- */
export function Header() {
  return (
    <>
      <header className="ts-header" data-header>
        <a href="#top" className="ts-header-logo" aria-label="Tessel home"><Logo /></a>
        <nav className="ts-nav" aria-label="Main">
          <div className="ts-nav-pill" data-nav>
            {NAV.map((n) => <a key={n.label} href={n.href} className="ts-nav-a">{n.label}</a>)}
            <div className="ts-drop" data-drop>
              <button type="button" className="ts-nav-a ts-drop-btn" aria-expanded="false" data-drop-btn>The company <Chevron className="ts-drop-chev" /></button>
              <div className="ts-drop-panel" data-drop-panel>
                {COMPANY.map((c) => (
                  <a key={c.label} href={c.href} className="ts-drop-item">
                    <img src={c.img} alt="" />
                    <span>{c.label}</span>
                    <Chevron className="ts-drop-go" />
                  </a>
                ))}
              </div>
            </div>
            <button type="button" className="ts-cta" data-contact-open>Build w/ Tessel</button>
          </div>
        </nav>
        <div className="ts-mnav">
          <span className="ts-mnav-label">Menu</span>
          <button type="button" className="ts-mnav-btn" data-menu-open aria-label="Open menu"><Burger /></button>
        </div>
      </header>

      <div className="ts-menu" data-menu aria-hidden="true">
        <div className="ts-menu-top">
          <Logo />
          <button type="button" className="ts-mnav-btn" data-menu-close aria-label="Close menu"><Close /></button>
        </div>
        <div className="ts-menu-list">
          {[{ label: "Home", href: "#top", img: `${IMG}/hot-industries.jpg` }, ...NAV].map((n) => (
            <a key={n.label} href={n.href} className="ts-menu-item" data-menu-link><img src={n.img} alt="" /><span>{n.label}</span></a>
          ))}
          <div className="ts-menu-item ts-menu-co" data-menu-co>
            <button type="button" className="ts-menu-co-btn" data-menu-co-btn aria-expanded="false"><img src={`${IMG}/hot-manifesto.jpg`} alt="" /><span>The company</span><Chevron className="ts-menu-co-chev" /></button>
            <div className="ts-menu-sub" data-menu-sub>
              {COMPANY.map((c) => <a key={c.label} href={c.href} data-menu-link>{c.label}</a>)}
            </div>
          </div>
        </div>
        <button type="button" className="ts-menu-cta" data-contact-open><Arrow dir="upright" /> Build w/ Tessel</button>
      </div>

      <div className="ts-contact" data-contact aria-hidden="true">
        <div className="ts-contact-shade" data-contact-close />
        <div className="ts-contact-panel" data-contact-panel role="dialog" aria-label="Contact Tessel">
          <div className="ts-contact-head">
            <span className="ts-mono">Build w/ Tessel</span>
            <button type="button" className="ts-mnav-btn" data-contact-close aria-label="Close"><Close /></button>
          </div>
          <h3 className="ts-h2">Tell us about your part.</h3>
          <form className="ts-form" data-form>
            <label><span className="ts-mono">Name</span><input name="n" autoComplete="off" /></label>
            <label><span className="ts-mono">Company</span><input name="c" autoComplete="off" /></label>
            <label><span className="ts-mono">Programme</span><select name="p" defaultValue="Aerospace"><option>Aerospace</option><option>Defence</option><option>Space</option><option>Automotive</option></select></label>
            <label className="ts-form-wide"><span className="ts-mono">What are you building?</span><textarea name="m" rows={3} /></label>
            <button type="submit" className="ts-btn-dark"><Arrow dir="upright" /> Send brief</button>
            <p className="ts-mono ts-form-note" data-form-note>Demo form. Nothing is sent anywhere.</p>
          </form>
        </div>
      </div>
    </>
  );
}

/* ---------------- dialogs for the callout chips ---------------- */
export function Dialogs() {
  return (
    <div className="ts-dialog" data-dialog aria-hidden="true">
      <div className="ts-dialog-shade" data-dialog-close />
      {CHIPS.map((c) => (
        <div key={c.id} className="ts-dialog-card" data-dialog-card={c.id} role="dialog" aria-label={c.title}>
          <div className="ts-dialog-top"><span className="ts-mono">{c.label}</span><button type="button" className="ts-dialog-x" data-dialog-close aria-label="Close"><Close /></button></div>
          <div className="ts-dialog-art"><FibreDiagram steered /></div>
          <h4 className="ts-h2">{c.title}</h4>
          <p className="ts-body">{c.body}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------- page ---------------- */
export function Main() {
  return (
    <main className="ts-main" id="top">
      {/* hero */}
      <section className="ts-hero" data-hero data-tone="dark">
        <canvas className="ts-hero-canvas" data-hero-canvas aria-hidden />
        <div className="ts-hero-shade" aria-hidden />
        <h1 className="ts-hero-title" data-hero-title>
          <span className="ts-line"><span>{HERO.title[0]}</span></span>
          <span className="ts-line"><span>{HERO.title[1]}<sup>™</sup></span></span>
        </h1>
        <div className="ts-hero-lead" data-hero-lead>
          <p>{HERO.lead} <span className="ts-dim">{HERO.dim}</span></p>
        </div>
        <a href="#method" className="ts-hero-down" aria-label="Scroll to content" data-hero-down><Arrow dir="down" /></a>
      </section>

      {/* invented */}
      <section className="ts-center ts-light" data-tone="light" id="method">
        <div className="ts-center-dots" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => <DotField key={i} cols={2} rows={2} tick="rgba(8,8,8,.45)" className={`ts-dotbox ts-dotbox-${i}`} />)}
        </div>
        <h2 className="ts-center-h" data-reveal>
          <span className="ts-center-l1">{METHOD.head}</span>
          <span className="ts-center-l2" data-wordfill>{METHOD.sub.map((w, i) => <span key={i} className="ts-wf">{w} </span>)}</span>
        </h2>
      </section>

      {/* comparison */}
      <section className="ts-dual ts-light" data-tone="light" data-dual>
        <div className="ts-dual-shade" data-dual-shade aria-hidden />
        <div className="ts-dual-text">
          <p className="ts-body ts-dual-label" data-reveal>{METHOD.label}</p>
          <p className="ts-body ts-dual-body" data-reveal>{METHOD.body}<br /><a href="#production" className="ts-link">{METHOD.link} <Arrow /></a></p>
        </div>
        <div className="ts-dual-boxes">
          <CornerBox className="ts-dual-box" line="rgba(8,8,8,.22)" tick="rgba(8,8,8,.5)">
            <h3 className="ts-mono ts-dual-h">{METHOD.boxes[0]}</h3>
            <FibreDiagram />
          </CornerBox>
          <CornerBox className="ts-dual-box ts-dual-box-b" line="rgba(8,8,8,.22)" tick="rgba(8,8,8,.5)">
            <h3 className="ts-mono ts-dual-h">{METHOD.boxes[1]}</h3>
            <FibreDiagram steered />
            <p className="ts-body ts-dual-stat">{METHOD.stat[0]}<br />{METHOD.stat[1]}</p>
          </CornerBox>
        </div>
      </section>

      {/* part floating in a grid */}
      <section className="ts-part ts-dark" data-tone="dark" data-part>
        <div className="ts-part-stage" data-part-stage>
          <TechGrid cols={4} rows={2} colStops={[0, 0.226, 0.5, 0.774, 1]} line="rgba(207,217,224,.13)" tick="rgba(207,217,224,.32)" className="ts-part-grid" />
          <canvas className="ts-part-canvas" data-part-canvas aria-hidden />
          {CHIPS.map((c) => (
            <div key={c.id} className="ts-part-chip" data-chip-anchor>
              <CalloutChip label={c.label} onClick={undefined} className="ts-chip" />
            </div>
          ))}
        </div>
      </section>

      {/* statement + photos */}
      <section className="ts-state ts-dark" data-tone="dark">
        <p className="ts-state-p" data-wordfill>
          {STATEMENT.flatMap((s, k) => s.t.split(" ").map((w, i) => <span key={`${k}-${i}`} className={`ts-wf ${s.dim ? "is-dim" : ""}`}>{w} </span>))}
        </p>
        <div className="ts-state-imgs">
          <figure className="ts-ph" data-px><img src={`${IMG}/side-arm.jpg`} alt="A white robotic arm in a bright clean room" /></figure>
          <figure className="ts-ph" data-px><img src={`${IMG}/side-lattice.jpg`} alt="Gloved hands holding two lattice test parts" /></figure>
        </div>
      </section>

      {/* advantage */}
      <section className="ts-adv ts-dark" data-tone="dark">
        <div className="ts-adv-l" data-reveal>
          <p className="ts-body">{ADVANTAGE.kicker}</p>
          <h2 className="ts-h2">{ADVANTAGE.title}</h2>
        </div>
        <div className="ts-adv-r">
          <div className="ts-adv-body" data-reveal>{ADVANTAGE.body.map((b) => <p key={b} className="ts-body">{b}</p>)}</div>
          <ul className="ts-adv-list">
            {ADVANTAGE.list.map((l) => <li key={l.h} data-reveal><h3 className="ts-body">{l.h}</h3><p className="ts-body ts-dim">{l.p}</p></li>)}
          </ul>
        </div>
      </section>

      {/* production strip */}
      <section className="ts-tl ts-dark" data-tone="dark" data-tl id="production">
        <div className="ts-tl-sticky" data-tl-sticky>
          <h2 className="ts-tl-h" data-tl-h>End-to-end production</h2>
          <div className="ts-tl-rail" data-tl-rail>
            <div className="ts-tl-track" data-tl-track>
              {STEPS.map((s) => (
                <article key={s.n} className="ts-tl-item">
                  <h3 className="ts-tl-n">{s.n}</h3>
                  <div className="ts-tl-rule"><i /></div>
                  <figure className="ts-tl-ph"><img src={s.img} alt="" loading="lazy" /></figure>
                  <p className="ts-mono ts-tl-l">{s.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* customers */}
      <section className="ts-q ts-dark" data-tone="dark" data-q>
        <div className="ts-q-sticky">
          <div className="ts-q-bg" data-q-bg aria-hidden><div className="ts-q-glow" data-q-glow /><div className="ts-q-white" data-q-white /></div>
          <div className="ts-q-bar" aria-hidden><i data-q-bar /></div>
          <h2 className="ts-h2 ts-q-h">Our customers build where failure is not an option.</h2>
          <div className="ts-q-r">
            <p className="ts-body ts-q-kick">Trusted on demanding programmes <Arrow dir="down" /></p>
            <div className="ts-q-cards">
              {QUOTES.map((q) => (
                <article key={q.co} className="ts-q-card" data-q-card>
                  <div className="ts-q-logo"><CoMark co={q.co} /><span className="ts-q-tag">Sample quote</span></div>
                  <div className="ts-q-body" data-q-body>
                    <blockquote className="ts-body">&ldquo;{q.q}&rdquo;</blockquote>
                    <p className="ts-mono ts-q-who">{q.who}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* film */}
      <section className="ts-film" data-tone="dark" data-film>
        <div className="ts-film-sticky">
          <div className="ts-film-frame" data-film-frame>
            <img src={`${IMG}/film-wide.jpg`} alt="" className="ts-film-wide" data-film-wide />
            <img src={`${IMG}/film.jpg`} alt="" className="ts-film-thumb" data-film-thumb />
            <span className="ts-film-play" aria-hidden><Play /></span>
          </div>
          <button type="button" className="ts-film-chip ts-mono" data-film-chip><Play /> The Tessel line <span className="ts-dim">(2:14)</span></button>
        </div>
      </section>

      {/* business model */}
      <section className="ts-biz ts-dark" data-tone="dark">
        <div className="ts-biz-top" data-reveal>
          <p className="ts-body">{BUSINESS.kicker}</p>
          <h2 className="ts-h2">{BUSINESS.title}</h2>
        </div>
        <div className="ts-biz-cols">
          <div className="ts-biz-l" data-reveal>{BUSINESS.left.map((t) => <p key={t} className="ts-body">{t}</p>)}</div>
          <div className="ts-biz-r" data-reveal>
            <p className="ts-body">{BUSINESS.lead}</p>
            {BUSINESS.right.map((r) => <div key={r.h}><h3 className="ts-body">{r.h}</h3><p className="ts-body ts-dim">{r.p}</p></div>)}
          </div>
        </div>
        <div className="ts-biz-cmp">
          <div className="ts-biz-col ts-biz-others" data-reveal>
            <p className="ts-mono ts-biz-tab">Others</p>
            {BUSINESS.others.map((t) => <p key={t} className="ts-body ts-biz-row">{t}</p>)}
          </div>
          <div className="ts-biz-col ts-biz-ours" data-reveal>
            <p className="ts-mono ts-biz-tab">The Tessel way</p>
            {BUSINESS.ours.map((t) => <p key={t} className="ts-body ts-biz-row">{t}</p>)}
          </div>
        </div>
      </section>

      {/* solution */}
      <section className="ts-sol ts-dark" data-tone="dark" id="solution">
        <h2 className="ts-h2 ts-sol-h" data-reveal>The Tessel<br />system</h2>
        <div className="ts-sol-items">
          {SOLUTION.map((s) => (
            <article key={s.h} className="ts-sol-item" data-reveal>
              <figure className="ts-ph"><img src={s.img} alt="" loading="lazy" /></figure>
              <h3 className="ts-body ts-dim">{s.h}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* industries */}
      <section className="ts-ind" data-tone="dark" data-ind id="industries">
        <div className="ts-ind-sticky">
          <div className="ts-ind-card" data-ind-card>
            <div className="ts-ind-inner" data-ind-inner>
              {INDUSTRIES.map((s, i) => <img key={s.k} src={s.img} alt="" className={`ts-ind-img ${i === 0 ? "is-on" : ""}`} data-ind-img />)}
              <div className="ts-ind-shade" aria-hidden />
              <div className="ts-ind-text">
                <h2 className="ts-h2">Built for demanding sectors: Defence, Aerospace, Space, Automotive.</h2>
                <a href="#future" className="ts-link">Learn more <Arrow /></a>
              </div>
              <div className="ts-ind-tabs">
                {INDUSTRIES.map((s, i) => <button type="button" key={s.k} className={`ts-mono ts-ind-tab ${i === 0 ? "is-on" : ""}`} data-ind-tab={i}>{s.k}</button>)}
              </div>
              <div className="ts-ind-count ts-mono" aria-hidden><span data-ind-n>01</span><i>/</i>04</div>
            </div>
          </div>
        </div>
      </section>

      {/* future */}
      <section className="ts-future ts-light" data-tone="light" id="future">
        <h2 className="ts-h2" data-reveal>{FUTURE.title}</h2>
        <div className="ts-future-r" data-reveal>
          <p className="ts-body">{FUTURE.lead}</p>
          {FUTURE.dim.map((d) => <p key={d} className="ts-body ts-dim">{d}</p>)}
          <button type="button" className="ts-btn-dark ts-future-cta" data-contact-open><Arrow dir="upright" /> Build with Tessel</button>
        </div>
      </section>

      <section className="ts-center ts-center-2 ts-light" data-tone="light">
        <h2 className="ts-center-h" data-reveal>
          <span className="ts-center-l1">Every gram doing</span>
          <span className="ts-center-l2" data-wordfill><span className="ts-wf">real </span><span className="ts-wf">work.</span></span>
        </h2>
      </section>

      {/* feature cards */}
      <section className="ts-feat ts-light" data-tone="light">
        <a href="#method" className="ts-feat-card ts-feat-dark" data-reveal>
          <p className="ts-body">The Tessel difference<br /><span className="ts-dim">Why teams switch</span></p>
          <span className="ts-body ts-link-plain">Learn more <Arrow /></span>
        </a>
        {FEATURES.map((f) => (
          <div key={f.h} className="ts-feat-card" data-reveal>
            <FeatureIcon name={f.icon} />
            <p className="ts-body">{f.h}<br /><span className="ts-dim">{f.p}</span></p>
          </div>
        ))}
      </section>

      {/* hot links */}
      <section className="ts-hot ts-light" data-tone="light">
        {[{ k: "Manifesto", img: `${IMG}/hot-manifesto.jpg`, href: "#future" }, { k: "Industries", img: `${IMG}/hot-industries.jpg`, href: "#industries" }].map((h) => (
          <a key={h.k} href={h.href} className="ts-hot-card" data-reveal>
            <img src={h.img} alt="" loading="lazy" />
            <span className="ts-hot-glass ts-mono">{h.k}</span>
          </a>
        ))}
      </section>

      <Footer />
    </main>
  );
}

function Footer() {
  return (
    <footer className="ts-foot" data-tone="dark">
      <svg className="ts-foot-lines" viewBox="0 0 1280 640" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 44 }, (_, i) => {
          const y = -120 + i * 22;
          return <path key={i} d={`M-40 ${y + 180} C 300 ${y - 40}, 760 ${y + 320}, 1320 ${y + 40}`} />;
        })}
      </svg>
      <div className="ts-foot-top">
        <Mark size={58} className="ts-foot-mark" />
        <div className="ts-foot-r">
          <span className="ts-foot-word" aria-label="Tessel">TESSEL</span>
          <nav className="ts-foot-nav ts-mono" aria-label="Footer">
            <a href="#top">Home</a><a href="#solution">Solutions</a><a href="#method">Tech</a><a href="#industries">Industries</a>
            <span className="ts-foot-co">Company<a href="#future">Manifesto</a><a href="#production">Careers</a><a href="#method">Whitepapers</a></span>
            <button type="button" data-contact-open>Contact</button>
          </nav>
        </div>
      </div>
      <div className="ts-foot-bot">
        <div>
          <p className="ts-foot-tag">Lighter<br />by Design<sup>™</sup></p>
          <p className="ts-foot-copy">©2026 Tessel. All rights reserved.</p>
        </div>
        <div className="ts-foot-legal ts-mono">
          <p>Legal<a href="#top">Terms of use</a><a href="#top">Privacy policy</a></p>
          <p className="ts-foot-note">Design replica of icomat.co.uk for study. Tessel is fictional; all names, prices and copy are sample content.</p>
        </div>
        <p className="ts-mono ts-foot-credit">Replica 20</p>
      </div>
    </footer>
  );
}
