import { RotatingBadge } from "@/lib/patterns/rotating-badge";
import { FooterArt, Firs, FoxDisc, FoxLeap, Ico, Logo, MapCard, MapGlobal, MapLocal, MapRegional } from "./art";
import { ABOUT, BRAND, CAMPUS, CTA, EVENTS, FOOT, HERO, MAP, NAV, NEWS, PATHS, QUICK, QUOTES, STATS, STRIP, TOPBAR, UNIQUE, VALUES, img } from "./content";

const Pill = ({ icon, label }: { icon: string; label: string }) => (
  <a className="qpill" href="#top"><i className="ico">{Ico[icon]}</i><span>{label}</span></a>
);

/* ---------------- header, mega menu, off-canvas ---------------- */
export function Header() {
  return (
    <header className="hdr" data-hdr>
      <div className="topbar">
        <div className="wrap topbar_in">
          {TOPBAR.map((t) => (
            <a key={t.label} href="#top" className="topbar_a"><i className="ico">{Ico[t.icon]}</i><span>{t.label}</span></a>
          ))}
        </div>
      </div>
      <div className="hdr_main">
        <div className="wrap hdr_row">
          <a href="#top" className="hdr_logo" aria-label={BRAND.name}><Logo /></a>
          <nav className="nav" aria-label="Main">
            <ul>
              {NAV.map((n) => (
                <li key={n.title} className="nav_li">
                  <a href="#top" className="nav_a">{n.title}</a>
                  <div className="drop"><ul className="drop_card">{n.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul></div>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hdr_tools">
            <button className="ibtn" aria-label="Search"><i className="ico">{Ico.search}</i></button>
            <button className="btn btn-y menu-btn" data-oc-open aria-expanded="false" aria-controls="ar-oc"><span className="menu-btn_t">Menu</span><i className="ico">{Ico.menu}</i></button>
          </div>
        </div>
      </div>
    </header>
  );
}

export function OffCanvas() {
  return (
    <div className="oc" id="ar-oc" data-oc role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
      <div className="oc_top">
        <div className="wrap oc_top_in">
          <a href="#top" className="hdr_logo" aria-label={BRAND.name}><Logo /></a>
          <div className="oc_cta">
            {([["help", "Inquire"], ["pen", "Apply"], ["heart", "Giving"]] as const).map(([i, l]) => (
              <a key={l} href="#top" className="oc_cta_a"><i className="ico">{Ico[i]}</i><span>{l}</span></a>
            ))}
          </div>
          <button className="oc_close" data-oc-close aria-label="Close menu"><i className="ico">{Ico.close}</i></button>
        </div>
      </div>
      <div className="wrap oc_body">
        <div className="oc_cols">
          {NAV.map((n, i) => (
            <div key={n.title} className="oc_col" data-acc>
              <button className="oc_h" data-acc-btn aria-expanded="false" aria-controls={`ar-oc-${i}`}>
                <span>{n.title}</span><i className="ico">{Ico.chevD}</i>
              </button>
              <ul className="oc_list" id={`ar-oc-${i}`} data-acc-panel>{n.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="oc_pills">
          <div>{QUICK.left.map(([i, l]) => <Pill key={l} icon={i} label={l} />)}</div>
          <div>{QUICK.right.map(([i, l]) => <Pill key={l} icon={i} label={l} />)}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- hero ---------------- */
function Hero() {
  return (
    <section className="hero" data-hero id="top">
      <Firs className="hero_firs" w={1440} h={300} seed={5} n={34} min={0.4} max={1} valley fill="#003b1b" />
      <div className="wrap hero_in">
        <div className="hero_media">
          {HERO.slides.map((s, i) => (
            <div key={s.img} className={`hero_img${i === 0 ? " is-on" : ""}`} data-hero-img>
              <img src={img(s.img)} alt="" fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"} />
            </div>
          ))}
          <span className="hero_shade" />
        </div>
        <div className="hero_copy">
          <span className="h6 hero_eye">{HERO.eyebrow}</span>
          <div className="hero_titles" aria-live="polite">
            {HERO.slides.map((s, i) => <h2 key={i} className={`d2 hero_h${i === 0 ? " is-on" : ""}`} data-hero-h aria-hidden={i !== 0}>{s.h}</h2>)}
          </div>
        </div>
        <div className="dots hero_dots" data-hero-dots>
          {HERO.slides.map((_, i) => <button key={i} className={i === 0 ? "is-on" : ""} aria-label={`Slide ${i + 1}`} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- about collage ---------------- */
function About() {
  return (
    <section className="about">
      <div className="wrap">
        <div data-fu>
          <span className="eyebrow">{ABOUT.eyebrow}</span>
          <h2 className="h2 about_h">{ABOUT.title}</h2>
        </div>
        <div className="collage">
          <Firs className="collage_firs" w={300} h={210} seed={9} n={7} min={0.5} max={1} fill="#dcd9cf" />
          <div className="collage_slider" data-about-slider>
            {ABOUT.photos.map((p, i) => <div key={p} className={`cs_slide${i === 0 ? " is-on" : ""}`} data-cs><img src={img(p)} alt="" loading="lazy" /></div>)}
          </div>
          <div className="collage_map"><MapCard {...ABOUT.map} /></div>
          <div className="collage_bld"><img src={img(ABOUT.building)} alt="" loading="lazy" /></div>
          <FoxLeap className="collage_fox" />
        </div>
        <div className="about_cols" data-fu>
          {ABOUT.cols.map((c) => (
            <div key={c.h}>
              <h5 className="about_ch">{c.h}</h5>
              <p className="p20">{c.p}{"b" in c && <b>{c.b}</b>}</p>
            </div>
          ))}
        </div>
        <a href="#top" className="btn btn-o about_btn">{ABOUT.cta}</a>
      </div>
    </section>
  );
}

/* ---------------- stats ---------------- */
function Stats() {
  return (
    <section className="stats" data-stats>
      <div className="wrap">
        <h5 className="h5 stats_t">{STATS.title}</h5>
        <div className="stats_row">
          <ul className="stats_list" data-fu>
            {STATS.items.map((s) => (
              <li key={s.label}>
                <i className="stats_ic" style={{ background: s.c }}>{Ico[s.icon]}</i>
                <div>
                  <span className="dnum" data-count={s.n} data-dec={s.dec} data-pre={s.pre} data-suf={s.suf}>{s.pre}{s.n.toFixed(s.dec)}{s.suf}</span>
                  <span className="stats_d">{s.label}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="stats_fox" data-fox><FoxDisc /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- campus ---------------- */
function Campus() {
  return (
    <section className="campus">
      <div className="wrap">
        <div className="campus_row" data-fu>
          <div className="campus_media">
            <img src={img(CAMPUS.main)} alt="" loading="lazy" />
            <button className="btn btn-y campus_btn" data-listen><i className="ico">{Ico.speaker}</i><span data-listen-t>{CAMPUS.btn}</span></button>
          </div>
          <div className="campus_txt">
            <span className="eyebrow">{CAMPUS.eyebrow}</span>
            <h3 className="h3">{CAMPUS.title}</h3>
            <p className="p20">{CAMPUS.p[0]}<em>{CAMPUS.p[1]}</em>{CAMPUS.p[2]}</p>
          </div>
        </div>
        <div className="campus_pair" data-fu>
          {CAMPUS.pair.map((p) => <div key={p}><img src={img(p)} alt="" loading="lazy" /></div>)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- map tabs ---------------- */
function MapTabs() {
  const maps = [<MapLocal key="l" />, <MapRegional key="r" />, <MapGlobal key="g" />];
  return (
    <section className="maps" data-maps>
      <Firs className="maps_firs" w={1440} h={170} seed={14} n={40} min={0.35} max={0.9} fill="#d3e4c6" />
      <div className="wrap">
        <div data-fu>
          <h3 className="h3 maps_h">{MAP.title}</h3>
          <p className="p20 maps_p">{MAP.p}</p>
        </div>
        <div className="tabs" role="tablist">
          {MAP.tabs.map((t, i) => <button key={t} role="tab" className={`tab${i === 0 ? " is-on" : ""}`} aria-selected={i === 0} data-tab={i}>{t}</button>)}
        </div>
        <div className="maps_card">
          {maps.map((m, i) => <div key={i} className={`maps_svg${i === 0 ? " is-on" : ""}`} data-map>{m}</div>)}
        </div>
        <div className="maps_info">
          {MAP.cards.map((c, i) => (
            <div key={c.h} className={`maps_info_i${i === 0 ? " is-on" : ""}`} data-map-info>
              <h4 className="h4 maps_info_h">{c.h}</h4>
              <p>{c.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- arched program cards ---------------- */
function Unique() {
  return (
    <section className="uniq">
      <div className="wrap">
        <div className="center_head" data-fu>
          <span className="eyebrow">{UNIQUE.eyebrow}</span>
          <h2 className="h2">{UNIQUE.title}</h2>
        </div>
        <div className="uniq_grid">
          {UNIQUE.items.map((u) => (
            <article key={u.h} className="uniq_i" data-fu>
              <div className="uniq_img"><img src={img(u.img)} alt="" loading="lazy" /></div>
              <div className="uniq_card">
                <h4 className="h4 uniq_h">{u.h}</h4>
                <h5 className="uniq_s">{u.s}</h5>
                <p>{u.p}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- values carousel ---------------- */
function Values() {
  return (
    <section className="vals" data-vals>
      <div className="wrap">
        <div className="center_head" data-fu>
          <span className="eyebrow">{VALUES.eyebrow}</span>
          <h2 className="h2">{VALUES.title}</h2>
        </div>
      </div>
      <div className="vals_stage" data-vals-stage tabIndex={0} aria-roledescription="carousel" aria-label="Our values">
        {VALUES.items.map((v) => <div key={v.h} className="vals_slide" data-vals-slide><img src={img(v.img)} alt="" loading="lazy" draggable={false} /></div>)}
        <div className="vals_cards">
          {VALUES.items.map((v, i) => (
            <div key={v.h} className={`vals_card${i === 0 ? " is-on" : ""}`} data-vals-card>
              <h2 className="vals_h">{v.h}</h2>
              <p>{v.p}</p>
            </div>
          ))}
        </div>
        <button className="arw arw-big vals_prev" data-vals-prev aria-label="Previous value"><i className="ico">{Ico.chevL}</i></button>
        <button className="arw arw-big vals_next" data-vals-next aria-label="Next value"><i className="ico">{Ico.chevR}</i></button>
      </div>
      <div className="dots dots-g vals_dots" data-vals-dots>
        {VALUES.items.map((v, i) => <button key={v.h} className={i === 0 ? "is-on" : ""} aria-label={v.h} />)}
      </div>
    </section>
  );
}

/* ---------------- student story (sample) ---------------- */
function Quotes() {
  return (
    <section className="quote" data-quote>
      <div className="quote_bg"><img src={img("pines-mist")} alt="" loading="lazy" /><span /></div>
      <div className="wrap quote_in">
        <i className="quote_ic">{Ico.quote}</i>
        <div className="quote_body">
          <div className="quote_slides">
            {QUOTES.map((q, i) => (
              <div key={q.who} className={`quote_s${i === 0 ? " is-on" : ""}`} data-quote-s aria-hidden={i !== 0}>
                <h3 className="quote_h">{q.q}</h3>
                <div className="quote_by">
                  <span className="quote_av" aria-hidden="true">{q.init}</span>
                  <div>
                    <span className="quote_who">{q.who}</span>
                    <span className="quote_tag">Sample student story</span>
                    <a href="#top" className="btn btn-ow">View Story</a>
                  </div>
                  <button className="bigplay" data-play aria-label="Listen to the story">
                    <RotatingBadge text="Listen now · Listen now · " id={`ar-ring-${i}`} className="bigplay_ring" fontSize={10.5} spacing={0.24}>
                      <span />
                    </RotatingBadge>
                    <span className="bigplay_btn"><i className="ico i-play">{Ico.play}</i><i className="ico i-pause">{Ico.pause}</i></span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="dots quote_dots" data-quote-dots>
            {QUOTES.map((q, i) => <button key={q.who} className={i === 0 ? "is-on" : ""} aria-label={`Story ${i + 1}`} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- paths (hover panels) ---------------- */
function Paths() {
  return (
    <section className="paths">
      <div className="wrap">
        <h2 className="h2 center_h" data-fu>{PATHS.title}</h2>
        <div className="paths_grid" data-fu>
          {PATHS.items.map((p) => (
            <a key={p.h} href="#top" className="path">
              <img src={img(p.img)} alt="" loading="lazy" />
              <div className="path_panel" style={{ background: p.c }}>
                <h4 className="h4 path_h">{p.h}</h4>
                <div className="path_data">
                  <p>{p.p}</p>
                  <span className="btn btn-y">Learn More</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Events() {
  return (
    <section className="events">
      <div className="wrap">
        <h2 className="h2 events_h" data-fu>{EVENTS.title}</h2>
        <ul className="events_list" data-fu>
          {EVENTS.items.map((e) => (
            <li key={e.h}>
              <span className="events_date"><span>{e.m}</span><b>{e.d}</b></span>
              <span><span className="events_t">{e.h}</span><span className="events_m">{e.t}</span></span>
            </li>
          ))}
        </ul>
        <p className="events_note">Sample dates for this design replica.</p>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <section className="strip" aria-label="Campus photos">
      <div className="strip_vp">
        <div className="strip_track" data-strip>
          {STRIP.map((s) => <div key={s} className="strip_i"><img src={img(s)} alt="" loading="lazy" draggable={false} /></div>)}
        </div>
      </div>
    </section>
  );
}

function News() {
  return (
    <section className="news" data-news>
      <div className="wrap">
        <div className="news_head">
          <h2 className="eyebrow news_t">Recent News</h2>
          <div className="news_arws">
            <button className="arw arw-sm" data-news-prev aria-label="Previous"><i className="ico">{Ico.arrL}</i></button>
            <button className="arw arw-sm" data-news-next aria-label="Next"><i className="ico">{Ico.arrR}</i></button>
          </div>
        </div>
        <div className="news_vp">
          <div className="news_track" data-news-track>
            {NEWS.map((n) => (
              <article key={n.h} className="news_i">
                <div className="news_img"><img src={img(n.img)} alt="" loading="lazy" draggable={false} /></div>
                <div className="news_row">
                  <h3 className="h6 news_h"><a href="#top">{n.h}</a></h3>
                  <i className="news_go">{Ico.chevR}</i>
                </div>
                <span className="news_d">{n.d}</span>
              </article>
            ))}
          </div>
        </div>
        <a href="#top" className="btn btn-y news_more">More News</a>
      </div>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta">
      <img className="cta_bg" src={img(CTA.img)} alt="" loading="lazy" />
      <span className="cta_shade" />
      <div className="wrap cta_in">
        <h2 className="dnum cta_h" data-fu>{CTA.title}</h2>
        <div className="cta_links">
          {CTA.links.map(([i, l], k) => <a key={l} href="#top" className={`cta_a cta_a${k}`}><i className="ico">{Ico[i]}</i><span>{l}</span></a>)}
        </div>
      </div>
    </section>
  );
}

const Seal = ({ a, b }: { a: string; b: string }) => (
  <svg className="seal" viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="38" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
    <text x="40" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" fontFamily="var(--ar-serif), serif">{a}</text>
    <text x="40" y="50" textAnchor="middle" fontSize="7" letterSpacing=".08em" fill="currentColor" fontFamily="var(--ar-sans), sans-serif">{b}</text>
  </svg>
);

export function Footer() {
  return (
    <footer className="foot">
      <FooterArt />
      <div className="wrap foot_in">
        <a href="#top" className="foot_logo" aria-label={BRAND.name}><Logo /></a>
        <div className="foot_soc">
          {(["camera", "film", "chat"] as const).map((s) => <a key={s} href="#top" aria-label={s}><i className="ico">{Ico[s]}</i></a>)}
        </div>
        <div className="foot_cols">
          {NAV.map((n, i) => (
            <div key={n.title} className="foot_col" data-acc>
              <button className="foot_h" data-acc-btn aria-expanded="false" aria-controls={`ar-ft-${i}`}><span>{n.title}</span><i className="ico">{Ico.chevD}</i></button>
              <ul id={`ar-ft-${i}`} data-acc-panel>{n.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="foot_pills">
          <div>{QUICK.left.map(([i, l]) => <Pill key={l} icon={i} label={l} />)}</div>
          <div>{QUICK.right.map(([i, l]) => <Pill key={l} icon={i} label={l} />)}</div>
        </div>
        <div className="foot_bot">
          <p className="foot_addr">{BRAND.address[0]}<br />{BRAND.address[1]}<br /><a href="#top">{BRAND.email}</a><br /><a href="#top">{BRAND.phone}</a></p>
          <div className="foot_legal">
            <p>© 2026 {BRAND.name}. All rights reserved. <a href="#top">Terms</a> <a href="#top">Privacy</a> <a href="#top">Cookie Preferences</a></p>
            <p className="foot_small">{FOOT.legal}</p>
            <p className="foot_small foot_note">{FOOT.note}</p>
          </div>
          <div className="foot_seals"><Seal a="CSC" b="ACCREDITED" /><Seal a="1971" b="ALDER RIDGE" /></div>
        </div>
      </div>
    </footer>
  );
}

export function Main() {
  return (
    <main className="main">
      <Hero />
      <About />
      <Stats />
      <Campus />
      <MapTabs />
      <Unique />
      <Values />
      <Quotes />
      <Paths />
      <Events />
      <Strip />
      <News />
      <Cta />
    </main>
  );
}
