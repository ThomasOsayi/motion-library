import { CurveText } from "@/lib/patterns/curve-text";
import { AERIAL, AMEN, APTS, APT_INFO, ARCH, BENEFITS, BRAND, CONCEPT, COOKIE, CTA, FOOT, FORM, HERO, INTERIOR, INTRO, MENU, OTHER, PATH, PRE, QUOTE, SHORE, img } from "./content";
import { Badge, CircleBtn, Decor, Ico, Mark, Pag, PillBtn, Roll, ULink } from "./ui";

const Bloom = ({ n = 1, className }: { n?: 1 | 2; className: string }) => (
  <div className={`bloom ${className}`} aria-hidden="true"><img src={img(`bloom${n}.webp`)} alt="" loading="lazy" /></div>
);

export function Preloader() {
  return (
    <div className="pre" data-pre aria-hidden="true">
      <div className="pre_bg">
        <div className="pre_script">{BRAND.town}</div>
        <div className="pre_decor"><Decor className="is-lg" /></div>
      </div>
      <div className="pre_hole" data-pre-hole />
      <div className="pre_ring" data-pre-ring />
      <div className="pre_ring" data-pre-ring />
      <div className="pre_ctn">
        <div className="pre_t"><div data-part="ctn"><Mark className="pre_mark" /></div></div>
        <div className="pre_c">
          <div className="c1" data-part="h">{PRE.capL}</div>
          <div className="pre_logo">
            <div className="h3" data-part="h">{BRAND.name}<br />{BRAND.line2}</div>
            <div className="pre_logo_a"><div className="a2" data-part="a">{BRAND.town}</div></div>
          </div>
          <div className="c1" data-part="h">{PRE.capR}</div>
        </div>
        <div className="pre_b">
          <div className="pre_prog" data-part="line"><i data-pre-track /></div>
          <p className="l1" data-part="p">{PRE.foot1}<br />{PRE.foot2}</p>
        </div>
      </div>
    </div>
  );
}

export function Cookies() {
  return (
    <div className="cookies" data-cookies>
      <div className="cookies_card">
        <div className="cookies_t">
          <div className="l1 reg b-mob">{COOKIE.title}</div>
          <div className="cookies_title b-desk"><div className="a1">{COOKIE.title}</div></div>
        </div>
        <div className="cookies_b">
          <p className="l1 cookies_txt">{COOKIE.text}</p>
          <div className="cookies_btns">
            <ULink data={{ "data-cookie": "yes" }}>{COOKIE.yes}</ULink>
            <span className="h6">/</span>
            <ULink data={{ "data-cookie": "no" }}>{COOKIE.no}</ULink>
          </div>
        </div>
        <Decor className="is-md" />
      </div>
    </div>
  );
}

export function Chrome() {
  return (
    <>
      <a className="hlogo" href="#top" data-theme aria-label="Velaro Residences, back to top">
        <Badge />
      </a>
      <nav className="hnav" data-theme aria-label="Main">
        <div className="hnav_list b-desk">
          <ULink href="#homes">Select<br />a home</ULink>
          <span className="u24" />
          <a className="navi" href="#call" data-open="call"><Roll>Book a call</Roll></a>
          <span className="u4" />
          <a className="navi" href="#contact"><Roll>Contact</Roll></a>
        </div>
        <button className="menubtn b-mob" data-open="menu" aria-label="Menu">
          <span className="menubtn_lab"><Roll>Menu</Roll><Roll>Close</Roll></span>
          <i className="ico24">{Ico.dots}</i>
        </button>
      </nav>
      <div className="sbar-w b-desk" data-theme aria-hidden="true">
        <div className="sbar" data-sbar>
          <div className="sbar_track" /><div className="sbar_fill" />
          <div className="sbar_thumb" data-sbar-thumb><div className="l1" data-sbar-label>00</div></div>
        </div>
      </div>
      <div className="sdown b-desk" data-theme aria-hidden="true">
        <i className="sdown_arrow">{Ico.down}</i><span className="l2">Scroll</span>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="sec s-hero th-color" id="top">
      <div className="hero-area" data-hero>
        <div className="hero-w">
          <div className="hero-s" data-hero-s>
            <div className="u48" /><div className="u48 b-mob" />
            <div className="grid">
              <div className="hero-logo">
                <h1 className="h1 a-c" data-rv="h">{BRAND.name}<br />{BRAND.line2}</h1>
                <div className="hero-logo_a"><div className="a2" data-rv="a">{BRAND.town}</div></div>
              </div>
            </div>
            <div className="u48" />
            <div className="grid">
              <h2 className="hero-title h5">
                <span data-rv="h">{HERO.left}</span>
                <span className="hero-tabs b-desk" data-rv="ctn">
                  <button className="tab is-active" data-hero-tab="0"><Roll>{HERO.tabs[0]}</Roll></button>
                  <i className="hero-tabs_div" data-hero-div />
                  <button className="tab" data-hero-tab="1"><Roll>{HERO.tabs[1]}</Roll></button>
                </span>
                <span data-rv="h">{HERO.right}</span>
              </h2>
            </div>
          </div>
          <div className="hero-bg" data-hero-bg>
            <div className="hero-bg_m" data-hero-m>
              <div className="hero-img is-day is-on" data-hero-img="0"><div className="hero-img_c"><img src={img("hero-day.jpg")} alt="White terraced homes around a long pool under a clear sky" /></div></div>
              <div className="hero-img is-night" data-hero-img="1"><div className="hero-img_c"><img src={img("hero-night.jpg")} alt="The pool and palms lit at dusk" loading="lazy" /></div></div>
              <div className="grad from-top" /><div className="grad from-bot" />
              <div className="pins b-desk">
                {HERO.pins.map((p) => (
                  <div className="pin-w" key={p.id} style={{ left: `${p.x}%`, top: `${p.y}%` }} data-pin>
                    <button className="pin" aria-label={p.title}>
                      <i className="pin_bg"><i className="pin_pulse" /><i className="pin_pulse" /></i>
                      <i className="pin_fill"><i className="ico16">{Ico.plus}</i></i>
                      <i className="pin_dot" />
                    </button>
                    <div className="tip" role="tooltip"><div className="tip_card"><div className="h6">{p.title}</div><div className="u12" /><p className="p1">{p.text}</p></div></div>
                  </div>
                ))}
              </div>
              <div className="hero-b">
                <div className="hero-btn" data-rv="ctn"><CircleBtn label={HERO.cta} /></div>
                <div className="u48" />
              </div>
            </div>
          </div>
        </div>
        <div className="hero-zone" data-bg="color" />
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="sec arch th-brand s-intro" data-bg="light">
      <div className="intro-s">
        <div className="intro-curve">
          <CurveText words={INTRO.words} id="vl-curve" className="curve b-desk" inset={80} gap={5.2} fontSize={34} />
          <CurveText words={INTRO.words} id="vl-curve-m" className="curve b-mob" inset={56} gap={9} fontSize={66} />
        </div>
        <div className="u272 b-mob" />
        <div className="logo-row">
          <div className="l1" data-rv="p">{BRAND.coastL}</div>
          <div data-rv="ctn"><Mark className="ico48" /></div>
          <div className="l1" data-rv="p">{BRAND.coastR}</div>
        </div>
        <div className="u48" />
        <div className="divider"><i className="line-v" data-rv="line" /></div>
        <div className="u48" />
        <div className="grid"><div className="s-title"><p className="l1 a-c" data-rv="p">{INTRO.cap}</p></div></div>
        <div className="u96" />
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="sec th-brand s-ben" data-bg="light" data-snap>
      <div className="ben-s">
        <div className="grid fill">
          <div className="ben-cms" data-slider data-auto="6">
            <div className="ben-pag">
              <div className="u48" /><div className="u16" />
              <div className="ben-ph" />
              <div className="u16" />
              <div data-rv="ctn"><Pag /></div>
            </div>
            <div className="ben-list">
              {BENEFITS.map((b, i) => (
                <div className="ben-slide" data-s="slide" key={i}>
                  <div className="ben-t">
                    <div className="u48 b-desk" /><div className="u272 b-mob" />
                    <h3 className="h1 a-c b-desk" data-rv={i ? undefined : "h"} data-s="h">{b.title}</h3>
                    <div className="h2 a-c b-mob" data-rv={i ? undefined : "h"} data-s="h">{b.title}</div>
                    <div className="u48" />
                  </div>
                  <div className="ben-c">
                    <div className="u16" />
                    <div className="ben-img"><div className="slide-w" data-rv={i ? undefined : "slide"} data-s="img"><img src={img(b.img)} alt="" loading="lazy" /></div></div>
                    <div className="u16" /><div className="u48 b-mob" />
                  </div>
                  <div className="ben-b">
                    <div className="u48" />
                    <div className="grid g8"><div className="ben-desc"><p className="p1 a-c" data-rv={i ? undefined : "p"} data-s="p">{b.desc}</p></div></div>
                    <div className="u48" />
                    <div className="grid g8"><div className="ben-cap"><p className="l1 a-c" data-rv={i ? undefined : "p"} data-s="p">{b.cap}</p></div></div>
                    <div className="u48" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="sec th-brand s-quote">
      <div className="quote-w">
        <div className="quote-s b-desk th-color">
          <div className="grid">
            <div className="quote-c">
              <div className="grid g4"><div className="quote-ico"><i className="ico48" data-rv="ctn">{Ico.quote}</i><div className="u32" /></div></div>
              <i className="red-line" />
              <h4 className="h5" data-rv="p">{QUOTE.text}</h4>
              <div className="u64" />
              <div className="grid g4"><div className="quote-who"><div className="l1" data-rv="p">{QUOTE.who}</div><div className="l1 reg" data-rv="p">{QUOTE.org}</div></div></div>
            </div>
          </div>
          <div className="u48" />
        </div>
        <div className="quote-bg" data-px="w">
          <div className="quote-bg_i" data-px="img"><img src={img("quote.jpg")} alt="A white house behind palms and a turquoise pool" loading="lazy" /></div>
          <div className="grad from-bot b-desk" />
        </div>
        <div className="quote-zone" data-bg="color" />
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="sec s-loc" data-bg="light">
      <div className="loc-area" data-loc>
        <div className="loc-screen">
          <div className="loc-track" data-loc-track>
            <div className="loc-info" data-loc-info>
              <div className="loc-info_s" data-loc-info-s>
                <div className="loc-info_t"><div className="u48" /><div className="u160 b-mob" /></div>
                <div className="loc-info_c">
                  <div className="grid"><div className="s-title"><h2 className="l1 a-c" data-part="p">{CONCEPT.cap}</h2></div></div>
                  <div className="u32 b-desk" /><div className="u48 b-mob" />
                  <div className="grid"><div className="info-lead"><h3 className="h4 a-c" data-part="p">{CONCEPT.lead}</h3></div></div>
                  <div className="u96 b-mob" />
                </div>
                <div className="loc-info_b">
                  <div className="grid"><div className="info-desc">
                    <p className="p1 a-c" data-part="p">{CONCEPT.desc}</p>
                    <div className="u32" />
                    <div className="logo-row" data-part="ctn"><Mark className="ico48" /></div>
                  </div></div>
                  <div className="u48" />
                </div>
              </div>
              <Bloom n={1} className="b-locinfo" />
            </div>

            <div className="loc-intro">
              <div className="loc-intro_s">
                <div className="u48 b-desk" /><div className="u160 b-mob" />
                <div className="grid g13 fill">
                  <div className="loc-intro_cap"><h4 className="c1 a-c" data-rv="h">{SHORE.cap}</h4></div>
                  <div className="loc-intro_title"><h3 className="h1" data-rv="h">
                    <span className="lit is-1">{SHORE.lines[0]}</span><span className="lit is-2">{SHORE.lines[1]}</span><span className="lit is-3">{SHORE.lines[2]}</span>
                  </h3></div>
                  <div className="loc-intro_img"><div className="u32 b-mob" /><div className="slide-w" data-rv="slide"><img src={img("golden.jpg")} alt="White steps leading down to the sea" loading="lazy" /></div></div>
                  <div className="loc-intro_desc"><div className="u32 b-mob" /><h3 className="h5" data-rv="p">{SHORE.sub}</h3><div className="u16" /><p className="p1" data-rv="p">{SHORE.desc}</p><div className="u96 b-mob" /></div>
                  <div className="loc-intro_btn" data-rv="ctn"><CircleBtn label={SHORE.cta} /></div>
                </div>
                <div className="u48" />
              </div>
              <Bloom n={2} className="b-locintro" />
            </div>

            <div className="loc-path">
              <div className="loc-path_s">
                <div className="loc-path_t"><div className="u48 b-desk" /><div className="u160 b-mob" /></div>
                <div className="loc-path_c">
                  <div className="grid"><div className="loc-path_title"><h2 className="h3 a-c">
                    <span className="lpl" data-rv="h">{PATH.lines[0]}</span>
                    <span className="lpa a2" data-rv="a">{PATH.script}</span>
                    <span className="lpl" data-rv="h">{PATH.lines[1]}</span>
                  </h2></div></div>
                </div>
                <div className="loc-path_b">
                  <div className="u48 b-mob" />
                  <div className="grid"><div className="loc-path_path" data-path-scroll>
                    <div className="loc-path_pc">
                      <div className="route" data-route>
                        <div className="route_c">
                          <svg className="route_line" viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
                            <path d="M10 112 C80 100 150 92 190 70 C206 60 196 52 214 52 C260 52 268 50 284 58 C300 66 290 76 330 70 C380 62 400 60 420 68 C440 76 450 78 500 76 C560 74 600 70 650 72 C690 74 700 90 715 102 C735 118 750 104 760 80 C770 58 800 58 860 60 C910 62 950 68 990 76" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                          </svg>
                          {PATH.stops.map((s, i) => (
                            <div className={`stop${s.home ? " is-home" : ""}`} key={i} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                              {s.home ? <Mark className="ico32" /> : <><div className="l1">{s.name}</div><div className="p2">{s.t}</div></>}
                              <i className="stop_dot" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div></div>
                  <div className="u48" />
                </div>
              </div>
              <div className="loc-path_flower"><Bloom n={1} className="b-locpath" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Aerial() {
  return (
    <section className="sec th-color s-aerial" data-bg="color">
      <div className="aer-w" data-px="w" data-aerial>
        <div className="aer-grad" />
        <div className="aer-clouds">
          {[0, 1, 2].map((r) => (
            <div className={`marq r${r}`} key={r}><div className="marq_track">
              {[0, 1, 2, 3].map((k) => <img key={k} src={img("clouds.webp")} alt="" loading="lazy" />)}
            </div></div>
          ))}
        </div>
        <div className="aer-s">
          <div className="grid">
            <div className="aer-desc">
              <div className="b-desk">
                <div className="aer-line"><i className="line-v" data-rv="line" /></div>
                <h3 className="l1" data-rv="p">{AERIAL.a}</h3><div className="u32" />
                <h4 className="p1" data-rv="p">{AERIAL.b}</h4><div className="u32" />
                <h5 className="p1" data-rv="p">{AERIAL.c}</h5>
              </div>
              <div className="b-mob drag-l"><i className="ico16">{Ico.arrowL}</i><span className="l1">{AERIAL.drag}</span><i className="ico16">{Ico.arrowR}</i></div>
            </div>
          </div>
          <div className="u48" />
          <div className="aer-decor" />
        </div>
        <div className="aer-bg" data-aer-scroll>
          <div className="aer-bg_i" data-px="img"><div className="aer-zoom" data-aer-zoom><img src={img("aerial.jpg")} alt="Aerial view of a green bay with a small harbour town" loading="lazy" /></div></div>
          <div className="grad from-bot" />
        </div>
      </div>
    </section>
  );
}

function Apartments() {
  return (
    <section className="sec th-brand s-apt" id="homes" data-bg="light" data-snap>
      <div className="apt-s">
        <div className="u48 b-desk" /><div className="u96 b-mob" />
        <div className="grid fill">
          <div className="apt-cms" data-slider data-auto="6">
            <div className="apt-list">
              {APTS.map((a, i) => (
                <div className="apt-slide" data-s="slide" key={i}>
                  <div className="apt-t b-desk" />
                  <div className="apt-imgw"><div className="apt-img"><div className="slide-w" data-rv={i ? undefined : "slide"} data-s="img"><img src={img(a.img)} alt="" loading="lazy" /></div></div></div>
                  <div className="apt-c">
                    <div className="grid g8">
                      <div className="apt-data">
                        <div className="data-list">
                          <div className="data-item"><h4 className="l1 reg" data-rv={i ? undefined : "p"} data-s="p">Bedrooms</h4><div className="u8" /><h5 className="h5" data-rv={i ? undefined : "p"} data-s="p">{a.bedrooms}</h5></div>
                          <div className="data-item"><h4 className="l1 reg" data-rv={i ? undefined : "p"} data-s="p">Area up to</h4><div className="u8" /><h5 className="h5" data-rv={i ? undefined : "p"} data-s="p">{a.area}</h5></div>
                        </div>
                        <div className="u48 b-mob" />
                      </div>
                      <div className="apt-desc">
                        <p className="p1" data-rv={i ? undefined : "p"} data-s="p">{a.desc}</p>
                        <div className="u24" />
                        <div className="apt-btn" data-rv={i ? undefined : "ctn"} data-s="ctn"><PillBtn label={a.cta} /></div>
                      </div>
                    </div>
                  </div>
                  <div className="apt-b">
                    <div className="u48 b-mob" />
                    <h3 className="h2 a-c apt-title" data-rv={i ? undefined : "h"} data-s="h">{a.title[0]} <span className="apt-plus">+</span> {a.title[1]}</h3>
                    <div className="u16" />
                  </div>
                </div>
              ))}
            </div>
            <div className="apt-pag" data-rv="ctn"><Pag /></div>
            <div className="u48" />
          </div>
        </div>
      </div>
    </section>
  );
}

function AptInfo() {
  return (
    <section className="sec th-brand s-aptinfo" data-bg="light">
      <div className="ai-w">
        <div className="divider is-top"><i className="line-v" data-rv="line" /></div>
        <div className="u48" />
        <div className="grid"><div className="s-title"><p className="l1 a-c" data-rv="p">{APT_INFO.cap}</p></div></div>
        <div className="u96" />
        <div className="grid"><div className="ai-text"><h3 className="h4 a-c" data-rv="p">{APT_INFO.text}</h3></div></div>
        <div className="u96" />
        <div className="logo-row" data-rv="ctn"><Mark className="ico48" /></div>
        <div className="u160" />
        <Bloom n={2} className="b-aptinfo" />
      </div>
    </section>
  );
}

function Amenities() {
  return (
    <div className="amen-area" data-amen>
      <div className="amen-zone" data-bg="color" />
      <section className="sec th-color s-amen">
        <div className="amen-w" data-amen-w>
          <div className="amen-s" data-tabs>
            <div className="amen-cms" data-amen-cms>
              {AMEN.map((a, i) => (
                <div className={`amen-slide${i ? "" : " is-on"}`} data-tab-c={i} key={i}>
                  <div className="amen-img"><div className="slide-w" data-t="img"><img src={img(a.img)} alt="" loading="lazy" /></div><div className="grad from-top" /><div className="grad from-bot" /></div>
                  <div className="amen-b">
                    <div className="grid">
                      <div className="amen-title"><div className="l1" data-rv={i ? undefined : "p"} data-t="p">{a.title}</div><div className="u24" /></div>
                      <div className="amen-desc"><i className="red-line" /><h4 className="h5" data-rv={i ? undefined : "p"} data-t="p">{a.desc}</h4></div>
                    </div>
                    <div className="u48" /><div className="u48" />
                  </div>
                </div>
              ))}
            </div>
            <div className="amen-tabs-w">
              <div className="grid"><div className="amen-tabs" data-rv="ctn">
                <i className="amen-tabs_line"><i className="amen-tabs_hi" data-tab-hi /></i>
                {AMEN.map((a, i) => <button className={`amen-tab h5${i ? "" : " is-active"}`} data-tab={i} key={i}>{a.tab}</button>)}
              </div></div>
            </div>
            <div className="amen-btn-w b-desk"><div className="grid"><div className="amen-btn" data-rv="ctn"><CircleBtn label="Book a call now" href="#call" /></div></div></div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Interior() {
  return (
    <section className="sec arch s-int" data-bg="light">
      <div className="int-s">
        <div className="u96" /><div className="u160 b-desk" />
        <div className="grid"><div className="int-title">
          <h2 className="h1 a-c" data-rv="h">{INTERIOR.lines[0]}<br />{INTERIOR.lines[1]}<br />{INTERIOR.lines[2]}</h2>
          <div className="int-title_a"><div className="a1" data-rv="a">{INTERIOR.script}</div></div>
        </div></div>
        <div className="u96" />
        <div className="int-imgs">
          <div className="int-l">
            <div className="grid g5">
              <div className="int-l_imgw" data-bg="dark">
                <div className="int-l_img"><div className="slide-w" data-rv="slide"><img src={img("int1.jpg")} alt="A garden lounge between stone walls and pink flowers" loading="lazy" /></div></div>
                <Bloom n={1} className="b-int" />
              </div>
            </div>
            <div className="u24" />
            <div className="grid g5"><div className="int-l_desc"><p className="l1" data-rv="p">{INTERIOR.extras.map((e, i) => <span key={i}>{e}<br /></span>)}</p></div></div>
          </div>
          <div className="int-r">
            <div className="grid g5">
              <div className="int-r_img"><div className="slide-w" data-rv="slide"><img src={img("int2.jpg")} alt="A white villa terrace by the pool" loading="lazy" /></div></div>
              <div className="int-r_lead"><div className="u24" /><i className="red-line" /><h3 className="h5" data-rv="p">{INTERIOR.lead}</h3></div>
              <div className="int-r_desc"><div className="u48" /><p className="p1" data-rv="p">{INTERIOR.desc}</p></div>
              <div className="int-r_btn"><div className="u64" /><div data-rv="ctn"><CircleBtn label={INTERIOR.cta} /></div></div>
            </div>
          </div>
        </div>
        <div className="u160" />
        <div className="grid">
          <div className="int-gal" data-slider data-auto="6">
            <div className="gal-cms">
              {INTERIOR.gallery.map((g, i) => (
                <div className="gal-slide" data-s="slide" key={i}><div className="slide-w" data-rv={i ? undefined : "slide"} data-s="img"><img src={img(g)} alt="" loading="lazy" /></div></div>
              ))}
            </div>
            <div className="gal-pag"><Pag /></div>
          </div>
        </div>
        <div className="u160" />
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section className="sec s-archi">
      <div className="archi-area" data-archi>
        <div className="archi-intro b-desk" data-archi-intro>
          <div className="archi-win" data-archi-win />
          <i className="archi-cover is-l" data-archi-cl /><i className="archi-cover is-r" data-archi-cr /><i className="archi-gut" data-archi-gut />
          <Bloom n={2} className="b-archl" />
          <Bloom n={1} className="b-archr" />
        </div>
        <div className="archi-zone" aria-hidden="true"><i className="archi-zone_l b-desk" data-bg="light" /><i className="archi-zone_c" data-bg="color" /></div>
        <div className="archi-w th-color" data-archi-w>
          <div className="archi-s">
            <div className="archi-t">
              <div className="u48" />
              <h2 className="h1 archi-h a-c" data-archi-h>{ARCH.title}</h2>
            </div>
            <div className="archi-b">
              <div className="grid">
                <div className="archi-q"><i className="red-line" /><h3 className="h5" data-archi-p>{ARCH.text}</h3><div className="u32" /><div className="grid g4"><div className="archi-by"><div className="l1" data-archi-p>{ARCH.by}</div><div className="l1 reg" data-archi-p>{ARCH.land}</div></div></div></div>
                <div className="archi-btn"><CircleBtn label={ARCH.cta} href="#call" /></div>
              </div>
              <div className="u48" />
            </div>
          </div>
          <div className="archi-bg"><img data-archi-img src={img("arch.jpg")} alt="White cubic village houses against a blue sky" loading="lazy" /><div className="grad from-bot" /></div>
        </div>
        <div className="vh100 b-desk" /><div className="vh100 b-desk" />
      </div>
      <div className="other-s" data-bg="light">
        <div className="u48" />
        <div className="grid"><div className="s-title"><p className="l1 a-c" data-rv="p">{OTHER.cap}</p></div></div>
        <div className="u48" />
        <div className="divider is-long"><i className="line-v" data-rv="line" /></div>
        <div className="u64" />
        <div className="grid"><div className="other-list">
          {OTHER.items.map((o, i) => (
            <div className="ocard" data-acc key={i}>
              <button className="ocard_name"><span className="h3" data-rv="h">{o.name}</span><i className="ocard_ico ico16">{Ico.plus}</i></button>
              <div className="ocard_info" data-acc-c><div className="u16" /><div className="grid g5"><p className="p1 a-c ocard_desc">{o.text}</p></div><div className="u32" /></div>
            </div>
          ))}
        </div></div>
        <div className="u160" />
        <Bloom n={1} className="b-other" />
      </div>
    </section>
  );
}

function CtaFooter() {
  return (
    <section className="sec th-dark s-end">
      <div className="cta-w" data-cta data-bg="color">
        <div className="cta-clip" data-cta-clip><div className="cta-img" data-cta-img><img src={img("cta.jpg")} alt="An infinity pool and lounge terrace looking out to sea" loading="lazy" /><div className="grad from-top" /></div></div>
        <div className="cta-s">
          <div className="u96" />
          <div className="grid"><div className="cta-desc"><p className="l1 a-c" data-rv="p">{CTA.desc}</p></div></div>
          <div className="cta-mid">
            <div className="grid"><div className="cta-title">
              <h2 className="h1 a-c" data-rv="h">{CTA.title[0]}<br />{CTA.title[1]}</h2>
              <div className="u24" />
              <div className="c1 a-c" data-rv="h">{CTA.sub}</div>
              <div className="u96" />
              <div className="cta-btn" data-rv="ctn"><CircleBtn label={CTA.cta} /></div>
            </div></div>
          </div>
        </div>
      </div>
      <footer className="foot-w" id="contact" data-foot data-bg="dark">
        <a className="foot-top b-desk" href="#top" data-theme><span className="l2">To top</span></a>
        <div className="foot-s" data-foot-s>
          <div className="foot-t" />
          <div className="foot-c">
            <div className="grid">
              <div className="foot-contact">
                <div className="logo-row" data-ft="ctn"><Mark className="ico48" /></div>
                <div className="u24" />
                <a className="h2 a-c foot-phone" href="#call" data-ft="h">{FOOT.phone}</a>
              </div>
              <div className="foot-addr">
                <div className="u24" />
                <div className="l1 reg a-c" data-ft="p">{FOOT.office}</div>
                <div className="u8" />
                <div className="l1 a-c" data-ft="p">{FOOT.addr}</div>
              </div>
            </div>
          </div>
          <div className="foot-b">
            <div className="grid">
              <div className="foot-info">
                <div className="l1" data-ft="p">{FOOT.name}</div>
                <div className="l1 reg" data-ft="p">&copy;2026 {FOOT.rights}</div>
                <div className="u12" />
                <div className="foot-links" data-ft="ctn"><ULink cls="l1">{FOOT.links[0]}</ULink><span className="l1">,</span><ULink cls="l1">{FOOT.links[1]}</ULink></div>
              </div>
              <div className="foot-cred">
                <div className="l1 reg" data-ft="p">{FOOT.made}</div>
                <div className="l1" data-ft="p">Motion Library</div>
              </div>
            </div>
            <div className="u16" />
            <p className="foot-note p2 a-c">{FOOT.note}</p>
            <div className="u24" />
          </div>
        </div>
      </footer>
    </section>
  );
}

export function Modals() {
  return (
    <>
      <div className="modal m-menu" data-modal="menu" aria-hidden="true">
        <div className="m-menu_c">
          <div className="m-menu_title"><span className="a2">The</span><span className="h2">Menu</span></div>
          <div className="u48" />
          {MENU.map((m, i) => (
            <a key={i} className="h3 m-menu_i" href={["#top", "#homes", "#call", "#contact"][i]} data-close {...(i === 2 ? { "data-open": "call" } : {})}>{m}</a>
          ))}
        </div>
      </div>
      <div className="modal m-call" data-modal="call" aria-hidden="true" role="dialog" aria-label={FORM.title}>
        <div className="m-call_bg" data-close />
        <div className="m-call_card">
          <button className="m-call_x" data-close aria-label="Close">{Ico.close}</button>
          <form className="m-call_form" data-form>
            <div className="h2">{FORM.title}</div>
            <div className="u16" />
            <p className="p1">{FORM.text}</p>
            <div className="u32" />
            {FORM.fields.map((f) => (
              <label className="field" key={f}>
                <span className="field_l l1">{f}:</span>
                {f === "Message" ? <textarea className="field_i p1" rows={2} /> : <input className="field_i p1" type={f === "Email" ? "email" : f === "Phone" ? "tel" : "text"} />}
              </label>
            ))}
            <div className="u24" />
            <p className="p2">{FORM.agree} <a className="u-line" href="#">privacy policy</a>.</p>
            <div className="u24" />
            <button className="pill is-solid" type="submit"><span className="pill_bg"><span className="pill_fill" /></span><span className="pill_t l1">{FORM.submit}</span></button>
          </form>
          <div className="m-call_ok" data-form-ok>
            <div className="l1">{FORM.thanksCap}</div>
            <div className="u16" />
            <div className="a1">{FORM.thanks}</div>
            <div className="u24" />
            <p className="p1">{FORM.thanksText}</p>
          </div>
          <Decor className="is-md" />
        </div>
      </div>
    </>
  );
}

export function Main() {
  return (
    <main className="vl-main">
      <Hero />
      <Intro />
      <Benefits />
      <Quote />
      <Location />
      <Aerial />
      <Apartments />
      <AptInfo />
      <Amenities />
      <Interior />
      <Architecture />
      <CtaFooter />
    </main>
  );
}
