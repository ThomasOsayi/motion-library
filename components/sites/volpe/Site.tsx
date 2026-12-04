"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeHTrack } from "@/lib/patterns/h-track";
import { makeMagicCursor } from "@/lib/patterns/magic-cursor";
import { yearCountdown } from "@/lib/patterns/year-countdown";
import { BRAND } from "./content";
import { Chrome, Main, Menu, Preloader } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    let alive = true;
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    const chrome = $("[data-chrome]"), prog = $("[data-prog]"), thumb = $("[data-thumb]");
    const sections = $$(".vo-sec");
    const setProg = (p: number) => {
      prog.style.transform = `scaleY(${p})`;
      const tw = thumb.offsetWidth, W = thumb.parentElement!.offsetWidth;
      thumb.style.transform = `translateX(${p * (W - tw)}px)`;
    };

    /* ---------- fixed chrome takes the colour of the section under it ---------- */
    let curTh = "";
    const theme = () => {
      const d = innerWidth >= 900;
      const px = d ? 40 : innerWidth / 2, py = d ? innerHeight / 2 : 28;
      let th = "beige";
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.left <= px && r.right > px && r.top <= py && r.bottom > py) { th = (!d && s.dataset.thm) || s.dataset.th || "beige"; break; }
      }
      if (R.classList.contains("menu-open")) th = "menu";
      if (th !== curTh) { curTh = th; chrome.dataset.th = th; }
    };
    gsap.ticker.add(theme);
    kills.push(() => gsap.ticker.remove(theme));

    /* ---------- cursor ---------- */
    if (!RM) { const c = makeMagicCursor({ size: 100, zIndex: 9500 }); kills.push(() => c.kill()); }

    /* ---------- reduced motion: static vertical page ---------- */
    if (RM) {
      R.classList.add("is-static");
      $("[data-pre]").style.display = "none";
      wireMenu(null);
      const wrap = $("[data-wrap]");
      const wh = (e: WheelEvent) => { if (innerWidth < 900 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); wrap.scrollLeft += e.deltaY; };
      wrap.addEventListener("wheel", wh, { passive: false });
      kills.push(() => wrap.removeEventListener("wheel", wh));
      return () => { alive = false; kills.forEach((k) => k()); };
    }

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE) {
      lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.85, gestureOrientation: "both", smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };

    /* ---------- layouts: horizontal track on desktop, stacked on phones ---------- */
    let track: ReturnType<typeof makeHTrack> | null = null;
    const mm = gsap.matchMedia();
    kills.push(() => mm.revert());

    const riseSet = (el: HTMLElement) => gsap.set(el.children, { yPercent: 60, opacity: 0 });
    const rise = (el: HTMLElement) => gsap.to(el.children, { yPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out", stagger: 0.1 });

    mm.add({ d: "(min-width: 900px)", m: "(max-width: 899px)" }, (ctx) => {
      const d = ctx.conditions!.d;
      const sts: ScrollTrigger[] = [];
      let onReveal: (el: HTMLElement, f: () => void, at?: number) => void;
      if (d) {
        track = makeHTrack({ wrap: $("[data-wrap]"), track: $("[data-track]"), lenis, onUpdate: (p) => setProg(p) });
        onReveal = (el, f, at = 0.82) => track!.reveal(el, f, at);
        // images drift inside their frames
        $$("[data-px]").forEach((im) => track!.parallaxX(im, "-7%", "7%", im.parentElement!));
        // framed text boxes travel vertically while the page moves sideways
        $$("[data-py]").forEach((b) => track!.parallaxY(b, "34vh", "-30vh", b.parentElement!));
        $$("[data-py-s]").forEach((b) => track!.parallaxY(b, "12vh", "-12vh", b.parentElement!));
        const ring = $(".vo-compass_ring");
        const t = gsap.fromTo(ring, { rotate: -70 }, { rotate: 40, ease: "none", scrollTrigger: { trigger: $("[data-compass]"), containerAnimation: track.tween, start: "left right", end: "right left", scrub: true } });
        sts.push(t.scrollTrigger!);
        const heroArrow = $("[data-next]");
        const t2 = gsap.to(heroArrow, { x: () => -innerWidth * 0.35, ease: "none", scrollTrigger: { trigger: $(".s-hero"), containerAnimation: track.tween, start: "left left", end: "right left", scrub: true } });
        sts.push(t2.scrollTrigger!);
      } else {
        sts.push(ScrollTrigger.create({ start: 0, end: "max", onUpdate: (s) => setProg(s.progress) }));
        onReveal = (el, f, at = 0.85) => { sts.push(ScrollTrigger.create({ trigger: el, start: `top ${at * 100}%`, once: true, onEnter: f })); };
      }

      $$("[data-rise]").forEach((el) => { riseSet(el); onReveal(el, () => rise(el)); });
      // wine list rows: title rises, the badge is unmasked and its rule draws
      $$("[data-wl]").forEach((row, i) => {
        const t = $("[data-wt]", row), rd = row.querySelector<HTMLElement>("[data-wround]");
        gsap.set(t, { y: 30, opacity: 0 });
        if (rd) { gsap.set($(".wl_sep", rd), { scaleX: 0 }); gsap.set([$(".wl_top", rd)], { y: 15, opacity: 0 }); gsap.set([$(".wl_bot", rd)], { y: -15, opacity: 0 }); }
        onReveal(row, () => {
          const tl = gsap.timeline({ delay: i * 0.08 });
          tl.to(t, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" });
          if (rd) {
            tl.to($(".wl_mask", rd), { xPercent: 101, duration: 0.8, ease: "power3.inOut" }, 0.1)
              .to($(".wl_sep", rd), { scaleX: 1, duration: 0.6, ease: "power3.out" }, 0.6)
              .to([$(".wl_top", rd), $(".wl_bot", rd)], { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 0.7);
          }
        }, 0.9);
      });
      // timeline ticks grow, events fade in
      const time = $("[data-time]");
      gsap.set($$("[data-tick]", time), { scaleY: 0 });
      gsap.set($$(".arch_ev", time), { opacity: 0, y: 10 });
      onReveal(time, () => {
        gsap.to($$("[data-tick]", time), { scaleY: 1, duration: 0.7, ease: "power3.out", stagger: 0.025 });
        gsap.to($$(".arch_ev", time), { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.15, delay: 0.3 });
      }, 0.95);
      const cards = $$("[data-card]");
      gsap.set(cards, { y: 40, opacity: 0 });
      cards.forEach((c, i) => onReveal(c, () => gsap.to(c, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: d ? i * 0.12 : 0 }), 0.92));

      ScrollTrigger.refresh();
      return () => { sts.forEach((s) => s.kill()); track?.kill(); track = null; };
    });

    /* ---------- go-to buttons ---------- */
    const go = (x: number) => {
      if (track) track.scrollToX(x, 2);
      else if (lenis) lenis.scrollTo(x, { duration: 1.6 });
      else scrollTo({ top: x, behavior: "smooth" });
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-next],[data-to]");
      if (!el) return;
      e.preventDefault();
      if (el.hasAttribute("data-next")) {
        const s2 = sections[1];
        go(track ? s2.offsetLeft : s2.getBoundingClientRect().top + scrollY - 56);
      } else go(0);
    };
    R.addEventListener("click", onClick); kills.push(() => R.removeEventListener("click", onClick));
    const onKey = (e: KeyboardEvent) => {
      if (!track || R.classList.contains("is-locked")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(track.x + (e.key === "ArrowRight" ? 1 : -1) * innerWidth * 0.6); }
    };
    addEventListener("keydown", onKey); kills.push(() => removeEventListener("keydown", onKey));

    /* ---------- hero: slow crossfading stills with a push-in ---------- */
    const slides = $$("[data-slide]");
    gsap.set(slides, { opacity: 0 }); gsap.set(slides[0], { opacity: 1 });
    const show = gsap.timeline({ repeat: -1 });
    slides.forEach((s, i) => {
      const n = slides[(i + 1) % slides.length];
      show.fromTo($("img", s), { scale: 1.1 }, { scale: 1, duration: 7, ease: "none" }, i * 6)
        .to(n, { opacity: 1, duration: 1.4, ease: "power1.inOut", onStart: () => { gsap.set(n, { zIndex: 2 }); gsap.set(s, { zIndex: 1 }); } }, i * 6 + 5.4)
        .set(s, { opacity: 0 }, i * 6 + 6.8);
    });
    kills.push(() => show.kill());

    /* ---------- menu ---------- */
    wireMenu(lock);

    /* ---------- preloader: crest, year runs down to the founding year, red wipe ---------- */
    const heroLines = $$("[data-hl]"), arrow = $("[data-next]");
    const intro = () => {
      gsap.fromTo(heroLines, { yPercent: 110 }, { yPercent: 0, duration: 1.2, ease: "power3.out", stagger: 0.12 });
      gsap.fromTo(arrow, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 });
      gsap.fromTo($$(".vo-side > *"), { opacity: 0 }, { opacity: 1, duration: 0.8, stagger: 0.1, delay: 0.2 });
    };
    const pre = $("[data-pre]");
    if (params.get("intro") === "0") { pre.style.display = "none"; intro(); }
    else {
      lock(true);
      gsap.set(heroLines, { yPercent: 110 });
      const mask = $("[data-pre-mask]");
      const tl = gsap.timeline({ onComplete: () => { if (!alive) return; pre.style.display = "none"; lock(false); } });
      tl.to(".vo-pre_crest", { opacity: 0.2, duration: 0.3, ease: "power3.in" }, 0.3)
        .add(yearCountdown($("[data-pre-year]"), { to: BRAND.founded, count: 1.5, ease: "power1.inOut" }), 0.4)
        .fromTo(mask, { yPercent: 100 }, { yPercent: 0, duration: 0.25, ease: "power3.out" }, "+=0.35")
        .set(pre, { backgroundColor: "transparent" })
        .set([".vo-pre_crest", "[data-pre-year]"], { opacity: 0 })
        .to(mask, { yPercent: -100, duration: 0.3, ease: "power3.in" }, "+=0.6")
        .add(intro, "-=0.15");
      kills.push(() => tl.kill());
    }

    return () => { alive = false; kills.forEach((k) => k()); };

    function wireMenu(lk: ((v: boolean) => void) | null) {
      const menu = $("[data-menu]"), ham = $("[data-ham]"), close = $("[data-close]");
      const items = $$("[data-mi]", menu), lines = $$("[data-ml]", menu);
      let open = false, tl: gsap.core.Timeline | null = null;
      const set = (v: boolean) => {
        open = v; tl?.kill();
        R.classList.toggle("menu-open", v);
        menu.setAttribute("aria-hidden", String(!v));
        lk?.(v);
        if (RM) { menu.style.visibility = v ? "visible" : "hidden"; menu.style.opacity = v ? "1" : "0"; return; }
        if (v) {
          tl = gsap.timeline()
            .set(menu, { visibility: "visible" })
            .to(menu, { opacity: 1, duration: 0.45, ease: "power2.out" })
            .fromTo(lines, { scaleX: 0 }, { scaleX: 1, duration: 0.8, stagger: 0.05, ease: "power2.out" }, 0.15)
            .fromTo(items, { y: 30, rotation: 2, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.8, ease: "power2.out", stagger: 0.06 }, 0.2)
            .fromTo(close, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" }, 0.3);
        } else {
          tl = gsap.timeline()
            .to(items, { y: -30, rotation: -2, opacity: 0, duration: 0.5, ease: "power2.in", stagger: 0.03 })
            .to(close, { opacity: 0, duration: 0.3 }, 0)
            .to(menu, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, "-=0.2")
            .set(menu, { visibility: "hidden" });
        }
      };
      const tg = () => set(!open);
      const cl = () => set(false);
      const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && open) set(false); };
      const nav = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("a")) { e.preventDefault(); set(false); } };
      ham.addEventListener("click", tg); close.addEventListener("click", cl); addEventListener("keydown", esc); menu.addEventListener("click", nav);
      kills.push(() => { ham.removeEventListener("click", tg); close.removeEventListener("click", cl); removeEventListener("keydown", esc); menu.removeEventListener("click", nav); });
    }
  }, []);

  return (
    <div className="volpe" ref={root}>
      <Preloader />
      <Chrome />
      <Menu />
      <Main />
    </div>
  );
}
