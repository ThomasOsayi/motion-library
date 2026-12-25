"use client";

import { useEffect, useRef, useState } from "react";
import { heroHeaderState } from "@/lib/patterns/hero-header-state";
import { announcementRotator } from "@/lib/patterns/announcement-rotator";
import { InkRiseTile, inkRiseTileCss } from "@/lib/patterns/ink-rise-tile";
import { arrowRail } from "@/lib/patterns/arrow-rail";
import { wordmarkRise } from "@/lib/patterns/wordmark-rise";
import { createCart, useCart } from "@/lib/patterns/cart-store";
import { ANNOUNCE, NAV, HERO, SPOT, TEASERS, ROWS, TILES, FOOT, eur, type Product } from "./content";

const cart = createCart({ maxQty: 9 });
type Modal = "cart" | "search" | "menu" | null;

function Logo({ className = "nc-logo" }: { className?: string }) {
  return <span className={className} aria-label="Nocte">NOCTE</span>;
}
function Close() {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>;
}
function Burger() {
  return <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>;
}
function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
      <path d="M3 14h21M16 6l8 8-8 8" stroke="currentColor" strokeWidth="2.2" fill="none" />
    </svg>
  );
}
function Play({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" />
      {on ? <path d="M12 9v14M20 9v14" stroke="currentColor" strokeWidth="2.4" /> : <path d="M11 8.5l12 7.5-12 7.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />}
    </svg>
  );
}
function Chev({ open }: { open: boolean }) {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform .28s ease" }}><path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>;
}

function Card({ p }: { p: Product }) {
  return (
    <li className="nc-card">
      <a href="#top" className="nc-card-media" aria-label={p.name}>
        <img src={p.img} alt="" loading="lazy" />
        {p.alt && <img className="nc-card-hover" src={p.alt} alt="" loading="lazy" />}
        {p.badge && <span className="nc-badge">{p.badge}</span>}
      </a>
      <div className="nc-card-info">
        {p.type && <div className="nc-card-type">{p.type}</div>}
        <a href="#top" className="nc-card-title">{p.name}</a>
        <div className="nc-price">{eur(p.price)}</div>
        {p.variant && <p className="nc-variant">{p.variant}</p>}
      </div>
    </li>
  );
}

function Row({ title, rail, items }: { title: string; rail?: boolean; items: Product[] }) {
  const track = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!track.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return arrowRail(track.current, { prev: prev.current, next: next.current, card: ".nc-card", reduced });
  }, []);
  return (
    <section className="nc-row">
      <div className="nc-row-head">
        <h2 className="nc-h-xl">{title}</h2>
        <div className="nc-row-act">
          <a className="nc-ul" href="#top">view all</a>
          {rail && (
            <span className="nc-row-nav">
              <button ref={prev} type="button" aria-label="Previous"><Arrow dir={-1} /></button>
              <button ref={next} type="button" aria-label="Next"><Arrow dir={1} /></button>
            </span>
          )}
        </div>
      </div>
      <div className="nc-rail" ref={track}>
        <ul className="nc-list">{items.map((p) => <Card key={p.id} p={p} />)}</ul>
      </div>
    </section>
  );
}

function Teaser({ t }: { t: (typeof TEASERS)[number] }) {
  const [playing, setPlaying] = useState(true);
  return (
    <div className={`nc-teaser${playing ? " is-playing" : ""}`} style={{ color: t.ink }}>
      <img className="nc-teaser-img" src={t.img} alt="" loading="lazy" />
      <a href="#top" className="nc-teaser-link" aria-label={t.title} />
      <div className="nc-teaser-c">
        <h2 className="nc-h-xl">{t.title}</h2>
        <span className="nc-ul">{t.cta}</span>
      </div>
      <button className="nc-teaser-play" type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((v) => !v)}>
        <Play on={playing} />
      </button>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const [barOn, setBarOn] = useState(true);
  const [msg, setMsg] = useState(0);
  const [modal, setModal] = useState<Modal>(null);
  const [closing, setClosing] = useState(false);
  const [acc, setAcc] = useState(-1);
  const modalRef = useRef<Modal>(null);
  const state = useCart(cart);

  modalRef.current = modal;

  const open = (m: Modal) => { setClosing(false); setModal(m); };
  const close = () => {
    if (!modalRef.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setModal(null); return; }
    setClosing(true);
    setTimeout(() => { setModal(null); setClosing(false); }, 280);
  };

  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    if (header.current) kills.push(heroHeaderState(header.current, { opaqueAfter: () => innerHeight, isLocked: () => !!modalRef.current }));
    if (mark.current) kills.push(wordmarkRise(mark.current, { rise: false, fit: 0.995 }));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    addEventListener("keydown", onKey);
    kills.push(() => removeEventListener("keydown", onKey));
    kills.push(cart.onAdd(() => open("cart")));
    if (reduced) root.current?.classList.add("is-reduced");
    return () => kills.forEach((k) => k());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!barOn || !bar.current) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return announcementRotator(bar.current, { interval: 5000, reduced, onChange: setMsg });
  }, [barOn]);

  useEffect(() => {
    document.documentElement.style.overflow = modal ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [modal]);

  const ds = (m: Modal) => (modal === m ? (closing ? "hide" : "show") : undefined);

  return (
    <div className="nocte" ref={root} id="top">
      <style>{inkRiseTileCss(".nocte .nc-tiles")}</style>

      {barOn && (
        <div className="nc-bar" ref={bar} role="region" aria-label="Announcements">
          <span className="nc-bar-marks" aria-hidden="true">
            {ANNOUNCE.map((_, i) => <i key={i} className={i === msg ? "is-on" : undefined} />)}
          </span>
          <div className="nc-bar-msgs">{ANNOUNCE.map((m) => <p key={m} data-msg>{m}</p>)}</div>
          <button className="nc-bar-x" type="button" aria-label="Close announcement" onClick={() => setBarOn(false)}><Close /></button>
        </div>
      )}

      <header className={`nc-header${modal === "menu" ? " is-menu" : ""}`} ref={header}>
        <nav className="nc-nav" aria-label="Main">
          {NAV.map((n) => <a key={n} href="#top" className="nc-nav-link">{n}</a>)}
        </nav>
        <a href="#top" className="nc-logo-link"><Logo /></a>
        <div className="nc-actions">
          <button type="button" className="nc-act" onClick={() => open("search")}>search</button>
          <a href="#top" className="nc-act nc-act-acc">account</a>
          <button type="button" className="nc-act" onClick={() => open("cart")}>cart ({state.count})</button>
          <button type="button" className="nc-burger" aria-label="Menu" onClick={() => (modal === "menu" ? close() : open("menu"))}>
            {modal === "menu" ? <Close /> : <Burger />}
          </button>
        </div>
      </header>

      <main>
        <section className="nc-hero">
          <div className="nc-hero-media"><img src={HERO.img} alt="" /></div>
          <div className="nc-hero-c">
            <a href="#top" className="nc-hero-title">{HERO.title}</a>
            <a href="#top" className="nc-ul nc-hero-cta">{HERO.cta}</a>
          </div>
        </section>

        <section className="nc-manifesto">
          <p>
            made <em>with</em> a firm <strong>conviction</strong> that you should never keep yourself small, and neither should
            anything you <a href="#top">wear on your skin</a>.
          </p>
        </section>

        <section className="nc-spot">
          <div className="nc-spot-media"><img src={SPOT.img} alt="" loading="lazy" /></div>
          <div className="nc-spot-info">
            <div className="nc-spot-in">
              <div className="nc-card-type">{SPOT.type}</div>
              <h3 className="nc-h-xl">{SPOT.name}</h3>
              <div className="nc-price">{eur(SPOT.price)}</div>
              <p className="nc-variant">{SPOT.variant}</p>
              <div className="nc-spot-body">{SPOT.body.map((b) => <p key={b}>{b}</p>)}</div>
              <div className="nc-spot-btns">
                <button type="button" className="nc-btn" onClick={() => cart.add({ id: SPOT.id, name: SPOT.name, price: SPOT.price, image: SPOT.img, meta: SPOT.variant })}>add to cart</button>
                <a className="nc-ul" href="#top">read more</a>
              </div>
            </div>
          </div>
        </section>

        <section className="nc-teasers">{TEASERS.map((t) => <Teaser key={t.title} t={t} />)}</section>

        {ROWS.map((r) => <Row key={r.title} {...r} />)}

        <section className="nc-tiles">
          {TILES.map((t) => <InkRiseTile key={t.title} img={t.img} title={t.title} text={t.text} href="#top" />)}
        </section>
      </main>

      <footer className="nc-foot">
        <div className="nc-foot-mark"><span ref={mark}>{FOOT.mark}</span></div>
        <div className="nc-foot-grid">
          <form className="nc-news" onSubmit={(e) => e.preventDefault()}>
            <label className="nc-news-l">sign up for our newsletter <input type="checkbox" aria-label="I agree to receive the newsletter" /></label>
            <div className="nc-news-row">
              <input type="email" placeholder="email@example.com" aria-label="Email" />
              <button type="submit">subscribe</button>
            </div>
          </form>
          <div className="nc-foot-about">
            <p>{FOOT.about}</p>
            <div className="nc-social" aria-label="Social (sample)">
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="12" cy="4" r=".9" fill="currentColor" /></svg>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><rect x="1" y="3" width="14" height="10" rx="3" fill="currentColor" /><path d="M6.5 5.8v4.4L10.3 8z" fill="#000" /></svg>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M9 1.5v9a2.6 2.6 0 1 1-2.2-2.6M9 1.5c.3 2 1.6 3.2 3.6 3.4" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </div>
          </div>
          {FOOT.cols.map((c, i) => (
            <div key={c.title} className={`nc-foot-col${acc === i ? " is-open" : ""}`}>
              <button type="button" className="nc-foot-t" onClick={() => setAcc(acc === i ? -1 : i)} aria-expanded={acc === i}>
                <span>{c.title}</span><Chev open={acc === i} />
              </button>
              <ul>{c.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="nc-foot-loc"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.2" /><path d="M1.5 8h13M8 1.4c-3.2 3.6-3.2 9.6 0 13.2M8 1.4c3.2 3.6 3.2 9.6 0 13.2" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg><a href="#top">se / eur</a></div>
        <div className="nc-legal">
          <span>© Nocte Parfums 2026 (fictional)</span>
          {FOOT.legal.map((l) => <a key={l} href="#top">{l}</a>)}
        </div>
        <p className="nc-replica">
          Design replica for the Motion Library, after the layout and interactions of omrbeauty.com. Nocte is a fictional brand: every product,
          price and line of copy is a sample, nothing can be bought, and photos are from Unsplash.
        </p>
      </footer>

      {modal && (
        <div className="nc-modal-root" data-modal={modal}>
          <div className="nc-backdrop" data-transition={closing ? "hide" : "show"} onClick={close} />
          {modal === "cart" && (
            <aside className="nc-drawer" data-transition={ds("cart")} role="dialog" aria-modal="true" aria-label="Cart">
              <div className="nc-modal-head"><h2 className="nc-modal-t">Cart ({state.count})</h2><button type="button" aria-label="Close" onClick={close}><Close /></button></div>
              {state.lines.length === 0 ? (
                <div className="nc-empty">
                  <h3>Your cart is empty</h3>
                  <p>Add something to your bag.</p>
                  <button type="button" className="nc-btn" onClick={close}>continue shopping</button>
                </div>
              ) : (
                <>
                  <ul className="nc-lines">
                    {state.lines.map((l) => (
                      <li key={l.id}>
                        {l.image && <img src={l.image} alt="" />}
                        <div>
                          <div className="nc-card-title">{l.name}</div>
                          <p className="nc-variant">{l.meta}</p>
                          <div className="nc-qty">
                            <button type="button" aria-label="Less" onClick={() => cart.setQty(l.id, l.qty - 1)}>-</button>
                            <span>{l.qty}</span>
                            <button type="button" aria-label="More" onClick={() => cart.setQty(l.id, l.qty + 1)}>+</button>
                          </div>
                        </div>
                        <div className="nc-price">{eur(l.price * l.qty)}</div>
                      </li>
                    ))}
                  </ul>
                  <div className="nc-total">
                    <div><span>subtotal</span><span>{eur(state.subtotal)}</span></div>
                    <button type="button" className="nc-btn nc-btn-full" onClick={close}>checkout (sample)</button>
                  </div>
                </>
              )}
            </aside>
          )}
          {modal === "search" && (
            <div className="nc-search" data-transition={ds("search")} role="dialog" aria-modal="true" aria-label="Search">
              <div className="nc-search-row">
                <input autoFocus className="nc-search-in" placeholder="Search" aria-label="Search" />
                <button type="button" aria-label="Close" onClick={close}><Close /></button>
              </div>
              <p className="nc-search-hint">search for products, categories, information, inspiration and more</p>
            </div>
          )}
          {modal === "menu" && (
            <div className="nc-menu" data-transition={ds("menu")} role="dialog" aria-modal="true" aria-label="Menu">
              <div className="nc-menu-head"><Logo /><button type="button" aria-label="Close" onClick={close}><Close /></button></div>
              <nav>{NAV.map((n) => <a key={n} href="#top" className="nc-menu-link" onClick={close}>{n}</a>)}</nav>
              <a href="#top" className="nc-ul nc-menu-acc">account</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
