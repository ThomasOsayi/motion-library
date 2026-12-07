"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createCart, useCart, type Cart } from "@/lib/patterns/cart-store";
import { biteCrumbs } from "@/lib/patterns/bite-crumbs";
import { pointerFill } from "@/lib/patterns/pointer-fill";
import { footerReveal } from "@/lib/patterns/footer-reveal";
import { CakeSlice, Cookie, ICONS } from "./Doodles";
import {
  U, NAV, LANG, HERO, INTRO, COOKIES, CAKES, FAVS, FAV_WORD, ARCH_TITLE, ARCHES, PRESS, CTA, NEWS, FOOT, MENU_IMGS, type Product,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

const C = { pink: "#ffa7ee", beige: "#f8f8f2", blue: "#147c98", dark: "#112229" };
const money = (n: number) => `$${n % 1 ? n.toFixed(2) : n}`;

/* ---------- small icons ---------- */
const Bag = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M4.5 8.5h15l-1 13h-13z" /><path d="M8.5 10V5.8a3.5 3.5 0 017 0V10" /></svg>;
const Search = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="10" cy="10" r="7.5" /><path d="M15.5 15.5l6.5 6.5" /></svg>;
const Burger = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 6h20M2 12h20M2 18h20" /></svg>;
const Close = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 4l16 16M20 4L4 20" /></svg>;
const Arrow = ({ left = false }: { left?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d={left ? "M20 12H5M11 5l-7 7 7 7" : "M4 12h15M13 5l7 7-7 7"} /></svg>
);
const Insta = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" /></svg>;
const Scooter = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="6" cy="17" r="2.6" /><circle cx="18" cy="17" r="2.6" /><path d="M8.6 17h6.8l2-7h-4M15 6h3l1.6 4M3 12h6" /></svg>;
const Box = () => <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 8l9-4 9 4v9l-9 4-9-4z" /><path d="M3 8l9 4 9-4M12 12v9" /></svg>;

/* letters wrapped for the nav "grow" hover (each letter swells slowly under the pointer) */
const Grow = ({ t }: { t: string }) => (
  <span className="dc-gw" aria-hidden>
    {t.split("").map((c, i) => <span key={i} className="dc-gl">{c === " " ? " " : c}</span>)}
  </span>
);
const GrowLink = ({ t, href = "#", className = "", onClick }: { t: string; href?: string; className?: string; onClick?: () => void }) => (
  <a href={href} className={`dc-grow ${className}`} aria-label={t} onClick={onClick}><Grow t={t} /></a>
);

/* ---------- quantity selector with bitten round buttons ---------- */
const Qty = ({ v, set, small = false }: { v: number; set: (n: number) => void; small?: boolean }) => (
  <div className={`dc-qty ${small ? "is-small" : ""}`}>
    <button type="button" className="dc-qb dc-qb-m" data-bite aria-label="One less" onClick={() => set(Math.max(1, v - 1))}><span>-</span></button>
    <input type="number" value={v} readOnly aria-label="Quantity" tabIndex={-1} />
    <button type="button" className="dc-qb dc-qb-p" data-bite aria-label="One more" onClick={() => set(Math.min(20, v + 1))}><span>+</span></button>
  </div>
);

const ING_POS = [
  { top: "24%", left: "30%", rot: "-14deg" },
  { top: "34%", left: "72%", rot: "11deg" },
  { top: "72%", left: "44%", rot: "-6deg" },
];

/* ---------- product card (arch image on the favourites, rounded square in the browser) ---------- */
function ProductCard({ p, cart, arch = false, onAdd }: { p: Product; cart: Cart; arch?: boolean; onAdd: () => void }) {
  const [q, setQ] = useState(1);
  const add = (e: FormEvent) => {
    e.preventDefault();
    cart.add({ id: p.id, name: p.name, price: p.price, image: U(p.img, 200, 200), meta: `${p.format} • ${p.weight}` }, q);
    setQ(1);
    onAdd();
  };
  return (
    <form className="dc-prod" onSubmit={add}>
      <a href="#" className={`dc-pimg ${arch ? "is-arch" : ""}`} onClick={(e) => e.preventDefault()} aria-label={p.name}>
        <img src={U(p.img, 640, 640)} alt={p.alt} loading="lazy" />
        <span className="dc-pimg2"><img src={U(p.img2, 640, 640)} alt="" loading="lazy" /></span>
        {p.notes.map((n, i) => (
          <span key={n} className="dc-ing" style={{ "--top": ING_POS[i].top, "--left": ING_POS[i].left, "--rot": ING_POS[i].rot } as CSSProperties}>{n}</span>
        ))}
      </a>
      <div>
        <a href="#" onClick={(e) => e.preventDefault()}>
          <h3 className="dc-pt">{p.name}</h3>
          <span className="dc-fmt">{p.format}</span>
          <span className="dc-sep" />
          <span className="dc-fmt">{p.weight}</span>
        </a>
      </div>
      <div className="dc-pc">
        <span className="dc-price">{money(p.price)}</span>
        <Qty v={q} set={setQ} />
      </div>
      <div className="dc-add" data-pfill={C.beige}>
        <button type="submit">Add to cart</button>
      </div>
    </form>
  );
}

/* ---------- headings split into rising, tilting lines (runtime) ---------- */
function splitLines(el: HTMLElement) {
  const html = el.innerHTML;
  const raw = (el.textContent || "").trim();
  el.setAttribute("aria-label", raw.replace(/\s*\|\s*/g, " "));
  // " | " forces a line break, the rest wraps naturally
  el.innerHTML = raw.split(/\s*\|\s*/).map((row) => row.split(/\s+/).map((w) => `<span class="dc-sw">${w}</span>`).join(" ")).join("<br>");
  const spans = Array.from(el.querySelectorAll<HTMLElement>(".dc-sw"));
  const rows: string[][] = [];
  let top = -1;
  spans.forEach((s) => {
    if (Math.abs(s.offsetTop - top) > 4) { rows.push([]); top = s.offsetTop; }
    rows[rows.length - 1].push(s.textContent || "");
  });
  el.innerHTML = rows.map((r) => `<span class="dc-line" aria-hidden="true"><span>${r.join(" ")}</span></span>`).join("");
  return { inner: Array.from(el.querySelectorAll<HTMLElement>(".dc-line > span")), restore: () => { el.innerHTML = html; el.removeAttribute("aria-label"); } };
}

const pages = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));
const GROUPS = [
  { name: "Cookies", items: COOKIES, back: C.dark },
  { name: "Cakes", items: CAKES, back: C.pink },
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [cart] = useState(() => createCart({ maxQty: 20 }));
  const state = useCart(cart);
  const [cartOpen, setCartOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState([0, 0]);
  const busy = useRef(false);
  const tabRef = useRef(0);
  const pageRef = useRef([0, 0]);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    let alive = true;

    /* ---------- smooth scroll: Lenis defaults (lerp 0.1) driven by the GSAP ticker, like the reference ---------- */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ anchors: { offset: -100 } });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); });
    }

    /* ---------- header: transparent with light type over the dark hero, white bar slides down after it ---------- */
    const hero = R.querySelector<HTMLElement>(".dc-hero")!;
    const onScroll = () => {
      const dark = scrollY + 20 < hero.offsetTop + hero.offsetHeight;
      R.classList.toggle("is-light-head", dark);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    kills.push(() => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); });

    /* ---------- page load: a white sheet with a curved edge pulls up off the screen (1.2s power2.inOut) ---------- */
    const sheet = R.querySelector<SVGPathElement>(".dc-load path");
    if (sheet && !RM && innerWidth > 768) {
      const img = hero.querySelector("img")!;
      const play = () => { if (alive) gsap.to(sheet, { attr: { d: sheet.dataset.end! }, duration: 1.2, ease: "power2.inOut" }); };
      if (img.complete) play();
      else { img.addEventListener("load", play, { once: true }); const t = setTimeout(play, 2500); kills.push(() => clearTimeout(t)); }
    } else sheet?.setAttribute("d", sheet.dataset.end!);

    /* ---------- patterns: bitten buttons with crumbs, pointer fills, footer revealed under the page ---------- */
    kills.push(biteCrumbs(R, { selector: "[data-bite]", rotate: 15 }));
    kills.push(pointerFill(R, { selector: "[data-pfill]", duration: 1.2 }));
    kills.push(footerReveal({ footer: R.querySelector<HTMLElement>(".dc-foot")!, spacer: R.querySelector<HTMLElement>(".dc-fspace")!, zIndex: 1 }));

    const mm = gsap.matchMedia();
    const splits: { restore: () => void }[] = [];
    const ctx = gsap.context(() => {
      if (RM) {
        gsap.set(".dc-cta-btn", { scale: 1.2 });
        return;
      }
      /* hero words: rise from 101% and untilt from 12deg, 1.5s expo.out, 0.5s total stagger */
      gsap.from(".dc-hero-h .dc-w > span", { y: "101%", rotation: 12, duration: 1.5, ease: "expo.out", stagger: { amount: 0.5 }, delay: 0.3 });

      /* section titles split into real lines: 1.2s expo.out, 0.3s total stagger, when they reach the bottom of the screen */
      R.querySelectorAll<HTMLElement>("[data-lines]").forEach((el) => {
        const s = splitLines(el);
        splits.push(s);
        gsap.from(s.inner, { y: "101%", rotation: 12, duration: 1.2, ease: "expo.out", stagger: { amount: 0.3 }, delay: 0.3, scrollTrigger: { trigger: el } });
      });
      /* fades: 4rem up, 1s expo.out after 0.5s */
      R.querySelectorAll<HTMLElement>("[data-fade]").forEach((el) => {
        gsap.from(el, { opacity: 0, y: "4rem", duration: 1, delay: 0.5, ease: "expo.out", scrollTrigger: { trigger: el } });
      });
      R.querySelectorAll<HTMLElement>("[data-growin]").forEach((el) => {
        gsap.from(el, { scale: 0.6, duration: 1, delay: 0.5, ease: "expo.out", scrollTrigger: { trigger: el } });
      });

      /* hero parallax (desktop): photo sinks 70% and zooms to 1.4, bottom corners round to 5rem, type lifts 75% */
      mm.add("(min-width: 769px)", () => {
        const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".dc-hero-back", { y: "70%", ease: "none", scrollTrigger: st });
        gsap.to(".dc-hero-back img", { scale: 1.4, ease: "none", scrollTrigger: st });
        gsap.to(".dc-hero-wrap", { borderBottomLeftRadius: "5rem", borderBottomRightRadius: "5rem", ease: "none", scrollTrigger: st });
        gsap.to(".dc-hero-content, .dc-hero-float", { y: "-75%", ease: "none", scrollTrigger: st });
      });

      /* floating doodles and headings drift up as they pass (data-pf = displacement) */
      R.querySelectorAll<HTMLElement>("[data-pf]").forEach((el) => {
        gsap.to(el, { y: el.dataset.pf, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      R.querySelectorAll<HTMLElement>("[data-pb]").forEach((el) => {
        gsap.to(el, { y: "50%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* arch windows: each opens from a small arch (20% x 40%) to full in 0.75s power2.out, 0.15s apart, photo settles from 1.3 */
      R.querySelectorAll<HTMLElement>(".dc-arches .dc-win").forEach((w, i) => {
        const st = { trigger: w, start: "top bottom-=100px" };
        gsap.fromTo(w.querySelector(".dc-win-lim"), { width: "20%", height: "40%" }, { width: "100%", height: "100%", duration: 0.75, ease: "power2.out", delay: i * 0.15, scrollTrigger: st });
        gsap.fromTo(w.querySelector("img"), { scale: 1.3 }, { scale: 1, duration: 0.8, ease: "power1.out", delay: i * 0.15, scrollTrigger: st });
      });
      gsap.from(".dc-arch-in", { opacity: 0, y: "4rem", duration: 1, delay: 0.5, ease: "expo.out", scrollTrigger: { trigger: ".dc-arch-in" } });

      /* cake call to action: arc of type slides round the arch with scroll, the order button pops to 1.2 */
      gsap.fromTo(".dc-cta-arc textPath", { attr: { startOffset: 190 } }, { attr: { startOffset: 20 }, ease: "none", scrollTrigger: { trigger: ".dc-cta-arc", start: "top bottom+=40", end: "bottom top", scrub: true } });
      gsap.to(".dc-cta-btn", { scale: 1.2, duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: ".dc-cta-btn" } });
      gsap.fromTo(".dc-cta-img img", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".dc-cta-img", start: "top bottom", end: "bottom top", scrub: true } });
    }, R);
    kills.push(() => { ctx.revert(); mm.revert(); splits.forEach((s) => s.restore()); });

    const refresh = () => { if (alive) ScrollTrigger.refresh(); };
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);
    kills.push(() => removeEventListener("load", refresh));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* drawers lock the page */
  const locked = cartOpen || menu;
  useEffect(() => {
    const l = lenisRef.current;
    if (locked) { l?.stop(); document.documentElement.style.overflow = "hidden"; }
    else { l?.start(); document.documentElement.style.overflow = ""; }
    return () => { document.documentElement.style.overflow = ""; };
  }, [locked]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setCartOpen(false); setMenu(false); setSearch(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  /* ---------- product browser: products tip away (15deg, power3.in) and the next set tips back in (expo.out) ---------- */
  const swap = (nextTab: number, nextPage: number) => {
    if (busy.current) return;
    const R = root.current!;
    const curTab = tabRef.current, curPage = pageRef.current[curTab];
    if (nextTab === curTab && nextPage === curPage) return;
    busy.current = true;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pageEl = (t: number, p: number) => R.querySelector<HTMLElement>(`.dc-bpage[data-k="${t}-${p}"]`)!;
    const oldForms = pageEl(curTab, curPage).querySelectorAll<HTMLElement>(".dc-prod");
    const newForms = pageEl(nextTab, nextPage).querySelectorAll<HTMLElement>(".dc-prod");
    tabRef.current = nextTab;
    pageRef.current = pageRef.current.map((v, i) => (i === nextTab ? nextPage : v));
    setTab(nextTab);
    setPage(pageRef.current.slice());
    const flip = () => {
      R.querySelectorAll<HTMLElement>(".dc-bc").forEach((c, i) => c.toggleAttribute("data-open", i === nextTab));
      R.querySelectorAll<HTMLElement>(".dc-bpage").forEach((p) => p.toggleAttribute("data-open", p.dataset.k === `${nextTab}-${pageRef.current[Number(p.dataset.k!.split("-")[0])]}`));
    };
    if (RM) { flip(); busy.current = false; ScrollTrigger.refresh(); return; }
    gsap.set(oldForms, { transformOrigin: "top left" });
    gsap.to(oldForms, { y: "101%", rotation: 15, duration: 0.5, ease: "power3.in", stagger: { amount: 0.4 } });
    gsap.delayedCall(1.2, () => {
      flip();
      gsap.set(oldForms, { clearProps: "transform" });
      gsap.fromTo(newForms, { y: "101%", rotation: -15, transformOrigin: "top right" }, {
        y: "0%", rotation: 0, duration: 0.5, ease: "expo.out", stagger: { amount: 0.4 },
        onComplete: () => { busy.current = false; ScrollTrigger.refresh(); },
      });
    });
  };

  const openCart = () => { setSearch(false); setCartOpen(true); };
  const archRow = [...ARCHES, ...ARCHES];
  const pressRow = [...PRESS, ...PRESS];

  return (
    <div ref={root} className={`dulcie ${search ? "is-search" : ""} ${menu ? "is-menu" : ""}`} id="top">
      {/* page load sheet */}
      <svg className="dc-load" viewBox="0 0 342 277" preserveAspectRatio="none" aria-hidden>
        <path d="M0 0 H342 V300 S120 420 0 300 V0 Z" data-end="M0 0 H342 V0 S120 -60 0 0 V0 Z" />
      </svg>

      {/* ---------- header ---------- */}
      <header className="dc-head">
        <a href="#top" className="dc-logo" aria-label="Dulcie home">
          <span className="dc-logo-d" aria-hidden>Dulcie</span>
          <span className="dc-logo-l" aria-hidden>Dulcie</span>
        </a>
        <nav className="dc-nav" aria-label="Main">
          <ul className="dc-menu">
            {NAV.map((n) => <li key={n}><GrowLink t={n} href={n === "Cookies" || n === "Cakes" ? "#shop" : "#"} /></li>)}
            <li><GrowLink t={LANG} /></li>
          </ul>
          <div className="dc-icons">
            <button className="dc-ico" aria-label={`Cart, ${state.count} items`} onClick={openCart}>
              <Bag />{state.count > 0 && <i className="dc-cdot" />}
            </button>
            <button className="dc-ico" aria-label="Search" onClick={() => setSearch((s) => !s)}><Search /></button>
            <button className="dc-ico dc-burger" aria-label="Menu" onClick={() => setMenu(true)}><Burger /></button>
          </div>
        </nav>
      </header>

      {/* search bar slides out under the header */}
      <div className={`dc-search ${search ? "open" : ""}`} aria-hidden={!search}>
        <div className="dc-search-in">
          <h2>Search</h2>
          <form className="dc-nl dc-search-f" onSubmit={(e) => e.preventDefault()}>
            <input type="search" placeholder="Search" aria-label="Search the shop" tabIndex={search ? 0 : -1} />
            <div className="dc-nl-sub" data-pfill={C.beige}><button type="submit" tabIndex={search ? 0 : -1}>Search</button></div>
          </form>
          <button className="dc-x" aria-label="Close search" onClick={() => setSearch(false)} tabIndex={search ? 0 : -1}><Close /></button>
        </div>
      </div>
      <div className={`dc-overlay-m ${search ? "open" : ""}`} onClick={() => setSearch(false)} />

      {/* ---------- cart drawer ---------- */}
      <div className={`dc-overlay ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)} />
      <aside className={`dc-cart ${cartOpen ? "open" : ""}`} aria-hidden={!cartOpen} aria-label="Cart">
        <div className="dc-dtop">
          <h2>Cart</h2>
          <button className="dc-x" aria-label="Close cart" onClick={() => setCartOpen(false)}><Close /></button>
        </div>
        <div className="dc-cart-list">
          {state.lines.length === 0 && <p className="dc-empty">Your cart is empty. Cookies are a good place to start.</p>}
          {state.lines.map((l) => (
            <div key={l.id} className="dc-ci">
              <img src={l.image} alt="" />
              <div className="dc-ci-info">
                <h3>{l.name}</h3>
                <span className="dc-fmt">{l.meta}</span>
                <span className="dc-price">{money(l.price * l.qty)}</span>
                <div className="dc-ci-change">
                  <Qty small v={l.qty} set={(n) => cart.setQty(l.id, n)} />
                  <a href="#" className="dc-grow dc-remove" onClick={(e) => { e.preventDefault(); cart.remove(l.id); }}><Grow t="Remove" /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="dc-cart-foot">
          <p className="dc-pick">Sample shop: orders are for pickup only. Choose a pickup day and time at checkout (48 hours notice for cakes).</p>
          <div className="dc-checkout" data-pfill="#ffffff">
            <button type="button">Checkout <i className="dc-sep" /> {money(state.subtotal)}</button>
          </div>
        </div>
      </aside>

      {/* ---------- phone menu: a dark disc grows over the screen, links fade in after it ---------- */}
      <div className={`dc-mdrawer ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <div className="dc-md-top">
          <span className="dc-logo-m">Dulcie</span>
          <button className="dc-x" aria-label="Close menu" onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}><Close /></button>
        </div>
        <div className="dc-md-links">
          {[...NAV, LANG].map((n) => <a key={n} href={n === "Cookies" || n === "Cakes" ? "#shop" : "#"} onClick={() => setMenu(false)} tabIndex={menu ? 0 : -1}>{n}</a>)}
          <a href="#" className="dc-md-ig" aria-label="Instagram" tabIndex={menu ? 0 : -1}><Insta /></a>
        </div>
        <div className="dc-md-bottom">
          <div className="dc-md-imgs">{MENU_IMGS.map((m) => <img key={m} src={U(m, 800, 400)} alt="" loading="lazy" />)}</div>
        </div>
      </div>

      <main className="dc-main">
        {/* ---------- hero ---------- */}
        <section className="dc-hero">
          <div className="dc-hero-wrap">
            <div className="dc-hero-back"><img src={U(HERO.img, 2000)} alt="Overhead view of fruit tarts and pastries on a light table" /></div>
            <div className="dc-hero-content">
              <div className="dc-hero-hw">
                <h1 className="dc-hero-h" aria-label={HERO.lines.join(" ")}>
                  {HERO.lines.join(" ").split(" ").map((w, i) => <span key={i} className="dc-w" aria-hidden><span>{w}</span></span>)}
                </h1>
                <div className="dc-hero-float">
                  <div data-growin>
                    <a href="#favs" className="dc-badge" data-bite data-bite-rotate="-20" data-bite-scale=".9">{HERO.badge}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- intro ---------- */}
        <section className="dc-intro dc-pad">
          <div className="dc-intro-h"><h2 className="dc-title" data-lines>{INTRO.title}</h2></div>
          <div className="dc-intro-t" data-fade><p>{INTRO.text}</p></div>
          <div className="dc-intro-doodle" data-pf="-50%"><CakeSlice /></div>
        </section>

        {/* ---------- favourites: arch cards over a tilted marquee ---------- */}
        <section className="dc-favs dc-pad" id="favs">
          <div className="dc-favs-row">
            {FAVS.map((p) => <div key={p.id} className="dc-favs-item"><ProductCard p={p} cart={cart} arch onAdd={openCart} /></div>)}
          </div>
          <div className="dc-favs-back" aria-hidden>
            {[0, 1, 2].map((r) => (
              <div key={r} className="dc-mq">
                <div className={`dc-mq-in ${r !== 1 ? "rev" : ""}`}>
                  {Array.from({ length: 8 }).map((_, i) => <div key={i} className={i % 4 === 0 ? "out" : ""}>{FAV_WORD}</div>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- arch windows ---------- */}
        <section className="dc-arches">
          <div className="dc-arches-h" data-pf="-50%"><h2 className="dc-title dc-title-xl" data-lines>{ARCH_TITLE.join(" ")}</h2></div>
          <div className="dc-arch-box">
            <div className="dc-arch-in">
              {archRow.map((id, i) => {
                const Icon = ICONS[Math.floor(i / 3) % ICONS.length];
                const group = Math.floor(i / 3) % 4;
                const rnd = (i + (group % 2)) % 2;
                return (
                  <div key={i} className="dc-arch-cell">
                    <div className="dc-win" style={{ "--rnd": rnd } as CSSProperties}>
                      <div className="dc-win-lim"><div className="dc-win-c"><img src={U(id, 600, 800)} alt="" loading="lazy" /></div></div>
                    </div>
                    {i % 3 === 2 && <div className="dc-arch-icon"><Icon /></div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- cookies / cakes browser ---------- */}
        <section className="dc-browse dc-pad" id="shop">
          <div className="dc-tabs" role="tablist">
            {GROUPS.map((g, i) => (
              <button key={g.name} role="tab" aria-selected={tab === i} className={`dc-tab ${tab === i ? "sel" : ""}`} style={{ "--tb": g.back } as CSSProperties} onClick={() => swap(i, pageRef.current[i])}>
                <span>{g.name}</span><i className="dc-tab-back" />
              </button>
            ))}
          </div>
          {GROUPS.map((g, gi) => (
            <div key={g.name} className="dc-bc" data-open={gi === 0 ? "" : undefined}>
              {pages(g.items, 6).map((pg, pi) => (
                <div key={pi} className="dc-bpage" data-k={`${gi}-${pi}`} data-open={pi === 0 ? "" : undefined}>
                  {pg.map((p) => <div key={p.id} className="dc-bprod"><ProductCard p={p} cart={cart} onAdd={openCart} /></div>)}
                </div>
              ))}
            </div>
          ))}
          <div className="dc-bbottom">
            <div className="dc-arrows">
              {[-1, 1].map((d) => {
                const n = pages(GROUPS[tab].items, 6).length, np = page[tab] + d;
                const off = np < 0 || np >= n;
                return (
                  <button key={d} className={`dc-arrow ${off ? "off" : ""}`} aria-label={d < 0 ? "Previous products" : "Next products"} aria-disabled={off} onClick={() => !off && swap(tab, np)}>
                    <Arrow left={d < 0} />
                  </button>
                );
              })}
            </div>
            <GrowLink t="View all" href="#shop" className="dc-viewall" />
          </div>
        </section>

        {/* ---------- press notes band (samples) ---------- */}
        <section className="dc-press" aria-label="Sample press notes">
          <div className="dc-press-sc">
            <div className="dc-press-in">
              {pressRow.map((t, i) => (
                <div key={i} className="dc-quote" aria-hidden={i >= PRESS.length}>
                  <h3 className="dc-cit" aria-hidden>“</h3>
                  <p>{t.q}</p>
                  <div className="dc-qlogo"><span className={`dc-ql dc-ql-${i % PRESS.length}`}>{t.by}</span><small>Sample quote</small></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- cake call to action ---------- */}
        <section className="dc-cta dc-pad">
          <div className="dc-cta-img">
            <div className="dc-win dc-win-static">
              <div className="dc-win-lim"><div className="dc-win-c"><img src={U(CTA.img, 800, 1100)} alt="Vanilla layer cake with blackberries on a cake stand" loading="lazy" /></div></div>
            </div>
            <div className="dc-cta-btn" data-pfill={C.beige}><a href="#shop">{CTA.button}</a></div>
            <svg className="dc-cta-arc" viewBox="0 0 221.66 283.6" aria-hidden>
              <path id="dc-arc" fill="none" d="M 1 283.6 V 110 C 1 50 50 4 110.8 4 C 171.6 4 220.6 50 220.6 110 V 283.6" />
              <text><textPath href="#dc-arc" startOffset="20">{CTA.arc}</textPath></text>
            </svg>
          </div>
          <div className="dc-cta-text" data-fade>{CTA.text.map((t) => <p key={t}>{t}</p>)}</div>
        </section>

        {/* ---------- newsletter ---------- */}
        <section className="dc-news dc-pad">
          <div className="dc-news-box">
            <h2 data-lines>{NEWS.title[0]}<span className="dc-brk"> | </span>{NEWS.title[1]}</h2>
            <p>{NEWS.text}</p>
            <form className="dc-nl" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email" aria-label="Email address" required />
              <div className="dc-nl-sub" data-pfill={C.beige}><button type="submit">Join</button></div>
            </form>
            <div className="dc-news-float l" data-pb><CakeSlice accent={C.pink} /></div>
            <div className="dc-news-float r" data-pf="-100%"><Cookie /></div>
          </div>
        </section>
      </main>

      {/* ---------- footer, revealed under the page ---------- */}
      <div className="dc-fspace">
        <footer className="dc-foot dc-pad">
          <div className="dc-ftop">
            <div className="dc-finfo">
              <h3>{FOOT.name}</h3>
              <p>{FOOT.address[0]}<br />{FOOT.address[1]}</p>
              <a href="#">{FOOT.email}</a>
              <a href="#">{FOOT.phone}</a>
              <div className="dc-third">
                <a href="#" aria-label="Sample delivery partner" style={{ background: C.pink, color: C.dark }}><Scooter /></a>
                <a href="#" aria-label="Sample pickup partner" style={{ background: C.dark, color: C.beige }}><Box /></a>
              </div>
              <a href="#" className="dc-fig">Follow us on Instagram</a>
            </div>
            {FOOT.menus.map((m, i) => (
              <ul key={i} className="dc-fmenu">{m.map((n) => <li key={n}><GrowLink t={n} href="#" /></li>)}</ul>
            ))}
            <div className="dc-fnews">
              <h3>{FOOT.news}</h3>
              <form className="dc-nl" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Email" aria-label="Email address" required />
                <div className="dc-nl-sub" data-pfill={C.beige}><button type="submit">Join</button></div>
              </form>
            </div>
          </div>
          <div className="dc-fmid"><span className="dc-fbig">{FOOT.big}</span></div>
          <div className="dc-fbot">
            <div>{FOOT.copy}</div>
            <div className="dc-fterms"><a href="#">Terms of use</a> | <a href="#">Privacy policy</a></div>
            <div className="dc-fcasa">Made for the Motion Library</div>
          </div>
          <p className="dc-fnote">{FOOT.note}</p>
        </footer>
      </div>
    </div>
  );
}
