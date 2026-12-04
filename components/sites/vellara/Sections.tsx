import { Fragment } from "react";
import { Arrow, Clouds, Emblem, Flourish, Sprig, Streaks, SunArch, Torn, Wordmark } from "./art";
import { BRAND, FOOT, GATE, HERO, NAV, PRODUCTS, RED, RETAIL, SERVE, SERVES, STORY, img, type Caption } from "./content";

const html = (s: string) => ({ __html: s });

/* split a line into characters for staggered reveals */
export function Chars({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`chs ${className}`} aria-label={text}>
      {[...text].map((c, i) => <span key={i} className="ch" aria-hidden="true">{c === " " ? " " : c}</span>)}
    </span>
  );
}

function Cap({ c }: { c: Caption }) {
  const i = c.text.indexOf(c.red);
  return (
    <p className={`cap ${c.pos}`} data-speed={c.speed ?? 0} data-cap>
      {i < 0 ? c.text : <>{c.text.slice(0, i)}<em>{c.red}</em>{c.text.slice(i + c.red.length)}</>}
    </p>
  );
}

/* hand-drawn 3px frame used by the menu pill and the cookie-like boxes */
function Sketch() {
  return (
    <svg className="sketch" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 3.5 150 2l146 1.8.6 33.4L150 38.3 3 37.6z" fill="#fff" stroke="#121212" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}

export function Loader() {
  return (
    <div className="ldr" data-ldr aria-hidden="true">
      <Wordmark className="ldr_wm" />
      <Emblem className="ldr_em" />
      <svg className="ldr_bar" viewBox="0 0 300 10" preserveAspectRatio="none">
        <path className="ldr_track" d="M3 5h294" />
        <path className="ldr_fill" d="M3 5h294" pathLength={1} data-ldr-fill />
      </svg>
    </div>
  );
}

export function Gate() {
  return (
    <div className="gate" data-gate role="dialog" aria-modal="true" aria-label="Age check" style={{ visibility: "hidden" }}>
      <div className="gate_top" data-gate-top><h2 className="h2 dsp">{GATE.top}</h2></div>
      <div className="gate_bot" data-gate-bottom><h2 className="h2 dsp">{GATE.bottom}</h2></div>
      <div className="gate_acts" data-gate-actions>
        <button className="gate_btn bb" data-gate-yes type="button">{GATE.yes}</button>
        <Sprig className="gate_decor" />
        <button className="gate_btn bb" data-gate-no type="button">{GATE.no}</button>
      </div>
      <div className="gate_denied" data-gate-denied hidden>
        <h2 className="h3 dsp" tabIndex={-1}>{GATE.deniedA}<br />{GATE.deniedB}</h2>
        <p className="bb">{GATE.deniedP}</p>
      </div>
    </div>
  );
}

export function Chrome() {
  return (
    <>
      <a className="logo" href="#experience" data-logo aria-label={`${BRAND.name} home`}>
        <Emblem className="logo_em" />
        <Wordmark className="logo_wm" />
      </a>
      <nav className="menu" data-menu aria-label="Main">
        <Sketch />
        <div className="menu_in">
          <a className="menu_l bb is-active" href={NAV[0].href} data-nav={NAV[0].id}><span>{NAV[0].label}</span></a>
          <Flourish className="menu_orn" />
          <a className="menu_l bb" href={NAV[1].href} data-nav={NAV[1].id}><span>{NAV[1].label}</span></a>
        </div>
      </nav>
      <div className="sbar" aria-hidden="true"><i data-sbar /></div>
      <button className="audio" type="button" data-audio aria-label="Toggle sound" aria-pressed="false">
        {[0, 1, 2, 3].map((i) => <i key={i} />)}
      </button>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" id="experience" data-hero data-tone="dark">
      <canvas className="hero_brush" data-brush aria-hidden="true" />
      <div className="hero_t" data-hero-t>
        <h1 className="dsp">
          <span className="hero_pre"><Chars text={HERO.pre} /></span>
          <span className="hero_a"><Chars text={HERO.a} /></span>
          <span className="hero_b"><Chars text={HERO.b} /></span>
        </h1>
      </div>
      <div className="hero_cloud" data-cloud><Clouds /></div>
    </section>
  );
}

export function Story() {
  return (
    <section className="story" data-story data-tone="paper" aria-label="The story">
      {STORY.map((p) => (
        <div key={p.id} className={`page ${p.id}${p.tall ? " is-tall" : ""}`} data-page>
          {p.panels.map((pn) => (
            <figure key={pn.id} className={`pn ${pn.pos}${pn.art ? " is-art" : ""}`} data-speed={pn.speed ?? 0} data-pn>
              <div className="pn_in" data-pn-in>
                {pn.img ? <img src={img(pn.img)} alt={pn.alt ?? ""} loading="lazy" /> : <SunArch />}
              </div>
            </figure>
          ))}
          {p.caps.map((c, i) => <Cap key={i} c={c} />)}
        </div>
      ))}
      <div className="streaks" data-streaks><Streaks /></div>
    </section>
  );
}

export function Red() {
  return (
    <section className="red" data-red data-tone="red">
      <Torn className="red_torn" />
      <div className="red_h">
        <Flourish className="red_orn l" />
        <h2 className="h2 dsp" data-red-h><span className="ln"><Chars text={RED.a} /></span><span className="ln"><Chars text={RED.b} /></span></h2>
        <Flourish className="red_orn r" />
      </div>
      <div className="taste">
        <div className="taste_row">
          {RED.row.map((t, i) => <p key={i} className="bb" data-rv dangerouslySetInnerHTML={html(t)} />)}
        </div>
        <div className="taste_copy">
          <span className="bb s1" data-rv>{RED.side[0]}</span>
          <span className="bb s2" data-rv>{RED.side[1]}</span>
          <p className="body" data-rv>{RED.copy}</p>
          <span className="bb s3" data-rv>{RED.side[2]}</span>
          <span className="bb s4" data-rv>{RED.side[3]}</span>
        </div>
      </div>
    </section>
  );
}

export function Serve() {
  return (
    <section className="serve" data-serve data-tone="red">
      <div className="serve_pin" data-serve-pin>
        <p className="serve_side l bb" dangerouslySetInnerHTML={html(SERVE.left)} />
        <div className="serve_card" data-serve-card>
          <div className="serve_top bb">{SERVE.top.map((t) => <span key={t}>{t}</span>)}</div>
          <p className="serve_txt dsp">{SERVE.lines.map((l, i) => <span key={i} className="ln">{l}</span>)}</p>
          <Sprig className="serve_sprig" />
          <p className="serve_foot bb">{SERVE.foot}</p>
        </div>
        <p className="serve_side r bb" dangerouslySetInnerHTML={html(SERVE.right)} />
        <canvas className="serve_gl" data-coupe aria-label="A coupe glass" role="img" />
        <button className="hold bb" type="button" data-hold aria-label="Hold to pour">
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength={1} /></svg>
          <span dangerouslySetInnerHTML={html(SERVE.hold)} />
        </button>
      </div>
    </section>
  );
}

export function Collection() {
  const p0 = PRODUCTS[0];
  return (
    <section className="coll" id="collection" data-coll data-tone="red">
      <div className="coll_pin" data-coll-pin>
        <h2 className="coll_title h2 dsp" data-coll-title aria-live="polite">
          {p0.title.map((l, i) => <span key={i} className="ln"><Chars text={l} /></span>)}
        </h2>
        <button className="coll_side l bb" type="button" data-coll-prev><span dangerouslySetInnerHTML={html(PRODUCTS[PRODUCTS.length - 1].short)} /></button>
        <button className="coll_side r bb" type="button" data-coll-next><span dangerouslySetInnerHTML={html(PRODUCTS[1].short)} /></button>
        <canvas className="coll_gl" data-bottle role="img" aria-label="A Vellara bottle" />
        <div className="coll_info bb" data-coll-info>
          <p className="ci_l"><span>{BRAND.collection}</span><span data-ci-no>{p0.no}</span></p>
          <Sprig className="ci_orn" />
          <p className="ci_r"><span data-ci-abv>{p0.abv}</span><span data-ci-vol>{p0.vol}</span></p>
        </div>
        <div className="coll_arrows">
          <button type="button" data-coll-prev aria-label="Previous bottle"><Arrow dir={-1} /></button>
          <button type="button" data-coll-next aria-label="Next bottle"><Arrow /></button>
        </div>
      </div>
    </section>
  );
}

export function Serves() {
  return (
    <section className="serves" data-tone="paper" aria-label="House serves">
      <div className="serves_h">
        <span className="bb red-t" data-rv>{SERVES.side[0]}</span>
        <h2 className="h3 dsp" data-rv>{SERVES.title[0]}<br />{SERVES.title[1]}</h2>
        <span className="bb red-t" data-rv>{SERVES.side[1]}</span>
      </div>
      <div className="serves_grid">
        {SERVES.items.map((s, i) => (
          <article key={s.name} className="sv" data-sv style={{ ["--i" as string]: i }}>
            <div className="sv_img"><img src={img(s.img)} alt={s.name} loading="lazy" /></div>
            <h3 className="h4 dsp">{s.name}</h3>
            <p className="sv_spec">{s.spec}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Retail() {
  return (
    <section className="retail" data-tone="paper">
      <Sprig className="retail_orn" />
      <div className="retail_row">
        <span className="bb red-t" dangerouslySetInnerHTML={html(RETAIL.left)} />
        <h2 className="h3 dsp" data-retail-h><span className="ln"><Chars text={RETAIL.a} /></span><span className="ln"><Chars text={RETAIL.b} /></span></h2>
        <span className="bb red-t r" dangerouslySetInnerHTML={html(RETAIL.right)} />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="foot" data-tone="dark">
      <div className="foot_g">
        <a className="foot_logo" href="#experience" aria-label={`${BRAND.name} home`}><Emblem className="logo_em" /><Wordmark className="logo_wm" /></a>
        <div className="foot_social">
          <a className="bb" href="#collection">{FOOT.social}</a>
          <a className="body" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </div>
      </div>
      <div className="foot_g">
        <p className="foot_resp dsp">{FOOT.responsible}</p>
        <div className="foot_links body">
          <p>{FOOT.note}</p>
          <a className="ul" href="#experience">{FOOT.legal}</a>
        </div>
      </div>
    </footer>
  );
}

export function Main() {
  return (
    <Fragment>
      <Hero />
      <Story />
      <Red />
      <Serve />
      <Collection />
      <Serves />
      <Retail />
      <Footer />
    </Fragment>
  );
}
