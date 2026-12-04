"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scrollSnake, snakeStatic } from "@/lib/patterns/scroll-snake";
import { velocityRail } from "@/lib/patterns/velocity-rail";
import { setupChar, staticChar, quoteFace, type CharApi } from "./rigs";
import { Articles, Audience, Callout, Footer, Header, Hero, Numbers, Preloader, Timeline } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const setVw = () => R.style.setProperty("--vw", `${document.documentElement.clientWidth / 100}px`);
    setVw(); on("resize", setVw);
    history.scrollRestoration = "manual";

    /* ---------- menus (also in reduced motion) ---------- */
    $$("[data-dd]").forEach((it) => {
      let t: ReturnType<typeof setTimeout> | undefined;
      const open = () => { clearTimeout(t); $$("[data-dd].is-open").forEach((o) => o !== it && o.classList.remove("is-open")); it.classList.add("is-open"); };
      const close = () => { t = setTimeout(() => it.classList.remove("is-open"), 120); };
      it.addEventListener("mouseenter", open); it.addEventListener("mouseleave", close);
      it.addEventListener("focusin", open); it.addEventListener("focusout", close);
      kills.push(() => { it.removeEventListener("mouseenter", open); it.removeEventListener("mouseleave", close); it.removeEventListener("focusin", open); it.removeEventListener("focusout", close); });
    });
    const tog = $("[data-mtoggle]");
    const onTog = () => R.classList.toggle("menu-open");
    tog.addEventListener("click", onTog); kills.push(() => tog.removeEventListener("click", onTog));
    $$("[data-acc]").forEach((b) => {
      const li = b.parentElement!, body = b.nextElementSibling as HTMLElement;
      const f = () => {
        const open = !li.classList.contains("is-open");
        li.classList.toggle("is-open", open);
        body.style.height = open ? `${body.scrollHeight}px` : "0px";
      };
      b.addEventListener("click", f); kills.push(() => b.removeEventListener("click", f));
    });
    $$("[data-mpanel] a, .mnav_bar a").forEach((a) => { const f = () => R.classList.remove("menu-open"); a.addEventListener("click", f); kills.push(() => a.removeEventListener("click", f)); });

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static", "is-loaded");
      $$<SVGSVGElement>(".tw-fig").forEach(staticChar);
      snakeStatic($$<SVGPathElement>("[data-snake]"));
      $$("[data-reveal]").forEach((e) => (e.style.opacity = "1"));
      $$("[data-tile],[data-art]").forEach((e) => e.classList.add("is-inview"));
      return () => kills.forEach((k) => k());
    }

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      if (a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.6 }); else t.scrollIntoView({ behavior: "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- preloader (desktop only, like the reference) ---------- */
    const small = !FINE || innerWidth < 1000 || params.has("nopre");
    let preDur = 0;
    if (small) { R.classList.add("no-pre", "is-loaded"); }
    else {
      const line = $<SVGPathElement>("[data-pre-line]"), L = line.getTotalLength();
      gsap.set(line, { strokeDasharray: `${L} ${L + 2}`, strokeDashoffset: L });
      const tl = gsap.timeline();
      tl.set("[data-pre-wrap]", { opacity: 1 })
        .fromTo("[data-pre-wrap]", { yPercent: 15, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.inOut", duration: 1 }, 0)
        .to(line, { strokeDashoffset: L * 0.0, ease: "power1.inOut", duration: 1 }, 0)
        .fromTo($$("[data-pre-dot]")[0], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, 0.39)
        .fromTo($$("[data-pre-dot]")[1], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, 0.58)
        .fromTo("[data-pre-spark]", { scaleY: 0, transformOrigin: "50% 100%" }, { scaleY: 1, ease: "elastic.out(1,0.3)", duration: 1 }, 0.75)
        .to("[data-pre-wrap]", { yPercent: -15, ease: "power2.inOut", duration: 1 }, 1.3)
        .call(() => R.classList.add("is-loaded"), [], 1.25);
      preDur = 1.25;
      kills.push(() => tl.kill());
      lenis?.stop(); gsap.delayedCall(preDur + 0.4, () => lenis?.start());
    }

    /* ---------- hero: title stays put, shrinks and dims while the cream panel rises ---------- */
    const hero = $("[data-hero]");
    const stHero = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } })
      .fromTo("[data-hero-pin]", { y: 0 }, { y: () => hero.offsetHeight, ease: "none" }, 0)
      .fromTo("[data-hero-content]", { scale: 1 }, { scale: 0.8, ease: "none" }, 0)
      .fromTo("[data-hero-shade]", { opacity: 0 }, { opacity: 0.4, ease: "none" }, 0);
    kills.push(() => stHero.scrollTrigger?.kill());

    /* ---------- characters: rig when near, elastic reveal on first view ---------- */
    const apis = new Map<string, CharApi>();
    $$("[data-char]").forEach((wrap) => {
      const k = wrap.dataset.char!, svg = wrap.querySelector<SVGSVGElement>("svg.tw-fig")!;
      const inner = wrap.querySelector<HTMLElement>("[data-reveal]");
      const isHero = k === "panel";
      if (inner && k !== "fan") gsap.set(inner, { opacity: 0 });
      let revealed = false;
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        if (!apis.has(k)) { const a = setupChar(k, svg); if (a) apis.set(k, a); }
        if (!revealed && inner) {
          revealed = true;
          const delay = isHero ? 0.15 + preDur : 0.15;
          const tl = gsap.timeline({ delay });
          tl.fromTo(inner, { scale: 0.75, y: 100 }, { scale: 1, y: 0, duration: 1.75, ease: "elastic.out(1, 0.3)" }, 0)
            .fromTo(inner, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "power1.out" }, 0);
        }
      }, { rootMargin: "150px 0px" });
      io.observe(wrap);
      kills.push(() => io.disconnect());
    });
    kills.push(() => { apis.forEach((a) => a.kill()); apis.clear(); });
    const api = (k: string) => apis.get(k);

    // the whole cast sways a little against fast scrolling, like jelly on a moving plate
    if (lenis) {
      const leans = $$("[data-char] [data-reveal]").map((el) => gsap.quickTo(el, "rotation", { duration: 0.9, ease: "power3.out" }));
      const onV = (l: Lenis) => { const v = Math.max(-7, Math.min(7, l.velocity * 0.18)); leans.forEach((f) => f(-v)); };
      lenis.on("scroll", onV);
    }

    // hero lean with scroll
    const stLean = ScrollTrigger.create({ trigger: hero, start: "top top", end: "bottom top", onUpdate: (s) => api("panel")?.scroll?.(s.progress) });
    kills.push(() => stLean.kill());

    /* ---------- quote faces ---------- */
    const qa = $("[data-quote]");
    kills.push(quoteFace(qa.querySelector("svg")!, qa));
    const mrow = $(".mnav_contactrow");
    kills.push(quoteFace(mrow.querySelector("svg")!, mrow));

    /* ---------- the ribbon draws itself under the reader ---------- */
    const pathBox = $("[data-tl-path]");
    const mm = gsap.matchMedia();
    kills.push(() => mm.revert());
    mm.add({ d: "(min-width: 1000px)", m: "(max-width: 999px)" }, (ctx) => {
      const k = ctx.conditions!.d ? "d" : "m";
      const p = $<SVGPathElement>(`.snake-${k} [data-snake]`);
      const kill = scrollSnake(pathBox, [p], { line: k === "d" ? 0.7 : 0.62, min: 0.035, ease: 0.12 });
      return () => kill();
    });

    /* ---------- in-view flags (tiles, articles, waves) ---------- */
    const ioView = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-inview"); if (!(e.target as HTMLElement).dataset.wave) ioView.unobserve(e.target); } else if ((e.target as HTMLElement).dataset.wave !== undefined) e.target.classList.remove("is-inview"); }), { threshold: 0.25 });
    $$("[data-tile],[data-art],[data-wave]").forEach((e) => ioView.observe(e));
    kills.push(() => ioView.disconnect());

    /* ---------- parallax doodles and hills ---------- */
    const sts: ScrollTrigger[] = [];
    $$("[data-speed]").forEach((el) => {
      const s = parseFloat(el.dataset.speed!);
      const tw = gsap.fromTo(el, { y: () => s * innerHeight }, { y: () => -s * innerHeight, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
      sts.push(tw.scrollTrigger!);
    });
    const end = $("[data-tl-end]");
    sts.push(ScrollTrigger.create({ trigger: end, start: "top bottom", end: "bottom top", onUpdate: (s) => end.style.setProperty("--p", s.progress.toFixed(4)) }));

    /* skater rolls across its lane with scroll; plant and kite follow scroll */
    const lane = $("[data-skate-lane]"), sk = $(".ch-skater");
    const skTw = gsap.fromTo(sk, { x: 0 }, { x: () => lane.offsetWidth * (innerWidth < 1000 ? 0.34 : 0.56), ease: "none", scrollTrigger: { trigger: lane, start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true } });
    sts.push(skTw.scrollTrigger!);
    sts.push(ScrollTrigger.create({ trigger: ".ch-gardener", start: "top bottom", end: "center 35%", onUpdate: (s) => api("gardener")?.scroll?.(s.progress) }));
    sts.push(ScrollTrigger.create({ trigger: ".ch-kite", start: "top bottom", end: "bottom top", onUpdate: (s) => api("kite")?.scroll?.(s.progress) }));

    /* ---------- call-out: the fan pops up while the button is hovered ---------- */
    const co = $("[data-co]"), coBtn = $("[data-co-btn]");
    const coOn = () => co.classList.add("is-active"), coOff = () => co.classList.remove("is-active");
    coBtn.addEventListener("mouseenter", coOn); coBtn.addEventListener("mouseleave", coOff);
    kills.push(() => { coBtn.removeEventListener("mouseenter", coOn); coBtn.removeEventListener("mouseleave", coOff); });
    if (params.has("fan")) coOn();

    /* ---------- audience: inner parallax, ribbon text slides along its loop ---------- */
    const aud = $("[data-aud]");
    const audTl = gsap.timeline({ scrollTrigger: { trigger: aud, start: "top bottom", end: "bottom top", scrub: true } })
      .fromTo("[data-aud-img]", { yPercent: -5 }, { yPercent: 5, ease: "none" }, 0)
      .fromTo("[data-ribtxt]", { attr: { startOffset: "2%" } }, { attr: { startOffset: "34%" }, ease: "none" }, 0)
      .fromTo("[data-ribtxt2]", { attr: { startOffset: "60%" } }, { attr: { startOffset: "24%" }, ease: "none" }, 0);
    sts.push(audTl.scrollTrigger!);
    $$<SVGPathElement>("[data-rib],[data-rib2]").forEach((p, i) => {
      const L = p.getTotalLength();
      gsap.set(p, { strokeDasharray: `${L} ${L}` });
      const tw = gsap.fromTo(p, { strokeDashoffset: i ? -L : L }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: aud, start: "top 90%", end: "center center", scrub: true } });
      sts.push(tw.scrollTrigger!);
    });

    /* ---------- numbers: cards tilt in as they stack ---------- */
    $$("[data-ncard]").forEach((c, i) => {
      const tw = gsap.fromTo(c, { rotation: i % 2 ? 10 : -10, yPercent: 20 }, { rotation: 0, yPercent: 0, ease: "none", scrollTrigger: { trigger: c.parentElement, start: "top bottom", end: "top 30%", scrub: true } });
      sts.push(tw.scrollTrigger!);
    });
    kills.push(() => sts.forEach((s) => s.kill()));

    /* ---------- logo rails ---------- */
    $$("[data-rail]").forEach((r, i) => kills.push(velocityRail(r, { speed: i === 2 ? 0.6 : 0.35, direction: i === 1 ? -1 : 1, boost: 0.3, velocity: lenis ? () => lenis!.velocity : undefined })));

    const ro = () => ScrollTrigger.refresh();
    const t0 = setTimeout(ro, 600);
    kills.push(() => clearTimeout(t0));
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="thinkwell" ref={root}>
      <Preloader />
      <Header />
      <main>
        <Hero />
        <Timeline />
        <Callout />
        <Audience />
        <Numbers />
        <Articles />
        <Footer />
      </main>
    </div>
  );
}
