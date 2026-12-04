import { BRAND, CAMP, DUO, EVENT, FILM, FOOT, HAUL, HERO, LEGAL, MODELS, NAV, VIEW, img } from "./content";

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`logo ${className}`} aria-label={BRAND.full}>
    <span className="logo_t">Ridgeback</span>
    <svg className="logo_sw" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
      <path d="M4 14 C 40 6, 120 4, 196 9 C 150 8, 70 10, 18 17 Z" fill="currentColor" />
    </svg>
  </span>
);

const Btn = ({ children, k = "transparent", className = "", ...rest }: { children: React.ReactNode; k?: string; className?: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) => (
  <button type="button" className={`btn -${k} ${className}`} {...rest}><span className="btn_l">{children}</span></button>
);

const Arrow = ({ dir = 1 }: { dir?: 1 | -1 }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
    <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/* the orange tile with a notched divider: "claim your place" + reserve */
export const BookTile = ({ className = "", head = FILM.book.head }: { className?: string; head?: string }) => (
  <div className={`book ${className}`}>
    <div className="book_head">{head}</div>
    <hr className="book_hr" />
    <div className="book_cta"><span className="btn -transparent -full"><span className="btn_l">{FILM.book.cta}</span></span></div>
    <button type="button" className="book_link" data-reserve>{FILM.book.cta}</button>
  </div>
);

export function Header() {
  return (
    <header className="hd" data-hd>
      <nav className="hd_outer" aria-label="Main">
        <div className="hd_col hd_primary">
          <i className="hd_razor" aria-hidden="true" />
          <div className="hd_bg" />
          <a href="#top" className="hd_logo" aria-label={BRAND.full}><Logo /></a>
          <ul className="hd_nav">
            {MODELS.map((m) => <li key={m.id}><button type="button" className="hd_link" data-reserve={m.id}>{m.nav}</button></li>)}
          </ul>
        </div>
        <div className="hd_col hd_secondary">
          <div className="hd_bg" />
          <ul className="hd_nav -sec"><li><button type="button" className="hd_link" data-reserve>Reserve</button></li></ul>
          <button type="button" className="hd_menu" data-menu-open aria-label="Open menu"><i /><i /></button>
          <i className="hd_razor -r" aria-hidden="true" />
        </div>
      </nav>
    </header>
  );
}

export function Menu() {
  return (
    <div className="menu" data-menu aria-hidden="true">
      <div className="menu_backdrop" data-menu-close />
      <div className="menu_inner" data-menu-inner>
        <div className="menu_head">
          <a href="#top" className="menu_logo" data-menu-close><Logo /></a>
          <button type="button" className="menu_x" data-menu-close aria-label="Close menu">
            <svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
        <div className="menu_main">
          <ul className="menu_nav">{NAV.map((n) => <li key={n}><a href="#top" data-menu-close>{n}</a></li>)}</ul>
          <ul className="menu_nav -acct"><li><a href="#top" data-menu-close>Sign in</a></li></ul>
        </div>
        <div className="menu_products">
          {MODELS.map((m) => (
            <button type="button" key={m.id} className="navtile" data-reserve={m.id}>
              <span className="navtile_head"><span className="navtile_t">{m.name}</span><span className="navtile_s">[{m.kind}]</span></span>
              <span className="navtile_img"><img src={img(m.img)} alt={`${m.name} ${m.kind}`} loading="lazy" /></span>
            </button>
          ))}
        </div>
        <div className="menu_cta"><BookTile className="-menu" head="Reservations are open." /></div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" data-hero id="top">
      <canvas className="hero_cv" data-hero-cv aria-hidden="true" />
      <div className="hero_poster" style={{ backgroundImage: `url(${img(HERO.shots[0])})` }} aria-hidden="true" />
      <div className="hero_dim" data-hero-dim />
      <div className="cine">
        <h1 className="cine_title"><span className="cine_key" data-hero-title>{HERO.title}</span></h1>
        <div className="cine_hr" />
        <span className="cine_before">{BRAND.built}</span>
        <div className="cine_sub">
          <span>{HERO.sub1[0]}<u>{HERO.sub1[1]}</u></span>{" "}
          <span>{HERO.sub2[0]}<u>{HERO.sub2[1]}</u></span>
        </div>
        <span className="cine_after">{BRAND.est}</span>
      </div>
    </section>
  );
}

export function Film() {
  return (
    <section className="film" data-film>
      <div className="film_inner">
        <div className="film_sticky" data-film-sticky>
          <canvas className="film_cv" data-film-cv aria-hidden="true" />
          <article className="vc" data-key="3,6">
            <h2 className="vc_title" data-ul>{FILM.k1.lines.map((l) => <span key={l} data-line>{l}</span>)}</h2>
            <p className="vc_text">{FILM.k1.text}<sup>{FILM.k1.note}</sup></p>
            <div className="vc_after">
              {FILM.k1.ctas.map((c, i) => <Btn key={c} data-reserve={MODELS[i].id}>{c}</Btn>)}
            </div>
          </article>
          <article className="vc" data-key="7,10">
            <h2 className="vc_title" data-ul>{FILM.k2.lines.map((l) => <span key={l} data-line>{l}</span>)}</h2>
            <p className="vc_text">{FILM.k2.text}<sup>{FILM.k2.note}</sup></p>
            <div className="vc_after"><a href="#history" className="btn -transparent"><span className="btn_l">{FILM.k2.cta}</span></a></div>
          </article>
          <div className="film_book" data-key="0.5,6"><BookTile /></div>
        </div>
      </div>
    </section>
  );
}

export function Viewfinder() {
  return (
    <section className="vf" data-vf id="history">
      <div className="vf_intro">
        <span className="tech">{VIEW.tag}</span>
        <p className="vf_text">{VIEW.text}</p>
      </div>
      <div className="vf_tw" data-vf-tw>
        <svg className="vf_bg" data-vf-bg aria-hidden="true" preserveAspectRatio="none">
          <circle data-vf-circle fill="none" stroke="currentColor" strokeWidth="1" />
          <line data-vf-l1 stroke="currentColor" strokeWidth="1" />
          <line data-vf-l2 stroke="currentColor" strokeWidth="1" />
        </svg>
        <h2 className="vf_title" aria-label={VIEW.lines.join(" ")}>
          {VIEW.lines.map((l, i) => (
            <span key={l} className={`vf_line ${i === VIEW.lines.length - 1 ? "-em" : ""}`} aria-hidden="true">
              <span className="vf_word" data-vf-word><span>{l}</span></span>
            </span>
          ))}
        </h2>
        <div className="vf_rev" data-vf-rev aria-hidden="true">
          {VIEW.tiles.map((t, i) => (
            <div key={t}><div className="vf_tile"><span>{String(i + 1).padStart(2, "0")}</span><img src={img(t)} alt="" loading="lazy" /></div></div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Treadmill() {
  return (
    <section className="tm" data-tm>
      <div className="tm_inner" data-tm-inner>
        <div className="tm_seq" data-tm-seq>
          <div className="tm_sticky"><canvas className="tm_cv" data-tm-cv aria-hidden="true" /></div>
        </div>
      </div>
    </section>
  );
}

export function Camp() {
  return (
    <section className="camp" data-camp>
      <div className="camp_overlay" data-camp-ov />
      <div className="camp_stars" data-speed="0.05" style={{ backgroundImage: `url(${img("stars.jpg")})` }} aria-hidden="true" />
      <div className="camp_content">
        <h2 className="camp_title" data-camp-title data-before={CAMP.before} data-after={CAMP.after} aria-label={CAMP.lines.join(" ")}>
          {CAMP.lines.map((l) => <span key={l} aria-hidden="true"><span>{l}</span></span>)}
        </h2>
        <div className="camp_text"><p>{CAMP.text}</p></div>
        <div className="camp_badge" aria-hidden="true">
          <svg viewBox="0 0 100 100" data-camp-badge>
            <defs><path id="rb-badge" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
            <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth=".8" />
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".6" />
            <text fontSize="7.4" letterSpacing="2.4" fill="currentColor"><textPath href="#rb-badge">{CAMP.badge}</textPath></text>
          </svg>
          <svg className="camp_badge_arrow" viewBox="0 0 24 24"><path d="M7 7l10 10M17 9v8H9" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        </div>
      </div>
      <div className="camp_clouds" aria-hidden="true">
        <img src={img("cloud-lg.png")} alt="" data-speed="0.12" />
        <img src={img("cloud-md.png")} alt="" data-speed="0.22" />
        <img src={img("cloud-sm.png")} alt="" data-speed="0.32" />
        <img src={img("cloud-md.png")} alt="" data-speed="0.18" />
      </div>
      <div className="camp_fg">
        <canvas className="camp_cv" data-camp-cv aria-hidden="true" />
      </div>
    </section>
  );
}

export function Event() {
  return (
    <section className="ev dust" data-ev>
      <div className="ev_head">
        <h2 className="h1" data-rv>{EVENT.lines.map((l) => <span key={l}>{l}<br /></span>)}</h2>
        <div className="ev_copy" data-rv>
          <p>{EVENT.text}</p>
          <p>{EVENT.more[0]}<button type="button" className="ulink" data-ev-play>{EVENT.more[1]}</button>{EVENT.more[2]}</p>
        </div>
      </div>
      <div className="player" data-player>
        <canvas className="player_cv" data-player-cv aria-hidden="true" />
        <img className="player_poster" src={img(EVENT.main)} alt="Crowd gathered around the new Ridgeback models at the reveal" data-player-poster />
        <button type="button" className="player_big" data-player-toggle aria-label="Play recap"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></button>
        <div className="player_bar">
          <button type="button" className="player_pp" data-player-toggle aria-label="Play or pause">
            <svg viewBox="0 0 24 24" className="i-play"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
            <svg viewBox="0 0 24 24" className="i-pause"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" /></svg>
          </button>
          <span className="player_time" data-player-time>0:00 / 1:55</span>
          <span className="player_sp" />
          <svg viewBox="0 0 24 24" className="player_ic"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 00-2.5-4v8a4.5 4.5 0 002.5-4z" fill="currentColor" /></svg>
          <svg viewBox="0 0 24 24" className="player_ic"><path d="M5 5h5v2H7v3H5V5zm9 0h5v5h-2V7h-3V5zM5 14h2v3h3v2H5v-5zm12 3v-3h2v5h-5v-2h3z" fill="currentColor" /></svg>
          <div className="player_track" data-player-track><i data-player-fill /></div>
        </div>
      </div>
      <div className="car" data-car>
        <button type="button" className="car_btn -prev" data-car-prev aria-label="Previous photos"><Arrow dir={-1} /></button>
        <div className="car_vp" data-car-vp>
          <ul className="car_track" data-car-track>
            {EVENT.thumbs.map((t, i) => <li key={t + i}><img src={img(t)} alt="" loading="lazy" draggable={false} /></li>)}
          </ul>
        </div>
        <button type="button" className="car_btn -next" data-car-next aria-label="Next photos"><Arrow /></button>
      </div>
    </section>
  );
}

export function Duo() {
  return (
    <section className="duo dust">
      <div className="wrap">
        <hr className="fancy" />
        <h2 className="h1 duo_t" data-rv>{DUO.lines.map((l) => <span key={l}>{l}<br /></span>)}</h2>
      </div>
      <div className="duo_grid">
        {MODELS.map((m, i) => (
          <article key={m.id} className={`ptile ${i ? "-low" : ""}`} data-rv data-ptile>
            <div className="ptile_bg"><img className="ptile_img" src={img(m.img)} alt={`${m.name} ${m.kind}`} loading="lazy" data-ptile-img /></div>
            <div className="ptile_head"><h3 className="ptile_t">{m.name}</h3><span className="ptile_s">{m.line}</span></div>
            <div className="ptile_foot"><span className="btn -primary"><span className="btn_l">Discover</span></span></div>
            <button type="button" className="ptile_link" data-reserve={m.id}>Discover {m.name}</button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Haul() {
  return (
    <section className="haul">
      <div className="wrap">
        <hr className="fancy" />
        <div className="haul_grid">
          <h2 className="h1" data-rv>{HAUL.title}</h2>
          <p className="haul_text" data-rv>{HAUL.text}</p>
          <div className="haul_cta" data-rv><a href="#history" className="btn -light"><span className="btn_l">{HAUL.cta}</span></a></div>
        </div>
        <section className="legal" data-rv>
          <hr className="hr" />
          <h2 className="sr">Legal notes</h2>
          <ol>{LEGAL.map((l) => <li key={l.slice(0, 20)}><p>{l}</p></li>)}</ol>
        </section>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="ft_outer" data-ft>
        <div className="ft_bg" data-ft-bg><img src={img("footer.jpg")} alt="" loading="lazy" /></div>
        <div className="ft_inner">
          <a href="#top" className="ft_logo"><Logo /></a>
          <ul className="ft_nav">{NAV.map((n) => <li key={n}><a href="#top">{n}</a></li>)}</ul>
          <ul className="ft_products">
            {MODELS.map((m) => (
              <li key={m.id}>
                <button type="button" className="navtile" data-reserve={m.id}>
                  <span className="navtile_head"><span className="navtile_t">{m.name}</span><span className="navtile_s">[{m.kind}]</span></span>
                  <span className="navtile_img"><img src={img(m.img)} alt={`${m.name} ${m.kind}`} loading="lazy" /></span>
                </button>
              </li>
            ))}
          </ul>
          <div className="ft_comm">
            <div className="ft_news">
              <h2 className="ft_nh">{FOOT.news[0]}<br />{FOOT.news[1]}</h2>
              <button type="button" className="btn -light -full" data-sub>{FOOT.sub}</button>
            </div>
            <div className="ft_socials" aria-hidden="true">
              {["f", "ig", "yt"].map((s) => <span key={s} className="ft_soc">{s === "f" ? "f" : s === "ig" ? "◎" : "▶"}</span>)}
            </div>
          </div>
        </div>
        <div className="ft_legal">
          <div className="ft_legal-nav">{FOOT.legal.map((l) => <a key={l} href="#top" className="ft_ll">{l}</a>)}</div>
          <div className="ft_legal-text">{FOOT.copy}<br /><span className="ft_note">{FOOT.note}</span></div>
        </div>
      </div>
      <div className="poster" data-poster>
        <div className="poster_dim" data-poster-dim />
        <div className="poster_content">
          <div className="poster_mq" data-poster-mq aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => <span key={i}>{FOOT.poster}&nbsp;</span>)}
          </div>
          <button type="button" className="btn -secondary -large poster_btn" data-reserve><span className="btn_l">Reserve now</span></button>
        </div>
      </div>
    </footer>
  );
}
