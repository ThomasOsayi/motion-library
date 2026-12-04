"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { attachFlipDock } from "@/lib/patterns/flip-dock";
import { attachLapPalette, makeLoopLenis } from "@/lib/patterns/lap-palette";
import { Band, Dock, FootLinks, Hero, Loader, Manifesto, Menu, Services, Shop, Wall } from "./Sections";
import { PALETTES } from "./content";

gsap.registerPlugin(ScrollTrigger);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    const listen = (el: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions) => { el.addEventListener(ev, fn, o); kills.push(() => el.removeEventListener(ev, fn, o)); };
    const desk = () => innerWidth > 991;

    /* ---------- service tabs: hovering a tab zooms its photo ---------- */
    $$("[data-zoom]").forEach((a) => {
      const im = $(`[data-zoom-img="${a.dataset.zoom}"]`);
      listen(a, "mouseenter", () => im?.classList.add("is-zoom"));
      listen(a, "mouseleave", () => im?.classList.remove("is-zoom"));
    });

    let lenis: ReturnType<typeof makeLoopLenis>["lenis"] | null = null;
    const menu = wireMenu();

    if (RM) {
      R.classList.add("is-static");
      return () => kills.forEach((k) => k());
    }

    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const loop = makeLoopLenis();
    lenis = loop.lenis;
    kills.push(loop.kill);

    const ctx = gsap.context(() => {
      /* ---------- badge hops between docking slots ---------- */
      const dock = attachFlipDock({
        el: $("[data-badge]"), home: $("[data-dock]"),
        stops: [
          { trigger: $("[data-dock-1]"), slot: $('[data-slot="1"]'), start: "top 70%" },
          { trigger: $("[data-dock-2]"), slot: $('[data-slot="2"]'), start: "top center" },
          { trigger: $("[data-dock-3]"), slot: $('[data-slot="3"]'), start: "top center", end: "bottom center" },
        ],
        enabled: () => innerWidth > 768,
        duration: 1.8,
      });
      kills.push(() => dock.kill());

      /* ---------- polaroid wall: cards drift at their own speeds ---------- */
      gsap.matchMedia().add("(min-width: 992px)", () => {
        $$("[data-card]").forEach((c) => {
          const s = parseFloat(c.dataset.card || "1");
          gsap.fromTo(c, { y: () => innerWidth * 0.09 * s }, {
            y: () => -innerWidth * 0.09 * s, ease: "none",
            scrollTrigger: { trigger: "[data-dock-3]", start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true },
          });
        });
      });

      /* ---------- every lap of the endless page gets a new colour pair ---------- */
      const lap = attachLapPalette({ root: R, clone: $('[data-hero="clone"]'), palettes: PALETTES, vars: { dark: "--bv-dk", light: "--bv-lt" }, duration: 1.2 });
      kills.push(() => lap.kill());
    }, R);
    kills.push(() => ctx.revert());

    /* ---------- loader: neighbourhood cards drop away one by one, then the stack lifts ---------- */
    const ld = $("[data-ld]");
    if (params.get("intro") === "0") ld.style.display = "none";
    else {
      lenis.stop();
      const items = $$("[data-ld-i]").reverse();
      const timers: number[] = [];
      items.forEach((it, i) => { if (i < items.length - 1) timers.push(window.setTimeout(() => { it.style.opacity = "0"; }, 400 + i * 250)); });
      timers.push(window.setTimeout(() => {
        gsap.to(ld, { yPercent: -100, duration: 1, ease: "power3.inOut", onComplete: () => { ld.style.display = "none"; lenis?.start(); ScrollTrigger.refresh(); } });
      }, 400 + (items.length - 1) * 300));
      kills.push(() => timers.forEach(clearTimeout));
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());

    /* ---------- location menu overlay ---------- */
    function wireMenu() {
      const M = $("[data-menu]"), sc = $("[data-menu-scroll]"), cur = $("[data-mcursor]");
      let open = false, openCity: HTMLElement | null = null, openSpot: HTMLElement | null = null;
      const cityH = () => (desk() ? innerWidth * 0.082 : 0);
      const spotH = () => innerWidth * 0.06;
      function show(e?: Event) {
        e?.preventDefault();
        if (open) return;
        open = true;
        M.hidden = false;
        sc.scrollTop = 0;
        R.classList.add("is-locked");
        lenis?.stop();
        const tl = gsap.timeline();
        tl.fromTo(M, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "power2.out" })
          .fromTo($$("[data-line]", M), { width: "0%" }, { width: "100%", duration: 0.4, ease: "power2.out", stagger: 0.03 }, "-=0.4")
          .fromTo($$("[data-mcity-name]", M), { yPercent: 100 }, { yPercent: 0, duration: 0.4, ease: "power2.out", stagger: 0.03 }, "<");
        $("[data-close-menu]", M).focus({ preventScroll: true });
      }
      function hide() {
        if (!open) return;
        gsap.to(M, { opacity: 0, duration: 0.8, ease: "power2.out", onComplete: () => {
          M.hidden = true; open = false; R.classList.remove("is-locked"); lenis?.start();
          if (openSpot) closeSpot(openSpot, true);
          if (openCity) { gsap.set(openCity, { height: cityH() || "auto" }); openCity = null; }
        } });
      }
      function closeSpot(s: HTMLElement, instant = false) {
        const d = instant ? 0 : 0.8;
        gsap.to(s, { height: spotH(), duration: d, ease: "power2.inOut" });
        gsap.to($("[data-spot-banner]", s), { height: 0, duration: d, ease: "power2.inOut" });
        s.classList.remove("is-open");
        if (openSpot === s) openSpot = null;
      }
      $$("[data-open-menu]").forEach((b) => listen(b, "click", show));
      listen($("[data-close-menu]", M), "click", hide);
      listen(document, "keydown", ((e: KeyboardEvent) => { if (e.key === "Escape") hide(); }) as EventListener);
      $$("[data-mcity]", M).forEach((c) => {
        listen($("[data-mcity-head]", c), "click", (e) => {
          if (!desk()) return;
          e.stopPropagation();
          if (openSpot) closeSpot(openSpot);
          if (openCity && openCity !== c) gsap.to(openCity, { height: cityH(), duration: 0.8, ease: "power2.inOut" });
          if (openCity === c) { gsap.to(c, { height: cityH(), duration: 0.8, ease: "power2.inOut" }); openCity = null; }
          else { gsap.to(c, { height: c.scrollHeight, duration: 0.8, ease: "power2.inOut", onComplete: () => { c.style.height = "auto"; } }); openCity = c; }
        });
        $$("[data-spot]", c).forEach((s) => listen(s, "click", (e) => {
          if (!desk()) return;
          e.stopPropagation();
          if (openSpot && openSpot !== s) closeSpot(openSpot);
          if (openSpot === s) { closeSpot(s); return; }
          gsap.to(s, { height: innerHeight * 0.6, duration: 0.8, ease: "power2.inOut" });
          gsap.to($("[data-spot-banner]", s), { height: innerHeight * 0.6, duration: 0.8, ease: "power2.inOut" });
          s.classList.add("is-open");
          openSpot = s;
        }));
      });
      /* round "visit" cursor over an open banner */
      let shown = false;
      listen(M, "mousemove", ((e: MouseEvent) => {
        const over = !!(openSpot && (e.target as HTMLElement).closest("[data-spot]") === openSpot);
        if (over !== shown) {
          shown = over;
          gsap.to(cur, { scale: over ? 1 : 0, opacity: over ? 1 : 0, duration: over ? 0.6 : 0.4, ease: over ? "elastic.out(1, 0.9)" : "power2.out" });
        }
        const w = cur.offsetWidth;
        gsap.to(cur, { x: e.clientX - w / 2, y: e.clientY - w / 2, duration: 0.4, ease: "power2.out" });
      }) as EventListener);
      return { show, hide };
    }
  }, []);

  return (
    <div ref={root} className="brava" style={{ ["--bv-dk" as string]: "#0d4b36", ["--bv-lt" as string]: "#c2d4a4" }}>
      <Loader />
      <Menu />
      <Dock />
      <main>
        <Hero />
        <Services />
        <Manifesto />
        <Shop />
        <Wall />
        <Band />
        <FootLinks />
        <Hero clone />
      </main>
    </div>
  );
}
