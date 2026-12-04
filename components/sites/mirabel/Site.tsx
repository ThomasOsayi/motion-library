"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createCart, useCart } from "@/lib/patterns/cart-store";
import { makeZipperStatement } from "@/lib/patterns/zipper-statement";
import { bindFanDrag, makeFanDeck, pinFanDeck } from "@/lib/patterns/fan-deck";
import { lineFill } from "@/lib/patterns/line-fill";
import { IMG, type Product } from "./content";
import { CartPanel, Cursor, Featured, Footer, Header, Hero, Ingredients, Journal, Menu, SeriesSec, Statement, Toast } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

const DESK = "(min-width: 1025px)";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [cart] = useState(() => createCart({ maxQty: 9, freeShippingFrom: 40 }));
  const state = useCart(cart);
  const onAdd = useCallback((p: Product) => cart.add({ id: p.id, name: p.name, price: p.price, image: IMG(p.img), meta: p.size }), [cart]);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";
    if (RM) R.classList.add("is-static");

    /* ---------- smooth scroll (fine pointers, motion allowed) ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    const scrollToY = (y: number) => (lenis ? lenis.scrollTo(y, { duration: 0.9 }) : window.scrollTo({ top: y, behavior: RM ? "auto" : "smooth" }));
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || e.defaultPrevented) return;
      e.preventDefault();
      const t = a.hash.length > 1 ? document.getElementById(a.hash.slice(1)) : null;
      if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.4, force: true }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    const mm = gsap.matchMedia();
    kills.push(() => mm.revert());

    /* ---------- page colour follows the section in the middle of the screen ---------- */
    const paint = (c: string) => gsap.to(R, { backgroundColor: c, duration: RM ? 0 : 0.6, ease: "power2.inOut", overwrite: "auto" });
    let serActive = false, serColor = "#FF8754";

    /* ---------- header: shrinks once scrolled, white over the hero ---------- */
    const hero = $("[data-hero]");
    const onScroll = () => {
      const y = scrollY;
      R.classList.toggle("is-sticky", y > 40);
      R.classList.toggle("on-hero", hero.getBoundingClientRect().bottom > 90);
    };
    onScroll(); on("scroll", onScroll, { passive: true });

    /* ---------- hero: photo rises from the bottom, copy follows, photo pushes in on scroll ---------- */
    const heroClip = $("[data-hero-clip]"), heroImg = $("[data-hero-img]");
    if (!RM) {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      gsap.set(heroClip, { height: "0%" });
      gsap.set($$("[data-hero-t]"), { opacity: 0, y: 40 });
      gsap.set("[data-hero-a]", { opacity: 0, y: 20 });
      tl.to(heroClip, { height: "100%", duration: 1.2 }, 0.1)
        .to($$("[data-hero-t]"), { y: 0, opacity: 1, stagger: 0.15, duration: 1.2 }, "-=0.8")
        .to("[data-hero-a]", { y: 0, opacity: 1, duration: 1 }, "-=0.9");
      kills.push(() => tl.kill());
      gsap.to(heroImg, { scale: 1.2, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    }

    /* ---------- statement: heading inks in line by line, then the sentence zips in sideways ---------- */
    const stm = $("[data-stm]"), stmIn = $("[data-stm-in]"), stmTrack = $("[data-stm-track]"), parts = $$("[data-part]", stm);
    if (!RM) {
      kills.push(lineFill(stm, { selector: "[data-lf]", start: "top 80%", end: "top 15%", dim: "rgba(34,34,34,.2)", ink: "#222" }));
      mm.add(DESK, () => makeZipperStatement({ section: stm, track: stmTrack, parts, container: stmIn, offset: 0.6, scrub: 1.5, from: 96, to: 76 }));
      mm.add("(max-width: 1024px)", () => {
        const sts = parts.map((p, i) => gsap.from(p, { opacity: 0, y: i % 2 ? 40 : -40, rotation: i % 2 ? 8 : -8, duration: 1, ease: "back.out(1.4)", scrollTrigger: { trigger: p, start: "top 88%", toggleActions: "play none none reverse" } }));
        return () => sts.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
      });
    }

    /* ---------- featured: rail drifts on its own, follows scroll direction, drags ---------- */
    const rail = $("[data-rail]"), railT = $("[data-rail-track]");
    {
      let x = 0, dir = -1, last = performance.now(), visible = true, drag = false, hover = false, k = 1, sx = 0, x0 = 0, moved = false, lastY = scrollY, boost = 0;
      const half = () => railT.scrollWidth / 2;
      const wrap = (v: number) => { const h = half(); if (!h) return v; return ((v % h) - h) % h; };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "100px" });
      io.observe(rail);
      const sp = RM ? 0 : 38;
      const tick = () => {
        const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
        if (!visible) return;
        k += ((hover ? 0 : 1) - k) * 0.08;
        if (!drag) { x += dir * sp * dt * k + boost; boost *= 0.9; }
        x = wrap(x);
        railT.style.transform = `translate3d(${x}px,0,0)`;
      };
      gsap.ticker.add(tick);
      const onS = () => { const d = scrollY - lastY; lastY = scrollY; if (!RM && d) { dir = d > 0 ? -1 : 1; boost = Math.max(-6, Math.min(6, -d * 0.12)); } };
      on("scroll", onS, { passive: true });
      const dn = (e: PointerEvent) => { if ((e.target as HTMLElement).closest("button")) return; drag = true; moved = false; sx = e.clientX; x0 = x; rail.classList.add("is-drag"); };
      const mv = (e: PointerEvent) => { if (!drag) return; const d = e.clientX - sx; if (Math.abs(d) > 5) moved = true; x = x0 + d; };
      const up = () => { drag = false; rail.classList.remove("is-drag"); };
      const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
      const ent = (e: PointerEvent) => { if (e.pointerType === "mouse") hover = true; }, lv = () => { hover = false; };
      rail.addEventListener("pointerenter", ent); rail.addEventListener("pointerleave", lv);
      rail.addEventListener("pointerdown", dn); on("pointermove", mv); on("pointerup", up); rail.addEventListener("click", clk, true);
      kills.push(() => { gsap.ticker.remove(tick); io.disconnect(); rail.removeEventListener("pointerdown", dn); rail.removeEventListener("click", clk, true); });
    }

    /* ---------- product cursor: a cream pill that trails the pointer over product photos ---------- */
    if (FINE) {
      const cur = $("[data-cursor-el]"), lab = $("[data-cursor-label]");
      let tx = 0, ty = 0, cx = 0, cy = 0, shown = false;
      const mv = (e: PointerEvent) => {
        tx = e.clientX; ty = e.clientY;
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
        if (!!t !== shown) { shown = !!t; cur.classList.toggle("is-on", shown); if (t) { lab.textContent = t.dataset.cursor!; if (!cx) { cx = tx; cy = ty; } } }
      };
      const tk = () => { cx += (tx - cx) * 0.22; cy += (ty - cy) * 0.22; cur.style.transform = `translate3d(${cx}px,${cy}px,0) translate(-50%,-50%)`; };
      const recheck = () => {
        if (!shown) return;
        const el = document.elementFromPoint(tx, ty) as HTMLElement | null;
        if (!el?.closest("[data-cursor]")) { shown = false; cur.classList.remove("is-on"); }
      };
      on("pointermove", mv); on("scroll", recheck, { passive: true }); gsap.ticker.add(tk); kills.push(() => gsap.ticker.remove(tk));
    }

    /* ---------- explore the series: fan deck, pinned and scrubbed on desktop, swiped on phones ---------- */
    const ser = $("[data-ser]"), deckEl = $("[data-deck]"), fans = $$("[data-fan]"), dots = $$("[data-dot]");
    const deck = makeFanDeck(deckEl, fans, {
      angle: 60, scaleStep: 0.12, radius: 1.4,
      onIndex: (i, s) => { serColor = s.dataset.color!; dots.forEach((d, k) => d.classList.toggle("is-on", k === i)); if (serActive) paint(serColor); },
    });
    kills.push(() => deck.kill());
    let pinned: ReturnType<typeof pinFanDeck> | null = null;
    if (!RM) mm.add(DESK, () => { pinned = pinFanDeck(ser, deck, { step: () => innerHeight * 0.6 }); return () => { pinned?.kill(); pinned = null; }; });
    kills.push(bindFanDrag(deck, deckEl, 240));
    const go = (i: number) => { if (pinned) pinned.scrollToIndex(i, scrollToY); else deck.goTo(i, RM ? 0 : 0.7); };
    dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
    fans.forEach((f, i) => f.addEventListener("click", (e) => { if (i !== deck.index) { e.preventDefault(); go(i); } }));
    on("resize", () => deck.layout());
    document.fonts?.ready.then(() => deck.layout());

    /* ---------- key ingredients: heading inks in, the row slides in from the right (desktop pin) ---------- */
    const ing = $("[data-ing]"), ingBox = $("[data-ing-box]"), ingTrack = $("[data-ing-track]");
    if (!RM) {
      kills.push(lineFill($("[data-lf-box]", ing), { selector: "[data-lf]", start: "top 85%", end: "top 25%", trigger: ing }));
      mm.add(DESK, () => makeZipperStatement({ section: ing, track: ingTrack, parts: [], container: ingBox, offset: 0.6, scrub: 1.5 }));
    }

    /* ---------- burger: mega menu ---------- */
    const menu = $("[data-menu]"), mBody = $("[data-mm-body]"), mSide = $("[data-mm-side]");
    const mtl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } })
      .fromTo(mBody, { width: "0%" }, { width: "100%", duration: 1 }, 0)
      .fromTo(".mirabel .mm_close", { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.25 }, 0)
      .fromTo($$("[data-mm-item]", menu), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.5 }, 0.66)
      .fromTo(mSide, { width: 0 }, { width: () => (innerWidth > 1024 ? 427 : innerWidth), duration: 0.5 }, 0.66);
    kills.push(() => mtl.kill());
    let menuOpen = false;
    const setMenu = (v: boolean) => {
      if (v === menuOpen) return; menuOpen = v;
      menu.setAttribute("aria-hidden", String(!v));
      R.classList.toggle("menu-open", v); lock(v);
      if (v) { closeCart(); if (mtl.progress() === 0) mtl.invalidate(); mtl.timeScale(RM ? 20 : 1).play(); } else mtl.timeScale(RM ? 20 : 2).reverse();
    };

    /* ---------- cart popover + toast ---------- */
    const cartEl = $("[data-cart]"), toast = $("[data-toast]");
    let cartOpen = false, toastT = 0;
    const openCart = () => { if (cartOpen) return; cartOpen = true; cartEl.classList.add("is-open"); cartEl.setAttribute("aria-hidden", "false"); };
    function closeCart() { if (!cartOpen) return; cartOpen = false; cartEl.classList.remove("is-open"); cartEl.setAttribute("aria-hidden", "true"); const n = $("[data-checkout-note]"); n.hidden = true; }
    kills.push(cart.onAdd((l, q) => {
      openCart();
      toast.textContent = `${q > 1 ? q + " x " : ""}${l.name} added to your cart`;
      toast.classList.add("is-on"); clearTimeout(toastT);
      toastT = window.setTimeout(() => toast.classList.remove("is-on"), 3200);
      const b = $(".hicon[data-cart-toggle]"); b.classList.remove("is-bump"); void b.offsetWidth; b.classList.add("is-bump");
    }));
    kills.push(() => clearTimeout(toastT));

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-menu-toggle]")) { e.preventDefault(); setMenu(!menuOpen); return; }
      if (t.closest("[data-close]")) { setMenu(false); return; }
      if (t.closest("[data-cart-toggle]")) { if (!t.closest("a[href^='#products']")) e.preventDefault(); if (cartOpen) closeCart(); else openCart(); return; }
      if (cartOpen && !t.closest("[data-cart]") && !t.closest(".pc_f") && document.contains(t)) closeCart();
    };
    R.addEventListener("click", onClick); kills.push(() => R.removeEventListener("click", onClick));
    on("keydown", (e) => { if (e.key === "Escape") { setMenu(false); closeCart(); } });

    /* ---------- reveals ---------- */
    const rv = $$("[data-rv]");
    if (!RM) {
      gsap.set(rv, { opacity: 0, y: 50 });
      const b = ScrollTrigger.batch(rv, { start: "top 100%", onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, ease: "power4.out", stagger: 0.2, duration: 1.5, overwrite: true }) });
      kills.push(() => b.forEach((s) => s.kill()));
    }

    /* colour triggers are created after the pins so their positions include the pin spacing */
    const zone = (el: HTMLElement) => (el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : el);
    mm.add({ d: DESK, m: "(max-width: 1024px)" }, () => {
      const sts = $$("[data-color]").filter((s) => !s.closest("[data-deck]")).map((s) =>
        ScrollTrigger.create({ trigger: zone(s), start: "top 50%", end: "bottom 50%", onEnter: () => paint(s.dataset.color!), onEnterBack: () => paint(s.dataset.color!) }));
      sts.push(ScrollTrigger.create({ trigger: zone(ser), start: "top 50%", end: "bottom 50%", onToggle: (s) => { serActive = s.isActive; if (s.isActive) paint(serColor); } }));
      return () => sts.forEach((t) => t.kill());
    });
    ScrollTrigger.refresh(); ScrollTrigger.sort(); ScrollTrigger.refresh();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { kills.forEach((k) => k()); };
  }, [cart]);

  return (
    <div className="mirabel on-hero" ref={root}>
      <Header count={state.count} />
      <Menu />
      <CartPanel cart={cart} state={state} />
      <Toast />
      <Cursor />
      <main>
        <Hero />
        <Statement />
        <Featured onAdd={onAdd} />
        <SeriesSec />
        <Ingredients />
        <Journal />
      </main>
      <Footer />
    </div>
  );
}
