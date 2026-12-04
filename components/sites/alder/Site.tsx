"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { dragMarquee } from "@/lib/patterns/drag-marquee";
import { countUp } from "@/lib/patterns/count-up";
import { makeArchCarousel } from "@/lib/patterns/arch-carousel";
import { Footer, Header, Main, OffCanvas } from "./Sections";

gsap.registerPlugin(ScrollTrigger, CustomEase);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const listen = (el: EventTarget, e: string, f: EventListener) => { el.addEventListener(e, f); kills.push(() => el.removeEventListener(e, f)); };
    const timers: number[] = [];
    kills.push(() => timers.forEach((t) => clearInterval(t)));
    CustomEase.create("arSlide", "0.39,0.01,0.61,1");
    if (RM) R.classList.add("is-static");

    /* ---------- smooth scroll on fine pointers ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const onAnchor = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      if (a.hash === "#top") { if (lenis) lenis.scrollTo(0, { duration: 1.2 }); else scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); }
    };
    listen(R, "click", onAnchor);

    /* ---------- header: utility bar hides on the way down, returns on the way up ---------- */
    const hdr = $("[data-hdr]");
    let lastY = scrollY;
    const onScroll = () => {
      const y = scrollY;
      if (y <= 0) hdr.classList.remove("is-up");
      else if (y > lastY + 2) hdr.classList.add("is-up");
      else if (y < lastY - 2) hdr.classList.remove("is-up");
      lastY = y;
    };
    on("scroll", onScroll, { passive: true });

    /* ---------- off-canvas menu ---------- */
    const oc = $("[data-oc]"), ocOpen = $("[data-oc-open]"), ocClose = $("[data-oc-close]");
    const setOc = (v: boolean) => {
      oc.classList.toggle("is-open", v); oc.setAttribute("aria-hidden", String(!v)); ocOpen.setAttribute("aria-expanded", String(v));
      document.documentElement.classList.toggle("ar-locked", v);
      if (lenis) (v ? lenis.stop() : lenis.start());
      if (v) setTimeout(() => ocClose.focus(), 50); else ocOpen.focus();
    };
    listen(ocOpen, "click", () => setOc(true));
    listen(ocClose, "click", () => setOc(false));
    on("keydown", (e) => { if (e.key === "Escape" && oc.classList.contains("is-open")) setOc(false); });

    /* ---------- accordions (phone menu and footer) ---------- */
    $$("[data-acc]").forEach((acc) => {
      const b = $("[data-acc-btn]", acc), p = $("[data-acc-panel]", acc);
      listen(b, "click", () => {
        if (innerWidth >= 992) return;
        const open = !acc.classList.contains("is-open");
        const group = acc.parentElement!;
        $$("[data-acc].is-open", group).forEach((o) => { if (o !== acc) { o.classList.remove("is-open"); $("[data-acc-btn]", o).setAttribute("aria-expanded", "false"); ($("[data-acc-panel]", o)).style.height = "0px"; } });
        acc.classList.toggle("is-open", open); b.setAttribute("aria-expanded", String(open));
        p.style.height = open ? `${p.scrollHeight}px` : "0px";
      });
    });

    /* ---------- simple fade slider (hero, about photos, quotes) ---------- */
    function fader(items: HTMLElement[][], dots: HTMLElement[], o: { auto?: number; onGo?: (i: number) => void } = {}) {
      let i = 0, t = 0;
      const go = (to: number) => {
        to = (to + items[0].length) % items[0].length;
        if (to === i) return;
        items.forEach((set) => set.forEach((el, k) => { el.classList.toggle("is-on", k === to); el.classList.toggle("was-on", k === i); el.setAttribute("aria-hidden", String(k !== to)); }));
        dots.forEach((d, k) => d.classList.toggle("is-on", k === to));
        i = to; o.onGo?.(i);
      };
      const run = () => { if (!o.auto || RM) return; clearInterval(t); t = window.setInterval(() => { if (!document.hidden) go(i + 1); }, o.auto); timers.push(t); };
      dots.forEach((d, k) => listen(d, "click", () => { go(k); run(); }));
      run();
      return { go: (k: number) => { go(k); run(); }, get i() { return i; } };
    }

    // hero: headline and photo change together every 4s (0.8s crossfade)
    const hero = fader([$$("[data-hero-img]"), $$("[data-hero-h]")], $$("[data-hero-dots] button"), { auto: 4800 });
    {
      const area = $("[data-hero]");
      let sx = 0, sy = 0;
      listen(area, "pointerdown", ((e: PointerEvent) => { sx = e.clientX; sy = e.clientY; }) as EventListener);
      listen(area, "pointerup", ((e: PointerEvent) => { const dx = e.clientX - sx; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - sy)) hero.go(hero.i + (dx < 0 ? 1 : -1)); }) as EventListener);
    }
    // about photo: slides every 6s
    fader([$$("[data-cs]")], [], { auto: 6000 });
    // quotes: manual, fade
    const quoteDots = $$("[data-quote-dots] button");
    fader([$$("[data-quote-s]")], quoteDots, { onGo: () => stopSound() });

    /* ---------- fade up on enter (1.2s, long soft ease) ---------- */
    if (!RM) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      $$("[data-fu], [data-fox], .collage").forEach((el) => { el.classList.add("fu-wait"); io.observe(el); });
      kills.push(() => io.disconnect());
      kills.push(countUp($("[data-stats]"), { duration: 1.8 }));
    } else $$("[data-fu], [data-fox], .collage").forEach((el) => el.classList.add("is-in"));

    /* ---------- map tabs ---------- */
    const tabs = $$("[data-tab]"), maps = $$("[data-map]"), infos = $$("[data-map-info]");
    tabs.forEach((t, k) => listen(t, "click", () => {
      tabs.forEach((x, j) => { x.classList.toggle("is-on", j === k); x.setAttribute("aria-selected", String(j === k)); });
      maps.forEach((x, j) => x.classList.toggle("is-on", j === k));
      infos.forEach((x, j) => x.classList.toggle("is-on", j === k));
    }));

    /* ---------- values: centred arch carousel ---------- */
    {
      const stage = $("[data-vals-stage]"), cards = $$("[data-vals-card]"), dots = $$("[data-vals-dots] button");
      const car = makeArchCarousel(stage, {
        slides: $$("[data-vals-slide]"),
        step: () => (innerWidth < 768 ? Math.min(innerWidth * 0.8, 320) : innerWidth < 1200 ? innerWidth * 0.56 : Math.min(innerWidth * 0.572, 820)),
        duration: RM ? 0 : 0.9, ease: "arSlide",
        onChange: (i) => { cards.forEach((c, k) => c.classList.toggle("is-on", k === i)); dots.forEach((d, k) => d.classList.toggle("is-on", k === i)); },
      });
      listen($("[data-vals-prev]"), "click", () => car.prev());
      listen($("[data-vals-next]"), "click", () => car.next());
      dots.forEach((d, k) => listen(d, "click", () => car.go(k)));
      kills.push(() => car.kill());
    }

    /* ---------- photo strip: drifting, draggable ---------- */
    if (!RM) kills.push(dragMarquee($("[data-strip]"), { speed: 70 }));

    /* ---------- news slider ---------- */
    {
      const track = $("[data-news-track]"), items = [...track.children] as HTMLElement[];
      const prev = $("[data-news-prev]"), next = $("[data-news-next]");
      let i = 0;
      const per = () => (innerWidth < 768 ? 1 : innerWidth < 1200 ? 2 : 3);
      const max = () => Math.max(0, items.length - per());
      const set = () => {
        i = Math.min(i, max());
        const step = items[1] ? items[1].offsetLeft - items[0].offsetLeft : 0;
        track.style.transform = `translate3d(${-i * step}px,0,0)`;
        prev.toggleAttribute("disabled", i === 0); next.toggleAttribute("disabled", i >= max());
      };
      set();
      listen(prev, "click", () => { i = Math.max(0, i - 1); set(); });
      listen(next, "click", () => { i = Math.min(max(), i + 1); set(); });
      let sx = 0, sy = 0;
      listen(track, "pointerdown", ((e: PointerEvent) => { sx = e.clientX; sy = e.clientY; }) as EventListener);
      listen(track, "pointerup", ((e: PointerEvent) => { const dx = e.clientX - sx; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - sy)) { i = Math.max(0, Math.min(max(), i + (dx < 0 ? 1 : -1))); set(); } }) as EventListener);
      on("resize", set);
    }

    /* ---------- listen buttons: a soft generated forest wind (Web Audio), no files ---------- */
    let ctx: AudioContext | null = null, src: AudioBufferSourceNode | null = null, gain: GainNode | null = null, playing: HTMLElement | null = null;
    function stopSound() {
      if (gain && ctx) { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(0, ctx.currentTime, 0.25); }
      const s = src; setTimeout(() => s?.stop(), 900); src = null;
      playing?.classList.remove("is-playing");
      const t = playing?.querySelector<HTMLElement>("[data-listen-t]"); if (t) t.textContent = t.dataset.label || t.textContent;
      playing = null;
    }
    function startSound(btn: HTMLElement) {
      ctx = ctx || new AudioContext();
      const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let k = 0; k < len; k++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[k] = last * 3.2 * (0.6 + 0.4 * Math.sin((k / len) * Math.PI * 2)); }
      src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
      gain = ctx.createGain(); gain.gain.value = 0; gain.gain.setTargetAtTime(0.35, ctx.currentTime, 0.4);
      src.connect(f).connect(gain).connect(ctx.destination); src.start();
      playing = btn; btn.classList.add("is-playing");
      const t = btn.querySelector<HTMLElement>("[data-listen-t]"); if (t) { t.dataset.label = t.textContent || ""; t.textContent = "Playing forest sounds"; }
    }
    $$("[data-listen], [data-play]").forEach((b) => listen(b, "click", () => { const was = playing === b; stopSound(); if (!was) startSound(b); }));
    kills.push(() => { stopSound(); ctx?.close(); });

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { kills.forEach((k) => k()); document.documentElement.classList.remove("ar-locked"); };
  }, []);

  return (
    <div className="alder" ref={root}>
      <Header />
      <OffCanvas />
      <Main />
      <Footer />
    </div>
  );
}
