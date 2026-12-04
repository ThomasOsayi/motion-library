import type { ReactNode } from "react";
import { ARTICLES, AUDIENCE, BRANDS, CALLOUT, FOOTER, HERO, INTRO, MENU, MOBILE_EXTRA, MORE, NUMBERS, TILES } from "./content";
import { Cloud, Doodle, Hills, Ico, Logo, Monogram, PreMark, Snake } from "./art";
import { Drummer, Fan, Gardener, Juggler, KiteFlyer, Megaphone, Panel, Pilot, Pogo, QuoteFace, Scout, Skater, Skipper, Taster } from "./cast";

export function Btn({ children, tone = "green", href = "#contact", cls = "" }: { children: ReactNode; tone?: string; href?: string; cls?: string }) {
  return (
    <a href={href} className={`btn btn-${tone} ${cls}`}>
      <span className="btn_icon -hover">{Ico.arrow}</span>
      <span className="btn_label">{children}</span>
      <span className="btn_icon -default">{Ico.arrow}</span>
    </a>
  );
}

export const Preloader = () => (
  <div className="pre" data-pre aria-hidden="true">
    <div className="pre_wrap" data-pre-wrap><PreMark /></div>
  </div>
);

const Card = ({ label, img }: { label: string; img: string }) => (
  <a href="#" className="dd-cta">
    <span className="dd-cta_visual"><img src={img} alt="" loading="lazy" /></span>
    <span className="dd-cta_content"><span className="dd-cta_label">{label}</span><span className="dd-cta_icon">{Ico.arrow}</span></span>
  </a>
);

export function Header() {
  return (
    <>
      <nav className="nav" data-nav aria-label="Main">
        <div className="nav_bar">
          <a className="nav_logo" href="#top" aria-label="Thinkwell home"><Logo /></a>
          <ul className="nav_list">
            {MENU.map((m) => (
              <li className="nav_item" key={m.label} data-dd>
                <a href="#" className="nav_link"><span className="nav_link_label">{m.label}</span><span className="nav_chev">{Ico.chev}</span></a>
                <div className="dd">
                  <div className="dd_inner">
                    <Card label={m.label} img={m.img} />
                    <ul className={`dd_list ${m.stacked ? "-stacked" : ""}`}>
                      {m.links.map((l, i) => <li key={l} className="dd_item" style={{ ["--i" as string]: i }}><a href="#">{l}</a></li>)}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
            <li className="nav_item"><a href="#" className="nav_link"><span className="nav_link_label">Pricing</span></a></li>
            <li className="nav_item -burger" data-dd>
              <button type="button" className="nav_burger" aria-label="More"><span className="nb_i -open">{Ico.burger}</span><span className="nb_i -close">{Ico.up}</span></button>
              <div className="dd">
                <div className="dd_inner -three">{MORE.map((m) => <Card key={m.label} label={m.label} img={m.img} />)}</div>
              </div>
            </li>
          </ul>
        </div>
        <a className="quote" href="#contact" data-quote>
          <span className="quote_label">Get a quote</span>
          <span className="quote_icon"><QuoteFace /></span>
        </a>
      </nav>

      <div className="mnav" data-mnav>
        <div className="mnav_bar">
          <a className="nav_logo" href="#top" aria-label="Thinkwell home"><Logo /></a>
          <div className="mnav_cta">
            <a className="mnav_contact" href="#contact">Get a quote</a>
            <button type="button" className="mnav_burger" data-mtoggle aria-label="Toggle menu"><span className="mb_l" /><span className="mb_l" /></button>
          </div>
        </div>
        <div className="mnav_panel" data-mpanel>
          <ul className="mnav_list">
            {MENU.map((m, i) => (
              <li key={m.label} className="mnav_li" style={{ ["--i" as string]: i }}>
                <button type="button" className="mnav_acc" data-acc>{m.label}<span className="nav_chev">{Ico.chev}</span></button>
                <div className="mnav_accbody"><ul>{m.links.map((l) => <li key={l}><a href="#">{l}</a></li>)}<li><a href="#" className="-all">See all</a></li></ul></div>
              </li>
            ))}
            {MOBILE_EXTRA.map((l, i) => <li key={l} className="mnav_li" style={{ ["--i" as string]: i + 4 }}><a href="#" className="mnav_link">{l}</a></li>)}
          </ul>
          <a href="#contact" className="mnav_contactrow" style={{ ["--i" as string]: 9 }}>Contact<span className="mnav_face"><QuoteFace /></span></a>
        </div>
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" data-hero>
      <div className="hero_pin" data-hero-pin>
        <div className="hero_content" data-hero-content>
          <div className="first-hit" data-hit="2"><h1 className="hero_title">{HERO.title[0]}<br />{HERO.title[1]}</h1></div>
          <div className="first-hit" data-hit="1"><p className="hero_tag">{HERO.tag}</p></div>
        </div>
        <div className="hero_shade" data-hero-shade />
      </div>
    </section>
  );
}

const Ch = ({ k, children }: { k: string; children: ReactNode }) => (
  <div className={`ch ch-${k}`} data-char={k}><div className="ch_in" data-reveal>{children}</div></div>
);

const DOODLES: [string, keyof typeof Doodle, number][] = [
  ["d1", "chart", 0.05], ["d2", "squiggle", 0.12], ["d3", "question", 0.08], ["d4", "sheet", 0.04], ["d5", "star", 0.15], ["d6", "bubble", 0.06],
  ["d7", "trace", 0], ["d8", "dots", 0.1], ["d9", "cup", 0.07], ["d10", "squiggleB", 0.12], ["d11", "starY", 0.14], ["d12", "heart", 0.09], ["d13", "trace", 0], ["d14", "sheet", 0.06], ["d15", "bubble", 0.08], ["d16", "chart", 0.05], ["d17", "dots", 0.12], ["d18", "question", 0.1],
];

export function Timeline() {
  return (
    <section className="tl" data-tl>
      <div className="tl_intro">
        <div className="tl_illu_wrap">
          <div className="tl_illu_sticky">
            <div className="tl_illu" data-hero-illu>
              <Cloud className="hc hc1" w={180} />
              <Cloud className="hc hc2" w={130} />
              <Cloud className="hc hc3" w={110} />
              <div className="tl_illu_canvas" data-char="panel"><div className="ch_in" data-reveal data-reveal-hero><Panel /></div></div>
            </div>
          </div>
        </div>
        <div className="tl_intro_text">
          <p className="tl_lead">{INTRO}</p>
          <Btn tone="green">Get a quote</Btn>
        </div>
        <div className="tl_ghost" />
      </div>

      <div className="tl_path" data-tl-path>
        <Snake k="d" />
        <Snake k="m" />
        {DOODLES.map(([c, d, s]) => <div key={c} className={`dd-o ${c}`} data-speed={s || undefined}>{Doodle[d]}</div>)}
        <Ch k="juggler"><Juggler /></Ch>
        <Ch k="pilot"><Pilot /></Ch>
        <Ch k="drummer"><Drummer /></Ch>
        <Ch k="mega"><Megaphone /></Ch>
        <div className="skate-lane" data-skate-lane><Ch k="skater"><Skater /></Ch></div>
        <Ch k="gardener"><Gardener /></Ch>
        <Ch k="taster"><Taster /></Ch>
        <Ch k="kite"><KiteFlyer /></Ch>
        {TILES.map((t, i) => (
          <div key={t.title} className={`tile tile-${i + 1}`} data-tile>
            <div className="tile_bg -white" />
            <div className="tile_inner">
              <h3 className="tile_title">{t.title}</h3>
              <p className="tile_text">{t.text}</p>
              <div className="tile_cta"><Btn tone={t.tone} cls="-primary">{t.cta}</Btn></div>
            </div>
          </div>
        ))}
      </div>

      <div className="tl_end" data-tl-end>
        <Cloud className="ec ec1" w={520} /><Cloud className="ec ec2" w={250} /><Cloud className="ec ec3" w={370} /><Cloud className="ec ec4" w={170} /><Cloud className="ec ec5" w={110} />
        <div className="hl hl-back" data-speed="-0.15"><Hills layer="back" /></div>
        <Ch k="scout"><Scout /></Ch>
        <div className="hl hl-mid" data-speed="-0.075"><Hills layer="mid" /></div>
        <Ch k="pogo"><Pogo /></Ch>
        <Ch k="skipper"><Skipper /></Ch>
        <div className="hl hl-front"><Hills layer="front" /></div>
      </div>
    </section>
  );
}

export function Callout() {
  return (
    <section className="co" data-co>
      <div className="co_inner">
        <p className="co_title">{CALLOUT.title[0]}<br />{CALLOUT.title[1]}</p>
        <div className="co_body">
          <p className="co_text">{CALLOUT.text}</p>
          <span data-co-btn><Btn tone="green">Get a quote</Btn></span>
        </div>
        <div className="co_perks">{CALLOUT.perks.map((p) => <div key={p}>{p}</div>)}</div>
      </div>
      <div className="co_pop_wrap" aria-hidden="true">
        <div className="co_pop_sticky"><div className="co_pop" data-char="fan"><Fan /></div></div>
      </div>
    </section>
  );
}

export function Audience() {
  return (
    <section className="aud" data-aud>
      <div className="aud_img" data-aud-img><img src="/thinkwell/audience.jpg" alt="Friends talking around a cafe table" /></div>
      <svg className="aud_ribbon" viewBox="0 0 1500 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path id="tw-rib" data-rib d="M-80 640C200 420 520 330 820 380S1320 560 1580 360" fill="none" stroke="#F5E211" strokeWidth={84} strokeLinecap="round" />
        <path id="tw-rib2" data-rib2 d="M-60 300C260 520 640 700 980 640S1400 380 1580 520" fill="none" stroke="#F5E211" strokeWidth={70} strokeLinecap="round" opacity={0.96} />
        <text className="aud_txt" dy="12"><textPath href="#tw-rib" data-ribtxt startOffset="8%">{AUDIENCE.a}</textPath></text>
        <text className="aud_txt" dy="11"><textPath href="#tw-rib2" data-ribtxt2 startOffset="52%">{AUDIENCE.b}</textPath></text>
      </svg>
    </section>
  );
}

export function Numbers() {
  return (
    <section className="nums" data-nums>
      <div className="nums_grid">
        <div className="nums_content">
          <div className="nums_sticky">
            <h2 className="nums_title wave" data-wave>{NUMBERS.title[0]} <strong>{NUMBERS.title[1]}</strong> {NUMBERS.title[2]}</h2>
            <p className="nums_text">{NUMBERS.text}</p>
          </div>
        </div>
        <ul className="nums_list">
          {NUMBERS.cards.map((c, i) => (
            <li key={c.stat} className="nums_li" style={{ ["--i" as string]: i }}>
              <div className={`ncard -${c.tone}`} data-ncard={i}>
                <div className="ncard_icon_wrap"><span className="ncard_icon">{Ico[c.icon as "globe"]}</span></div>
                <p className="ncard_stat">{c.stat}</p>
                <p className="ncard_text">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Articles() {
  return (
    <div className="lower">
      <section className="arts" aria-label="From the journal">
        <div className="arts_list">
          {ARTICLES.map((a) => (
            <article key={a.title} className="art" data-art>
              <div className="art_img">
                <div className="art_tags">{a.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <img src={a.img} alt="" loading="lazy" />
              </div>
              <div className="art_content"><h3 className="art_title">{a.title}</h3></div>
              <a href="#" className="art_link" aria-label={a.title} />
            </article>
          ))}
        </div>
      </section>
      <section className="brands">
        <h2 className="brands_title">Teams that ask Thinkwell</h2>
        <div className="brands_rails">
          {BRANDS.map((row, r) => (
            <div key={r} className="rail" data-rail={r}>
              <div className="rail_track">
                <div className="rail_pattern">
                  {row.map((b, i) => <div key={b} className="brand"><span className="brand_vis"><Monogram name={b} i={i + r * 2} /></span><span className="brand_name">{b}</span></div>)}
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="brands_note">Sample client names</p>
      </section>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ft" id="contact">
      <div className="ft_top">
        <div className="ft_intro">
          <p>{FOOTER.text}</p>
          <Btn tone="yellow">Get a quote</Btn>
        </div>
        <nav className="ft_nav" aria-label="Footer">
          {FOOTER.nav.map((col, i) => <div key={i}>{col.map((l) => <a key={l} href="#">{l}</a>)}</div>)}
        </nav>
      </div>
      <div className="ft_bottom">
        <p className="ft_big wave -large" data-wave>Let&rsquo;s<br /><strong>talk</strong></p>
        <div className="ft_contact">
          {FOOTER.offices.map((o) => <p key={o.city}><b>{o.city}</b><br />{o.lines.map((l) => <span key={l}>{l}<br /></span>)}</p>)}
          <p><a href="#"><b>hello@thinkwell.example</b></a></p>
        </div>
      </div>
      <div className="ft_legal">
        <span>Copyright 2026 Thinkwell Research</span>
        <span className="ft_note">Design replica of mindmarket.com for study. Thinkwell is fictional; all names, prices and copy are sample content.</span>
        <a href="#">LinkedIn</a>
      </div>
    </footer>
  );
}
