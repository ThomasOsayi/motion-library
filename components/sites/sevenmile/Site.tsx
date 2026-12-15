"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { createCart, useCart, formatPrice } from "@/lib/patterns/cart-store";
import { heroNav } from "@/lib/patterns/hero-nav";
import { ioReveal } from "@/lib/patterns/io-reveal";
import { softParallax } from "@/lib/patterns/soft-parallax";
import { frameCycle } from "@/lib/patterns/frame-cycle";
import { TICKER, NAV, SHOP_LINKS, SIZES, PRODUCTS, CATEGORIES, LOOK, JOURNAL, CLOSING, FOOTER, img, type Product } from "./content";

const cart = createCart({ maxQty: 99 });
const eur = (n: number) => formatPrice(n, "fr-FR");
const HERO = [img("hero1"), img("hero2"), img("hero3")];
type Go = (to: string) => void;

/** Text link whose 1px underline sweeps out to the right and back in from the left on hover (.65s). */
const U = ({ children, onClick, className = "" }: { children: string; onClick?: () => void; className?: string }) => (
  <a href="#" className={`sm-u ${className}`} onClick={(e) => { e.preventDefault(); onClick?.(); }}>
    <span className="sm-u__l">{children}</span>
  </a>
);

const Grain = ({ o = 0.08 }: { o?: number }) => <div className="sm-grain" aria-hidden="true" style={{ opacity: o }} />;

/* ---------- announcement bar: marquee on desktop, rotating line on phones ---------- */
function Ticker({ go }: { go: Go }) {
  const [i, setI] = useState(0);
  const hold = useRef(false);
  useEffect(() => {
    const narrow = matchMedia("(width < 64rem)"), rm = matchMedia("(prefers-reduced-motion: reduce)");
    const t = setInterval(() => { if (narrow.matches && !rm.matches && !hold.current && !document.hidden) setI((v) => (v + 1) % TICKER.length); }, 6000);
    return () => clearInterval(t);
  }, []);
  const item = (a: (typeof TICKER)[number], tab?: number) => (
    <>
      {a.message}
      {"label" in a && <>{" "}<a href="#" tabIndex={tab} className="sm-u" onClick={(e) => { e.preventDefault(); go(a.to); }}><span className="sm-u__l">{a.label}</span></a></>}
    </>
  );
  return (
    <aside className="sm-ticker" aria-label="Store announcements">
      <ul className="sm-ticker__m" onPointerEnter={(e) => { if (e.pointerType === "mouse") hold.current = true; }} onPointerLeave={() => (hold.current = false)}>
        {TICKER.map((a, k) => (
          <li key={a.id} className="sm-ticker__one" data-active={k === i} aria-hidden={k !== i}>{item(a, k === i ? undefined : -1)}</li>
        ))}
      </ul>
      <div className="sm-ticker__track">
        {[0, 1].map((n) => (
          <ul key={n} aria-hidden={n === 1 || undefined} className="sm-ticker__row">
            {TICKER.map((a) => <li key={a.id}>{item(a, n === 1 ? -1 : undefined)}</li>)}
          </ul>
        ))}
      </div>
    </aside>
  );
}

/* ---------- header + phone menu ---------- */
function Header({ go, openCart, count }: { go: Go; openCart: () => void; count: number }) {
  const [menu, setMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const lenis = () => (window as unknown as { __smLenis?: Lenis }).__smLenis;
  const close = useCallback(() => {
    setMenu(false); document.documentElement.style.overflow = ""; lenis()?.start();
    opener.current?.focus({ preventScroll: true });
  }, []);
  const open = () => {
    const h = opener.current!.closest("header")!;
    menuRef.current!.style.setProperty("--menu-top", `${Math.max(0, h.getBoundingClientRect().top)}px`);
    document.documentElement.style.overflow = "hidden"; lenis()?.stop();
    setMenu(true); setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 0);
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && menu) close(); };
    const mq = matchMedia("(min-width: 64rem)");
    const c = () => { if (mq.matches && menu) close(); };
    addEventListener("keydown", k); mq.addEventListener("change", c);
    return () => { removeEventListener("keydown", k); mq.removeEventListener("change", c); };
  }, [menu, close]);
  const nav = (to: string) => { if (menu) close(); go(to); };
  return (
    <header className="sm-nav" data-hidden="false" data-scrolled="false">
      <nav className="sm-nav__bar" aria-label="Main navigation">
        <button ref={opener} type="button" className="sm-nav__m sm-nav__m--l" aria-haspopup="dialog" aria-expanded={menu} onClick={open}>Menu</button>
        <a href="#" className="sm-logo" aria-label="Sevenmile home" onClick={(e) => { e.preventDefault(); go("top"); }}><span>SEVENMILE</span></a>
        <button type="button" className="sm-nav__m sm-nav__m--r" data-cart-trigger onClick={openCart}>Cart</button>
        <ul className="sm-nav__links">
          {NAV.map((n) => <li key={n.label}><a href="#" onClick={(e) => { e.preventDefault(); go(n.to); }}>{n.label}</a></li>)}
          <li><button type="button" data-cart-trigger onClick={openCart} aria-label={`Cart, ${count} items`}>Cart</button></li>
        </ul>
      </nav>
      <div ref={menuRef} className={`sm-menu${menu ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!menu} inert={!menu} data-lenis-prevent>
        <div className="sm-menu__in">
          <div className="sm-nav__bar sm-menu__bar">
            <button ref={closeRef} type="button" className="sm-nav__m sm-nav__m--l" onClick={close}>Close</button>
            <a href="#" className="sm-logo" onClick={(e) => { e.preventDefault(); nav("top"); }}><span>SEVENMILE</span></a>
            <button type="button" className="sm-nav__m sm-nav__m--r" onClick={() => { close(); openCart(); }}>Cart</button>
          </div>
          <nav className="sm-menu__c" aria-label="Mobile navigation">
            <div>
              <a href="#" className="sm-menu__h" onClick={(e) => { e.preventDefault(); nav("shop"); }}>Shop</a>
              <ul className="sm-menu__cats">
                {SHOP_LINKS.map((l) => <li key={l.label}><a href="#" onClick={(e) => { e.preventDefault(); nav(l.to); }}>{l.label}</a></li>)}
              </ul>
              <a href="#" className="sm-menu__h" onClick={(e) => { e.preventDefault(); nav("journal"); }}>Journal</a>
              <a href="#" className="sm-menu__h" onClick={(e) => { e.preventDefault(); nav("about"); }}>About</a>
            </div>
            <div className="sm-menu__foot">
              <ul>{FOOTER.social.map((s) => <li key={s}><a href="#" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
              <p>© Sevenmile 2026</p>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

/* ---------- hero: grainy black and white film made of stills ---------- */
function Hero() {
  const [on, setOn] = useState(0);
  const [prev, setPrev] = useState(-1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (document.hidden) return;
      setOn((v) => { setPrev(v); return (v + 1) % HERO.length; });
    }, 6500);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="sm-hero" aria-label="Sevenmile" data-nav-hero id="sm-top">
      <div className="sm-film" aria-hidden="true">
        {HERO.map((src, k) => (
          <div key={src} className={`sm-film__f${k === on ? " is-on" : ""}${k === prev ? " is-prev" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" fetchPriority={k === 0 ? "high" : "auto"} loading={k === 0 ? "eager" : "lazy"} />
          </div>
        ))}
      </div>
      <div className="sm-grain sm-grain--film" aria-hidden="true" />
    </section>
  );
}

/* ---------- product card ---------- */
function Card({ p, onAdd }: { p: Product; onAdd: (p: Product, size: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => frameCycle(ref.current!, { interval: 650 }), []);
  return (
    <article className="sm-card">
      <div className="sm-card__media" ref={ref}>
        <a href="#" className="sm-card__img" aria-label={`View ${p.name}`} onClick={(e) => e.preventDefault()}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.image} alt={p.alt} loading="lazy" width={1000} height={1500} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.frames.map((f) => <img key={f} data-frame-src={f} alt="" aria-hidden="true" className="sm-card__frame" />)}
        </a>
        <span className="sm-card__new">New</span>
        <div className="sm-card__sizes">
          <fieldset>
            <legend className="sm-sr">Add to bag: {p.name}</legend>
            <div>
              {SIZES.map((s) => (
                <button key={s} type="button" aria-label={`Add ${p.name}, size ${s}, to bag`} onClick={() => onAdd(p, s)}>{s}</button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <h3 className="sm-card__name"><a href="#" onClick={(e) => e.preventDefault()}>{p.name}</a></h3>
      <p className="sm-card__price">{eur(p.price)}</p>
    </article>
  );
}

/* ---------- cart drawer ---------- */
function Cart({ open, onClose, go }: { open: boolean; onClose: () => void; go: Go }) {
  const s = useCart(cart);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) { setMounted(true); setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 30); }
    else if (matchMedia("(prefers-reduced-motion: reduce)").matches) setMounted(false);
  }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && open) onClose(); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!mounted) return null;
  return (
    <div className="sm-cart" data-open={open} role="dialog" aria-modal="true" aria-labelledby="sm-cart-h" data-lenis-prevent onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sm-cart__scrim" aria-hidden="true" onClick={onClose} />
      <div className="sm-cart__panel" onAnimationEnd={(e) => { if (e.target === e.currentTarget && !open) setMounted(false); }}>
        <header className="sm-cart__head">
          <h2 id="sm-cart-h">Your bag <span>({s.count})</span></h2>
          <button ref={closeRef} type="button" className="sm-cart__x" aria-label="Close bag" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1" /></svg>
          </button>
        </header>
        <div className="sm-cart__body">
          {s.lines.length ? (
            <ul className="sm-cart__items">
              {s.lines.map((l) => (
                <li key={l.id} className="sm-cart__item">
                  <div className="sm-cart__thumb">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={l.image} alt="" />
                  </div>
                  <div className="sm-cart__det">
                    <div>
                      <p className="sm-cart__name">{l.name}</p>
                      <p className="sm-cart__size">Size {l.meta}</p>
                      <p className="sm-cart__price">{eur(l.price)}</p>
                    </div>
                    <div className="sm-cart__acts">
                      <div className="sm-cart__qty" role="group" aria-label={`Quantity for ${l.name}`}>
                        <button type="button" aria-label="Decrease quantity" disabled={l.qty === 1} onClick={() => cart.setQty(l.id, l.qty - 1)}>−</button>
                        <output>{l.qty}</output>
                        <button type="button" aria-label="Increase quantity" onClick={() => cart.setQty(l.id, l.qty + 1)}>+</button>
                      </div>
                      <button type="button" className="sm-cart__rm" onClick={() => cart.remove(l.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="sm-cart__empty">
              <p className="sm-cart__et">Your bag is empty.</p>
              <p>Pick something for the next mile.</p>
              <button type="button" className="sm-cart__act" onClick={() => { onClose(); go("shop"); }}><span>Explore products</span><span aria-hidden="true">↗</span></button>
            </div>
          )}
        </div>
        {s.lines.length > 0 && (
          <footer className="sm-cart__foot">
            <div className="sm-cart__sub"><span>Subtotal</span><span>{eur(s.subtotal)}</span></div>
            <button type="button" className="sm-cart__pay" onClick={() => {}}>Proceed to payment (sample store)</button>
          </footer>
        )}
      </div>
    </div>
  );
}

/* ---------- footer dropdown ---------- */
function Select({ label, options }: { label: string; options: readonly string[] }) {
  const [v, setV] = useState(0);
  const [o, setO] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!o) return;
    const d = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setO(false); };
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setO(false); };
    addEventListener("pointerdown", d); addEventListener("keydown", k);
    return () => { removeEventListener("pointerdown", d); removeEventListener("keydown", k); };
  }, [o]);
  return (
    <div className="sm-sel" ref={ref}>
      <span className="sm-sel__l">{label}</span>
      <button type="button" className="sm-sel__b" aria-haspopup="listbox" aria-expanded={o} onClick={() => setO(!o)}>
        <span>{options[v]}</span>
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={o ? "is-up" : ""}><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {o && (
        <div className="sm-sel__list" role="listbox" data-lenis-prevent>
          {options.map((op, k) => (
            <div key={op} role="option" aria-selected={k === v} tabIndex={0} onClick={() => { setV(k); setO(false); }} onKeyDown={(e) => { if (e.key === "Enter") { setV(k); setO(false); } }}>
              <span>{op}</span>
              {k === v && <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8 3 3 7-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- page ---------- */
export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const s = useCart(cart);
  const anim = useRef<Animation | null>(null);

  const openCart = useCallback(() => {
    setCartOpen(true); document.documentElement.style.overflow = "hidden";
    (window as unknown as { __smLenis?: Lenis }).__smLenis?.stop();
  }, []);
  const closeCart = useCallback(() => {
    setCartOpen(false); document.documentElement.style.overflow = "";
    (window as unknown as { __smLenis?: Lenis }).__smLenis?.start();
    root.current?.querySelector<HTMLElement>(".sm-nav__links [data-cart-trigger]")?.focus({ preventScroll: true });
  }, []);
  const add = useCallback((p: Product, size: string) => {
    cart.add({ id: `${p.id}-${size}`, name: p.name, price: p.price, image: p.image, meta: size });
    openCart();
  }, [openCart]);

  /** In-page "page transition": content leaves (.18s ease-in, -6px), the scroll jumps, content enters (.36s from 10px). */
  const go = useCallback<Go>((to) => {
    const el = page.current!, R = root.current!;
    const target = to === "top" ? 0 : (R.querySelector<HTMLElement>(`#sm-${to}`)?.getBoundingClientRect().top ?? 0) + scrollY - (to === "about" ? 0 : 70);
    const lenis = (window as unknown as { __smLenis?: Lenis }).__smLenis;
    const jump = () => { if (lenis) lenis.scrollTo(target, { immediate: true, force: true }); else scrollTo(0, target); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !el.animate) { jump(); return; }
    anim.current?.cancel();
    const cs = getComputedStyle(el);
    const out = el.animate([{ opacity: cs.opacity, transform: cs.transform === "none" ? "translateY(0)" : cs.transform }, { opacity: 0, transform: "translateY(-6px)" }], { duration: 180, easing: "ease-in", fill: "both" });
    anim.current = out;
    el.setAttribute("aria-busy", "true");
    out.onfinish = () => {
      jump();
      const inn = el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" });
      anim.current = inn;
      inn.onfinish = () => { inn.cancel(); el.removeAttribute("aria-busy"); };
      out.cancel();
    };
  }, []);

  useEffect(() => {
    const R = root.current!;
    const kills: (() => void)[] = [];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const lenis = new Lenis({ autoRaf: true, anchors: true });
      (window as unknown as { __smLenis?: Lenis }).__smLenis = lenis;
      kills.push(() => { lenis.destroy(); delete (window as unknown as { __smLenis?: Lenis }).__smLenis; });
    }
    kills.push(heroNav(R.querySelector<HTMLElement>(".sm-nav")!, R.querySelector<HTMLElement>("[data-nav-hero]")));
    R.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach((sec) =>
      kills.push(ioReveal(sec, { variant: sec.dataset.scrollReveal as "rise" | "clip", stagger: 100 })));
    R.querySelectorAll<HTMLElement>("[data-parallax]").forEach((box) =>
      kills.push(softParallax(box, box.querySelector<HTMLElement>("[data-parallax-inner]")!)));
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="sevenmile" ref={root}>
      <Ticker go={go} />
      <div className="sm-shell">
        <Header go={go} openCart={openCart} count={s.count} />
        <div className="sm-page" ref={page}>
          <main className="sm-main">
            <Hero />

            <section className="sm-arrivals" id="sm-shop" aria-labelledby="sm-new-h">
              <h2 id="sm-new-h" className="sm-h2">New Arrival</h2>
              <div className="sm-grid">
                {PRODUCTS.map((p) => <Card key={p.id} p={p} onAdd={add} />)}
              </div>
              <U className="sm-arrivals__all" onClick={() => go("categories")}>View all products</U>
            </section>

            <section className="sm-cats" id="sm-categories" aria-labelledby="sm-cat-h">
              <div className="sm-cats__head"><h2 id="sm-cat-h" className="sm-h2">Categories</h2></div>
              <div className="sm-cats__row">
                {CATEGORIES.map((c) => (
                  <a key={c.label} href="#" className="sm-tile sm-hov" data-parallax onClick={(e) => { e.preventDefault(); go("shop"); }}>
                    <div className="sm-tile__par" data-parallax-inner>
                      <div className="sm-tile__over">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.image} alt="" loading="lazy" className="sm-hov__img" />
                        <Grain />
                      </div>
                    </div>
                    <div className="sm-tile__lab"><span className="sm-u__l">{c.label}</span></div>
                  </a>
                ))}
              </div>
            </section>

            <section className="sm-look" aria-labelledby="sm-look-h" data-scroll-reveal="clip">
              <h2 id="sm-look-h" className="sm-display">{LOOK.title.map((t) => <span key={t}>{t}</span>)}</h2>
              <div className="sm-look__grid">
                <div className="sm-look__big">
                  <div className="sm-look__bigin">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LOOK.big.src} alt={LOOK.big.alt} loading="lazy" />
                    <Grain />
                    <div className="sm-cap">
                      <p>{LOOK.copy}</p>
                      <U className="sm-cap__a" onClick={() => go("shop")}>{LOOK.link}</U>
                    </div>
                  </div>
                </div>
                <div className="sm-look__a" data-reveal-item data-reveal-from="left">
                  <div className="sm-look__c" data-reveal-content>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LOOK.a.src} alt={LOOK.a.alt} loading="lazy" />
                    <Grain />
                  </div>
                </div>
                <div className="sm-look__b" data-reveal-item data-reveal-from="right">
                  <div className="sm-look__c" data-reveal-content>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={LOOK.b.src} alt={LOOK.b.alt} loading="lazy" />
                    <Grain />
                  </div>
                </div>
              </div>
            </section>

            <section className="sm-journal" id="sm-journal" aria-labelledby="sm-j-h">
              <div className="sm-journal__text">
                <h2 id="sm-j-h" className="sm-h2">{JOURNAL.title}</h2>
                <div className="sm-journal__p">{JOURNAL.paras.map((p) => <p key={p.slice(0, 12)}>{p}</p>)}</div>
                <U className="sm-journal__a" onClick={() => go("journal")}>{JOURNAL.link}</U>
              </div>
              <div className="sm-journal__cards">
                {JOURNAL.cards.map((c) => (
                  <article key={c.title}>
                    <a href="#" className="sm-story sm-hov" aria-label={c.title} onClick={(e) => e.preventDefault()}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.image} alt={c.alt} loading="lazy" className="sm-hov__img" />
                      <Grain />
                      <div className="sm-cap">
                        <p className="sm-story__k">{c.kicker}</p>
                        <h3 className="sm-story__t"><span className="sm-u__l">{c.title}</span></h3>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <section className="sm-close" id="sm-about" aria-labelledby="sm-close-h">
              <div className="sm-close__box" data-parallax>
                <div className="sm-close__par" data-parallax-inner>
                  <div className="sm-close__img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={CLOSING.image} alt="Runners filling a tree-lined city road, in black and white" loading="lazy" />
                  </div>
                </div>
                <div className="sm-close__shade" aria-hidden="true" />
                <div className="sm-close__top"><p><span>{CLOSING.place}</span><span>{CLOSING.coords}</span></p></div>
                <div className="sm-close__bot"><h2 id="sm-close-h" className="sm-display">{CLOSING.title.map((t) => <span key={t}>{t}</span>)}</h2></div>
              </div>
            </section>
          </main>

          <footer className="sm-foot">
            <Grain o={0.025} />
            <div className="sm-foot__main">
              {FOOTER.cols.map((c, k) => (
                <nav key={c.h} aria-label={`Footer ${c.h}`} className={`sm-foot__col sm-foot__col--${k}`}>
                  <h2>{c.h}</h2>
                  <ul>{c.links.map((l) => <li key={l}><a href="#" onClick={(e) => { e.preventDefault(); if (l === "Journal") go("journal"); else if (l === "About") go("about"); else if (k === 0) go("shop"); }}>{l}</a></li>)}</ul>
                </nav>
              ))}
              <div className="sm-foot__news">
                <label htmlFor="sm-email">Subscribe to our newsletter</label>
                <form className="sm-foot__form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  <input id="sm-email" type="email" required autoComplete="email" placeholder={sent ? "Thanks, you are on the (sample) list" : "Enter your email address"} />
                  <button type="submit" aria-label="Subscribe">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M1.5 8h12.5M9.5 3.5 14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.1" /></svg>
                  </button>
                </form>
                <div className="sm-foot__sels">
                  <Select label="Select language" options={FOOTER.languages} />
                  <Select label="Select country" options={FOOTER.countries} />
                </div>
              </div>
            </div>
            <div className="sm-foot__bar">
              <div className="sm-foot__legal">
                <ul>{FOOTER.social.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
                <ul>{FOOTER.legal.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul>
              </div>
              <p className="sm-foot__credit">{FOOTER.credit}</p>
              <p className="sm-foot__c">© Sevenmile 2026</p>
            </div>
          </footer>
        </div>
      </div>
      <Cart open={cartOpen} onClose={closeCart} go={go} />
    </div>
  );
}
