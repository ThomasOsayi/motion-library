"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { swingLabels } from "@/lib/patterns/swing-label";
import { makeRadialMarquee } from "@/lib/patterns/radial-marquee";
import { ringLock } from "@/lib/patterns/ring-lock";
import { drumSlider } from "@/lib/patterns/drum-slider";
import { arcSlider } from "@/lib/patterns/arc-slider";
import { flickCards } from "@/lib/patterns/flick-cards";
import { makeTyper } from "@/lib/patterns/typer";
import { makeGlobe } from "./globe";
import { Chrome, Main } from "./Sections";
import { REVIEWS, SHOWCASE, WHEEL, img } from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o));
    };
    const onEl = (el: EventTarget, e: string, f: EventListener, o?: AddEventListenerOptions) => { el.addEventListener(e, f, o); kills.push(() => el.removeEventListener(e, f, o)); };
    CustomEase.create("osmo", "0.625, 0.05, 0, 1");
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const ctx = gsap.context(() => {}, R);
    kills.push(() => ctx.revert());
    const nav = $("[data-nav]");

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ lerp: 0.165, wheelMultiplier: 1.25 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(500, 33);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lockScroll = (v: boolean) => { if (lenis) (v ? lenis.stop() : lenis.start()); R.classList.toggle("is-locked", v); };
    onEl(R, "click", ((e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1));
      e.preventDefault();
      closeNav();
      if (!t) return;
      if (lenis) lenis.scrollTo(t, { offset: a.hash === "#top" ? 0 : -20, duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    }) as EventListener);

    /* ---------- buttons: swinging labels ---------- */
    if (!RM) kills.push(swingLabels(R, { step: 20, duration: 0.5, ease: "osmo" }));

    /* ---------- nav: scroll state, section theme, menu ---------- */
    let lastY = 0;
    const navScroll = () => {
      const y = scrollY;
      if (Math.abs(y - lastY) >= 10 || y < 10) { nav.dataset.scrolled = y > 50 ? "true" : "false"; lastY = y; }
      const mid = (nav.querySelector(".nav-top") as HTMLElement).getBoundingClientRect();
      const m = mid.top + mid.height / 2;
      for (const s of $$("[data-theme-section]")) {
        const r = s.getBoundingClientRect();
        if (r.top <= m && r.bottom >= m) { const t = s.dataset.themeSection!; if (nav.dataset.navTheme !== t) nav.dataset.navTheme = t; break; }
      }
    };
    on("scroll", navScroll, { passive: true });
    navScroll();
    const toggle = $("[data-nav-toggle]");
    function openNav() { nav.dataset.navStatus = "on"; R.classList.add("nav-open"); toggle.setAttribute("aria-expanded", "true"); lockScroll(true); }
    function closeNav() { if (nav.dataset.navStatus !== "on") return; nav.dataset.navStatus = "off"; R.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); lockScroll(false); }
    onEl(toggle, "click", () => (nav.dataset.navStatus === "on" ? closeNav() : openNav()));
    onEl($("[data-nav-dim]"), "click", closeNav);
    on("keydown", (e) => { if (e.key === "Escape") { closeNav(); closeModal(); } });

    /* ---------- modals ---------- */
    let openModalEl: HTMLElement | null = null;
    let reelTl: gsap.core.Timeline | null = null;
    function openModal(name: string) {
      const m = $(`[data-modal="${name}"]`);
      openModalEl = m; m.setAttribute("aria-hidden", "false"); m.dataset.status = "on"; lockScroll(true);
      if (name === "reel") startReel();
      (m.querySelector("[data-modal-close].modal-x") as HTMLElement)?.focus({ preventScroll: true });
    }
    function closeModal() {
      if (!openModalEl) return;
      openModalEl.setAttribute("aria-hidden", "true"); openModalEl.dataset.status = "off";
      if (openModalEl.dataset.modal === "reel") reelTl?.pause();
      openModalEl = null; lockScroll(nav.dataset.navStatus === "on");
    }
    $$("[data-modal-open]").forEach((b) => onEl(b, "click", () => openModal(b.dataset.modalOpen!)));
    $$("[data-modal-close]").forEach((b) => onEl(b, "click", closeModal));
    // reel: a small slideshow of the resources with a progress bar
    const shots = $$("[data-reel-shot]"), bar = $("[data-reel-bar]"), time = $("[data-reel-time]"), pp = $("[data-reel-pp]");
    function startReel() {
      if (!reelTl) {
        const D = 2.4;
        reelTl = gsap.timeline({ repeat: -1, onUpdate: () => {
          const t = reelTl!.time(), d = reelTl!.duration();
          bar.style.transform = `scaleX(${t / d})`;
          const s = Math.floor(t * 4.2); time.textContent = `00:${String(Math.min(59, s)).padStart(2, "0")}`;
        } });
        gsap.set(shots, { autoAlpha: 0 });
        shots.forEach((s, i) => {
          reelTl!.fromTo(s, { autoAlpha: 0, scale: 1.08, rotate: -3 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.5, ease: "osmo" }, i * D)
            .to(s, { autoAlpha: 0, scale: 0.96, rotate: 3, duration: 0.4, ease: "osmo" }, i * D + D - 0.4);
        });
      }
      reelTl.play(0); pp.classList.remove("is-paused");
    }
    onEl(pp, "click", () => { if (!reelTl) return; reelTl.paused(!reelTl.paused()); pp.classList.toggle("is-paused", reelTl.paused()); });
    // resources-used modal for the showcase
    const uTitle = $("[data-used-title]"), uBy = $("[data-used-by]"), uList = $("[data-used-list]");
    $$("[data-used-open]").forEach((b) => onEl(b, "click", (e) => {
      e.stopPropagation();
      const s = SHOWCASE[+b.dataset.usedOpen!];
      uTitle.textContent = s.name; uBy.textContent = `Built by ${s.handle}`;
      uList.innerHTML = s.res.map((r, i) => `<li style="--i:${i}"><span class="used-thumb"><img src="${img(["m1.jpg", "m2.jpg", "m3.jpg"][i % 3])}" alt=""/></span><span>${r}</span><span class="tag" data-theme="grey">${WHEEL[i % WHEEL.length].t.split(" ")[0]}</span></li>`).join("");
      openModal("used");
    }));

    /* ---------- custom cursor (zones) ---------- */
    const cur = $("[data-cursor]");
    if (FINE) {
      gsap.set(cur, { xPercent: -50, yPercent: -50 });
      const qx = gsap.quickTo(cur, "x", { duration: 0.3, ease: "power3" }), qy = gsap.quickTo(cur, "y", { duration: 0.3, ease: "power3" });
      $$("[data-cursor-zone]").forEach((z) => {
        const kind = z.matches("[data-updates],[data-tst]") ? "arrow" : "drag";
        const move = (e: PointerEvent) => {
          qx(e.clientX); qy(e.clientY);
          if (kind === "arrow") { const r = z.getBoundingClientRect(); cur.dataset.dir = e.clientY < r.top + r.height / 2 ? "up" : "down"; }
        };
        onEl(z, "pointerenter", ((e: PointerEvent) => {
          gsap.set(cur, { x: e.clientX, y: e.clientY }); qx(e.clientX); qy(e.clientY);
          cur.dataset.zone = z.dataset.cursorZone!; cur.dataset.kind = kind; cur.dataset.on = "true"; move(e);
        }) as EventListener);
        onEl(z, "pointermove", move as EventListener);
        onEl(z, "pointerleave", () => { cur.dataset.on = "false"; });
        onEl(z, "pointerdown", () => cur.classList.add("is-down"));
        onEl(z, "pointerup", () => cur.classList.remove("is-down"));
      });
      // hide the circle over real buttons inside zones
      $$("[data-cursor-zone] a, [data-cursor-zone] button:not([data-drum-prev]):not([data-drum-next])").forEach((b) => {
        onEl(b, "pointerenter", () => cur.classList.add("is-hidden"));
        onEl(b, "pointerleave", () => cur.classList.remove("is-hidden"));
      });
    }

    /* ---------- radial marquee (hero wheel) ---------- */
    const wheel = $("[data-rmq-wheel]"), circle = $("[data-rmq-circle]");
    const rmq = makeRadialMarquee(wheel, $$("[data-rmq-item]"), { period: 90, radius: () => circle.offsetWidth * 0.5 - $("[data-rmq-item]").offsetHeight * 0.7 });
    kills.push(() => rmq.kill());
    if (RM) rmq.kill();
    if (lenis) lenis.on("scroll", (l: Lenis) => rmq.kick(l.velocity * 0.5));

    /* ---------- reel row reveal ---------- */
    const reelVis = $("[data-reel-visual]");
    if (!RM) {
      gsap.set(reelVis, { width: "0em" });
      gsap.timeline({ defaults: { duration: 1, ease: "osmo" }, scrollTrigger: { trigger: "[data-reel-row]", start: "top 70%", once: true } })
        .to(reelVis, { width: "16em" })
        .from(".reel-circle", { rotate: 180, scale: 0.5, duration: 1.4 }, "<")
        .from("[data-reel-text]", { autoAlpha: 0 }, "<+=0.5")
        .from("[data-reel-scribble]", { autoAlpha: 0, yPercent: 25, rotate: 3 }, "<+=0.4");
    }

    /* ---------- founders: ring lock ---------- */
    const card = $("[data-about-card]"), indPaths = $$("[data-about-ind] path");
    const ring = ringLock($("[data-ring-wrap]"), {
      onPerson: (p) => { card.dataset.person = String(p); },
      onIndicator: (p) => { const n = Math.round(p * indPaths.length); indPaths.forEach((e, i) => (e.style.opacity = i >= indPaths.length - n ? "1" : ".25")); },
    });
    kills.push(() => ring.kill());
    if (!RM) ScrollTrigger.create({ trigger: card, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? ring.play() : ring.pause()) });

    /* ---------- drum sliders: updates + testimonials ---------- */
    let globe: ReturnType<typeof makeGlobe> | null = null;
    const drum = (wrapSel: string, fade: boolean, onChange?: (i: number) => void) => {
      const w = $(wrapSel), items = $$("[data-drum-item]", w), bullets = $$("[data-drum-bullet]", w);
      const mark = (i: number) => bullets.forEach((b, k) => b.classList.toggle("is-on", k === i));
      const d = drumSlider($("[data-drum-list]", w), items, {
        fade, duration: RM ? 0 : 0.725, ease: "osmo",
        y: innerWidth < 768 ? 40 : 30, z: innerWidth < 768 ? 26 : 20, rx: innerWidth < 768 ? 70 : 60,
        onChange: (i) => { mark(i); onChange?.(i); },
      });
      mark(0);
      $$("[data-drum-prev]", w).forEach((b) => onEl(b, "click", () => d.prev()));
      $$("[data-drum-next]", w).forEach((b) => onEl(b, "click", () => d.next()));
      bullets.forEach((b) => onEl(b, "click", () => d.go(+b.dataset.drumBullet!)));
      kills.push(() => d.kill());
      return d;
    };
    drum("[data-updates]", false);
    drum("[data-tst]", true, (i) => globe?.focus(REVIEWS[i].lat, REVIEWS[i].lon));
    globe = makeGlobe($<HTMLCanvasElement>("[data-globe]"), { land: img("land-dots.json"), dot: "#5a5656", hi: "#a1ff62" });
    globe.focus(REVIEWS[0].lat, REVIEWS[0].lon, true);
    kills.push(() => globe?.kill());

    /* ---------- dashboard: search types, categories highlight ---------- */
    const typeEl = $("[data-dash-type]");
    if (!RM) {
      const ty = makeTyper(typeEl, ["Search 140 resources", "magnetic button", "page transition", "marquee"], { type: 70, back: 35, hold: 1700, start: 1500 });
      ty.pause(true);
      ScrollTrigger.create({ trigger: "[data-db-visual]", start: "top 80%", end: "bottom top", onToggle: (s) => ty.pause(!s.isActive) });
      kills.push(() => ty.destroy());
    }

    /* ---------- toolkit: arc slider + tabs ---------- */
    const tabs = $$("[data-tk-tab]");
    const arc = arcSlider($("[data-tk-list]"), $$("[data-tk-item]"), {
      step: 20, pivot: innerWidth < 768 ? 3.6 : 2.7, duration: 1.5, ease: "expo.out",
      onChange: (i) => tabs.forEach((t, k) => { t.dataset.theme = k === i ? "dark" : "grey"; t.toggleAttribute("data-round", k === i); }),
    });
    tabs.forEach((t) => onEl(t, "click", () => arc.go(+t.dataset.tkTab!)));
    kills.push(() => arc.kill());

    /* ---------- trusted-by css marquee ---------- */
    const track = $("[data-css-marquee]");
    const setMq = () => { const w = (track.firstElementChild as HTMLElement).offsetWidth; track.style.animationDuration = `${w / 50}s`; };
    setMq();
    const mqIo = new IntersectionObserver((e) => { track.style.animationPlayState = e[0].isIntersecting && !RM ? "running" : "paused"; });
    mqIo.observe(track); kills.push(() => mqIo.disconnect());

    /* ---------- pricing toggle ---------- */
    const pr = $("[data-pricing]");
    $$("[data-pricing-btn]").forEach((b) => onEl(b, "click", () => {
      const s = pr.dataset.pricing === "annually" ? "quarterly" : "annually";
      pr.dataset.pricing = s;
      $$("[data-pricing-btn]").forEach((x) => { const a = x.dataset.pricingBtn === s; x.dataset.theme = a ? "light" : "d600"; x.toggleAttribute("data-round", a); });
    }));

    /* ---------- showcase: flick cards ---------- */
    const fl = $("[data-flick]");
    const flick = flickCards(fl, $$("[data-flick-item]"), { onDragState: (s) => (fl.dataset.drag = s) });
    kills.push(() => flick.kill());

    /* ---------- try the free shed: theme switch ---------- */
    const tryCard = $("[data-try]");
    $$("[data-try-set]").forEach((b) => onEl(b, "click", () => (tryCard.dataset.tryTheme = b.dataset.trySet!)));
    $$("[data-dash-switch]").forEach((b) => onEl(b, "click", () => (tryCard.dataset.tryTheme = tryCard.dataset.tryTheme === "dark" ? "light" : "dark")));

    /* ---------- footer: form, accordions, logo ---------- */
    const form = $("[data-ft-form]"), msg = $("[data-ft-msg]");
    onEl($("[data-ft-submit]"), "click", () => {
      const n = $<HTMLInputElement>('[data-v="name"]', form), em = $<HTMLInputElement>('[data-v="email"]', form), c = $<HTMLInputElement>('[data-v="check"]', form);
      const bad: string[] = [];
      n.classList.toggle("is-bad", n.value.trim().length < 2); if (n.value.trim().length < 2) bad.push("your first name");
      const okE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value); em.classList.toggle("is-bad", !okE); if (!okE) bad.push("a valid email");
      c.parentElement!.classList.toggle("is-bad", !c.checked); if (!c.checked) bad.push("to agree to the policy");
      msg.textContent = bad.length ? `We still need ${bad.join(", ")}.` : "Thanks! This is a demo, so nothing was sent.";
      form.classList.toggle("is-done", !bad.length);
    });
    $$("[data-ft-col-h]").forEach((h) => onEl(h, "click", () => { if (innerWidth < 768) h.parentElement!.classList.toggle("is-open"); }));
    const letters = $$("[data-ft-letter]");
    const mm = gsap.matchMedia(); kills.push(() => mm.revert());
    if (!RM) mm.add("(min-width: 768px)", () => {
      const ang = [-45, -22.5, -11.25, -3, 3, 11.25, 22.5, 45], yp = [90, 35, 20, 5, 5, 10, 35, 90];
      letters.forEach((l, i) => gsap.set(l, { rotate: ang[i], yPercent: yp[i], transformOrigin: "50% 50%" }));
      gsap.to(letters, { rotate: 0, yPercent: 0, ease: "none", scrollTrigger: { trigger: "[data-ft-logo]", start: "top bottom", endTrigger: R, end: "bottom bottom", scrub: true } });
    });

    /* ---------- intro (first load) ---------- */
    if (RM) { R.classList.add("is-static", "is-in"); return () => kills.forEach((k) => k()); }
    const heads = $$("[data-load-heading]");
    const split = SplitText.create(heads, { type: "lines,words", mask: "lines", linesClass: "ln" });
    kills.push(() => split.revert());
    gsap.set(split.words, { yPercent: 100, rotate: 10, transformOrigin: "bottom left" });
    lenis?.stop();
    const tl = gsap.timeline({ defaults: { duration: 1.2, ease: "expo.out", stagger: 0.05 } });
    R.classList.add("is-in");
    tl.fromTo(".intro-cover", { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: "power1.inOut", stagger: 0 }, 0.05)
      .from(".nav-bar", { yPercent: -125, duration: 1, ease: "expo.out", stagger: 0 }, 0.25)
      .to(split.words, { yPercent: 0, rotate: 0, delay: 0.1 }, 0.3)
      .from(".hero-spark", { yPercent: 100, scale: 0.3, autoAlpha: 0, rotate: -270, transformOrigin: "50% 50%", clearProps: "all", stagger: 0 }, "<")
      .from("[data-load-reveal]", { y: "2em", stagger: 0 }, "<")
      .from("[data-hero-vline]", { scaleY: 0, stagger: 0 }, "<")
      .from(circle, { scale: 0.85, stagger: 0 }, "<")
      .call(() => { lenis?.start(); ScrollTrigger.refresh(); }, undefined, 0.4);
    rmq.intro(-45, 2, 0.3);

    let lw = innerWidth;
    on("resize", () => { if (innerWidth === lw) return; lw = innerWidth; rmq.layout(); arc.layout(); setMq(); ScrollTrigger.refresh(); });
    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="toolshed" ref={root}>
      <div className="intro-cover" aria-hidden="true" />
      <Chrome />
      <Main />
    </div>
  );
}
