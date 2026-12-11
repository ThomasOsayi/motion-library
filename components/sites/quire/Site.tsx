"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { blendHeadings } from "@/lib/patterns/blend-headings";
import { factorParallax } from "@/lib/patterns/factor-parallax";
import { shiftGallery } from "@/lib/patterns/shift-gallery";
import { sideDrawers, type SideDrawers } from "@/lib/patterns/side-drawer";
import { lazyWipe } from "@/lib/patterns/lazy-wipe";
import { dragMarquee } from "@/lib/patterns/drag-marquee";
import { createCart, useCart } from "@/lib/patterns/cart-store";
import { ANNOUNCEMENT, NAV, HERO, FEATURED, STATEMENT, TILES, FRESH_TITLE, PRODUCTS, NEWSLETTER, FOOTER, FOOTNOTE, euro } from "./content";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-19 23 66 16" aria-hidden="true" focusable="false">
      <path d="m-19 29.6h64v2.9h-64z" />
      <path d="m47 31-2-2-6-6-2 2 5.9 6-5.9 6 2 2 6-6z" />
    </svg>
  );
}
function Close() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden="true" focusable="false">
      <path d="M1.414 0 16.97 15.556l-1.414 1.415L0 1.414z" />
      <path d="M16.97 1.414 1.415 16.971 0 15.556 15.556 0z" />
    </svg>
  );
}
function Logo() {
  return <span className="q-logo-word">QUIRE</span>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const cart = useMemo(() => createCart({ maxQty: 9 }), []);
  const state = useCart(cart);
  const drawers = useRef<SideDrawers | null>(null);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const qa = <T extends HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
    const kills: (() => void)[] = [];

    // Grid width without the scrollbar (the reference keeps --grid-perfect-width = clientWidth)
    const setGw = () => el.style.setProperty("--gw", document.documentElement.clientWidth + "px");
    setGw(); addEventListener("resize", setGw);
    kills.push(() => removeEventListener("resize", setGw));

    // Fixed blend headings for the slide stack
    kills.push(blendHeadings({ slides: qa(".q-slide"), headings: qa(".q-heading"), next: q(".q-featured") }));

    // Speed-factor parallax: hero pictures follow their slide, two collage tiles drift (desktop only)
    const slide = q(".q-slide");
    kills.push(factorParallax([
      { el: q(".q-slide-img--primary"), factor: -0.2, parent: slide, mirror: true },
      { el: q(".q-slide-img--secondary"), factor: 1, parent: slide },
      ...qa("[data-par]").map((t) => ({ el: t, factor: Number(t.dataset.par), minWidth: 1024 })),
    ], { reduced }));

    // Image entrance wipes
    kills.push(lazyWipe(qa("[data-wipe]")));

    // Product gallery
    const g = shiftGallery(q(".q-gallery"), { track: ".q-gallery-track", items: ".q-gallery-item", shift: () => (document.documentElement.clientWidth / 12) * 3 });
    kills.push(g.kill);

    // Auto-scrolling product strip: 70px/s (46px/s on phones), pauses on hover, no drag (as the reference)
    if (!reduced) {
      const speed = innerWidth > 768 ? 70 : 70 / 1.5;
      kills.push(dragMarquee(q(".q-strip-track"), { speed, pauseOnHover: true, drag: false, onlyInView: true }));
    }

    // Drawers
    const d = sideDrawers({ overlay: q(".q-overlay"), panels: { menu: q(".q-drawer--menu"), cart: q(".q-drawer--cart") }, onChange: (id) => {
      el.querySelector(".q-burger")?.setAttribute("aria-expanded", String(id === "menu"));
      el.querySelector(".q-cartlink")?.setAttribute("aria-expanded", String(id === "cart"));
    } });
    drawers.current = d;
    kills.push(d.kill);

    return () => kills.forEach((k) => k());
  }, []);

  const addToCart = () => {
    cart.add({ id: FEATURED.id, name: FEATURED.title, price: FEATURED.price, image: FEATURED.cartImage }, qty);
    drawers.current?.open("cart", root.current?.querySelector<HTMLElement>(".q-cartlink"));
  };

  const count = state.count;

  return (
    <div className="quire" ref={root}>
      <a className="q-skip" href="#q-main">Skip to content</a>

      <div className="q-announce">
        <span>{ANNOUNCEMENT}</span>
        <button className="q-currency" type="button" aria-label="Currency">(EUR €)<span aria-hidden="true">▾</span></button>
      </div>

      <header className="q-header">
        <div className="q-header-in">
          <button className="q-burger" type="button" aria-label="Open menu" aria-expanded="false" onClick={(e) => drawers.current?.open("menu", e.currentTarget)}>
            <span className="q-burger-ic"><i /><i /><i /></span>
          </button>
          <a className="q-logo" href="#top" aria-label="Quire Editions home"><Logo /></a>
          <a className="q-cartlink" href="#cart" aria-label={`Cart, ${count} items`} aria-expanded="false" onClick={(e) => { e.preventDefault(); drawers.current?.open("cart", e.currentTarget); }}>
            <span className="q-cartdot"><span>{count}</span></span>
          </a>
        </div>
      </header>

      <main id="q-main">
        {/* Slide stack */}
        <section className="q-slider" aria-label="Featured release">
          <div className="q-slide" id="q-slide-0">
            <a className="q-slide-inline" href="#q-featured">
              <span className="q-slide-cap">{HERO.caption}</span>
              <h2 className="q-slide-title"><span>{HERO.title}</span></h2>
            </a>
            <div className="q-slide-img q-slide-img--primary">
              <a className="q-zoom" href="#q-featured" aria-label={HERO.title}>
                <figure data-wipe><img src={HERO.image} alt="Loud Quiet Rooms in its slipcase, standing on a clay coloured ground" /></figure>
              </a>
            </div>
            <div className="q-slide-img q-slide-img--secondary">
              <figure data-wipe><img src={HERO.detail} alt="" /></figure>
            </div>
            <a className="q-btn-fill q-slide-btn-m" href="#q-featured">{HERO.cta}</a>
          </div>
        </section>
        <div className="q-headings" aria-hidden="true">
          <div className="q-heading">
            <span className="q-heading-cap">{HERO.caption}</span>
            <span className="q-heading-title">{HERO.title}</span>
            <a className="q-heading-btn" href="#q-featured" tabIndex={-1}>{HERO.cta}</a>
          </div>
        </div>

        {/* Featured product */}
        <section className="q-featured" id="q-featured" aria-label="Featured product">
          <div className="q-featured-in">
            <div className="q-gallery" tabIndex={0} aria-roledescription="carousel" aria-label="Product images, drag or use the arrow keys">
              <div className="q-gallery-track">
                {FEATURED.images.map((src, i) => (
                  <div className={`q-gallery-item${i === 0 ? " is-active" : " is-after"}`} key={src}>
                    <figure data-wipe><img src={src} alt={i === 0 ? FEATURED.title : ""} draggable={false} /></figure>
                  </div>
                ))}
              </div>
            </div>
            <div className="q-product">
              <h3 className="q-product-title">{FEATURED.title}</h3>
              <div className="q-product-price"><span className="q-sr">Regular price</span>{euro(FEATURED.price)}</div>
              <div className="q-product-offers">
                <form className="q-atc" onSubmit={(e) => { e.preventDefault(); addToCart(); }}>
                  <input className="q-qty" type="number" min={1} max={9} value={qty} aria-label="Quantity" onChange={(e) => setQty(Math.max(1, Math.min(9, Number(e.target.value) || 1)))} />
                  <button className="q-btn-border q-atc-btn" type="submit"><span>Add to cart</span></button>
                </form>
                <a className="q-product-link" href="#q-featured">View product details</a>
              </div>
            </div>
          </div>
        </section>

        {/* Statement */}
        <section className="q-rich">
          <p>{STATEMENT}</p>
        </section>

        {/* Collage of editorial tiles */}
        <section className="q-tiles" aria-label="From the press">
          <div className="q-tiles-in">
            {TILES.map((t, i) => (
              <div className={`q-tile q-tile--${i + 1} q-tile--${t.size}`} key={t.text} data-par={i === 1 ? "-.3" : i === 2 ? ".3" : undefined}>
                <a className="q-tile-wrap" href="#q-fresh">
                  <span className="q-tile-bg" data-wipe><img src={t.image} alt="" /></span>
                  <span className="q-tile-text"><span>{t.text}</span></span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Scrolling products */}
        <section className="q-fresh" id="q-fresh">
          <h2 className="q-h">{FRESH_TITLE}</h2>
          <div className="q-strip">
            <div className="q-strip-track">
              {PRODUCTS.map((p, i) => (
                <a className="q-strip-cell" href="#q-fresh" key={i}>
                  <span className="q-strip-img"><img src={p.image} alt={`${p.name}, sample book`} loading="lazy" draggable={false} /></span>
                  <span className="q-strip-cap">{p.name} {euro(p.price).replace(",00", "")}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="q-news">
          <h2 className="q-h">{NEWSLETTER.title}</h2>
          <form className="q-news-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input className="q-news-input" type="email" required placeholder={sent ? "Thanks. This is a sample form, nothing was sent." : NEWSLETTER.placeholder} aria-label="Email address" />
            <button className="q-news-submit" type="submit" aria-label="Subscribe"><Arrow /></button>
          </form>
        </section>
      </main>

      <footer className="q-footer">
        <div className="q-footer-in">
          <div className="q-footer-text">
            <h5 className="q-footer-title">{FOOTER.brand}</h5>
            <p>{FOOTER.tagline}</p>
          </div>
          <div className="q-footer-links">
            <h5 className="q-footer-title">Links</h5>
            <ul>{FOOTER.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}</ul>
          </div>
          <div className="q-footer-loc">
            <button type="button" className="q-select">{FOOTER.country} {FOOTER.currency}<span aria-hidden="true">▾</span></button>
          </div>
          <div className="q-footer-copy">
            <span>Copyright © 2026 <a href="#top">QUIRE</a>.</span>
            <span className="q-footnote">{FOOTNOTE}</span>
          </div>
        </div>
      </footer>

      {/* Menu drawer (left) */}
      <aside className="q-drawer q-drawer--menu" aria-label="Menu" role="dialog" aria-modal="true">
        <div className="q-drawer-close">
          <button type="button" data-drawer-close><Close /><span>Close</span></button>
        </div>
        <nav className="q-menu">
          <ul>{NAV.map((n, i) => <li key={n}><a href="#top" className={i === 0 ? "is-current" : ""} data-drawer-close>{n}</a></li>)}</ul>
          <a className="q-menu-login" href="#top" data-drawer-close>Login</a>
        </nav>
      </aside>

      {/* Cart drawer (right) */}
      <aside className="q-drawer q-drawer--cart" aria-label="Cart" role="dialog" aria-modal="true">
        <div className="q-drawer-close">
          <button type="button" data-drawer-close><Close /><span>Close</span></button>
        </div>
        {state.lines.length === 0 ? (
          <p className="q-cart-empty">Your cart is currently empty.</p>
        ) : (
          <div className="q-cart">
            <span className="q-cart-cap">{count} {count === 1 ? "product" : "products"} in your cart</span>
            {state.lines.map((l) => (
              <div className="q-cart-item" key={l.id}>
                <img className="q-cart-thumb" src={l.image} alt="" />
                <div className="q-cart-info">
                  <span className="q-cart-title">{l.name}</span>
                  <span className="q-cart-price">{l.qty > 1 ? `${l.qty} × ` : ""}{euro(l.price)}</span>
                </div>
                <button className="q-cart-remove" type="button" aria-label={`Remove ${l.name}`} onClick={() => cart.remove(l.id)}><Close /></button>
              </div>
            ))}
            <label className="q-cart-note">
              <span className="q-sr">Order instructions</span>
              <textarea placeholder="Order instructions" value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
            <div className="q-cart-out">
              <p className="q-cart-total">Total: {euro(state.subtotal)}</p>
              <p className="q-cart-tax">Tax included. <u>Shipping</u> calculated at checkout. Sample shop: nothing is charged.</p>
              <div className="q-cart-btns">
                <a className="q-btn-border" href="#cart" data-drawer-close>View cart</a>
                <a className="q-btn-solid" href="#cart" data-drawer-close>Check out</a>
              </div>
            </div>
          </div>
        )}
      </aside>
      <div className="q-overlay" />
    </div>
  );
}
