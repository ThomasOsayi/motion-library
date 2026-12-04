"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { buildGoldenGrid, drawGoldenGrid } from "@/lib/patterns/golden-grid";
import { chapterRail, chromeZones } from "@/lib/patterns/chapter-rail";
import { wordOrbit } from "@/lib/patterns/word-orbit";
import { makeSnowfall } from "@/lib/patterns/snowfall";
import { makeTyper } from "@/lib/patterns/typer";
import { Chrome, Footer, Main } from "./Sections";
import { PROMPTS } from "./content";

gsap.registerPlugin(ScrollTrigger);

const EASE = "cubic-bezier(.4,0,.2,1)";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o));
    };
    history.scrollRestoration = "manual";
    const desk = () => innerWidth >= 1024;

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const go = (el: HTMLElement | number) => {
      if (lenis) lenis.scrollTo(el, { duration: 1.4, offset: 0 });
      else if (typeof el === "number") scrollTo({ top: el, behavior: RM ? "auto" : "smooth" });
      else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    const lock = (v: boolean) => { document.documentElement.classList.toggle("relay-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };

    /* ---------- anchors ---------- */
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hasAttribute("data-rail-link")) return;
      const id = a.hash.slice(1);
      e.preventDefault();
      closeAll();
      if (id === "top" || !id) { go(0); return; }
      const t = document.getElementById(id); if (!t) return;
      if (id === "rail") { (R.querySelector<HTMLElement>("[data-rail-link]"))?.focus(); return; }
      go(t);
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- menus: editions dropdown, search, phone menu ---------- */
    const dd = $("[data-dd]"), ddBtn = $("[data-dd-btn]");
    const search = $("[data-search]"), sInput = $<HTMLInputElement>("[data-search-input]");
    const menu = $("[data-menu]"), menuBtn = $("[data-menu-btn]");
    const setDD = (v: boolean) => { dd.classList.toggle("is-open", v); ddBtn.setAttribute("aria-expanded", String(v)); };
    const setSearch = (v: boolean) => {
      search.classList.toggle("is-open", v); search.setAttribute("aria-hidden", String(!v));
      if (v) { setMenu(false); setDD(false); setTimeout(() => sInput.focus(), 60); lock(true); } else lock(R.classList.contains("menu-open"));
    };
    const setMenu = (v: boolean) => {
      R.classList.toggle("menu-open", v); menu.setAttribute("aria-hidden", String(!v)); menuBtn.setAttribute("aria-expanded", String(v)); lock(v);
      if (v && !RM) gsap.fromTo($$(".menu__list li", menu), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.03 });
    };
    function closeAll() { setDD(false); if (search.classList.contains("is-open")) setSearch(false); if (R.classList.contains("menu-open")) setMenu(false); }
    ddBtn.addEventListener("click", (e) => { e.stopPropagation(); setDD(!dd.classList.contains("is-open")); });
    if (FINE) { dd.addEventListener("mouseenter", () => setDD(true)); dd.addEventListener("mouseleave", () => setDD(false)); }
    const docClick = (e: MouseEvent) => { if (!dd.contains(e.target as Node)) setDD(false); };
    document.addEventListener("click", docClick); kills.push(() => document.removeEventListener("click", docClick));
    $$("[data-search-open]").forEach((b) => b.addEventListener("click", () => setSearch(true)));
    $("[data-search-close]").addEventListener("click", () => setSearch(false));
    search.addEventListener("click", (e) => { if (e.target === search) setSearch(false); });
    menuBtn.addEventListener("click", () => setMenu(!R.classList.contains("menu-open")));
    const items = $$("[data-search-res] li"), empty = $("[data-search-empty]");
    const filter = () => {
      const q = sInput.value.trim().toLowerCase(); let n = 0;
      items.forEach((li) => { const hit = !q || li.dataset.text!.includes(q); li.hidden = !hit; if (hit) n++; });
      empty.style.display = n ? "none" : "block";
    };
    sInput.addEventListener("input", filter); filter();
    on("keydown", (e) => {
      if (e.key === "Escape") closeAll();
      if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && document.activeElement !== sInput) { e.preventDefault(); setSearch(true); }
    });

    /* ---------- fixed chrome follows the colour zone under it ---------- */
    const hdr = $("[data-hdr]"), railTitle = $("[data-rail-title]"), railLow = $("[data-rail-low]");
    const zones = chromeZones([
      { el: hdr, y: () => 25, x: () => innerWidth / 2 },
      { el: railTitle, y: () => 90, x: () => 60 },
      { el: railLow, y: () => innerHeight - 170, x: () => 60 },
    ], R);
    kills.push(zones.kill);

    /* ---------- chapter rail ---------- */
    const killRail = chapterRail({
      links: $$("[data-rail-link]"),
      sections: $$("[data-ch]"),
      probe: 0.45,
      scrollTo: (el) => go(el),
    });
    kills.push(killRail);
    const hero = $("[data-hero]");
    const past = () => R.classList.toggle("past-hero", scrollY > hero.offsetHeight - innerHeight * 0.35);
    on("scroll", past, { passive: true }); past();

    /* ---------- hero backdrop ---------- */
    const grid = $<SVGSVGElement>("[data-grid]");
    const build = () => buildGoldenGrid(grid, { frame: { w: 340, h: 464 }, stroke: "#f7f7ee", opacity: 0.14 });
    build();
    let lw = innerWidth;
    on("resize", () => { if (innerWidth !== lw || FINE) { lw = innerWidth; build(); gsap.set($$("[data-gg]", grid), { strokeDashoffset: 0, strokeDasharray: 1 }); } });
    const snow = makeSnowfall($<HTMLCanvasElement>("[data-snow]"), { density: desk() ? 0.00011 : 0.00016, glints: desk() ? 16 : 9 });
    kills.push(snow.kill);

    /* ---------- typer + orbit (both run in reduced motion too, typer slowed) ---------- */
    const tEl = $("[data-typer]");
    const typer = makeTyper(tEl, PROMPTS, { type: RM ? 0 : 38, back: 18, hold: 2200 });
    kills.push(typer.destroy);
    if (!RM) kills.push(wordOrbit($("[data-orbit]"), { radius: 0.44, aspect: desk() ? 1.9 : 1.15, speed: 0.14, links: 2, minScale: 0.34 }));

    // film: fake playback bar
    const film = $("[data-film]"), fbar = $("[data-film-bar]");
    let ftw: gsap.core.Tween | null = null;
    $("[data-film-play]").addEventListener("click", () => {
      const playing = film.classList.toggle("is-playing");
      if (playing) ftw = gsap.to(fbar, { scaleX: 1, duration: 24, ease: "none", onComplete: () => { film.classList.remove("is-playing"); gsap.set(fbar, { scaleX: 0 }); } });
      else ftw?.pause();
    });

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static");
      snow.setAlpha(0.6);
      return () => kills.forEach((k) => k());
    }

    const ctx = gsap.context(() => {
      /* intro: grid draws, frame draws, title rises */
      const intro = gsap.timeline({ delay: 0.15 });
      intro.add(drawGoldenGrid(grid, { duration: 1.9, stagger: 0.035 }), 0)
        .fromTo("[data-frame]", { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.4, ease: "power2.inOut" }, 0.35)
        .from("[data-hero-title] .ln > span", { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.08 }, 0.9)
        .from(".hdr > *", { y: -14, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }, 1.1)
        .fromTo("[data-hero-hint]", { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.8);

      /* hero scroll: the painting opens out of the frame, then the title travels to the rail */
      const art = $("[data-hero-art]"), title = $("[data-hero-title]");
      const mask = { r: 0 };
      const setR = () => art.style.setProperty("--r", `${mask.r}%`);
      setR();
      snow.setAlpha(0.25);
      const mm = gsap.matchMedia();
      mm.add({ d: "(min-width: 1024px)", m: "(max-width: 1023px)" }, (c) => {
        const d = c.conditions!.d;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true,
            onUpdate: (s) => { snow.setAlpha(0.25 + Math.min(1, s.progress * 2) * 0.75); R.classList.toggle("title-docked", d && s.progress > 0.985); },
          },
        });
        tl.to(mask, { r: 120, ease: "power1.in", duration: 0.55, onUpdate: setR }, 0)
          .fromTo(art.querySelector("img"), { scale: 1.18 }, { scale: 1, ease: "none", duration: 0.75 }, 0)
          .to(grid, { opacity: 0.25, duration: 0.4 }, 0.1)
          .to("[data-hero-hint]", { opacity: 0, duration: 0.1 }, 0);
        if (d) {
          const delta = () => {
            const a = title.getBoundingClientRect(), b = railTitle.getBoundingClientRect();
            const cur = gsap.getProperty(title, "x") as number, cy = gsap.getProperty(title, "y") as number;
            return { x: b.left - (a.left - cur), y: b.top - (a.top - cy) };
          };
          tl.to(".hero__frameline", { opacity: 0, duration: 0.25 }, 0.55)
            .to("[data-hero-sub]", { opacity: 0, duration: 0.15 }, 0.5)
            .to(title, { x: () => delta().x, y: () => delta().y, ease: "power2.inOut", duration: 0.42 }, 0.56)
            .to(grid, { opacity: 0, duration: 0.3 }, 0.6);
        } else {
          tl.to(".hero__frameline, [data-hero-sub]", { opacity: 0.0, duration: 0.3 }, 0.55)
            .to(title, { y: -30, opacity: 0.0, duration: 0.3 }, 0.62);
        }
        return () => R.classList.remove("title-docked");
      });

      /* chapters: art eases in, title letters rise */
      $$("[data-ch]").forEach((ch) => {
        const im = $("[data-ch-art] img", ch), head = $(".ch__head", ch), t = $("[data-ch-title]", ch);
        gsap.fromTo(im, { scale: 1.14 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ch, start: "top bottom", end: () => `top+=${head.offsetHeight} top`, scrub: true } });
        const txt = t.textContent || "";
        t.setAttribute("aria-label", txt);
        t.innerHTML = txt.split("").map((c) => `<span class="chr" aria-hidden="true">${c === " " ? "&nbsp;" : c}</span>`).join("");
        gsap.from($$(".chr", t), { yPercent: 100, opacity: 0, duration: 1.1, ease: "power4.out", stagger: 0.035, scrollTrigger: { trigger: t, start: "top 88%", once: true } });
        gsap.to(t, { yPercent: -40, ease: "none", scrollTrigger: { trigger: head, start: "top top", end: "bottom top", scrub: true } });
      });

      /* generic reveals */
      $$("[data-rv]").forEach((el) => {
        gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      /* brief cards fan out as they scroll through */
      const fan = $$("[data-brief]");
      gsap.fromTo(fan, { rotate: 0, xPercent: (i) => -(i - (fan.length - 1) / 2) * 60 }, {
        rotate: (i) => (i - (fan.length - 1) / 2) * 5, xPercent: 0, ease: "power2.out",
        scrollTrigger: { trigger: "[data-fan]", start: "top 85%", end: "center 45%", scrub: 0.8 },
      });

      /* release bars grow */
      gsap.from("[data-rel]", { scaleX: 0, transformOrigin: "0 50%", duration: 1.1, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: ".rel", start: "top 75%", once: true } });

      /* to-do ticks */
      const todos = $$("[data-todo]");
      ScrollTrigger.create({ trigger: "#copilot-plans", start: "top 70%", once: true, onEnter: () => todos.forEach((t, i) => setTimeout(() => t.classList.add("done"), 600 + i * 700)) });
    }, R);
    kills.push(() => ctx.revert());

    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe($("#main")); kills.push(() => ro.disconnect());
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => { kills.forEach((k) => k()); lock(false); };
  }, []);

  return (
    <div className="relay" ref={root} style={{ ["--ease" as string]: EASE }}>
      <Chrome />
      <Main />
      <Footer />
    </div>
  );
}
