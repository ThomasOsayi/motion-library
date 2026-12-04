"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { drawBands } from "@/lib/patterns/rainbow-bands";
import { makeSwipeStack } from "@/lib/patterns/swipe-stack";
import { followTag } from "@/lib/patterns/follow-tag";
import { Chrome, Main } from "./Sections";
import { CURSORS } from "./art";
import { DATE } from "./content";

gsap.registerPlugin(ScrollTrigger, CustomEase);

const inOut2 = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const out1 = (t: number) => 1 - (1 - t) * (1 - t);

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
    let alive = true;
    const listen = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const onR = (el: Element, e: string, f: EventListener) => { el.addEventListener(e, f); kills.push(() => el.removeEventListener(e, f)); };
    CustomEase.create("bsE", "0.625, 0.05, 0, 1");
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const sideR = $<SVGSVGElement>(".rb_r"), sideL = $<SVGSVGElement>(".rb_l");
    const rv1 = $("[data-rv1]"), rv1svg = $<SVGSVGElement>(".rv1_svg"), floor = $<SVGSVGElement>(".floor_svg");
    const coll = $("[data-stk-coll]"), tile = $("[data-about-tile]");
    const fitRv1 = () => {
      const top = coll.getBoundingClientRect().top + scrollY, end = tile.getBoundingClientRect().top + scrollY;
      rv1.style.height = `${Math.max(0, end - top)}px`;
    };
    fitRv1();
    ScrollTrigger.addEventListener("refreshInit", fitRv1);
    kills.push(() => ScrollTrigger.removeEventListener("refreshInit", fitRv1));

    /* ---------- accordion, modal, form, stack (also in reduced motion) ---------- */
    $$("[data-acc-toggle]").forEach((b) => onR(b, "click", () => {
      const it = b.closest<HTMLElement>("[data-acc]")!, on = it.dataset.acc !== "on";
      it.dataset.acc = on ? "on" : "off";
      b.setAttribute("aria-expanded", String(on));
      setTimeout(() => ScrollTrigger.refresh(), 520);
    }));
    let lenis: Lenis | null = null;
    const modal = $("[data-modal]");
    const setModal = (on: boolean) => { modal.dataset.modal = on ? "on" : "off"; R.classList.toggle("is-locked", on); if (lenis) (on ? lenis.stop() : lenis.start()); };
    $$("[data-modal-open]").forEach((b) => onR(b, "click", () => setModal(true)));
    $$("[data-modal-close]").forEach((b) => onR(b, "click", () => setModal(false)));
    listen("keydown", (e) => { if (e.key === "Escape" && modal.dataset.modal === "on") setModal(false); });
    const form = $<HTMLFormElement>("[data-nl]");
    onR(form, "submit", (e) => { e.preventDefault(); form.hidden = true; $("[data-nl-msg]").hidden = false; });
    const stack = makeSwipeStack($("[data-stack-list]"), { tilt: 3 });
    kills.push(() => stack.kill());
    onR($("[data-shuffle]"), "click", () => stack.next());

    /* ---------- marquee: CSS animation at 75px/s, paused off screen ---------- */
    const mq = $("[data-mq]"), mqLists = $$("[data-mq-list]", mq);
    mqLists.forEach((l) => { l.style.animationDuration = `${l.offsetWidth / 75}s`; });
    const io = new IntersectionObserver((en) => en.forEach((x) => mqLists.forEach((l) => (l.style.animationPlayState = x.isIntersecting && !RM ? "running" : "paused"))));
    io.observe(mq); kills.push(() => io.disconnect());

    if (RM) {
      R.classList.add("is-static");
      $("[data-loader]").style.display = "none";
      return () => { alive = false; kills.forEach((k) => k()); };
    }

    /* ---------- smooth scroll ---------- */
    lenis = new Lenis({ lerp: 0.165, wheelMultiplier: 1.25 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis!.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); lenis = null; });
    const onAnchor = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hash.length < 2) return;
      const t = document.getElementById(a.hash.slice(1)); if (!t) return;
      e.preventDefault();
      lenis?.scrollTo(t, { duration: 1, easing: (x) => (x < 0.5 ? 8 * x ** 4 : 1 - Math.pow(-2 * x + 2, 4) / 2) });
    };
    onR(R, "click", onAnchor);

    const ctx = gsap.context(() => {
      /* ---------- side rainbows undraw as the photo stack passes ---------- */
      const sideScroll = () => {
        ScrollTrigger.create({
          trigger: coll, start: "clamp(top bottom)", end: "bottom top", scrub: 0,
          onUpdate: (s) => {
            drawBands(sideR, 1 - s.progress, { from: "start", stagger: 0.075, dur: 0.75, ease: out1 });
            drawBands(sideL, 1 - s.progress, { from: "end", stagger: 0.075, dur: 0.75, ease: out1 });
          },
        });
      };

      /* ---------- vertical rainbow draws down behind the stack into the dark section ---------- */
      drawBands(rv1svg, 0);
      ScrollTrigger.create({
        trigger: ".brightside .hero", start: "clamp(top bottom)", endTrigger: tile, end: "bottom bottom", scrub: 0,
        onUpdate: (s) => drawBands(rv1svg, s.progress, { stagger: 0.0375, dur: 0.5, ease: out1 }),
      });
      /* ---------- striped floor ---------- */
      drawBands(floor, 0);
      ScrollTrigger.create({
        trigger: "[data-about-bottom]", start: "top bottom", end: "bottom center", scrub: 0,
        onUpdate: (s) => drawBands(floor, s.progress, { stagger: 0.075, dur: 0.5, ease: out1 }),
      });

      /* ---------- photo wheels in the dark tile ---------- */
      gsap.timeline({ scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: 0 } })
        .fromTo("[data-rot-list]", { rotate: 15 }, { rotate: -15, ease: "none" }, 0)
        .fromTo("[data-rot-img]", { rotate: -15 }, { rotate: 15, ease: "none" }, 0);

      /* ---------- footer sun rises ---------- */
      gsap.fromTo("[data-ft-sun]", { yPercent: 50 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".brightside .ft", start: "top bottom", end: "bottom bottom", scrub: true } });

      /* ---------- sunny: parks bottom left once the hero sun has gone ---------- */
      const sunny = $("[data-sunny]");
      gsap.set(sunny, { xPercent: -200 });
      ScrollTrigger.create({
        trigger: "[data-hero-sun]", start: "bottom top", endTrigger: ".brightside .ft", end: "top bottom",
        onToggle: (s) => gsap.to(sunny, { xPercent: s.isActive ? 0 : -200, duration: 1.2, ease: "expo.inOut" }),
      });

      /* ---------- intro ---------- */
      const chat = $(".chat_p", $("[data-hero-chat]"));
      const intro = params.get("intro") !== "0";
      if (!intro) {
        gsap.set("[data-loader]", { autoAlpha: 0 });
        drawBands(sideR, 1); drawBands(sideL, 1);
        sideScroll();
        return;
      }
      lenis!.stop();
      R.classList.add("is-intro");
      drawBands(sideR, 0, { from: "start" }); drawBands(sideL, 0, { from: "end" });
      const heroSun = $("[data-hero-sun]");
      const tl = gsap.timeline();
      tl.set(heroSun, { y: () => (innerHeight - heroSun.offsetHeight) / 2 - heroSun.getBoundingClientRect().top });
      tl.call(() => { chat.textContent = "..."; });
      tl.to("[data-loader]", { autoAlpha: 0, duration: 0.3, ease: "none", delay: 0.1 });
      tl.add(typeTo(chat, "Hey friends!", 0.4), "+=0.2");
      tl.add(typeTo(chat, "...", 0.25), "+=1");
      tl.add(typeTo(chat, "We're back...", 0.5));
      tl.add(typeTo(chat, "...", 0.25), "+=1");
      tl.add(typeTo(chat, DATE, 0.5));
      tl.to(heroSun, { y: 0, duration: 1.47, ease: "bsE" }, "<-1");
      tl.from("[data-nav]", { yPercent: -102, duration: 1.47, ease: "bsE" }, "<");
      tl.from("[data-hero-cards]", { duration: 1, y: "3em", autoAlpha: 0, ease: "expo.out" }, "<0.5");
      tl.from([...$$(".hero_h1 [data-stk-word]"), $("[data-h2wrap]")], { duration: 1, yPercent: 100, autoAlpha: 0, stagger: -0.025, ease: "expo.out" }, "<0.0025");
      const sides = { r: 0, l: 0 };
      gsap.to(sides, { r: 1, duration: 2.225, delay: 0.5, ease: "none", onUpdate: () => drawBands(sideR, sides.r, { from: "start", stagger: 0.075, dur: 2, ease: inOut2 }) });
      gsap.to(sides, { l: 1, duration: 2.225, delay: 1, ease: "none", onUpdate: () => drawBands(sideL, sides.l, { from: "end", stagger: 0.075, dur: 2, ease: inOut2 }) });
      gsap.delayedCall(3, () => {
        if (!alive) return;
        R.classList.remove("is-intro");
        lenis?.start();
        sideScroll();
        ScrollTrigger.refresh();
      });
    }, R);
    kills.push(() => ctx.revert());

    function typeTo(el: HTMLElement, to: string, duration: number) {
      const st = { p: 0 }; let from = "";
      return gsap.to(st, {
        p: 1, duration, ease: "none",
        onStart: () => { from = el.textContent || ""; },
        onUpdate: () => { const n = Math.round(st.p * Math.max(to.length, from.length)); el.textContent = to.slice(0, n) + from.slice(n); },
      });
    }

    /* ---------- sunny chat on hover / tap ---------- */
    const combo = $("[data-sunny-combo]"), sChat = $("[data-sunny-chat]"), sText = $(".chat_p", sChat);
    gsap.set(sChat, { autoAlpha: 0 });
    let typing: gsap.core.Tween | null = null;
    const show = () => { typing?.kill(); sText.textContent = "..."; gsap.to(sChat, { autoAlpha: 1, duration: 0.2, ease: "none" }); typing = typeTo(sText, DATE, 0.5).delay(0.3); };
    const hide = () => { typing?.kill(); typing = typeTo(sText, "...", 0.3); gsap.to(sChat, { autoAlpha: 0, duration: 0.2, ease: "none", delay: 0.3 }); };
    onR(combo, "mouseenter", show); onR(combo, "mouseleave", hide);
    onR(combo, "click", (e) => { e.stopPropagation(); show(); });
    if (!FINE) { const out = (e: Event) => { if (!combo.contains(e.target as Node)) hide(); }; document.addEventListener("click", out); kills.push(() => document.removeEventListener("click", out)); }

    /* ---------- sun faces look at the mouse ---------- */
    if (FINE) {
      const faces = $$("[data-sun-face]").map((el) => ({ el, sx: gsap.quickTo(el, "xPercent", { duration: 0.4, ease: "power3" }), sy: gsap.quickTo(el, "yPercent", { duration: 0.4, ease: "power3" }) }));
      listen("mousemove", (e) => faces.forEach((f) => {
        const r = f.el.getBoundingClientRect(); if (!r.width) return;
        let nx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), ny = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        const m = Math.hypot(nx, ny); if (m > 1) { nx /= m; ny /= m; }
        f.sx(nx * 40); f.sy(ny * 40);
      }));
      /* ---------- speaker name tags follow the cursor ---------- */
      $$("[data-spk]").forEach((card) => kills.push(followTag($(".spk_imgwrap", card), $("[data-follow]", card), { offsetX: 0.08, offsetY: 0.4 })));
    }

    return () => { alive = false; kills.forEach((k) => k()); };
  }, []);

  const vars = { "--cur-a": CURSORS.arrow, "--cur-h": CURSORS.hand } as CSSProperties;
  return (
    <div className="brightside" ref={root} style={vars}>
      <Chrome />
      <Main />
    </div>
  );
}
