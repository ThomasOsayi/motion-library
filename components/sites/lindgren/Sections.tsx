"use client";

import { useState } from "react";
import { ABOUT, ADDITIONS, CATS, COLLECTIONS, FOOT, IMG, NAV, NEWS, PRODUCTS, QUOTE, STEPS, type Product } from "./content";
import { Burger, CatIcon, Check, Chev, Close, Cover, Dl, Down, DrawChair, DrawLamp, DrawShelf, DrawTable, Logo, Mark, Plus, Right, Search, Social } from "./ui";

const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

export function Chip({ k, small }: { k: Product["cat"]; small?: boolean }) {
  return (
    <span className={`lg-chip ${small ? "is-small" : ""}`} style={{ background: CATS[k].color }}>
      <span className="lg-chip__ic"><CatIcon k={k} /></span>{CATS[k].label}
    </span>
  );
}

/* ---------------- header + phone menu ---------------- */
export function Header({ count, onEnquiry }: { count: number; onEnquiry: () => void }) {
  return (
    <>
      <div className="lg-bar" data-bar aria-hidden="true" />
      <header className="lg-head" data-head>
        <div className="lg-head__l">
          <a href="#top" className="lg-head__logo" aria-label="Lindgren Studio, back to top"><Logo /></a>
          <span className="lg-head__sep" aria-hidden="true" />
          <button className="lg-head__search" aria-label="Search" data-search-open><Search /></button>
        </div>
        <div className="lg-head__r">
          <nav className="lg-nav" data-goo aria-label="Main">
            {NAV.map((n) => <a key={n} href={n === "Products" ? "#collections" : n === "About" ? "#about" : n === "Craft" ? "#craft" : "#news"} className="lg-pill" data-pill>{n}</a>)}
          </nav>
          <button className={`lg-enq ${count ? "is-on" : ""}`} onClick={onEnquiry} aria-label={`Enquiry list, ${count} items`}>
            <span>Enquiry</span><span className="lg-enq__n">{count}</span>
          </button>
          <button className="lg-lang" aria-label="Language: English">EN<span className="lg-lang__c"><Chev /></span></button>
          <button className="lg-mbtn" data-menu-btn aria-label="Open menu" aria-expanded="false">
            <span className="lg-mbtn__i lg-mbtn__burger"><Burger /></span>
            <span className="lg-mbtn__i lg-mbtn__x"><Close /></span>
            <span className="lg-mbtn__i"><Search /></span>
          </button>
        </div>
      </header>
      <div className="lg-menu" data-menu aria-hidden="true">
        <div className="lg-menu__panel">
          <label className="lg-menu__search"><Search /><input type="search" placeholder="Search products" aria-label="Search products" /></label>
          <ul className="lg-menu__list">
            {NAV.map((n, i) => (
              <li key={n} style={{ ["--i" as string]: i }}>
                <a href={n === "Products" ? "#collections" : n === "About" ? "#about" : n === "Craft" ? "#craft" : "#news"} data-menu-link><span>{n}</span><Right /></a>
              </li>
            ))}
          </ul>
          <div className="lg-menu__cols">
            {COLLECTIONS.map((c) => <a key={c.key} href="#collections" data-menu-link className="lg-menu__col"><span className="lg-menu__thumb" style={{ background: c.thumbBg }}><img src={IMG(`tun/${c.thumb}`)} alt="" /></span>{CATS[c.key].label}</a>)}
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------------- hero: products drifting along the central line ---------------- */
export function Hero() {
  return (
    <section className="lg-hero" id="top" data-hero>
      <canvas className="lg-hero__canvas" data-tunnel aria-hidden="true" />
      <div className="lg-hero__fallback" data-fallback aria-hidden="true">
        {PRODUCTS.slice(0, 14).map((p, i) => <img key={p.id} src={IMG(`tun/${p.img}`)} alt="" style={{ ["--i" as string]: i }} />)}
      </div>
      <h1 className="lg-hero__title" data-hero-title>
        <span className="lg-line"><span>Pieces for everyday living,</span></span> <span className="lg-line"><span>made to last.</span></span>
      </h1>
      <div className="lg-tag" data-tag aria-hidden="true"><span className="lg-tag__n" /><span className="lg-tag__p" /></div>
    </section>
  );
}

/* ---------------- collections: photos uncovered from the bottom, one shared copy area ---------------- */
export function Collections() {
  return (
    <section className="lg-cols" data-cols style={{ ["--n" as string]: COLLECTIONS.length }}>
      <div className="lg-cols__stage" data-stage>
        {COLLECTIONS.map((c, i) => (
          <div className={`lg-col ${i === 0 ? "is-active" : ""}`} key={c.key} data-col>
            <div className={`lg-col__clip ${i === 0 ? "is-base" : ""}`} data-clip={i ? "" : undefined} style={{ zIndex: i + 1 }}>
              <div className="lg-col__img"><img src={IMG(c.img)} alt="" loading={i ? "lazy" : "eager"} /></div>
            </div>
            <div className="lg-col__copy" data-copy>
              <span className="lg-col__n">{c.n}</span>
              <span className="lg-col__label">Built to stay</span>
              <div className="lg-col__main">
                <span className="lg-col__chip"><Chip k={c.key} /></span>
                <h2 className="lg-col__text" data-lines>{c.text}</h2>
                <a href="#collections" className="lg-cta lg-col__cta" data-cta>
                  <span className="lg-cta__ic"><CatIcon k={c.key} /></span><span className="lg-cta__t">{c.cta}</span>
                </a>
              </div>
              {c.catalogue && (
                <a href="#collections" className="lg-catalog" aria-label={`${c.catalogue.title}, download`}>
                  <span className="lg-catalog__t">{c.catalogue.title.split(" ")[0]}<br />Catalogue</span>
                  <span className="lg-catalog__d">Download Now <span className="lg-catalog__dl"><Dl /></span></span>
                  <span className="lg-catalog__cover"><Cover color={c.catalogue.color} k={c.key} /></span>
                </a>
              )}
            </div>
          </div>
        ))}
        <div className="lg-cols__line" aria-hidden="true"><span data-cols-fill /></div>
        <span className="lg-cols__scroll" aria-hidden="true">Scroll to Explore <Down /></span>
      </div>
    </section>
  );
}

/* ---------------- about + recent news ---------------- */
export function About() {
  return (
    <section className="lg-about" id="about">
      <div className="lg-about__l">
        <p className="lg-about__label">{ABOUT.label.map((l) => <span key={l}>{l}</span>)}</p>
        <p className="lg-about__text" data-fade>
          <span className="lg-about__img"><img src={IMG(ABOUT.img)} alt="" loading="lazy" /></span>
          {ABOUT.text}
        </p>
      </div>
      <div className="lg-about__r" id="news">
        <p className="lg-small lg-about__rl">Recent News <span className="lg-ic"><Down /></span></p>
        <div className="lg-news">
          {NEWS.map((n) => (
            <a href="#news" className="lg-news__c" key={n.title} data-fade>
              <span className="lg-news__img"><img src={IMG(n.img)} alt="" loading="lazy" /></span>
              <span className="lg-news__t">{n.title}</span>
              {n.date && <span className="lg-news__d">{n.date}</span>}
              <span className="lg-news__go"><Right /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Additions({ onOpen }: { onOpen: (p: Product) => void }) {
  return (
    <section className="lg-add">
      <p className="lg-small lg-add__l">Recent Additions <span className="lg-ic"><Down /></span></p>
      <div className="lg-add__grid">
        {ADDITIONS.map(byId).map((p, i) => (
          <button className={`lg-card ${i ? "is-alt" : ""}`} key={p.id} onClick={() => onOpen(p)} aria-label={`${p.name}, open details`}>
            <span className="lg-card__top"><Chip k={p.cat} small /><span className="lg-card__name">{p.name}</span></span>
            <span className="lg-card__img"><img src={IMG(p.img)} alt="" loading="lazy" /></span>
            <span className="lg-card__meta">
              {p.colors ? (<><span className="lg-card__ml">Colours</span><span className="lg-sw">{p.colors.slice(0, 4).map((c) => <i key={c} style={{ background: c }} />)}{p.colors.length > 4 && <em>+{p.colors.length - 4}</em>}</span></>)
                : p.sizes ? (<><span className="lg-card__ml">Sizes</span><span className="lg-sizes">{p.sizes.map((s) => <i key={s}>{s}</i>)}</span></>) : null}
            </span>
            <span className="lg-card__btn">Explore <Right /></span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function CollectionList() {
  return (
    <section className="lg-list" id="collections">
      <p className="lg-small lg-list__l">The Collections</p>
      <ul className="lg-list__ul" data-list>
        {COLLECTIONS.map((c, i) => {
          const thumb = <span className="lg-list__thumb" style={{ background: c.thumbBg }}><img src={IMG(`tun/${c.thumb}`)} alt="" loading="lazy" /></span>;
          return (
            <li key={c.key} data-fade>
              <a href="#collections" className="lg-list__a">
                {i === 3 && thumb}
                <span className="lg-list__ic"><CatIcon k={c.key} /></span>
                <span className="lg-list__name">{CATS[c.key].label}</span>
                {i !== 3 && thumb}
                <span className="lg-list__count">{c.count}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Quote() {
  return (
    <section className="lg-quote" id="craft" data-dark>
      <div className="lg-quote__l">
        <div className="lg-quote__who">
          <span className="lg-quote__pic"><img src={IMG(QUOTE.portrait)} alt="" loading="lazy" /></span>
          <span className="lg-quote__name">{QUOTE.name}<small>{QUOTE.role}</small></span>
          <div className="lg-quote__body">{QUOTE.body.map((b) => <p key={b}>{b}</p>)}</div>
        </div>
        <div className="lg-quote__bottom">
          <blockquote className="lg-quote__q" data-lines>{QUOTE.quote}</blockquote>
          <a href="#craft" className="lg-quote__link">{QUOTE.link} <Right /></a>
        </div>
      </div>
      <figure className="lg-quote__photo">
        <span className="lg-quote__img" data-par><img src={IMG(QUOTE.img)} alt="" loading="lazy" /></span>
        <figcaption>{QUOTE.caption.map((c) => <span key={c}>{c}</span>)}</figcaption>
      </figure>
    </section>
  );
}

export function Steps() {
  return (
    <section className="lg-steps">
      {STEPS.map((s) => (
        <article className="lg-step" key={s.t} data-fade>
          <span className="lg-step__img"><img src={IMG(s.img)} alt="" loading="lazy" /></span>
          <h3 className="lg-step__t">{s.t}</h3>
          <p className="lg-step__d">{s.d}</p>
        </article>
      ))}
    </section>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);
  const [ok, setOk] = useState(false);
  return (
    <section className="lg-news-l">
      <div className="lg-news-l__shade" aria-hidden="true" />
      <h2 className="lg-news-l__h" data-lines>Made to be used, built to be mended.</h2>
      <form className="lg-news-l__f" onSubmit={(e) => { e.preventDefault(); if (ok) setDone(true); }}>
        <p className="lg-news-l__p">Join the workshop letter <span>New pieces, repair days and the odd offcut sale.</span></p>
        <label className="lg-field">
          <input type="email" required placeholder="Your email *" aria-label="Your email" disabled={done} />
          <button type="submit" aria-label="Sign up" className="lg-field__go">{done ? <Check /> : <Right />}</button>
        </label>
        <label className="lg-consent">
          <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
          <span className="lg-consent__box" />
          <span>By submitting your email you agree to our <a href="#top">Privacy Policy</a>.</span>
        </label>
        <p className="lg-news-l__ok" aria-live="polite">{done ? "Thanks, you are on the list (demo form, nothing was sent)." : ""}</p>
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="lg-foot">
      <div className="lg-foot__top">
        <div className="lg-foot__mark"><Mark /></div>
        <div className="lg-foot__draw lg-foot__draw--a" aria-hidden="true"><DrawTable /></div>
        <div className="lg-foot__draw lg-foot__draw--b" aria-hidden="true"><DrawLamp /></div>
        <div className="lg-foot__info">
          <div className="lg-foot__addr">
            {FOOT.addresses.map((a) => (
              <div key={a.h}><h4>{a.h}</h4>{a.l.map((l) => <p key={l}>{l}</p>)}</div>
            ))}
          </div>
          <div className="lg-foot__rule" />
          <ul className="lg-foot__main">{FOOT.main.map((m) => <li key={m}><a href="#top">{m}</a></li>)}</ul>
          <ul className="lg-foot__legal">{FOOT.legal.map((m) => <li key={m}><a href="#top">{m}</a></li>)}</ul>
          <div className="lg-foot__draw lg-foot__draw--c" aria-hidden="true"><DrawChair /></div>
          <div className="lg-foot__draw lg-foot__draw--d" aria-hidden="true"><DrawShelf /></div>
          <div className="lg-foot__base">
            <span className="lg-foot__soc">
              <a href="#top" aria-label="LinkedIn"><Social k="in" /></a>
              <a href="#top" aria-label="Instagram"><Social k="ig" /></a>
              <a href="#top" aria-label="Pinterest"><Social k="pin" /></a>
            </span>
            <span>Sample studio, Malmö</span>
          </div>
        </div>
      </div>
      <p className="lg-foot__note">Design replica of floema.com for study. Lindgren Studio is fictional; all names, prices and copy are sample content.</p>
    </footer>
  );
}

/* ---------------- product drawer + enquiry drawer ---------------- */
export function ProductDrawer({ p, open, onClose, onAdd, inList }: { p: Product | null; open: boolean; onClose: () => void; onAdd: (p: Product, opt: string) => void; inList: boolean }) {
  const [opt, setOpt] = useState(0);
  const opts = p?.colors ?? p?.sizes ?? [];
  return (
    <aside className={`lg-drawer ${open ? "is-open" : ""}`} aria-hidden={!open} aria-label="Product details" role="dialog">
      {p && (
        <div className="lg-drawer__in" key={p.id}>
          <div className="lg-drawer__head">
            <span className="lg-drawer__h">Your Product</span>
            <button className="lg-iconbtn" onClick={onClose} aria-label="Close"><Close /></button>
          </div>
          <div className="lg-drawer__card">
            <span className="lg-drawer__chip"><Chip k={p.cat} small /></span>
            <span className="lg-drawer__img"><img src={IMG(p.img)} alt={p.name} /></span>
          </div>
          <div className="lg-drawer__row">
            <h3 className="lg-drawer__name">{p.name}</h3>
            <span className="lg-drawer__price">{p.price}</span>
          </div>
          <p className="lg-drawer__mat">{p.material}</p>
          <p className="lg-drawer__note">{p.note}</p>
          {opts.length > 0 && (
            <div className="lg-drawer__opts">
              <span className="lg-card__ml">{p.colors ? "Colours" : "Sizes"}</span>
              <div className="lg-drawer__optrow" role="radiogroup">
                {opts.map((o, i) => (
                  <button key={o} role="radio" aria-checked={i === opt} className={`lg-opt ${p.colors ? "is-sw" : ""} ${i === opt ? "is-on" : ""}`} onClick={() => setOpt(i)} aria-label={p.colors ? `Colour ${i + 1}` : `Size ${o}`}>
                    {p.colors ? <i style={{ background: o }} /> : o}
                  </button>
                ))}
              </div>
            </div>
          )}
          {opts.length === 0 && <p className="lg-drawer__note is-dim">This piece has a single finish. Add it to your enquiry list and we will reply with lead times.</p>}
          <div className="lg-drawer__foot">
            <button className={`lg-darkbtn ${inList ? "is-done" : ""}`} onClick={() => onAdd(p, String(opts[opt] ?? ""))}>
              {inList ? <><Check /> Added to Enquiry List</> : <><Plus /> Add to Enquiry List</>}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

export function EnquiryDrawer({ open, list, onClose, onRemove }: { open: boolean; list: { p: Product; opt: string }[]; onClose: () => void; onRemove: (id: string) => void }) {
  const [sent, setSent] = useState(false);
  return (
    <aside className={`lg-drawer lg-drawer--contact ${open ? "is-open" : ""}`} aria-hidden={!open} aria-label="Contact" role="dialog">
      <div className="lg-drawer__in">
        <div className="lg-drawer__head">
          <span className="lg-drawer__h">Contact</span>
          <button className="lg-iconbtn" onClick={onClose} aria-label="Close"><Close /></button>
        </div>
        <ul className="lg-enqlist">
          {list.length === 0 && <li className="lg-enqlist__empty">Your enquiry list is empty. Open a product and add it here.</li>}
          {list.map(({ p, opt }) => (
            <li key={p.id}>
              <span className="lg-enqlist__img"><img src={IMG(`tun/${p.img}`)} alt="" /></span>
              <span className="lg-enqlist__t">{p.name}<small>{CATS[p.cat].label}{opt && !opt.startsWith("#") ? ` · ${opt}` : ""}</small></span>
              {opt.startsWith("#") && <i className="lg-enqlist__sw" style={{ background: opt }} />}
              <button className="lg-enqlist__x" onClick={() => onRemove(p.id)} aria-label={`Remove ${p.name}`}><Close /></button>
            </li>
          ))}
        </ul>
        <form className="lg-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div className="lg-form__two">
            <input placeholder="First Name" aria-label="First name" required />
            <input placeholder="Last Name" aria-label="Last name" required />
          </div>
          <input type="email" placeholder="Email" aria-label="Email" required />
          <input placeholder="Country" aria-label="Country" />
          <textarea placeholder="Message" aria-label="Message" rows={4} />
          <button className="lg-darkbtn is-wide" type="submit">{sent ? "Thank you (demo, nothing was sent)" : "Send"}</button>
        </form>
      </div>
    </aside>
  );
}

