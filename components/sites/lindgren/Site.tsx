"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeDriftTunnel, type DriftItem } from "@/lib/patterns/drift-tunnel";
import { gooPills } from "@/lib/patterns/goo-pills";
import { makeRevealStack } from "@/lib/patterns/reveal-stack";
import { PRODUCTS, TUN, type Product } from "./content";
import { About, Additions, CollectionList, Collections, EnquiryDrawer, Footer, Header, Hero, Newsletter, ProductDrawer, Quote, Steps } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

/* wrap each word of an element in a mask + inner span (once) */
function splitWords(el: HTMLElement) {
  if (el.dataset.split) return [...el.querySelectorAll<HTMLElement>(".lg-w > span")];
  el.dataset.split = "1";
  const words = (el.textContent ?? "").trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="lg-w"><span>${w}</span></span>`).join(" ");
  return [...el.querySelectorAll<HTMLElement>(".lg-w > span")];
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [prod, setProd] = useState<Product | null>(null);
  const [pOpen, setPOpen] = useState(false);
  const [eOpen, setEOpen] = useState(false);
  const [list, setList] = useState<{ p: Product; opt: string }[]>([]);
  const lenisRef = useRef<Lenis | null>(null);

  const openProduct = useCallback((p: Product) => { setProd(p); setPOpen(true); setEOpen(false); }, []);
  const openRef = useRef(openProduct); openRef.current = openProduct;
  const closeAll = useCallback(() => { setPOpen(false); setEOpen(false); }, []);
  const onAdd = useCallback((p: Product, opt: string) => {
    setList((l) => (l.some((x) => x.p.id === p.id) ? l : [...l, { p, opt }]));
  }, []);

  // lock scroll while a drawer is open
  useEffect(() => {
    const on = pOpen || eOpen;
    document.documentElement.classList.toggle("lg-locked", on);
    if (lenisRef.current) (on ? lenisRef.current.stop() : lenisRef.current.start());
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") closeAll(); };
    if (on) window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [pOpen, eOpen, closeAll]);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    if (RM) R.classList.add("is-static");

    const ctx = gsap.context(() => {}, R);

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (!RM && FINE) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); lenisRef.current = null; });
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || !R.contains(a)) return;
      e.preventDefault();
      closeMenu();
      const id = a.hash.slice(1); const t = id ? document.getElementById(id) : null;
      if (!t) return;
      if (lenis) lenis.scrollTo(id === "top" ? 0 : t, { duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onClick); kills.push(() => R.removeEventListener("click", onClick));

    /* ---------- phone menu ---------- */
    const mbtn = $("[data-menu-btn]"), menu = $("[data-menu]");
    const closeMenu = () => { R.classList.remove("menu-open"); mbtn.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true"); };
    const toggleMenu = () => {
      const on = !R.classList.contains("menu-open");
      R.classList.toggle("menu-open", on); mbtn.setAttribute("aria-expanded", String(on)); menu.setAttribute("aria-hidden", String(!on));
    };
    mbtn.addEventListener("click", toggleMenu); kills.push(() => mbtn.removeEventListener("click", toggleMenu));

    /* ---------- goo nav ---------- */
    const goo = gooPills($("[data-goo]"), $$("[data-pill]"), { spread: 11, blur: 8 });
    kills.push(() => goo.kill());

    /* ---------- load bar + intro ---------- */
    const bar = $("[data-bar]");
    const titleLines = $$("[data-hero-title] .lg-line > span");
    if (RM) { gsap.set(bar, { autoAlpha: 0 }); }
    else {
      const tl = gsap.timeline();
      tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" })
        .to(bar, { autoAlpha: 0, duration: 0.3 }, ">-0.05")
        .from(titleLines, { yPercent: 110, duration: 1.1, stagger: 0.08, ease: "expo.out" }, 0.25);
      kills.push(() => tl.kill());
    }

    /* ---------- hero: the drifting product line ---------- */
    const canvas = $<HTMLCanvasElement>("[data-tunnel]");
    const tag = $("[data-tag]"), tagN = $(".lg-tag__n", tag), tagP = $(".lg-tag__p", tag);
    const items: DriftItem[] = PRODUCTS.map((p) => ({ src: TUN(p.img), key: p.key, backdrop: p.backdrop, data: p }));
    const portrait = () => innerHeight > innerWidth;
    let tunnel: ReturnType<typeof makeDriftTunnel> | null = null;
    let tagX = 0, tagY = 0, tagOn = false;
    try {
      tunnel = makeDriftTunnel(canvas, {
        items, background: "#f2efea", still: RM, intro: !RM,
        count: portrait() ? 40 : 58, size: portrait() ? 0.5 : 0.6, speed: 1.9, depth: 26, stretchY: portrait() ? 1.7 : 1, radius: portrait() ? [0.5, 2.6] : [1.0, 4.4],
        onHover: FINE ? (it, x, y) => {
          if (it) {
            const p = it.data as Product;
            if (tagN.textContent !== p.name) { tagN.textContent = p.name; tagP.textContent = p.price; }
            tagX = x; tagY = y;
            if (!tagOn) { tagOn = true; tag.classList.add("is-on"); }
            tag.style.transform = `translate(${tagX + 16}px, ${tagY + 14}px)`;
          } else if (tagOn) { tagOn = false; tag.classList.remove("is-on"); }
        } : undefined,
        onPick: (it) => openRef.current(it.data as Product),
      });
      R.classList.add("has-gl");
    } catch { R.classList.add("no-gl"); }
    if (tunnel) {
      const t = tunnel;
      kills.push(() => t.kill());
      const onResize = () => t.setStretch(portrait() ? 1.7 : 1);
      window.addEventListener("resize", onResize); kills.push(() => window.removeEventListener("resize", onResize));
      // scroll speeds the drift up, and it sleeps once the collections cover the hero
      let lastY = scrollY;
      const onScroll = () => { const y = scrollY; if (y < innerHeight * 1.2) t.boost(Math.min(2.5, Math.abs(y - lastY) / 40)); lastY = y; };
      window.addEventListener("scroll", onScroll, { passive: true }); kills.push(() => window.removeEventListener("scroll", onScroll));
      const stSleep = ScrollTrigger.create({ trigger: "[data-cols]", start: "top top", end: "bottom top", onEnter: () => t.pause(), onLeaveBack: () => t.resume() });
      kills.push(() => stSleep.kill());
    }

    /* ---------- collections: photos rise, copy switches ---------- */
    const copies = $$("[data-copy]");
    const copyParts = copies.map((c) => ({
      words: splitWords($("[data-lines]", c)),
      rest: [$(".lg-col__chip", c), $("[data-cta]", c), ...(c.querySelector(".lg-catalog") ? [$(".lg-catalog", c)] : []), $(".lg-col__n", c)],
    }));
    const fill = $("[data-cols-fill]");
    if (!RM) {
      copies.forEach((c, i) => { if (i) gsap.set(c, { autoAlpha: 0 }); });
      const show = (i: number, prev: number) => {
        const o = copies[prev], n = copies[i];
        gsap.killTweensOf([o, n, ...copyParts[i].words, ...copyParts[i].rest]);
        o.classList.remove("is-active"); n.classList.add("is-active");
        gsap.to(o, { autoAlpha: 0, duration: 0.35, ease: "power2.out" });
        gsap.set(n, { autoAlpha: 1 });
        gsap.fromTo(copyParts[i].words, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.025, ease: "expo.out" });
        gsap.fromTo(copyParts[i].rest, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "expo.out", delay: 0.12 });
      };
      const stack = makeRevealStack({
        section: $("[data-cols]"), clips: $$("[data-clip]"), switchAt: 0.28,
        onIndex: show, onProgress: (p) => { fill.style.transform = `scaleX(${p})`; },
      });
      kills.push(() => stack.kill());
    }

    /* ---------- header goes light over dark sections ---------- */
    const head = $("[data-head]");
    const darkAreas = [$("[data-cols]"), $("[data-dark]")];
    const checkHead = () => {
      const y = 40;
      const on = darkAreas.some((el) => { const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y; });
      head.classList.toggle("is-light", on);
    };
    window.addEventListener("scroll", checkHead, { passive: true }); kills.push(() => window.removeEventListener("scroll", checkHead));
    checkHead();

    /* ---------- reveals ---------- */
    if (!RM) {
      ctx.add(() => {
        $$("[data-fade]").forEach((el) => {
          gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        $$("[data-lines]").forEach((el) => {
          if (el.closest("[data-copy]")) return;
          const w = splitWords(el);
          gsap.from(w, { yPercent: 100, opacity: 0, duration: 1, stagger: 0.02, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        });
        const par = $("[data-par] img");
        gsap.fromTo(par, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: "[data-par]", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad); kills.push(() => window.removeEventListener("load", onLoad));
    const t0 = window.setTimeout(() => { if (alive) ScrollTrigger.refresh(); }, 600);
    kills.push(() => clearTimeout(t0));

    return () => { alive = false; kills.forEach((f) => f()); ctx.revert(); R.classList.remove("is-static", "menu-open", "has-gl", "no-gl"); };
  }, []);

  const inList = !!prod && list.some((x) => x.p.id === prod.id);
  return (
    <div className={`lindgren ${pOpen || eOpen ? "drawer-open" : ""}`} ref={root}>
      <Header count={list.length} onEnquiry={() => { setPOpen(false); setEOpen(true); }} />
      <main className="lg-main">
        <div className="lg-intro">
          <Hero />
          <Collections />
        </div>
        <About />
        <Additions onOpen={openProduct} />
        <CollectionList />
        <Quote />
        <Steps />
        <Newsletter />
      </main>
      <Footer />
      <button className="lg-scrim" aria-label="Close panel" tabIndex={pOpen || eOpen ? 0 : -1} onClick={closeAll} />
      <ProductDrawer p={prod} open={pOpen} onClose={() => setPOpen(false)} onAdd={(p, o) => { onAdd(p, o); window.setTimeout(() => { setPOpen(false); setEOpen(true); }, 750); }} inList={inList} />
      <EnquiryDrawer open={eOpen} list={list} onClose={() => setEOpen(false)} onRemove={(id) => setList((l) => l.filter((x) => x.p.id !== id))} />
    </div>
  );
}
