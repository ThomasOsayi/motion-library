import { Badge, Burst, Chev, Cursor, Mascot, Social, Turn, Wordmark } from "./art";
import { BAND, BRAND, EMAIL, FOOT_LINKS, HERO_LINKS, img, LOADER, LOCATIONS, MANIFESTO, MARQUEE, NOTE, SERVICES, SHOP, WALL } from "./content";

export function Loader() {
  return (
    <div className="ld" data-ld aria-hidden="true">
      {LOADER.map((l, i) => (
        <div key={i} className="ld_i" data-ld-i style={{ background: l.bg, color: l.fg, zIndex: i + 1 }}>
          <div>{l.t}</div>
        </div>
      ))}
    </div>
  );
}

function SmallLink({ t, href, className = "" }: { t: string; href: string; className?: string }) {
  return (
    <a className={`slink ${className}`} href={href}>
      <span>{t}</span>
      <Chev />
    </a>
  );
}

function Socials() {
  return (
    <div className="socs">
      <a href="#social" aria-label="Photos"><Social kind="cam" /></a>
      <a href="#social" aria-label="Videos"><Social kind="note" /></a>
      <a href="#social" aria-label="Community"><Social kind="at" /></a>
    </div>
  );
}

export function Hero({ clone = false }: { clone?: boolean }) {
  const Tag = clone ? "footer" : "section";
  return (
    <Tag className={`hero${clone ? " is-clone" : ""}`} data-hero={clone ? "clone" : "main"} aria-hidden={clone || undefined} id={clone ? undefined : "top"}>
      <div className="hero_in">
        <div className="hero_fake" />
        <div className="hero_mark">
          {clone ? null : <h1 className="sr">Brava Pizza, neighbourhood pizzeria</h1>}
          <Wordmark text={BRAND.word} />
          <div className="hero_mascot"><Mascot /></div>
        </div>
        <nav className="hnav" aria-label={clone ? undefined : "Quick links"}>
          {HERO_LINKS.map((l) => <SmallLink key={l.t} {...l} />)}
          <Socials />
        </nav>
      </div>
    </Tag>
  );
}

export function Dock() {
  return (
    <div className="dock" data-dock>
      <a href="#menu" className="bbtn" data-badge data-open-menu aria-label="Find my pizzeria">
        <Badge l1={BRAND.badge[0]} l2={BRAND.badge[1]} />
      </a>
    </div>
  );
}

export function Services() {
  return (
    <section className="svc" data-dock-1>
      <div className="svc_grid">
        {SERVICES.map((s) => (
          <div key={s.id} className={`svc_b svc_b-${s.id}`}>
            <a className="svc_link" href={s.menu ? "#menu" : `#${s.id}`} data-zoom={s.id} {...(s.menu ? { "data-open-menu": "" } : {})}>
              <h2>{s.t}</h2>
              <Chev className="chev-big" />
            </a>
            <div className="svc_img"><img src={img(s.img)} alt="" data-zoom-img={s.id} style={{ objectPosition: s.pos }} loading="lazy" /></div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const list = (hidden: boolean) => (
    <div className="mq_l" aria-hidden={hidden || undefined}>
      {MARQUEE.map((m, i) => (
        <div className="mq_i" key={i}>
          <span className="mq_t">{m.t}</span>
          <span className="mq_img"><img src={img(m.img)} alt="" loading="lazy" style={{ transform: `rotate(${(i % 3) * 9 - 9}deg)` }} /></span>
        </div>
      ))}
    </div>
  );
  return <div className="mq" data-mq>{list(false)}{list(true)}</div>;
}

export function Manifesto() {
  return (
    <section className="green">
      <Marquee />
      <div className="wrap">
        <div className="man">
          <h3 className="man_p">{MANIFESTO[0]}<br />{MANIFESTO[1]}</h3>
          <div className="man_star">
            <div className="slot slot-1" data-slot="1"><Burst /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Shop() {
  return (
    <section className="shop" data-dock-2>
      <div className="shop_in">
        <div className="shop_imgw">
          <h2 className="shop_h is-mob">{SHOP.titleMob}</h2>
          <img className="shop_img" src={img("shop.jpg")} alt="A pizzaiolo in a printed tee, seen from behind" loading="lazy" />
        </div>
        <div className="shop_txt">
          <div>
            <h2 className="shop_h is-desk">{SHOP.title}</h2>
            <p className="shop_p">{SHOP.text}</p>
          </div>
          <a className="btn" href="#shop">{SHOP.cta}</a>
        </div>
        <div className="slot slot-2" data-slot="2" />
      </div>
    </section>
  );
}

const CARD_POS = [
  { l: 6.6, t: 4, s: 0.6 },
  { l: 28.8, t: 31, s: 1 },
  { l: 73.4, t: 16, s: 0.8 },
  { l: 6.6, t: 80, s: 0.9 },
  { l: 51.1, t: 42, s: 1.2 },
  { l: 73.4, t: 90, s: 0.7 },
];

export function Wall() {
  const word = <>{WALL.word[0]}<br />{WALL.word[1]}<br />{WALL.word[2]}</>;
  return (
    <section className="wall" data-dock-3>
      <div className="wall_grid">
        {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`wall_col wall_col-${i}`} />)}
        <div className="wall_word is-desk" aria-hidden="true">{word}</div>
        <div className="wall_cards">
          {WALL.cards.map((c, i) => (
            <div key={c} className={`card card-${i}`} data-card={CARD_POS[i].s} style={{ ["--l" as string]: CARD_POS[i].l, ["--t" as string]: CARD_POS[i].t }}>
              <img src={img(c)} alt="" loading="lazy" />
              {i === 1 ? <div className="wall_word is-mob" aria-hidden="true">{word}</div> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Band() {
  return (
    <section className="band">
      <div className="band_in">
        <h2 className="band_h">{BAND[0]}<br />{BAND[1]}</h2>
        <div className="slot slot-3" data-slot="3" />
      </div>
    </section>
  );
}

export function FootLinks() {
  return (
    <section className="foot">
      <div className="wrap">
        <nav className="fnav" aria-label="Footer">
          {FOOT_LINKS.map((l) => <SmallLink key={l.t} {...l} className="is-lt" />)}
          <a className="slink is-lt slink-contact" href={`mailto:${EMAIL}`}>
            <span>Contact</span>
            <Chev />
            <span className="email" data-email>{EMAIL}</span>
          </a>
        </nav>
        <Marquee />
        <p className="note">{NOTE}</p>
      </div>
    </section>
  );
}

export function Menu() {
  const copies = [0, 1, 2, 3];
  return (
    <div className="menu" data-menu role="dialog" aria-modal="true" aria-label="Our pizzerias" hidden>
      <button className="menu_close" data-close-menu>Close</button>
      <div className="menu_scroll" data-menu-scroll data-lenis-prevent>
        <div className="menu_list">
          {copies.map((c) => LOCATIONS.map((loc) => (
            <div className="mcity" key={`${c}-${loc.city}`} data-mcity aria-hidden={c > 0 || undefined}>
              <button className="mcity_head" data-mcity-head tabIndex={c > 0 ? -1 : 0}>
                <span className="mcity_name" data-mcity-name>{loc.city}</span>
              </button>
              <div className="line" data-line />
              <div className="mcity_spots">
                {loc.spots.map((s) => (
                  <div className="spot" key={s.t} data-spot>
                    <div className="spot_link"><Turn /><h3 className="spot_name">{s.t}</h3></div>
                    <div className="spot_banner" data-spot-banner>
                      <img src={img(s.img)} alt="" loading="lazy" />
                      <div className="spot_ov" />
                      <div className="spot_info">
                        <p className="spot_addr">{s.addr}</p>
                        <ul className="spot_menu">
                          {s.menu.map(([d, p]) => <li key={d}><span>{d}</span><span>{p}</span></li>)}
                        </ul>
                        <p className="spot_tag">Sample menu</p>
                      </div>
                    </div>
                    <div className="line is-light" data-line />
                  </div>
                ))}
              </div>
            </div>
          )))}
        </div>
      </div>
      <div className="mcursor" data-mcursor><Cursor label="Visit" /></div>
    </div>
  );
}
