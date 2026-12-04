import { ABOUT, ARCHIVE, BOX, BRAND, FINAL, HERO, LAND, MENU, NEWS, STYLE, VISIT, WINES, img } from "./content";
import { Arrow, Close, Compass, Contours, Crest, Ham, Oval, RoundCta } from "./ui";

export function Preloader() {
  return (
    <div className="vo-pre" data-pre aria-hidden="true">
      <Crest className="vo-pre_crest" />
      <div className="vo-pre_year" data-pre-year>{new Date().getFullYear()}</div>
      <div className="vo-pre_mask" data-pre-mask />
    </div>
  );
}

export function Chrome() {
  return (
    <>
      <header className="vo-side" data-chrome data-th="clear">
        <button className="vo-side_ham" data-ham data-magic-scale aria-label="Menu"><Ham /></button>
        <a className="vo-side_logo" href="#top" data-to="0" data-magic-scale>{BRAND.short}</a>
        <div className="vo-side_date">{BRAND.since}</div>
      </header>
      <div className="vo-prog" aria-hidden="true">
        <i className="vo-prog_bar" data-prog />
        {Array.from({ length: 10 }, (_, i) => <b key={i} style={{ top: `${(i + 1) * 10}%` }} />)}
      </div>
      <div className="vo-thumb" aria-hidden="true"><i data-thumb /></div>
    </>
  );
}

export function Menu() {
  return (
    <div className="vo-menu" data-menu aria-hidden="true">
      <button className="vo-menu_close" data-close data-magic aria-label="Close menu"><Close /></button>
      <div className="vo-menu_wrap">
        <nav className="vo-menu_left">
          <ul>
            {MENU.items.map((m, i) => (
              <li key={m.l} data-mi>
                <span className="vo-line" data-ml />
                <a href="#" className="vo-menu_a">{m.l}<sup>{i + 1}</sup></a>
                {m.d && <span className="vo-menu_d">{m.d}</span>}
              </li>
            ))}
          </ul>
        </nav>
        <div className="vo-menu_right">
          <span className="vo-line" data-ml />
          <ul className="vo-menu_side">{MENU.side.map((s) => <li key={s} data-mi><a href="#">{s}</a></li>)}</ul>
          <ul className="vo-menu_langs" data-mi>{MENU.langs.map((s, i) => <li key={s}><a href="#" className={i === 1 ? "is-on" : ""}>{s}</a></li>)}</ul>
          <ul className="vo-menu_small">{MENU.social.map((s) => <li key={s} data-mi><a href="#">{s}</a></li>)}</ul>
          <ul className="vo-menu_small">{MENU.misc.map((s) => <li key={s} data-mi><a href="#">{s}</a></li>)}</ul>
          <span className="vo-line" data-ml />
          <div className="vo-menu_club" data-mi>
            <span className="a">{MENU.club.a}</span>
            <a href="#" className="b">{MENU.club.b} <span className="vo-menu_clubr"><Arrow dir="right" /></span></a>
            <p>{MENU.club.text}</p>
          </div>
        </div>
      </div>
      <ul className="vo-menu_legal">{MENU.legal.map((s) => <li key={s} data-mi><a href="#">{s}</a></li>)}</ul>
    </div>
  );
}

function Hero() {
  return (
    <section className="vo-sec s-hero" data-th="clear" id="top">
      <div className="hero_media">
        {HERO.slides.map((s, i) => <div key={s} className="hero_slide" data-slide><img src={img(s)} alt="" fetchPriority={i === 0 ? "high" : "auto"} /></div>)}
        <div className="hero_grad" />
      </div>
      <h1 className="hero_t"><span className="ln"><span data-hl>{HERO.l1}</span></span><span className="ln"><span data-hl>{HERO.l2}</span></span></h1>
      <div className="hero_hint">{HERO.hint}</div>
      <button className="hero_arrow" data-magic data-next aria-label="Next"><Arrow dir="right" className="d" /><Arrow dir="down" className="m" /></button>
    </section>
  );
}

function About() {
  return (
    <section className="vo-sec s-about" data-th="beige">
      <div className="about_text">
        <h2 className="h-sans" data-rise><span>{ABOUT.t1}</span><span>{ABOUT.t2}</span></h2>
        <div className="about_bottom">
          <Crest className="about_crest" />
          <p className="p-serif">{ABOUT.body.map((b) => <span key={b}>{b} </span>)}</p>
        </div>
      </div>
      <div className="about_img vo-ph"><img data-px src={img(ABOUT.img)} alt="Wine bottles resting in a cellar rack" loading="lazy" /></div>
    </section>
  );
}

function Family() {
  return (
    <section className="vo-sec s-family" data-th="beige">
      <div className="vo-box family_box" data-py>
        <div className="vo-box_head">{BOX.head}</div>
        <div className="vo-box_title"><h3>{BOX.t1}<br />{BOX.t2}</h3></div>
        <div className="vo-box_body"><p>{BOX.body}</p><Oval>{BOX.oval}</Oval></div>
        <div className="vo-box_foot">{BOX.foot}</div>
      </div>
      <RoundCta className="family_cta" label={BOX.cta} />
    </section>
  );
}

function Style() {
  return (
    <section className="vo-sec s-style" data-th="tan">
      <div className="vo-box style_box" data-py>
        <div className="vo-box_head">{STYLE.head}</div>
        <div className="vo-box_body"><p>{STYLE.text}</p><Oval>{STYLE.oval}</Oval></div>
      </div>
      <RoundCta className="style_cta" label={STYLE.cta} />
      <div className="style_img vo-ph"><img data-px src={img(WINES.lead)} alt="Dark grapes piled after harvest" loading="lazy" /></div>
    </section>
  );
}

function Wines() {
  return (
    <section className="vo-sec s-wines" data-th="beige">
      <div className="wines_text">
        <h2 className="h-sans" data-rise><span>{WINES.t}</span></h2>
        <p className="p-serif">{WINES.body.map((b) => <span key={b}>{b}<br /></span>)}</p>
      </div>
      <div className="wines_list" data-wlist>
        {WINES.list.map((w, i) => (
          <div key={w.name} className={`wl ${i % 2 === 0 ? "is-red" : ""} ${i === 0 ? "is-end" : ""} ${i === 2 ? "is-mid" : ""}`} data-wl>
            {w.round && (
              <span className="wl_round" data-wround>
                <span className="wl_top">{w.top}</span><span className="wl_sep" /><span className="wl_bot">{w.bot}</span>
                <i className="wl_mask" />
              </span>
            )}
            <a href="#" className="wl_t" data-wt>{w.name}</a>
          </div>
        ))}
        <RoundCta className="wines_cta" label={WINES.cta} />
      </div>
      <div className="wines_feat vo-ph"><img data-px src={img(WINES.imgR)} alt="Red wine poured into glasses" loading="lazy" /></div>
    </section>
  );
}

function Land() {
  return (
    <section className="vo-sec s-land" data-th="brown">
      <div className="land_img vo-ph"><img data-px src={img(LAND.img)} alt="Vineyard rows at sunset" loading="lazy" /></div>
      <Contours className="land_topo" />
      <div className="land_text">
        <h2 className="h-sans" data-rise><span>{LAND.t1}</span><span>{LAND.t2}</span></h2>
        <p className="p-serif">{LAND.body.map((b) => <span key={b}>{b}<br /></span>)}</p>
        <RoundCta className="land_cta" label={LAND.cta} />
      </div>
      <div className="land_compass" data-compass><Compass src={img(LAND.disc)} label={LAND.label} meta={LAND.meta} /></div>
    </section>
  );
}

function Archive() {
  const ticks = 34;
  return (
    <section className="vo-sec s-arch" data-th="ink">
      <div className="arch_img a1 vo-ph">
        <img data-px src={img(ARCHIVE.imgs[0])} alt="A long cellar corridor lined with barrels" loading="lazy" />
        <div className="arch_word"><em>{ARCHIVE.the}</em> {ARCHIVE.word}</div>
      </div>
      <div className="arch_img a2 vo-ph"><img data-px src={img(ARCHIVE.imgs[1])} alt="Barrels stacked in the dark" loading="lazy" /></div>
      <div className="arch_time" data-time>
        <i className="arch_axis" />
        {Array.from({ length: ticks }, (_, i) => {
          const ev = i % 6 === 1 ? ARCHIVE.timeline[(i - 1) / 6] : null;
          return (
            <span key={i} className={`arch_tick ${ev ? "is-ev" : ""}`} data-tick style={{ left: `${(i / (ticks - 1)) * 100}%` }}>
              {ev && <span className="arch_ev"><b>{ev.y}</b><em>{ev.t}</em></span>}
            </span>
          );
        })}
        <RoundCta className="arch_cta" label={ARCHIVE.cta} tone="line" />
      </div>
      <div className="arch_frame">
        <svg className="arch_frame_svg" viewBox="0 0 380 560" preserveAspectRatio="none" fill="none" aria-hidden="true">
          <path d="M1 76 C1 62 10 56 28 54 C90 48 130 32 166 6 C178 -2 202 -2 214 6 C250 32 290 48 352 54 C370 56 379 62 379 76 V540 C379 552 372 559 360 559 H20 C8 559 1 552 1 540 Z" stroke="currentColor" vectorEffect="non-scaling-stroke" />
          <path d="M29 54 V559 M351 54 V559 M29 116 H351 M29 506 H351" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="arch_frame_head"><em>{ARCHIVE.the}</em> {ARCHIVE.word}</div>
        <p className="arch_frame_p">{ARCHIVE.text}</p>
        <Oval>{ARCHIVE.oval}</Oval>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section className="vo-sec s-visit" data-th="ink" data-thm="tan">
      <div className="visit_bg vo-ph"><img data-px src={img(VISIT.img)} alt="Barrel hall of the cellar" loading="lazy" /></div>
      <div className="vo-box visit_box" data-py-s>
        <div className="vo-box_head">{VISIT.head}</div>
        <div className="vo-box_body"><p>{VISIT.text}</p><Oval>{VISIT.oval}</Oval></div>
      </div>
      <RoundCta className="visit_cta" label={VISIT.cta} />
    </section>
  );
}

function News() {
  return (
    <section className="vo-sec s-news" data-th="beige">
      <h2 className="news_t">{NEWS.t}</h2>
      <div className="news_grid">
        {NEWS.items.map((n) => (
          <a key={n.t} href="#" className="news_card" data-card>
            <span className="news_img"><img src={img(n.img)} alt="" loading="lazy" /></span>
            <span className="news_d">{n.d}</span>
            <strong className="news_h">{n.t}</strong>
          </a>
        ))}
      </div>
      <RoundCta className="news_cta" label={NEWS.cta} />
    </section>
  );
}

function Final() {
  return (
    <section className="vo-sec s-final" data-th="beige">
      <p className="final_t" data-rise>{FINAL.lines.map((l) => <span key={l}>{l}</span>)}</p>
      <button className="final_arrow" data-magic data-to="0" aria-label="Back to start"><Arrow dir="right" className="d" /><Arrow dir="up" className="m" /></button>
      <p className="final_note">{FINAL.note}</p>
    </section>
  );
}

export function Main() {
  return (
    <main className="vo-wrap" data-wrap>
      <div className="vo-track" data-track>
        <Hero /><About /><Family /><Style /><Wines /><Land /><Archive /><Visit /><News /><Final />
      </div>
    </main>
  );
}
