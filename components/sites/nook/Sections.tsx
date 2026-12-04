import type { ButtonHTMLAttributes } from "react";
import { FOOT, FRANCHISE, HERO, NAV, PRODUCTS, START, STEPS, SUPPORT, img } from "./content";
import {
  Badge, Bill, Bottle, Can, Chip, Chips, Coin, Cup, Donut, Headset, Icon, Leaf, Logo, MapIllo, NightScene, Phone, Post,
  Sandwich, SceneHouses, SceneRail, SceneShop, SceneSky, StoreIllo,
} from "./art";

/* button with a label that rolls up to a copy of itself on hover */
function Btn({ label, icon, kind = "white", className = "", iconFirst = false, ...rest }: { label: string; icon?: string; kind?: "white" | "ghost" | "orange"; className?: string; iconFirst?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`btn btn-${kind} ${iconFirst ? "is-ifirst" : ""} ${className}`} {...rest}>
      <span className="btn-bg" />
      {icon && iconFirst && <Icon name={icon} className={`btn-ic ic-${icon}`} />}
      <span className="btn-l"><span data-t={label}>{label}</span></span>
      {icon && !iconFirst && <Icon name={icon} className={`btn-ic ic-${icon}`} />}
    </button>
  );
}

export function Loader() {
  return (
    <div className="ld" data-ld aria-hidden="true">
      <div className="ld-c" data-ld-c><Logo className="ld-logo" /></div>
    </div>
  );
}

export function Chrome() {
  return (
    <>
      <header className="ch">
        <nav className="mn" data-menu aria-label="Main">
          <button className="mn-tg" data-menu-tg aria-expanded="false">
            <span className="mn-bars"><i /><i /></span>
            <span className="mn-dot" />
            <span className="mn-tl">Menu</span>
          </button>
          <div className="mn-list">
            <span className="mn-rail"><span className="mn-pos" data-menu-pos /></span>
            {NAV.links.map((l, i) => (
              <a key={l} href={i === 0 ? "#top" : i === 3 ? "#contact" : "#steps"} className={i === 0 ? "is-on" : ""} data-menu-a>{l}</a>
            ))}
          </div>
        </nav>
        <a href="#" className="ch-logo-m" aria-label="Nook 24 home"><Logo className="ch-logo" /></a>
        <button className="ch-search" data-hide-on-scroll><Icon name="search" /><span>{NAV.search}</span></button>
        <button className="ch-search-m" aria-label="Search"><Icon name="search" /></button>
        <div className="ch-right" data-hide-on-scroll>
          <button className="ch-sound" data-sound aria-pressed="false" aria-label="Toggle sound">
            <Icon name="speaker" />
            <svg className="snd-x" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 9l5 6 M21 9l-5 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
            <span className="snd-w"><i /><i /><i /></span>
          </button>
          <Btn label={NAV.cta} icon="mail" kind="orange" className="ch-cta" />
        </div>
      </header>
      <button className="film" data-film-open aria-label="Watch the film">
        <span className="film-t">
          <span className="film-p">{HERO.film.l1}<br />{HERO.film.l2}</span>
          <span className="film-c"><Icon name="play" />{HERO.film.cta}</span>
        </span>
        <span className="film-th"><img src={img("store.jpg")} alt="" /></span>
      </button>
      <div className="fm" data-film aria-hidden="true" role="dialog" aria-label="Film">
        <div className="fm-bg" data-film-close />
        <div className="fm-box">
          <div className="fm-img"><img src={img("store.jpg")} alt="A small self-service shop lit up at night" /></div>
          <div className="fm-bar"><span className="fm-prog" /></div>
          <p className="fm-cap">Nook 24, open all night. Sample film placeholder.</p>
        </div>
        <button className="fm-x" data-film-close aria-label="Close"><Icon name="close" /></button>
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section className="s-hero" data-hero id="top">
      <div className="scene" data-scene>
        <div className="lw" data-depth="0"><SceneSky /></div>
        <div className="lw" data-depth="0.35"><SceneHouses /></div>
        <div className="lw" data-depth="0.7"><SceneShop /></div>
        <div className="lw lw-rail" data-depth="1"><SceneRail /></div>
        <div className="leaves" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Leaf key={i} className={`leaf leaf-${i}`} />)}</div>
      </div>
      <h1 className="h-title" data-hero-title>
        {HERO.title.map((l) => <span key={l} className="hl"><span className="hl-i">{l}</span></span>)}
      </h1>
      <button className="h-down" data-down aria-label="Scroll down"><span className="btn-bg" /><Icon name="down" /></button>
    </section>
  );
}

export function Products() {
  const items = [Sandwich, Can, Chips, Bottle, Donut];
  return (
    <section className="s-prod grain" data-prod>
      <div className="tilt-wrap"><div className="p-text" data-tl>
        <div className="p-label"><Icon name="check" /><span>{PRODUCTS.label}</span></div>
        <h2 className="h-big p-title">{PRODUCTS.title}</h2>
        <p className="p-sub">{PRODUCTS.sub}</p>
      </div></div>
      <div className="p-zone" data-cupzone>
        <div className="p-sticky">
          <div className="p-cup" data-cup>
            <div className="p-items">{items.map((I, i) => <div key={i} className="p-item" data-item><I /></div>)}</div>
            <Cup className="p-cupart" />
          </div>
        </div>
      </div>
      <Chip className="p-chip" />
    </section>
  );
}

export function Franchise() {
  return (
    <section className="s-fr" data-fr>
      <span data-edge="top" className="grain-o" /><span data-edge="bottom" className="grain-o" />
      <div className="fr-in">
        <div className="fr-text tilt-wrap">
          <h2 className="h-big fr-title" aria-label={FRANCHISE.lines.join(" ")}>
            {FRANCHISE.lines.map((l, i) => <span key={l} className="fr-line" data-fl aria-hidden="true">{l}{i === 1 && <span className="fr-pin" data-pin><svg viewBox="0 0 80 96" aria-hidden="true"><path d="M40 94 C30 74 4 62 4 38 a36 36 0 0 1 72 0 C76 62 50 74 40 94Z" fill="#fff" /><circle cx="40" cy="38" r="25" fill="#ff5f00" /></svg><span className="fr-pin-n"><b data-pin-n>0</b><small>{FRANCHISE.shopsLabel}</small></span></span>}</span>)}
          </h2>
        </div>
        <div className="fr-photo" data-photo>
          <div className="fr-photo-i" data-photo-i>
            <img src={img("store.jpg")} alt="A compact self-service snack shop, lit and open" />
            <span className="fr-snd"><Icon name="speaker" /></span>
          </div>
        </div>
        <div className="fr-list" data-list>
          {FRANCHISE.items.map((it) => (
            <div className="fr-item" key={it.t} data-li>
              <Icon name={it.icon} className="fr-ic" />
              <div><p className="fr-it">{it.t}</p><p className="fr-id">{it.d}</p></div>
            </div>
          ))}
        </div>
        <div className="fr-btns" data-btns>
          <Btn label={FRANCHISE.brochure} icon="dl" kind="ghost" iconFirst />
          <Btn label={FRANCHISE.info} icon="arrow" kind="white" />
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <section className="s-steps grain" id="steps" data-steps>
      <div className="st-head tilt-wrap">
        <h2 className="h-big st-title" aria-label={STEPS.title.join(" ")}>
          {STEPS.title.map((l) => <span key={l} className="st-line" data-sl aria-hidden="true">{l}</span>)}
        </h2>
        <Bill className="st-bill" />
        <Coin className="st-coin" />
      </div>
      <div className="st-wrap" data-st-wrap>
        <div className="st-sticky">
          <div className="st-stage" data-stage>
            <div className="st-track" data-track>
              <div className="st-panel st-p1"><MapIllo className="st-map" /></div>
              <div className="st-panel st-p2">
                <div className="st-tabs">
                  <div className="tabs" data-tabs="fmt">
                    {STEPS.formats.map((f, i) => <button key={f} className={`tab ${i === 0 ? "is-on" : ""}`} data-fmt={i}><Icon name={i ? "case" : "check"} />{f}</button>)}
                  </div>
                  <div className="tabs" data-tabs="pack">
                    {STEPS.packs.map((p, i) => <button key={p.n} className={`tab ${i === 0 ? "is-on" : ""}`} data-pack={i}>{p.n}{p.tag && <em>{p.tag}</em>}</button>)}
                  </div>
                </div>
                <div className="st-store" data-fmt-art="0"><StoreIllo className="st-shop" /></div>
                <div className="st-store is-off" data-fmt-art="1"><StoreIllo className="st-shop" kiosk /></div>
                <p className="st-price"><small>{STEPS.from}</small><b data-price>{STEPS.packs[0].price}</b> {STEPS.plusTax}</p>
              </div>
              <div className="st-panel st-p3">
                <p className="st-days" data-days><b data-days-n>30</b> {STEPS.days}</p>
                <div className="st-store bld" data-build="0"><StoreIllo className="st-shop" /></div>
              </div>
            </div>
          </div>
          <ol className="st-list" data-list-steps>
            {STEPS.list.map((s, i) => (
              <li key={s.t} className={`st-li ${i === 0 ? "is-on" : ""}`} data-step={i}>
                <span className="st-n">{String(i + 1).padStart(2, "0")}</span>
                <div className="st-c"><h3>{s.t}</h3><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Start() {
  return (
    <section className="s-start grain-o" data-start>
      <div className="cups-row cups-top" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <Cup key={i} className="row-cup" />)}</div>
      <div className="sn-in tilt-wrap">
        <h2 className="h-big sn-title" aria-label={START.title.join(" ")}>{START.title.map((l) => <span key={l} className="sn-line" data-snl aria-hidden="true">{l}</span>)}</h2>
        <Btn label={START.cta} icon="arrow" kind="white" className="sn-btn" />
      </div>
      <div className="cups-row cups-bot" aria-hidden="true">{[0, 1, 2, 3, 4, 5].map((i) => <Cup key={i} className="row-cup" />)}</div>
    </section>
  );
}

export function Support() {
  return (
    <section className="s-sup" data-sup id="contact">
      <div className="sup-wrap" data-sup-wrap>
        <div className="sup-sticky">
          {SUPPORT.map((s, i) => (
            <div key={s.t} className="sup-item" data-sup-i={i}>
              <div className="sup-media">
                {i === 0 && <><Headset className="m m-a" /><Headset className="m m-b" /><Phone className="m m-phone" /></>}
                {i === 1 && <><Badge className="m m-c" /><Badge className="m m-d" tone={1} /></>}
                {i === 2 && <><Post className="m m-e" /><Post className="m m-f" kind={1} /><Post className="m m-g" /></>}
                {i === 3 && <><span className="m m-h circ"><img src={img("store.jpg")} alt="" /></span><span className="m m-i circ"><img src={img("aisle.jpg")} alt="" /></span><span className="m m-j circ"><img src={img("aisle.jpg")} alt="" /></span><span className="m m-k circ"><img src={img("store.jpg")} alt="" /></span></>}
              </div>
              <div className="sup-text">
                <p className="sup-cap">{s.cap}</p>
                <h2 className="sup-t">{s.t}</h2>
                <p className="sup-d">{s.d[0]}<br />{s.d[1]}</p>
              </div>
            </div>
          ))}
          <div className="sup-arrows">
            <button data-sup-prev aria-label="Previous"><Icon name="left" /></button>
            <button data-sup-next aria-label="Next"><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="ft" data-ft>
      <NightScene className="ft-scene" />
      <div className="ft-bar">
        <div className="ft-l">
          {FOOT.links.map((l) => <a key={l} href="#" className="ul">{l}</a>)}
          <span className="ft-ph">{FOOT.phone} <small>{FOOT.phoneNote}</small></span>
        </div>
        <ul className="ft-soc" aria-label="Social">
          {["ig", "fb", "yt", "in"].map((s) => (
            <li key={s}><a href="#" aria-label={s}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {s === "ig" && <><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="2" /></>}
                {s === "fb" && <path d="M13 20v-7h2.5l.5-3H13V8.5c0-.9.3-1.5 1.6-1.5H16V4.3C15.6 4.2 14.7 4 13.7 4 11.5 4 10 5.3 10 7.8V10H7.5v3H10v7z" fill="currentColor" />}
                {s === "yt" && <><rect x="3" y="6" width="18" height="12" rx="4" fill="currentColor" /><path d="M10 9l5 3-5 3z" fill="#ff5f00" /></>}
                {s === "in" && <path d="M6 9h3v10H6z M7.5 4.5a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4z M11 9h3v1.4c.5-.9 1.6-1.6 3-1.6 2.6 0 3 1.7 3 4V19h-3v-5.4c0-1.3-.2-2.2-1.4-2.2-1.3 0-1.6 1-1.6 2.2V19h-3z" fill="currentColor" />}
              </svg>
            </a></li>
          ))}
        </ul>
        <p className="ft-r">{FOOT.note}</p>
      </div>
    </footer>
  );
}
