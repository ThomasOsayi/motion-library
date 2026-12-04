"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createCart, useCart } from "@/lib/patterns/cart-store";
import { blurWords } from "@/lib/patterns/blur-words";
import { makeMeshGradient } from "@/lib/patterns/mesh-gradient";
import { makeShrinkPanel } from "@/lib/patterns/shrink-panel";
import { attachHoverStory } from "@/lib/patterns/hover-story";
import { HERO, IMG, type Product } from "./content";
import { makeRoom, type Room } from "./room";
import { BagPanel, Banner, Collection, FilmViewer, Footer, Header, Hero, Loader, Look, Menu, Story, Tagline } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [cart] = useState(() => createCart({ maxQty: 9 }));
  const state = useCart(cart);
  const onAdd = useCallback((p: Product) => cart.add({ id: p.id, name: p.name, price: p.price, image: IMG(p.imgs[0]), meta: p.meta }), [cart]);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const desk = () => innerWidth >= 1024;
    let alive = true;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const click = (sel: string, f: (e: MouseEvent, el: HTMLElement) => void) => {
      const h = (e: MouseEvent) => { const el = (e.target as HTMLElement).closest<HTMLElement>(sel); if (el && R.contains(el)) f(e, el); };
      R.addEventListener("click", h); kills.push(() => R.removeEventListener("click", h));
    };
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    if (RM) R.classList.add("is-static");

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (!RM && FINE) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { document.documentElement.classList.toggle("um-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    click('a[href^="#"]', (e, a) => {
      const id = (a as HTMLAnchorElement).hash.slice(1);
      if (!id || a.hasAttribute("data-menu-close")) { if (!id) e.preventDefault(); return; }
      const t = document.getElementById(id); if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t, { duration: 1.4, offset: id === "top" ? 0 : -40 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    });

    /* ---------- scroll progress line + banner ---------- */
    const pr = $("[data-progress]");
    const stP = ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => { pr.style.transform = `scaleX(${s.progress})`; } });
    kills.push(() => stP.kill());
    const anns = $$("[data-ann]");
    let ai = 0;
    const rot = window.setInterval(() => {
      if (!desk() || RM) return;
      const a = anns[ai]; ai = (ai + 1) % anns.length; const b = anns[ai];
      a.classList.add("is-out"); b.classList.remove("is-out"); b.classList.add("is-active");
      window.setTimeout(() => a.classList.remove("is-active", "is-out"), 300);
    }, 5000);
    kills.push(() => clearInterval(rot));
    click("[data-banner-x]", () => R.classList.add("no-banner"));

    /* ---------- lazy blur-to-sharp images ---------- */
    const lazyIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      lazyIO.unobserve(e.target);
      const el = e.target as HTMLElement, im = el.querySelector("img");
      const done = () => el.classList.add("is-load");
      if (!im || im.complete) done(); else { im.loading = "eager"; im.addEventListener("load", done, { once: true }); }
    }), { threshold: 0.1 });
    $$("[data-lazy]").forEach((l) => (RM ? l.classList.add("is-load") : lazyIO.observe(l)));
    kills.push(() => lazyIO.disconnect());

    /* ---------- tagline: words sharpen one by one ---------- */
    const bw = blurWords($("[data-blur]"), { mode: "order", interval: 140, blur: 8, instant: RM });
    kills.push(() => bw.kill());

    /* ---------- product cards: hover plays the photos like stories ---------- */
    $$("[data-story]").forEach((c) => { const h = attachHoverStory(c, { duration: 2000 }); kills.push(() => h.kill()); });

    /* ---------- story photo: slow push-in while it passes ---------- */
    if (!RM) {
      const tw = gsap.fromTo("[data-story-zoom]", { scale: 1 }, { scale: 1.22, ease: "none", scrollTrigger: { trigger: "[data-story-sec]", start: "top bottom", end: "bottom top", scrub: true } });
      kills.push(() => { tw.scrollTrigger?.kill(); tw.kill(); });
    }

    /* ---------- lookbook: thumbs switch the shown piece ---------- */
    const slides = $$("[data-look-s]"), thumbs = $$("[data-look-t]");
    let li = 0;
    const setLook = (n: number) => {
      li = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { const k = i - li; s.dataset.k = String(k < -1 ? -1 : k > 2 ? 2 : k); });
      thumbs.forEach((t, i) => { t.classList.toggle("is-active", i === li); t.setAttribute("aria-selected", String(i === li)); });
    };
    setLook(0);
    thumbs.forEach((t) => {
      const go = () => setLook(+t.dataset.lookT!);
      t.addEventListener("mouseenter", () => { if (FINE) go(); }); t.addEventListener("focus", go); t.addEventListener("click", go);
    });
    click("[data-look-s]", (_, s) => { const k = +(s.dataset.k ?? 0); if (k === 1) setLook(li + 1); });

    /* ---------- footer: gradient glow + the wordmark drops in ---------- */
    const grad = makeMeshGradient($<HTMLCanvasElement>("[data-grad]"), { colors: ["#0c1d44", "#000000", "#05215c", "#000000"], still: RM, rise: 0.9, res: 0.4 });
    kills.push(() => grad.kill());
    const letters = $$("[data-word] span"), copy = $("[data-copy]");
    if (RM) copy.classList.add("is-visible");
    else {
      gsap.set(letters, { opacity: 0, y: -100 });
      const st = ScrollTrigger.create({ trigger: "[data-word]", start: "top 80%", once: true, onEnter: () => void gsap.to(letters, { opacity: 1, y: 0, duration: 1, ease: "power2.out", stagger: 0.2, onComplete: () => copy.classList.add("is-visible") }) });
      kills.push(() => st.kill());
    }

    /* ---------- bag: the page shrinks into a card ---------- */
    const main = $("[data-main]"), bag = $("[data-bag]");
    const chrome = $$("[data-head], [data-banner]");
    const shrink = makeShrinkPanel(main, {
      box: () => ({ x: Math.round(innerWidth * 0.039), y: Math.round(innerHeight * 0.22), w: innerWidth * 0.615 }),
      radius: 4, duration: RM ? 0.01 : 0.9, ease: "power3.inOut",
      onUpdate: (k) => { chrome.forEach((c) => (c.style.opacity = String(1 - Math.min(1, k * 2.2)))); chrome.forEach((c) => (c.style.pointerEvents = k > 0.5 ? "none" : "")); },
    });
    kills.push(() => shrink.kill());
    const openBag = () => {
      bag.setAttribute("aria-hidden", "false"); R.classList.add("bag-open"); lock(true);
      if (desk()) shrink.show();
    };
    const closeBag = () => {
      bag.setAttribute("aria-hidden", "true"); R.classList.remove("bag-open"); lock(false);
      shrink.hide();
    };
    click("[data-bag-open]", openBag);
    click("[data-bag-close]", closeBag);
    click("[data-checkout]", () => { const n = R.querySelector<HTMLElement>("[data-checkout-note]"); if (n) n.hidden = false; });
    kills.push(cart.onAdd(() => { if (!R.classList.contains("bag-open")) openBag(); }));

    /* ---------- phone menu ---------- */
    const menu = $("[data-menu]");
    click("[data-menu-open]", () => { menu.setAttribute("aria-hidden", "false"); R.classList.add("menu-open"); lock(true); });
    click("[data-menu-close]", (e, el) => {
      menu.setAttribute("aria-hidden", "true"); R.classList.remove("menu-open"); lock(false);
      const id = (el as HTMLAnchorElement).hash?.slice(1); const t = id ? document.getElementById(id) : null;
      if (t) { e.preventDefault(); window.setTimeout(() => t.scrollIntoView({ behavior: RM ? "auto" : "smooth" }), 350); }
    });

    /* ---------- film viewer ---------- */
    const film = $("[data-film]"), stage = $("[data-film-stage]");
    let room: Room | null = null;
    click("[data-film-open]", () => {
      stage.innerHTML = "";
      if (room) stage.appendChild(room.film); else { const im = document.createElement("img"); im.src = IMG(HERO.screens[0]); im.alt = ""; stage.appendChild(im); }
      film.setAttribute("aria-hidden", "false"); R.classList.add("film-open"); lock(true);
    });
    click("[data-film-close]", () => { film.setAttribute("aria-hidden", "true"); R.classList.remove("film-open"); lock(false); });
    on("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (R.classList.contains("film-open")) $("[data-film-close]").click();
      else if (R.classList.contains("bag-open")) closeBag();
      else if (R.classList.contains("menu-open")) $("[data-menu-close]").click();
    });

    /* ---------- hero room + loader ---------- */
    const canvas = $<HTMLCanvasElement>("[data-room]");
    const logoIn = $("[data-logo-in]"), loader = $("[data-loader]");
    const ui = $$("[data-ui]"), heroT = $$("[data-hero-t]"), heroBtn = $("[data-hero-btn]"), filmBtn = $("[data-film-btn]");
    const centerLogo = () => {
      const r = logoIn.getBoundingClientRect();
      return { x: innerWidth / 2 - (r.left + r.width / 2) + (gsap.getProperty(logoIn, "x") as number), y: innerHeight / 2 - (r.top + r.height / 2) + (gsap.getProperty(logoIn, "y") as number) };
    };
    if (!RM) {
      const c = centerLogo();
      gsap.set(logoIn, { x: c.x, y: c.y, scale: 1.5, opacity: 0, transformPerspective: 600 });
      gsap.set(ui, { opacity: 0 });
      gsap.set(heroT, { opacity: 0, y: 100 });
      gsap.set(heroBtn, { autoAlpha: 0, y: 100 });
      gsap.set(filmBtn, { autoAlpha: 0 });
      lock(true);
    } else loader.remove();

    const prog = { v: 0 };
    const setProgress = (p: number) => { if (!RM) gsap.to(prog, { v: p, duration: 0.5, ease: "power1.out", overwrite: true, onUpdate: () => { gsap.set(logoIn, { opacity: prog.v / 100 }); } }); };
    let started = false;
    const reveal = () => {
      if (started || !alive) return; started = true;
      if (RM) { room?.start(true, false); return; }
      const tl = gsap.timeline();
      tl.to(logoIn, { opacity: 1, duration: 0.3 })
        .to(logoIn, { rotationY: 360, duration: 1, ease: "power2.inOut" })
        .add(() => { gsap.set(logoIn, { rotationY: 0 }); }, "+=0.8")
        .to(logoIn, { x: 0, y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, "<")
        .to(loader, { opacity: 0, duration: 0.7, ease: "power2.inOut", onComplete: () => loader.remove() }, "<0.1")
        .add(() => {
          room?.start(false);
          lock(false);
          const t2 = gsap.timeline({ delay: 0.5 });
          t2.to(heroT, { opacity: 1, y: 0, duration: 2, ease: "power2.out" }, 0)
            .to(heroBtn, { autoAlpha: 1, y: 0, duration: 2, ease: "power2.out" }, 0)
            .to(filmBtn, { autoAlpha: 1, duration: 2, ease: "power2.out" }, 0)
            .to(ui, { opacity: 1, duration: 0.5, ease: "power2.inOut" }, 0);
        }, "<0.2");
    };
    const failSafe = window.setTimeout(reveal, 9000);
    kills.push(() => clearTimeout(failSafe));
    makeRoom(canvas, { images: HERO.screens.map(IMG), onProgress: setProgress, still: RM })
      .then((r) => {
        if (!alive) { r.kill(); return; }
        room = r;
        window.setTimeout(reveal, 300);
      })
      .catch(() => { R.classList.add("no-webgl"); setProgress(100); window.setTimeout(reveal, 300); });
    kills.push(() => room?.kill());

    // pointer, scroll and the film button follow the room
    on("pointermove", (e) => { if (e.pointerType === "mouse") room?.pointer((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1)); }, { passive: true });
    let filmShown = true;
    const follow = () => {
      if (!room) return;
      const y = scrollY;
      if (innerWidth >= 768) room.setScroll(y / Math.min(innerHeight * 1.2, 800)); else room.setScroll(0);
      if (y < innerHeight * 1.2) {
        const p = room.screenPoint();
        filmBtn.style.left = `${p.x}px`; filmBtn.style.top = `${p.y}px`;
      }
      const want = y <= 10;
      if (want !== filmShown && started) { filmShown = want; gsap.to(filmBtn, { autoAlpha: want ? 1 : 0, y: want ? 0 : -10, duration: 0.5, overwrite: "auto" }); }
    };
    gsap.ticker.add(follow);
    kills.push(() => gsap.ticker.remove(follow));

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { alive = false; lock(false); kills.forEach((k) => k()); };
  }, [cart]);

  return (
    <div className="umbra" ref={root}>
      <Loader />
      <Banner />
      <Header count={state.count} />
      <BagPanel cart={cart} state={state} />
      <main className="um-main" data-main>
        <Hero />
        <Tagline />
        <Collection onAdd={onAdd} />
        <Story />
        <Look />
        <Footer />
      </main>
      <Menu />
      <FilmViewer />
    </div>
  );
}
