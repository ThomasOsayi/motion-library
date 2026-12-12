"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { hoverSubnav, type HoverSubnav } from "@/lib/patterns/hover-subnav";
import { quickCard } from "@/lib/patterns/quick-card";
import { sideDrawers, type SideDrawers } from "@/lib/patterns/side-drawer";
import { createCart, useCart } from "@/lib/patterns/cart-store";
import {
  ANNOUNCEMENT, NAV_LEFT, HERO, PRODUCTS, BANNER, COLLECTIONS, PROMISES, SUBNAV, SEARCH, SUGGESTION, FOOTER, FOOTNOTE, gbp,
} from "./content";

const Ic = {
  close: (s = 10) => (
    <svg width={s} height={s} viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
  ),
  burger: () => (
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 5h16M2 10h16M2 15h16" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
  ),
  x: () => (
    <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
  ),
  search: () => (
    <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.6" fill="none" /><path d="M13 13l5 5" stroke="currentColor" strokeWidth="1.6" /></svg>
  ),
  user: () => (
    <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="6.5" r="4" stroke="currentColor" strokeWidth="1.6" fill="none" /><path d="M2.5 18.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6" stroke="currentColor" strokeWidth="1.6" fill="none" /></svg>
  ),
  arrow: (dir: "r" | "l" = "r") => (
    <svg viewBox="0 0 18 14" width="18" height="14" aria-hidden="true" style={dir === "l" ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M0 7h16M10 1l6 6-6 6" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </svg>
  ),
  chev: () => (
    <svg viewBox="0 0 11.2 6.8" aria-hidden="true"><path d="M5.6 6.8 0 1.2 1.2 0l4.4 4.4L10 0l1.2 1.2z" /></svg>
  ),
};

function Logo() {
  return <span className="ag-logo-word">Holloway</span>;
}

/** Mouse drag with momentum for a native horizontal scroller (touch keeps native scrolling). */
function dragRail(el: HTMLElement, reduced: boolean) {
  let down = false, moved = false, x0 = 0, s0 = 0, lastX = 0, lastT = 0, v = 0, raf = 0;
  const pd = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if ((e.target as HTMLElement).closest(".ag-panel, [data-qc]")) return;
    cancelAnimationFrame(raf);
    down = true; moved = false; x0 = lastX = e.clientX; s0 = el.scrollLeft; lastT = performance.now(); v = 0;
  };
  const pm = (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - x0;
    if (!moved && Math.abs(dx) > 4) { moved = true; el.classList.add("is-dragging"); }
    if (!moved) return;
    el.scrollLeft = s0 - dx;
    const t = performance.now();
    v = (e.clientX - lastX) / Math.max(1, t - lastT);
    lastX = e.clientX; lastT = t;
  };
  const pu = () => {
    if (!down) return;
    down = false;
    el.classList.remove("is-dragging");
    if (!moved || reduced) return;
    let vel = v * 16;
    const step = () => {
      vel *= 0.94;
      el.scrollLeft -= vel;
      if (Math.abs(vel) > 0.4) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const click = (e: Event) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
  el.addEventListener("pointerdown", pd);
  addEventListener("pointermove", pm);
  addEventListener("pointerup", pu);
  el.addEventListener("click", click, true);
  return () => {
    cancelAnimationFrame(raf);
    el.removeEventListener("pointerdown", pd);
    removeEventListener("pointermove", pm);
    removeEventListener("pointerup", pu);
    el.removeEventListener("click", click, true);
  };
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const cart = useMemo(() => createCart({ maxQty: 9 }), []);
  const state = useCart(cart);
  const drawers = useRef<SideDrawers | null>(null);
  const nav = useRef<HoverSubnav | null>(null);
  const [annOpen, setAnnOpen] = useState(true);
  const [mOpen, setMOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    const qa = <T extends HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
    el.classList.add("is-init");

    // Header: transparent over the hero until the page has scrolled 55% of the viewport (plain scroll listener)
    const onScroll = () => el.classList.toggle("is-scrolled", scrollY > innerHeight * 0.55);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    kills.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    // Hover subnavs (jewellery, about, search) with a 200ms hover intent
    const panels: Record<string, HTMLElement> = {};
    qa<HTMLElement>("[data-subnav-panel]").forEach((p) => { panels[p.dataset.subnavPanel!] = p; });
    const n = hoverSubnav({
      triggers: qa("[data-subnav]"),
      leaves: qa("[data-subnav-leave]"),
      panels,
      delay: 200,
      onChange: setSub,
    });
    nav.current = n;
    kills.push(n.kill);

    // Product cards: snap slider with hover arrows and quick panel
    qa(".ag-card-media").forEach((m) => kills.push(quickCard(m, { reduced })));
    qa(".ag-rail").forEach((r) => kills.push(dragRail(r, reduced)));

    // Cart drawer
    const d = sideDrawers({ overlay: el.querySelector<HTMLElement>(".ag-overlay")!, panels: { cart: el.querySelector<HTMLElement>(".ag-cart")! } });
    drawers.current = d;
    kills.push(d.kill);

    // Picture fade-in on load (.25s)
    qa<HTMLImageElement>("img[data-fade]").forEach((img) => {
      const done = () => img.classList.add("is-loaded");
      if (img.complete && img.naturalWidth) done(); else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", done, { once: true }); }
    });

    return () => kills.forEach((k) => k());
  }, []);

  // Announcement height feeds every fixed offset
  useEffect(() => {
    root.current?.style.setProperty("--ab-h", annOpen ? "var(--ab-size)" : "0px");
  }, [annOpen]);

  // Phone menu: lock the page, close any subnav when it closes
  useEffect(() => {
    document.body.style.overflow = mOpen ? "hidden" : "";
    if (!mOpen) nav.current?.close();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && mOpen && !nav.current?.current()) setMOpen(false); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [mOpen]);

  const openCart = (from?: HTMLElement | null) => {
    nav.current?.close();
    setMOpen(false);
    drawers.current?.open("cart", from ?? root.current?.querySelector<HTMLElement>(".ag-bag"));
  };
  const addSample = (id: string, name: string, price: number, image: string, meta: string) => {
    cart.add({ id: `${id}-${meta}`, name, price, image, meta }, 1);
    openCart();
  };

  const subLabel = sub === "jewellery" ? "Jewellery" : sub === "about" ? "About" : sub === "search" ? "Search" : "";
  const freeFrom = 120;
  const left = Math.max(0, freeFrom - state.subtotal);

  return (
    <div className={`argent${annOpen ? " has-ann" : ""}${mOpen ? " is-mnav" : ""}`} ref={root}>
      <a className="ag-skip" href="#ag-main">Skip to content</a>

      {annOpen && (
        <div className="ag-ann" role="region" aria-label="Announcement">
          <span>
            <span className="ag-ann-line">{ANNOUNCEMENT[0]}</span>
            <span className="ag-ann-dot" aria-hidden="true">·</span>
            <span className="ag-ann-line">{ANNOUNCEMENT[1]}</span>
          </span>
          <button type="button" className="ag-ann-x" aria-label="Close announcement" onClick={() => setAnnOpen(false)}>{Ic.close()}</button>
        </div>
      )}

      <header className="ag-nav">
        <div className="ag-nav-l">
          <button type="button" className="ag-icon ag-m" aria-label={mOpen ? "Close menu" : "Menu"} aria-expanded={mOpen} onClick={() => setMOpen((v) => !v)}>
            {mOpen ? Ic.x() : Ic.burger()}
          </button>
          <button type="button" className="ag-icon ag-m" data-subnav="search" aria-label="Search">
            {sub === "search" ? Ic.x() : Ic.search()}
          </button>
          <div className="ag-logo-wrap">
            <a href="#top" className="ag-logo" aria-label="Holloway home" data-subnav-leave><Logo /></a>
          </div>
          <nav className="ag-menu ag-d" aria-label="Main">
            <ul>
              {NAV_LEFT.map((l) => (
                <li key={l.label}>
                  {l.subnav
                    ? <button type="button" className="ag-link ag-nav-link" data-subnav={l.subnav} aria-haspopup="true">{l.label}</button>
                    : <a href="#ag-main" className="ag-link ag-nav-link" data-subnav-leave>{l.label}</a>}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="ag-nav-r">
          <button type="button" className="ag-link ag-nav-link ag-d" data-subnav="search" aria-haspopup="true">Search</button>
          <button type="button" className="ag-link ag-nav-link ag-loc ag-d" data-subnav-leave>EN<span className="ag-sep" aria-hidden="true" />GBP</button>
          <a href="#ag-main" className="ag-link ag-nav-link ag-d" data-subnav-leave>Account</a>
          <a href="#ag-main" className="ag-icon ag-m" aria-label="Account">{Ic.user()}</a>
          <button type="button" className="ag-link ag-nav-link ag-bag" data-subnav-leave onClick={(e) => openCart(e.currentTarget)} aria-label={`Bag, ${state.count} items`}>
            <span className="ag-d-inline">Bag </span>[{state.count}]
          </button>
        </div>
        <button type="button" className="ag-prev" onClick={() => nav.current?.close()} tabIndex={sub && sub !== "search" ? 0 : -1}>
          {Ic.arrow("l")}<span>{subLabel}</span>
        </button>
      </header>

      {/* Phone menu sheet */}
      <nav className="ag-mnav" aria-label="Menu" inert={!mOpen}>
        <div className="ag-mnav-scroll">
          <ul>
            <li><button type="button" className="ag-mrow" data-subnav="jewellery"><span>Jewellery</span>{Ic.arrow()}</button></li>
            <li><a className="ag-mrow" href="#ag-main" onClick={() => setMOpen(false)}>Personalise</a></li>
            <li><a className="ag-mrow" href="#ag-main" onClick={() => setMOpen(false)}>Gift guide</a></li>
          </ul>
          <div className="ag-mnav-foot">
            <ul>
              <li><button type="button" className="ag-mrow2" data-subnav="search"><span>Search</span></button></li>
              <li><button type="button" className="ag-mrow2" data-subnav="about"><span>About</span>{Ic.arrow()}</button></li>
              <li><button type="button" className="ag-mrow2" data-subnav="about"><span>Support</span>{Ic.arrow()}</button></li>
              <li><a className="ag-mrow2" href="#ag-main">Account</a></li>
            </ul>
            <div className="ag-mnav-end">
              <ul>
                <li><a className="ag-mrow2" href="#ag-main">Instagram</a></li>
                <li><a className="ag-mrow2" href="#ag-main">Contact</a></li>
              </ul>
              <span className="ag-loc ag-cta">EN<span className="ag-sep" aria-hidden="true" />GBP</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Subnav panels */}
      {(Object.keys(SUBNAV) as (keyof typeof SUBNAV)[]).map((id) => {
        const s = SUBNAV[id];
        return (
          <div className="ag-sub" data-subnav-panel={id} key={id} role="dialog" aria-label={id === "jewellery" ? "Jewellery" : "About"}>
            <div className="ag-sub-bg" data-subnav-bg />
            <div className="ag-sub-inner" data-subnav-inner>
              <div className="ag-sub-side">
                <img data-subnav-image data-src={s.image} src={s.image} alt="" />
              </div>
              <div className="ag-sub-menu">
                {s.groups.map((g) => (
                  <div className="ag-sub-group" key={g.label}>
                    <p className="ag-cta ag-sub-label"><span>{g.label}</span></p>
                    <ul>
                      {g.items.map(([label, img]) => (
                        <li key={label}><span className="ag-sub-item" data-image={img}><a className="ag-link" href="#ag-main" data-subnav-close onClick={() => setMOpen(false)}>{label}</a></span></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}

      {/* Search bar */}
      <div className="ag-search" data-subnav-panel="search" role="dialog" aria-label="Search">
        <div className="ag-search-bg" data-subnav-bg data-close="enter" />
        <div className="ag-search-box" data-subnav-inner>
          <form className="ag-search-form" onSubmit={(e) => e.preventDefault()}>
            <input className="ag-search-input" type="search" placeholder="Search here" aria-label="Search the sample shop" />
            <button type="submit" className="ag-search-go" aria-label="Search">{Ic.arrow()}</button>
          </form>
          <div className="ag-search-links">
            <p className="ag-cta">Selection</p>
            {SEARCH.cols.map((c, i) => (
              <ul key={i}>{c.map((l) => <li key={l}><a className="ag-link" href="#ag-main" data-subnav-close>{l}</a></li>)}</ul>
            ))}
            <div className="ag-search-tiles">
              {SEARCH.tiles.map(([label, img]) => (
                <a href="#ag-main" key={label} className="ag-search-tile" data-subnav-close>
                  <span className="ag-search-tile-img"><img src={img} alt="" /></span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <main id="ag-main">
        <h1 className="ag-sr">Holloway, sample men&apos;s jewellery in sterling silver and gold vermeil</h1>

        {/* Hero: two photos, giant condensed headline sitting on the bottom edge */}
        <section className="ag-hero" id="top">
          <a href="#ag-new" className="ag-hero-link" aria-label={HERO.title}>
            <div className="ag-hero-media">
              <div className="ag-hero-half">
                <img src={HERO.left.src} alt={HERO.left.alt} data-fade fetchPriority="high" />
                <div className="ag-poster ag-poster--half"><h2>{HERO.title}</h2></div>
              </div>
              <div className="ag-hero-half ag-d-block">
                <img src={HERO.right.src} alt={HERO.right.alt} data-fade fetchPriority="high" />
              </div>
            </div>
            <div className="ag-poster ag-poster--full"><h2>{HERO.title}</h2></div>
          </a>
        </section>

        {/* New in: drag rail of product cards */}
        <section className="ag-line" id="ag-new">
          <header className="ag-head ag-head--line">
            <h2 className="ag-h">New in</h2>
            <a className="ag-link ag-cta" href="#ag-new">See all</a>
          </header>
          <div className="ag-rail" tabIndex={0} aria-label="New in, sample products">
            <ul className="ag-rail-in">
              {PRODUCTS.map((p) => (
                <li className="ag-card" key={p.id}>
                  <div className="ag-card-media">
                    <div className="qc-track">
                      {p.images.map((src, i) => (
                        <a href="#ag-new" className="qc-slide" key={src} tabIndex={i ? -1 : 0} aria-hidden={i ? true : undefined} aria-label={i ? undefined : `${p.name}, ${p.material}`}>
                          <img src={src} alt={i ? "" : `${p.name} (sample product)`} loading="lazy" draggable={false} data-fade />
                        </a>
                      ))}
                    </div>
                    <button type="button" className="ag-arrow -prev" data-qc="prev" aria-label="Previous picture" tabIndex={-1}>{Ic.chev()}</button>
                    <button type="button" className="ag-arrow -next" data-qc="next" aria-label="Next picture" tabIndex={-1}>{Ic.chev()}</button>
                    <div className="qc-dots" aria-hidden="true">{p.images.map((s) => <i className="qc-dot" key={s} />)}</div>
                    <div className="ag-panel">
                      <div className="ag-panel-mats">
                        <span className="ag-panel-label">Available in</span>
                        <span className="ag-swatches">
                          {p.mats.map((m, i) => <span key={m.label} className={`ag-swatch${i === 0 ? " is-current" : ""}`} style={{ backgroundImage: m.tone }} title={m.label} />)}
                        </span>
                        <span className="ag-panel-price">{gbp(p.price)}</span>
                      </div>
                      <div className="ag-panel-sizes">
                        {p.sizes.map((s) => (
                          <button type="button" key={s} className="ag-size" onClick={() => addSample(p.id, p.name, p.price, p.images[0], `${p.material} / ${s}`)} aria-label={`Add ${p.name}, size ${s}, to bag`}>{s}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <a href="#ag-new" className="ag-card-info" tabIndex={-1}>
                    <div>
                      <h3>{p.name}</h3>
                      <p className="ag-card-sub">{p.material}</p>
                    </div>
                    <p className="ag-card-price">{gbp(p.price)}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Collection banner */}
        <section>
          <a className="ag-cover" href="#ag-collections">
            <img src={BANNER.image} alt="" loading="lazy" data-fade />
            <div className="ag-poster ag-poster--cover"><h2>{BANNER.title}</h2></div>
          </a>
        </section>

        {/* Collections band */}
        <section className="ag-band" id="ag-collections">
          <div className="ag-head ag-head--band">
            <h2 className="ag-h">Our collections</h2>
            <a className="ag-link ag-cta" href="#ag-collections">See all</a>
          </div>
          <div className="ag-band-scroll">
            <div className="ag-band-grid">
              {COLLECTIONS.map((c) => (
                <a href="#ag-collections" className="ag-tile" key={c.name}>
                  <div className="ag-tile-media"><img src={c.image} alt={c.name} loading="lazy" data-fade draggable={false} /></div>
                  <span className="ag-tile-cap"><span className="ag-tile-name">{c.name}<sup className="ag-cta" aria-label={`${c.count} sample pieces`}>[{c.count}]</sup></span></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Promises */}
        <div className="ag-promise">
          <div className="ag-promise-grid">
            {PROMISES.map((p) => (
              <div className="ag-promise-item" key={p.title}>
                <p className="ag-promise-t">
                  {p.link ? <a href="#ag-main"><span className="ag-d-inline">{p.title}</span><span className="ag-m-inline">{p.titleM}</span></a>
                    : <><span className="ag-d-inline">{p.title}</span><span className="ag-m-inline">{p.titleM}</span></>}
                </p>
                <p className="ag-promise-s"><span className="ag-d-inline">{p.sub}</span><span className="ag-m-inline">{p.subM ?? p.sub}</span></p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <footer className="ag-foot">
        <div className="ag-foot-in">
          <div className="ag-foot-news">
            <p className="ag-h ag-foot-title">{FOOTER.title}</p>
            <form className="ag-foot-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <div className="ag-foot-field">
                <input type="email" required aria-label="Email" placeholder={sent ? "Thanks. Sample form, nothing was sent." : "Email"} />
                <button type="submit" className="ag-cta">Join</button>
              </div>
            </form>
            <p className="ag-foot-consent">{FOOTER.consent[0]}<u>{FOOTER.consent[1]}</u>{FOOTER.consent[2]}</p>
          </div>
          <nav className="ag-foot-menus" aria-label="Footer">
            {FOOTER.menus.map((m) => (
              <div key={m.title} className={m.desktopOnly ? "ag-d-block" : undefined}>
                <p className="ag-foot-col">{m.title}</p>
                <ul>{m.links.map((l) => <li key={l}><a className="ag-link" href="#ag-main">{l}</a></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="ag-foot-bottom">
          <div className="ag-foot-legal-clip">
            <ul className="ag-foot-legal">
              {FOOTER.legal.map((l, i) => (
                <li key={l}><i aria-hidden="true" /><a href="#ag-main"><span className="ag-d-inline">{l}</span><span className="ag-m-inline">{FOOTER.legalM[i]}</span></a></li>
              ))}
            </ul>
          </div>
          <button type="button" className="ag-loc">EN<span className="ag-sep" aria-hidden="true" />GBP</button>
          <p className="ag-footnote">{FOOTNOTE}</p>
        </div>
      </footer>

      {/* Cart drawer */}
      <aside className="ag-cart" role="dialog" aria-modal="true" aria-label="Bag">
        <div className="ag-cart-in">
          <header className="ag-cart-head">
            <button type="button" className="ag-cart-x ag-d" aria-label="Close" data-drawer-close>{Ic.close(10)}</button>
            <button type="button" className="ag-cta ag-m" data-drawer-close>Close</button>
            <button type="button" className="ag-cta ag-d" disabled={state.count === 0}>Checkout</button>
          </header>
          {state.lines.length === 0 ? (
            <p className="ag-label ag-cart-empty">Your bag is empty</p>
          ) : (
            <ul className="ag-cart-lines">
              {state.lines.map((l) => (
                <li className="ag-cart-line" key={l.id}>
                  <div className="ag-cart-thumb">{l.image && <img src={l.image} alt="" />}</div>
                  <div className="ag-cart-info">
                    <div className="ag-cart-row">
                      <div><h3>{l.name}</h3><p className="ag-cart-meta">{l.meta}</p></div>
                      <p className="ag-label">{gbp(l.price * l.qty)}</p>
                    </div>
                    <div className="ag-cart-row ag-cart-row--b">
                      <div className="ag-qty">
                        <button type="button" aria-label="Decrease quantity" onClick={() => cart.setQty(l.id, l.qty - 1)}>−</button>
                        <span className="ag-cta">{l.qty}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => cart.setQty(l.id, l.qty + 1)}>+</button>
                      </div>
                      <button type="button" className="ag-cta ag-cart-rm" onClick={() => cart.remove(l.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <div className="ag-cart-bottom">
            <div className="ag-sugg">
              <div className="ag-sugg-text">
                <div><p className="ag-sugg-name">{SUGGESTION.name}</p><p className="ag-cart-meta">{SUGGESTION.variant}</p></div>
                <div className="ag-sugg-row">
                  <button type="button" className="ag-cta" onClick={() => addSample(SUGGESTION.id, SUGGESTION.name, SUGGESTION.price, SUGGESTION.image, SUGGESTION.variant)}>Add to bag</button>
                  <span className="ag-label">{gbp(SUGGESTION.price)}</span>
                </div>
              </div>
              <img src={SUGGESTION.image} alt="" />
            </div>
            {state.count > 0 && (
              <footer className="ag-cart-foot">
                <p className="ag-cart-ship">{left > 0 ? `${gbp(left)} more for free delivery` : "Free delivery unlocked"}</p>
                <div className="ag-bar"><i style={{ width: `${Math.min(100, (state.subtotal / freeFrom) * 100)}%` }} /></div>
                <button type="button" className="ag-checkout"><span>Checkout<span className="ag-dotsep">•</span>{gbp(state.subtotal)}</span></button>
                <p className="ag-cart-note">Sample shop: nothing is charged<span className="ag-dotsep">•</span>Prices are samples</p>
              </footer>
            )}
          </div>
        </div>
      </aside>
      <div className="ag-overlay" />
    </div>
  );
}
