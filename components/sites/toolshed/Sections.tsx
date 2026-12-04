import type { CSSProperties } from "react";
import { Btn, Ticks, Arrow, Tag } from "./ui";
import { Mock, Dashboard, Spark, Wordmark, ProductVis, SiteMock } from "./Mocks";
import {
  img, HERO, WHEEL, INTRO, REEL, FOUNDERS, UPDATES, PLATFORM, TOOLKIT, PRODUCTS, WHY, REVIEWS, PRICING,
  SHOWCASE, TRY, FOOTER, MENU, FACES,
} from "./content";

const st = (o: Record<string, string | number>) => o as CSSProperties;

/* ---------------- fixed chrome: nav bar, menu, cursor, modals ---------------- */
export function Chrome() {
  return (
    <>
      <div className="nav-dim" data-nav-dim />
      <header className="nav" data-nav data-nav-status="off" data-scrolled="false" data-nav-theme="light">
        <div className="nav-bar" data-nav-bar>
          <div className="nav-back">
            <div className="nav-outline" />
            <div className="nav-bg" />
          </div>
          <div className="nav-top">
            <button className="nav-menu" type="button" data-nav-toggle aria-expanded="false" aria-controls="ts-menu">
              <span className="nav-burger"><i /><i /></span>
              <span className="nav-menu-l">Menu</span>
            </button>
            <a className="nav-logo" href="#top" aria-label="Toolshed home">
              <Wordmark className="nav-wm" />
              <Spark className="nav-ic" />
            </a>
            <div className="nav-btns">
              <Btn theme="grey" round className="nav-login" href="#pricing">Login</Btn>
              <Btn theme="lime" href="#pricing">Join</Btn>
            </div>
          </div>
          <div className="nav-line" />
          <div className="nav-bottom" id="ts-menu">
            <div className="nav-bottom-ov">
              <div className="nav-bottom-in">
                <div className="nav-row">
                  <div className="nav-col is-products">
                    <span className="eyebrow">Our products</span>
                    <ul className="nav-big">
                      {MENU.products.map(([t, tag]) => (
                        <li key={t}><a href="#toolkit" data-ul><span>{t}</span>{tag && <Tag theme="purple">{tag}</Tag>}</a></li>
                      ))}
                    </ul>
                    <ul className="nav-small">
                      {MENU.small.map(([t, tag]) => (
                        <li key={t} className={tag ? "dim" : ""}><a href="#toolkit">{t}{tag && <Tag theme="d600">{tag}</Tag>}</a></li>
                      ))}
                    </ul>
                  </div>
                  <div className="nav-col is-explore">
                    <span className="eyebrow">Explore</span>
                    <ul className="nav-big">
                      {MENU.explore.map(([t, n]) => (
                        <li key={t}><a href="#made" data-ul><span>{t}</span>{n && <sup>{n}</sup>}</a></li>
                      ))}
                    </ul>
                    <Socials />
                  </div>
                  <div className="nav-col is-promo">
                    <div className="nav-promo-tags"><Tag theme="dk">Start</Tag><Tag theme="purple" round>Learning</Tag></div>
                    <h3 className="h-m">Scroll Course</h3>
                    <div className="nav-promo-vis"><ProductVis vis="course" /></div>
                    <Btn theme="light" href="#toolkit" className="nav-promo-btn">More info</Btn>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="cursor" data-cursor aria-hidden="true">
        <div className="cursor-in">
          <i className="cursor-dot l" /><span className="cursor-l">Drag</span><i className="cursor-dot r" />
          <svg className="cursor-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
        </div>
      </div>
      <ReelModal />
      <UsedModal />
    </>
  );
}

function Socials() {
  return (
    <div className="socials">
      {["in", "ig", "x"].map((s) => (
        <a key={s} href="#top" className={`soc soc-${s}`} aria-label={s === "in" ? "LinkedIn" : s === "ig" ? "Instagram" : "X"}>
          {s === "in" && <svg viewBox="0 0 24 24"><path d="M5 9h3v10H5zM6.5 4.5a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM10 9h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.5 2 3.5 4.5V19h-3v-5c0-1.2 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5V19h-3z" fill="currentColor" /></svg>}
          {s === "ig" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="4" width="16" height="16" rx="4.5" /><circle cx="12" cy="12" r="3.6" /><circle cx="16.9" cy="7.1" r=".6" fill="currentColor" /></svg>}
          {s === "x" && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 4.5l14 15M19 4.5l-6 6.6M5 19.5l6-6.6" /></svg>}
        </a>
      ))}
    </div>
  );
}

function ReelModal() {
  return (
    <div className="modal reel-modal" data-modal="reel" aria-hidden="true" role="dialog" aria-label="Toolshed reel">
      <div className="modal-bg" data-modal-close />
      <div className="reel-player" data-reel-player>
        <div className="reel-stage" data-reel-stage>
          {WHEEL.map((w, i) => (
            <div key={w.t} className="reel-shot" data-reel-shot style={st({ "--i": i })}><Mock k={w.k} /><span>{w.t}</span></div>
          ))}
        </div>
        <div className="reel-ui">
          <button type="button" className="reel-pp" data-reel-pp aria-label="Pause"><i /><i /></button>
          <div className="reel-bar"><i data-reel-bar /></div>
          <span className="reel-time" data-reel-time>00:00</span>
        </div>
        <button type="button" className="modal-x" data-modal-close aria-label="Close"><i /><i /></button>
      </div>
    </div>
  );
}

function UsedModal() {
  return (
    <div className="modal used-modal" data-modal="used" aria-hidden="true" role="dialog" aria-label="Resources used">
      <div className="modal-bg" data-modal-close />
      <div className="used-panel">
        <button type="button" className="modal-x dk" data-modal-close aria-label="Close"><i /><i /></button>
        <span className="eyebrow">Resources used</span>
        <h3 className="h-m" data-used-title>Ledgerly</h3>
        <p className="p-m" data-used-by>Built by @nadia.builds</p>
        <ul className="used-list" data-used-list />
        <Btn theme="dark" href="#made">Visit site</Btn>
      </div>
    </div>
  );
}

/* ---------------- page ---------------- */
export function Main() {
  return (
    <main className="main" id="top">
      <Hero />
      <Reel />
      <About />
      <Platform />
      <Toolkit />
      <Why />
      <Testimonials />
      <Pricing />
      <Made />
      <TryShed />
      <Footer />
    </main>
  );
}

function Hero() {
  const cards = [...WHEEL, ...WHEEL];
  return (
    <section className="hero" data-theme-section="light" data-hero>
      <div className="hero-bg"><div className="hero-vline" data-hero-vline /></div>
      <div className="hero-content">
        <div className="hero-title">
          <h1 className="h-xl" data-load-heading>{HERO.left}</h1>
          <Spark className="hero-spark" />
          <h2 className="h-xl" data-load-heading>{HERO.right}</h2>
        </div>
        <p className="hero-desc" data-load-reveal>
          {HERO.desc.map(([t, hl, rd], i) => hl ? <span key={i} className={`hl${rd ? " rd" : ""}`}>{t}</span> : <span key={i}>{t}</span>)}
        </p>
        <div className="hero-mq-row">
          <div className="rmq" data-rmq>
            <div className="rmq-half">
              <div className="rmq-circle" data-rmq-circle>
                <Ticks n={180} len={1.1} w={0.12} className="rmq-ticks" />
                <div className="rmq-wheel" data-rmq-wheel>
                  {cards.map((c, i) => (
                    <div key={i} className="rmq-item" data-rmq-item>
                      <div className="rmq-card" data-hover-play>
                        <div className="rmq-vis"><Mock k={c.k} /></div>
                        <p>{c.t}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reel() {
  return (
    <section className="reel" data-theme-section="light">
      <div className="reel-line-v" />
      <h2 className="h-m reel-title" data-split-lines>{INTRO}</h2>
      <div className="reel-row" data-reel-row>
        <div className="reel-line-h" />
        <span className="reel-word l">{REEL.left}</span>
        <button type="button" className="reel-center" data-modal-open="reel" aria-label="Play the reel">
          <Ticks n={96} len={4} w={0.35} gap={0} className="reel-circle" style={st({})} />
          <span className="reel-vis" data-reel-visual>
            <span className="reel-vis-media"><Mock k="scramble" /></span>
            <span className="reel-vis-text" data-reel-text><span>{REEL.label}</span><span>{REEL.time}</span></span>
          </span>
          <span className="reel-scribble" data-reel-scribble><Arrow className="reel-arrow" /><span className="scr">{REEL.scribble}</span></span>
        </button>
        <span className="reel-word r">{REEL.right}</span>
      </div>
      <div className="join">
        <div className="join-faces">{FACES.slice(0, 4).map((f) => <img key={f} src={img(f)} alt="" />)}</div>
        <p className="p-m">Join 4K+ makers</p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" data-theme-section="light">
      <div className="container">
        <div className="about-row">
          <div className="about-card" data-about-card data-person="0">
            <div className="about-text">
              <p className="scr">Made by</p>
              <div className="about-names" data-about-names>
                {FOUNDERS.map((f) => (
                  <div key={f.first} className="about-name"><h3 className="h-ml">{f.first}</h3><h4 className="p-l">{f.last}</h4></div>
                ))}
              </div>
            </div>
            <div className="about-img-row">
              <div className="about-img-w" data-ring-wrap>
                {[0, 1, 2].map((r) => (
                  <div key={r} className={`about-layer l${r}`} data-ring={r}>
                    {FOUNDERS.map((f) => <img key={f.img} src={img(f.img)} alt="" />)}
                  </div>
                ))}
                <div className="about-marker" data-ring-marker><Ticks n={72} len={4} w={0.6} /></div>
              </div>
            </div>
            <div className="about-ctrl">
              <svg className="about-ind" viewBox="0 0 40 40" data-about-ind>{Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 - Math.PI / 2; return <path key={i} d={`M${(20 + Math.cos(a) * 14).toFixed(2)} ${(20 + Math.sin(a) * 14).toFixed(2)}L${(20 + Math.cos(a) * 18).toFixed(2)} ${(20 + Math.sin(a) * 18).toFixed(2)}`} />; })}</svg>
              <Btn theme="light" href="#platform">About us</Btn>
            </div>
          </div>
          <div className="about-side">
            <div className="lockup">
              <span className="lockup-wm">TOOLSHED<b>+</b></span>
              <span>TOOLSHED SUPPLY CO.</span>
              <span>(Shed)(Crew)<br />(Since.24)(Tools)</span>
              <span>toolshed.example</span>
            </div>
            <div className="upd" data-cursor-zone="light" data-updates>
              <div className="upd-head"><p className="p-m"><span className="lime">Fresh drops</span><br />from Toolshed</p></div>
              <div className="upd-list" data-drum-list>
                {UPDATES.map((u) => (
                  <div key={u.title} className="upd-item" data-drum-item>
                    <div className="upd-card">
                      <div className="upd-info">
                        <div className="upd-tags"><Tag theme="dk">{u.when}</Tag><Tag theme="dk" round>New resource</Tag></div>
                        <h4 className="h-s">{u.title}</h4>
                        <span className="eyebrow">{u.cat}</span>
                      </div>
                      <div className="upd-vis"><Mock k={u.k} /></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="upd-btns">
                <button type="button" data-drum-prev aria-label="Previous update" />
                <button type="button" data-drum-next aria-label="Next update" />
              </div>
              <div className="upd-mbtns">
                <button type="button" data-drum-prev aria-label="Previous update"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
                <button type="button" data-drum-next aria-label="Next update"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 5v14M6 13l6 6 6-6" /></svg></button>
              </div>
              <div className="upd-bullets">{UPDATES.map((u, i) => <button key={u.title} type="button" data-drum-bullet={i} aria-label={`Update ${i + 1}`}><i /></button>)}</div>
              <p className="scr upd-scr">Fresh tools land<br />every week!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Platform() {
  return (
    <section className="db" id="platform" data-theme-section="light">
      <div className="db-top">
        <div className="db-title">
          <h2 className="h-xxl" data-split-words>{PLATFORM.title}</h2>
          <div className="db-scr"><p className="scr">{PLATFORM.scribble}</p><Arrow flip /></div>
        </div>
        <p className="p-l db-desc" data-split-lines>{PLATFORM.p}</p>
      </div>
      <div className="db-content">
        <div className="db-back" data-db-back />
        <div className="db-visual" data-db-visual><Dashboard /></div>
        <div className="db-bottom">
          <p className="p-l">{PLATFORM.bottom}</p>
          <Btn theme="purple" round href="#toolkit">{PLATFORM.btn}</Btn>
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section className="tk" id="toolkit" data-theme-section="light">
      <div className="tk-head">
        <h2 className="h-l" data-split-words>{TOOLKIT.title[0]}<br />{TOOLKIT.title[1]}</h2>
        <p className="p-l">{TOOLKIT.p}</p>
        <div className="tk-tabs" data-tk-tabs>
          {PRODUCTS.map((p, i) => <Btn key={p.id} theme={i === 0 ? "dark" : "grey"} round={i === 0} attrs={{ "data-tk-tab": String(i) }}>{p.tab}</Btn>)}
        </div>
      </div>
      <div className="tk-slider" data-cursor-zone="dark">
        <Ticks n={240} len={1.2} w={0.08} className="tk-ticks" />
        <div className="tk-list" data-tk-list>
          {PRODUCTS.map((p) => (
            <div key={p.id} className="tk-item" data-tk-item>
              <a href="#pricing" className={`pc pc-${p.theme}`} draggable={false}>
                <div className="pc-tags"><Tag theme="ghost">Part of the</Tag><Tag theme="ghost" round>Membership</Tag></div>
                <div className="pc-center">
                  <Spark className="pc-ic" />
                  <h3 className="pc-h">{p.title}</h3>
                  <p className="pc-p">{p.p}</p>
                </div>
                <div className="pc-vis"><ProductVis vis={p.vis} /></div>
                <span className="pc-btn"><Btn theme="white">Discover</Btn></span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="why" data-theme-section="light">
      <div className="why-wrap">
        <div className="why-small">
          <div className="why-graphic">
            <span className="wg-big">TS<i className="wg-check" /></span>
            <span className="wg-a">BUILT TO<br />SHIP</span>
            <span className="wg-b">THE SHED &gt;&gt;&gt; TOOLSHED CO.</span>
            <span className="wg-c">TO LEVEL UP <Spark className="wg-spark" /> 26 ── 27</span>
          </div>
        </div>
        <div className="why-large">
          <div className="why-scr"><p className="scr">{WHY.scribble}</p><Arrow /></div>
          <h3 className="h-ml" data-split-lines>{WHY.title}</h3>
          <ul className="why-list">
            {WHY.rows.map(([h, p]) => (
              <li key={h} data-rv><h4 className="p-l">{h}</h4><p className="p-m">{p}</p></li>
            ))}
          </ul>
          <div className="trusted">
            <div className="trusted-tag"><Tag theme="grey">{WHY.trusted[0]}</Tag><Tag theme="grey" round>{WHY.trusted[1]}</Tag></div>
            <div className="trusted-mq">
              <div className="trusted-track" data-css-marquee>
                {[0, 1].map((n) => (
                  <div key={n} className="trusted-list" aria-hidden={n === 1}>
                    {WHY.logos.map((l, i) => <span key={l} className={`logo logo-${i}`}><i />{l}</span>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="tst" data-theme-section="light">
      <div className="tst-row">
        <div className="tst-globe-col">
          <p className="p-m"><span className="lime">Connect</span><br />Worldwide</p>
          <div className="tst-globe">
            <Ticks n={120} len={3} w={0.35} className="tst-ticks" />
            <svg className="tst-prog" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48.5" data-globe-prog /></svg>
            <canvas className="tst-canvas" data-globe />
          </div>
          <p className="scr lime">Toolshed&apos;s<br />global crew</p>
        </div>
        <div className="tst-wrap" data-cursor-zone="light" data-tst>
          <div className="tst-list" data-drum-list>
            {REVIEWS.map((r) => (
              <div key={r.name} className="tst-item" data-drum-item>
                <div className="tst-card">
                  <h3 className="h-m">{r.h}</h3>
                  <div className="tst-lower">
                    <div className="tst-info">
                      <img src={img(r.img)} alt="" />
                      <h4 className="scr">{r.name}</h4>
                      <Tag theme="dk">{r.role}</Tag>
                    </div>
                    <div>
                      <p className="p-m">{r.p}</p>
                      <span className="tst-sample">Sample review, fictional member · {r.city}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="upd-btns">
            <button type="button" data-drum-prev aria-label="Previous review" />
            <button type="button" data-drum-next aria-label="Next review" />
          </div>
          <div className="upd-mbtns">
            <button type="button" data-drum-prev aria-label="Previous review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
            <button type="button" data-drum-next aria-label="Next review"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 5v14M6 13l6 6 6-6" /></svg></button>
          </div>
          <div className="upd-bullets dk">{REVIEWS.map((r, i) => <button key={r.name} type="button" data-drum-bullet={i} aria-label={`Review ${i + 1}`}><i /></button>)}</div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const P = PRICING;
  const price = (a: number, q: number) => (
    <span className="pr-price-w"><span className="pr-price-roll"><span>{a}</span><span>{q}</span></span></span>
  );
  return (
    <section className="pr" id="pricing" data-theme-section="dark" data-pricing="annually">
      <Ticks n={200} len={1.4} w={0.12} className="pr-circle" />
      <div className="pr-graphic">
        <span>ONE PLAN <i>V2.0</i> FRESH DROPS</span>
        <span><i className="sq" /> TOOLSHED <i>#</i>CREW<sup>∞</sup></span>
        <small>DESIGNED · BUILT BY <i>TOOLSHED CO.</i></small>
      </div>
      <h2 className="h-ml pr-title" data-split-lines>{P.title}</h2>
      <div className="pr-toggle">
        <div className="pr-toggle-row">
          <Btn theme="d600" attrs={{ "data-pricing-btn": "quarterly" }}>Quarterly</Btn>
          <Btn theme="light" round attrs={{ "data-pricing-btn": "annually" }}>Annually</Btn>
        </div>
        <div className="pr-scr"><Arrow className="pr-arrow" flip /><p className="scr lime">{P.scribble[0]}<br />{P.scribble[1]}</p></div>
      </div>
      <div className="pr-cards" data-pr-cards>
        {[P.solo, P.team].map((c, i) => (
          <div key={c.name} className={`pr-card ${i ? "is-team" : "is-solo"}`} data-pr-card>
            {i === 1 && <p className="scr pr-card-scr">{P.team.scribble[0]}<br />{P.team.scribble[1]}</p>}
            <Tag theme={i ? "grey" : "ghost"}>{c.tag}</Tag>
            <h3 className="pr-name">{c.name}</h3>
            <div className="pr-price">
              <span className="pr-cur">$</span>{price(c.a, c.q)}<span className="pr-unit">USD</span>
            </div>
            <p className="pr-per">{c.per} <span className="pr-term"><span className="pr-term-roll"><span>annually</span><span>quarterly</span></span></span></p>
            <Btn theme={i ? "purple" : "dark"} full href="#pricing">{c.cta}</Btn>
            <div className="pr-benefit"><span className="pr-count">{P.count}</span> Shed resources, added weekly</div>
            <a href="#pricing" className="ul-link">View all benefits</a>
          </div>
        ))}
      </div>
      <p className="pr-sample">Sample pricing for a fictional product.</p>
      <div className="pr-more"><Btn theme="light" href="#pricing">View full pricing</Btn></div>
    </section>
  );
}

function Made() {
  return (
    <section className="made" id="made" data-theme-section="dark">
      <Ticks n={220} len={1.3} w={0.12} className="made-circle" />
      <div className="made-title" data-made-title>
        <h2 className="h-xl">Made</h2><h2 className="h-xl">with</h2><h2 className="h-xl">Toolshed</h2>
        <div className="made-scr"><Arrow flip className="lime" /><p className="scr lime">These folks<br />are good</p></div>
      </div>
      <div className="flick" data-flick data-cursor-zone="dark">
        <div className="flick-rel" />
        <div className="flick-list">
          {SHOWCASE.map((s, i) => (
            <div key={s.name} className="flick-item" data-flick-item data-used={i}>
              <div className="flick-card">
                <div className="flick-card-bg" />
                <div className="flick-media"><SiteMock kind={s.kind} name={s.name} /><div className="flick-dark" /></div>
                <div className="flick-info">
                  <span className="flick-name">{s.name}</span>
                  <button type="button" className="flick-used" data-used-open={i}><span>{s.used} resources used</span><i><Spark /></i></button>
                </div>
                <div className="flick-bottom"><Tag theme="d600">{s.handle}</Tag></div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="made-btn"><Btn theme="light" href="#made">Explore showcase</Btn></div>
    </section>
  );
}

function TryShed() {
  return (
    <section className="try" data-theme-section="light">
      <div className="try-card" data-try data-try-theme="dark">
        <svg className="try-lines" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 90 }, (_, i) => { const x = (i / 89) * 1200; const y = 300 - Math.sin((i / 89) * Math.PI) * 220; return <line key={i} x1={x.toFixed(2)} y1={y.toFixed(2)} x2={(x + 3).toFixed(2)} y2={(y - 12).toFixed(2)} />; })}
        </svg>
        <div className="try-start">
          <div className="try-tag"><Tag theme="d600">{TRY.tag}</Tag></div>
          <div className="try-text">
            <p>{TRY.pre}</p>
            <h2 className="h-ml">{TRY.title}</h2>
            <Btn theme="purple" href="#pricing">{TRY.btn}</Btn>
            <div className="try-scr"><Arrow className="lime" flip /><p className="scr lime">{TRY.scribble[0]}<br />{TRY.scribble[1]}</p></div>
          </div>
        </div>
        <div className="try-end">
          <div className="try-switches">
            <button type="button" className="sq-btn" data-try-set="dark" aria-label="Dark preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M19 14.5A7.5 7.5 0 019.5 5a7.5 7.5 0 109.5 9.5z" /></svg></button>
            <button type="button" className="sq-btn" data-try-set="light" aria-label="Light preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3.5" />{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <path key={i} d={`M${(12 + Math.cos(a) * 6.5).toFixed(2)} ${(12 + Math.sin(a) * 6.5).toFixed(2)}L${(12 + Math.cos(a) * 8.5).toFixed(2)} ${(12 + Math.sin(a) * 8.5).toFixed(2)}`} />; })}</svg></button>
          </div>
          <div className="try-visual"><Dashboard variant="free" /></div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="ft" data-theme-section="light">
      <div className="ft-top">
        <div className="ft-form-col">
          <h4 className="p-l">{FOOTER.news}</h4>
          <form className="ft-form" data-ft-form onSubmit={(e) => e.preventDefault()}>
            <div className="ft-fields">
              <input type="text" placeholder="First name" aria-label="First name" data-v="name" />
              <input type="email" placeholder="you@example.com" aria-label="Email" data-v="email" />
            </div>
            <div className="ft-form-row">
              <label className="ft-check"><input type="checkbox" data-v="check" /><i /><span>I agree to the <a href="#top" className="ul-link">Privacy Policy</a></span></label>
              <Btn theme="dark" attrs={{ "data-ft-submit": "" }}>Subscribe</Btn>
            </div>
            <p className="ft-msg" data-ft-msg aria-live="polite" />
          </form>
        </div>
        <div className="ft-links">
          {FOOTER.cols.map((c) => (
            <div key={c.h} className="ft-col" data-ft-col>
              <button type="button" className="ft-col-h" data-ft-col-h>{c.h}<i /></button>
              <div className="ft-col-b">
                <ul>
                  {c.links.map(([t, tag, dim]) => (
                    <li key={t} className={dim ? "dim" : ""}><a href="#top" data-ul>{t}</a>{tag && <Tag theme={dim ? "grey" : "purple"}>{tag}</Tag>}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="ft-btns">
        <div className="ft-btns-sp" />
        <div className="ft-btn-row">
          <Btn theme="dark" round href="#pricing">Login</Btn>
          <Btn theme="coral" href="#pricing">Join Toolshed</Btn>
          <Socials />
        </div>
      </div>
      <div className="ft-bottom">
        <div className="ft-logo" data-ft-logo aria-label="Toolshed">
          {"TOOLSHED".split("").map((c, i) => <span key={i} data-ft-letter>{c}</span>)}
        </div>
        <div className="ft-details">
          <div className="ft-legal">{FOOTER.legal.map((l) => <a key={l} href="#top" className="tag" data-theme="dk">{l}</a>)}</div>
          <p className="ft-copy">© 2026 TOOLSHED CO. (FICTIONAL)</p>
          <p className="ft-credit">CREATED BY <span className="tag" data-theme="purple">MARA</span><span className="tag" data-theme="purple" data-round="">TEO</span></p>
        </div>
        <p className="ft-note">{FOOTER.note}</p>
      </div>
    </footer>
  );
}
