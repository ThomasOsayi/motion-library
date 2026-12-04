"use client";
import { Fragment } from "react";
import { Arrow, Bag, Flag, Hand, Laurel, Mono, Pad, Signature, Tee, TrackMap, Wordmark } from "./art";
import { FOOTER, GALLERY, HELMETS, IMG, MESSAGE, NAV, NEXT_RACE, PARTNERS, SOCIALS, SOCIAL_CARDS, STATEMENT, STORE, type Quote, type Shot } from "./content";

export const Roll = ({ t, cls = "" }: { t: string; cls?: string }) => (
  <span className={`roll ${cls}`} aria-label={t}>
    {[...t].map((c, i) => <span key={i} aria-hidden style={{ ["--i" as string]: i }}>{c === " " ? " " : c}</span>)}
  </span>
);

export function Btn({ label, href = "#", dark, cls = "" }: { label: string; href?: string; dark?: boolean; cls?: string }) {
  return (
    <a href={href} className={`cs-pbtn ${dark ? "is-dark" : ""} ${cls}`} data-pbtn>
      <span className="cs-pbtn-fill" aria-hidden />
      <Roll t={label} />
      <span className="cs-pbtn-ic"><Arrow /></span>
    </a>
  );
}

export function Chrome() {
  return (
    <>
      <header className="cs-nav" data-nav data-tone="dark">
        <a href="#top" className="cs-brand" data-brand aria-label="Rio Castell home"><Wordmark /></a>
        <a href="#top" className="cs-mark" aria-label="Home"><Mono /></a>
        <div className="cs-nav-btns">
          <a href="#store" className="cs-store" data-store>
            <span className="cs-store-ic" data-bag><Bag /></span>
            <Roll t="Store" />
          </a>
          <button className="cs-ham" data-ham aria-label="Open menu" aria-expanded="false">
            <span className="cs-ham-fill" aria-hidden />
            <i /><i />
          </button>
        </div>
      </header>
      <div className="cs-menu" data-menu aria-hidden="true">
        <canvas className="topo" data-topo aria-hidden />
        <div className="cs-menu-grid">
          {["p6.jpg", "p4.jpg", "p8.jpg", "p2.jpg"].map((s, i) => (
            <div className="cs-menu-ph" key={s} data-menu-ph>
              {i === 0 ? <img data-helmet-still="0" alt="" /> : <img src={IMG(s)} alt="" />}
            </div>
          ))}
        </div>
        <nav className="cs-menu-links">
          {NAV.map((n, i) => (
            <a key={n.label} href={n.href} data-menu-link className={i === 0 ? "is-cur" : ""}>
              <span className="cs-ml-in">{n.label}</span>
              {i === 0 && <svg className="cs-ml-squig" viewBox="0 0 200 20" aria-hidden><path d="M2 14 C30 4 50 18 80 10 S140 4 198 8" /></svg>}
            </a>
          ))}
          <div className="cs-menu-team"><Laurel className="laurel" /><span>{NEXT_RACE.team.join(" ")}</span></div>
        </nav>
        <div className="cs-menu-foot">
          <a href="#contact" className="eyebrow">Business enquiries</a>
          <div>{SOCIALS.map((s) => <a key={s} href="#" className="eyebrow">{s}</a>)}</div>
        </div>
      </div>
      <div className="cs-trans" data-trans aria-hidden>
        <div className="cs-trans-bg" data-trans-bg />
        <Mono className="cs-trans-mono" />
        <button className="cs-trans-btn eyebrow" data-trans-btn>Load Castell</button>
      </div>
      <div className="cs-rotate"><Mono /><p>Please rotate your device.<br />This one drives vertical.</p></div>
    </>
  );
}

function Head() {
  return (
    <section className="s-head" id="top" data-head>
      <div className="head-stage" data-head-stage>
        <div className="head-bg"><canvas className="topo" data-topo aria-hidden /></div>
        <div className="msg">
          <p className="eyebrow msg-eye" data-msg-eye>{MESSAGE.eyebrow}</p>
          <div className="msg-mq" data-mq aria-hidden>
            <div className="mq-row mq-a" data-mq-row="a"><span>{MESSAGE.a.repeat(4)}</span><span>{MESSAGE.a.repeat(4)}</span></div>
            <div className="mq-row mq-b" data-mq-row="b"><span>{MESSAGE.b.repeat(3)}</span><span>{MESSAGE.b.repeat(3)}</span></div>
          </div>
          <div className="msg-card" data-card />
          <Signature className="msg-sig" />
        </div>
        <canvas className="cs-gl" data-gl aria-hidden />
        <div className="hero-ui" data-hero-ui>
          <div className="hero-title">
            <Mono className="hero-title-mono" />
            <p className="hero-title-name"><span className="serif-w">Rio</span><b>Castell</b></p>
            <p className="eyebrow">{NEXT_RACE.team.join(" ")}</p>
          </div>
          <div className="race-card" data-race>
            <p className="eyebrow race-eye">Next race</p>
            <div className="race-box">
              <svg className="race-frame" viewBox="0 0 88 168" preserveAspectRatio="none" aria-hidden><path d="M.5 .5 H52 L60 9 H87.5 V167.5 H.5 Z" /></svg>
              <a href="#helmets" className="race-row">
                <TrackMap className="race-map" />
                <span className="eyebrow">{NEXT_RACE.name} <span>{NEXT_RACE.tag}</span></span>
              </a>
              <i className="race-line" />
              <div className="race-row is-2" data-gl-helmet>
                <Laurel className="laurel" />
                <span className="eyebrow">{NEXT_RACE.team[0]}<br />{NEXT_RACE.team[1]}</span>
              </div>
            </div>
          </div>
          <button className="lock-btn" data-lock aria-pressed="false"><span className="eyebrow" data-lock-label>Tap to lock</span><i><Hand /></i></button>
        </div>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="s-state" data-tone="light-on-dark">
      <canvas className="topo" data-topo aria-hidden />
      <div className="state-in">
        <div className="state-team"><Laurel className="laurel" /><span className="eyebrow">{NEXT_RACE.team.join(" ")}</span></div>
        <h2 className="impact" data-lines>
          {STATEMENT.map(([t, s], i) => s ? <strong key={i}>{t}</strong> : <Fragment key={i}>{t}</Fragment>)}
        </h2>
      </div>
    </section>
  );
}

const isQuote = (g: Shot | Quote): g is Quote => "text" in g;
function Gallery() {
  return (
    <section className="s-gal" id="gallery" data-gal>
      <div className="gal-pin" data-gal-pin>
        <canvas className="topo" data-topo aria-hidden />
        <div className="gal-track" data-gal-track>
          {GALLERY.map((g, i) => isQuote(g) ? (
            <div key={i} className="gal-q" style={{ ["--x" as string]: g.x, ["--y" as string]: g.y }} data-gal-item>
              <p className="quote">{g.text.map(([t, b], k) => b ? <b key={k}>{t}</b> : <Fragment key={k}>{t}</Fragment>)}</p>
              <Signature className="gal-sig" sw={18} />
            </div>
          ) : (
            <figure key={i} className={`gal-ph ${g.tint ? "is-tint" : ""}`} style={{ ["--x" as string]: g.x, ["--y" as string]: g.y, ["--w" as string]: g.w, ["--r" as string]: g.ratio }} data-gal-item data-gal-ph>
              <figcaption className="eyebrow">{g.cap}</figcaption>
              <div className="gal-img"><img src={IMG(g.src)} alt="" loading="lazy" data-px /><i className="gal-tone" /></div>
              {g.stat && <div className="gal-stat"><span>1</span><span><Flag /></span></div>}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function OnOff() {
  return (
    <section className="s-onoff" id="on-track" data-onoff>
      <div className="oo-pin" data-oo-pin>
        <div className="oo-photo" data-oo-photo><div className="oo-photo-in" data-oo-photo-in><img src={IMG("p5.jpg")} alt="" /></div></div>
        <div className="oo-fig oo-l" data-oo-l><img data-helmet-still="big" alt="" /></div>
        <div className="oo-fig oo-r" data-oo-r><img data-cutout alt="" /></div>
        <div className="oo-cols" data-oo-cols>
          <a href="#helmets" className="oo-col">
            <h3 className="oo-h"><span className="serif-w">On</span><b>Track</b></h3>
            <svg className="oo-scrib" viewBox="0 0 220 120" aria-hidden><path data-scrib d="M10 96 C14 60 30 40 40 64 C46 80 40 98 52 96 C66 92 66 50 78 52 C90 54 80 96 96 92 C108 88 112 60 124 58 M150 10 L118 112" /></svg>
            <p>Latest results, season numbers and photos from the paddock.</p>
            <span className="oo-sq"><Arrow /></span>
          </a>
          <a href="#gallery" className="oo-col">
            <h3 className="oo-h"><span className="serif-w">Off</span><b>Track</b></h3>
            <p>Campaigns, shoots and behind the scenes moments for the fans.</p>
            <span className="oo-sq"><Arrow /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Helmets() {
  const cols = [0, 1, 2, 3].map((c) => HELMETS.filter((_, i) => i % 4 === c));
  return (
    <section className="s-helm" id="helmets" data-tone="light-on-dark">
      <div className="helm-head">
        <h2 className="h2"><b>Helmets</b><span className="serif-w">Hall of fame</span></h2>
        <p className="body">From the first contour blobs to one weekend specials, Rio designs every lid himself and keeps a few surprises for race day.</p>
      </div>
      <div className="helm-grid" data-helm-grid>
        {cols.map((col, c) => (
          <div className="helm-col" key={c} data-helm-col={c}>
            {col.map((h) => {
              const i = HELMETS.indexOf(h);
              return (
                <a href="#helmets" className="helm-card" key={i} data-helm>
                  <svg className="helm-frame" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden><path d="M.5 .5 H299.5 V258 H232 L218 272 V299.5 H.5 Z" /></svg>
                  <div className="helm-reveal"><img src={IMG(h.reveal)} alt="" loading="lazy" /></div>
                  <img className="helm-img" data-helmet-still={i} alt={`${h.name} ${h.year} helmet`} />
                  <span className="helm-label eyebrow">{h.name} <em>{h.year}</em></span>
                </a>
              );
            })}
          </div>
        ))}
      </div>
      <div className="helm-more">
        <Laurel className="laurel" />
        <p className="quote">See more helmets and highlights<br />from Rio on the track</p>
        <Btn label="View on track" href="#on-track" />
      </div>
    </section>
  );
}

function Store() {
  return (
    <section className="s-store" id="store">
      <canvas className="topo" data-topo aria-hidden />
      <div className="store-copy">
        <p className="eyebrow store-eye"><Bag /> {STORE.eyebrow}</p>
        <h2 className="store-h" data-lines><b>{STORE.title[0]}</b><b>{STORE.title[1]}</b><span className="serif-w">{STORE.title[2]}</span></h2>
        <p className="body">{STORE.body}</p>
        <Btn label={STORE.cta} />
      </div>
      <div className="store-col" aria-hidden>
        <div className="st-it st-main" data-depth="-8"><img src={IMG("p4.jpg")} alt="" loading="lazy" /></div>
        <div className="st-it st-gold" data-depth="14"><span className="gold-script">Capsule</span><span className="gold-sub">collection</span><Signature className="gold-sig" sw={10} /></div>
        <div className="st-it st-tee1" data-depth="10"><Tee dark print="num" /></div>
        <div className="st-it st-tee2" data-depth="-14"><Tee print="photo" /></div>
        <div className="st-it st-num" data-depth="22">RC27</div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="s-part">
      <div className="part-head">
        <h2 className="h2"><b>Partners</b><span className="serif-w">&amp;campaigns</span></h2>
        <p className="body">Rio works with a small group of partners who share his drive for performance, from engineering to fashion.</p>
        <span className="part-script" data-script aria-hidden><span>Allies</span></span>
      </div>
      <div className="part-mq" data-part-mq>
        <div className="part-row">{[...PARTNERS, ...PARTNERS].map((p, i) => <span key={i} className={`pl pl-${i % PARTNERS.length}`}>{p}</span>)}</div>
      </div>
    </section>
  );
}

function Socials() {
  return (
    <section className="s-soc">
      <div className="soc-head"><Pad /><h2 className="h2 c"><b>What&apos;s up</b><span className="serif-w">on socials</span></h2></div>
      <div className="soc-fan" data-fan>
        <div className="soc-ring" data-ring>
          {SOCIAL_CARDS.map((s, i) => <div className="soc-card" key={i} style={{ ["--i" as string]: i }}><img src={IMG(s)} alt="" loading="lazy" /></div>)}
        </div>
      </div>
      <p className="quote soc-follow">Follow Rio on social media</p>
      <div className="soc-links">{SOCIALS.map((s) => <a key={s} href="#" className="eyebrow"><Roll t={s} /></a>)}</div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="s-foot" id="contact">
      <div className="foot-card">
        <svg className="foot-tab" viewBox="0 0 320 34" preserveAspectRatio="none" aria-hidden><path d="M0 34 C40 34 44 0 84 0 H236 C276 0 280 34 320 34 Z" /></svg>
        <canvas className="topo" data-topo aria-hidden />
        <div className="foot-title">
          <Signature className="foot-sig" sw={10} />
          <h2 className="foot-h"><b>{FOOTER.a}</b> <span className="serif-w">{FOOTER.b}</span><br /><b>{FOOTER.c}</b> <span className="serif-w">{FOOTER.d.slice(0, -1)}</span><b>.</b></h2>
        </div>
        <div className="foot-fig"><img data-cutout="helmet" alt="" /></div>
        <div className="foot-col foot-l"><p className="eyebrow">Pages</p>{[...NAV.map((n) => n.label)].map((l) => <a key={l} href={NAV.find((n) => n.label === l)!.href}><Roll t={l} /></a>)}<a href="#store" className="is-lime"><Roll t="Store" /></a></div>
        <div className="foot-col foot-r"><p className="eyebrow">Follow on</p>{SOCIALS.map((s) => <a key={s} href="#"><Roll t={s} /></a>)}</div>
        <div className="foot-logos">{PARTNERS.slice(0, 8).map((p, i) => <span key={p} className={`pl pl-${i}`}>{p}</span>)}</div>
        <div className="foot-cta"><Btn label="Business enquiries" /></div>
      </div>
      <div className="foot-bar">
        <p>&copy; 2026 Rio Castell. <span>All rights reserved</span></p>
        <p className="foot-note">Design replica of landonorris.com for study. Rio Castell is fictional; all names, results, prices and copy are sample content.</p>
        <p><a href="#">Privacy policy</a><a href="#">Terms</a></p>
      </div>
    </footer>
  );
}

export function Main() {
  return (
    <main>
      <Head />
      <Statement />
      <Gallery />
      <OnOff />
      <Helmets />
      <Store />
      <Partners />
      <Socials />
      <Footer />
    </main>
  );
}
