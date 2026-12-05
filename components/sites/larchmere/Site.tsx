"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { circleOpen } from "@/lib/patterns/circle-open";
import { counterRows } from "@/lib/patterns/counter-rows";
import {
  U, HERO_TITLE, SLIDES, CRAFT_TITLE, CRAFT_IMG, LINES_A, GALLERY, LINES_B, LINES_B_TEXT,
  WORKS_TEXT, BRANDS, CLT, INSPIRE, ARTICLES, NAV, LEGAL,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

/* ---------- small drawn pieces (all original) ---------- */
const Monogram = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 120 170" aria-hidden>
    <path d="M14 0h92v20H14zM14 36h24v108h68v24H14z" fill="currentColor" />
  </svg>
);
const Spark = () => (
  <svg className="lm-spark" viewBox="0 0 20 20" aria-hidden>
    {Array.from({ length: 12 }).map((_, i) => (
      <line key={i} x1="10" y1="10" x2="10" y2={i % 2 ? 3.5 : 1.5} stroke="currentColor" strokeWidth="1.1" transform={`rotate(${i * 30} 10 10)`} />
    ))}
    <circle cx="10" cy="10" r="2.6" fill="currentColor" />
  </svg>
);
const Arrow = () => (
  <svg className="lm-ico" viewBox="0 0 20 14" aria-hidden><path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);
const House = () => (
  <svg className="lm-ico" viewBox="0 0 18 16" aria-hidden><path d="M1.5 7.5L9 1.5l7.5 6V15h-15z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
);
const Plus = () => (
  <svg className="lm-ico" viewBox="0 0 18 18" aria-hidden><path d="M9 0v7M9 11v7M0 9h7M11 9h7" stroke="currentColor" strokeWidth="1.3" /></svg>
);
const Waves = () => (
  <svg viewBox="0 0 30 10" aria-hidden><path d="M1 3c5-2.4 9 2.4 14 0s9-2.4 14 0M1 8c5-2.4 9 2.4 14 0s9-2.4 14 0" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
);
const Pulse = () => (
  <svg viewBox="0 0 30 12" aria-hidden><path className="lm-pulse" d="M1 7c2 0 3-1 4-1s2 3 4 3 3-7 5-7 3 9 5 9 2-5 4-5 2 1 6 1" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
);
const Bubble = () => (
  <svg viewBox="0 0 20 20" aria-hidden><path d="M3 3.5h14v10H8l-4 3.2V13.5H3z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
);
const SOCIAL = [
  <path key="in" d="M7 9h2.6v8H7zM8.3 5.2a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM11.3 9h2.5v1.1c.4-.7 1.3-1.3 2.6-1.3 2.7 0 3.1 1.7 3.1 3.9V17h-2.6v-3.8c0-.9 0-2.1-1.3-2.1s-1.6 1-1.6 2V17h-2.6z" />,
  <path key="fb" d="M13.3 18v-6h2l.3-2.4h-2.3V8.1c0-.7.2-1.2 1.2-1.2h1.2V4.8a16 16 0 00-1.8-.1c-1.8 0-3 1.1-3 3.1v1.8h-2V12h2v6z" />,
  <path key="ig" d="M8.2 5h7.6A3.2 3.2 0 0119 8.2v7.6a3.2 3.2 0 01-3.2 3.2H8.2A3.2 3.2 0 015 15.8V8.2A3.2 3.2 0 018.2 5zm3.8 3.6a3.4 3.4 0 100 6.8 3.4 3.4 0 000-6.8zm4.1-1.2a.8.8 0 100 1.6.8.8 0 000-1.6zM12 10a2 2 0 110 4 2 2 0 010-4z" />,
];
// hand-sketched gable house with a tree, drawn on with scroll
const Sketch = () => (
  <svg className="lm-sketch" viewBox="0 0 420 200" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path pathLength={1} d="M10 160L150 92l120 18 82 50" />
    <path pathLength={1} d="M14 158l4-2 136-64 4 2M150 92l-26 82M158 96l-24 80" />
    <path pathLength={1} d="M270 110l-10 72M262 112l-6 70M200 101l-6 76" />
    <path pathLength={1} d="M30 162v24h330v-26M30 186h330" />
    <path pathLength={1} d="M60 150v28h28v-41M66 150v26M74 148v30" />
    <path pathLength={1} d="M200 132h40v34h-40zM220 132v34M200 149h40" />
    <path pathLength={1} d="M290 138h30v28h-30zM305 138v28" />
    <path pathLength={1} d="M120 120l-6 54M128 118l-6 58" />
    <path pathLength={1} d="M372 186c0-30 2-58 4-70M382 186c0-28-1-50 1-68" />
    <path pathLength={1} d="M378 118c-18-2-28-16-22-32-12-10-6-30 8-30 2-16 24-22 32-6 16-2 24 16 14 28 12 10 6 32-10 34-4 8-14 8-22 6z" />
    <path pathLength={1} d="M40 192c60 4 140 2 200 3s110-1 160-4" />
    <path pathLength={1} d="M150 92l10-40M168 54l-12 46M160 52c6-2 10 0 12 4" />
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const [sent, setSent] = useState(false);
  const [sound, setSound] = useState(false);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const DESK = innerWidth > 768 && innerWidth > innerHeight;
    const kills: (() => void)[] = [];
    let raf = 0;
    let lenis: Lenis | null = null;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    /* ---------- header: wordmark gives way to the monogram, tone follows dark sections ---------- */
    const onScroll = () => R.classList.toggle("is-scrolled", scrollY > 40);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));
    const toneSts = Array.from(R.querySelectorAll<HTMLElement>("[data-tone]")).map((sec) =>
      ScrollTrigger.create({
        trigger: sec, start: "top 40px", end: "bottom 40px",
        onToggle: (s) => { if (s.isActive) R.dataset.head = sec.dataset.tone; },
      }));
    const chatSts = Array.from(R.querySelectorAll<HTMLElement>("[data-tone]")).map((sec) =>
      ScrollTrigger.create({
        trigger: sec, start: "top bottom-=60", end: "bottom bottom-=60",
        onToggle: (s) => { if (s.isActive) R.dataset.foot = sec.dataset.tone; },
      }));
    kills.push(() => [...toneSts, ...chatSts].forEach((s) => s.kill()));

    /* ---------- hero slider: 10 s progress bars, power4.inOut 1.75 s card swaps ---------- */
    const cards = Array.from(R.querySelectorAll<HTMLElement>(".lm-slide"));
    const texts = Array.from(R.querySelectorAll<HTMLElement>(".lm-slide-content"));
    const bgs = Array.from(R.querySelectorAll<HTMLElement>(".lm-bg-img"));
    const bars = Array.from(R.querySelectorAll<HTMLElement>(".lm-bar i"));
    let cur = 0;
    let started = false;
    const show = (n: number, instant = false) => {
      if (n === cur) return;
      const out = cards[cur], inn = cards[n];
      const d = instant || RM ? 0 : 1.75;
      const om = out.querySelector(".lm-slide-media")!, oc = texts[cur];
      const im = inn.querySelector(".lm-slide-media")!, ic = texts[n];
      gsap.set(om, { zIndex: 2 });
      gsap.to(om, { xPercent: 40, opacity: 0, ease: "power4.inOut", duration: d });
      gsap.to(oc, { xPercent: 40, opacity: 0, ease: "power4.inOut", duration: d });
      gsap.fromTo(ic, { xPercent: -40, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "power4.inOut", duration: d });
      gsap.fromTo(im, { xPercent: -110, scale: 1.1, zIndex: 3, opacity: 1 }, { xPercent: 0, scale: 1, ease: "power4.inOut", duration: d, onComplete: () => { gsap.set(om, { clearProps: "zIndex" }); } });
      gsap.to(bgs[cur], { opacity: 0, duration: d, ease: "power4.inOut" });
      gsap.fromTo(bgs[n], { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: d, ease: "power4.inOut" });
      cards.forEach((c, i) => c.classList.toggle("is-on", i === n));
      cur = n;
    };
    cards.forEach((c, i) => { if (i) { gsap.set([c.querySelector(".lm-slide-media"), texts[i]], { opacity: 0 }); gsap.set(bgs[i], { opacity: 0 }); } });
    const bullets = gsap.timeline({ paused: true, repeat: -1 });
    bars.forEach((b, i) => {
      bullets.add(() => show(i));
      bullets.fromTo(b, { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, duration: 10, ease: "none" });
      bullets.set(b, { transformOrigin: "right" });
      bullets.to(b, { scaleX: 0, duration: 1, ease: "power4.out" });
    });
    const media = R.querySelector<HTMLElement>(".lm-media")!;
    const pause = () => bullets.pause(), resume = () => { if (started) bullets.play(); };
    media.addEventListener("mouseenter", pause);
    media.addEventListener("mouseleave", resume);
    kills.push(() => { bullets.kill(); media.removeEventListener("mouseenter", pause); media.removeEventListener("mouseleave", resume); });
    R.querySelectorAll<HTMLButtonElement>(".lm-bar").forEach((b, i) => {
      const go = () => { gsap.set(bars, { scaleX: 0 }); show(i); bullets.seek(i * 11 + 0.001); };
      b.addEventListener("click", go);
      kills.push(() => b.removeEventListener("click", go));
    });

    const start = () => {
      if (started) return;
      started = true;
      if (!RM) bullets.play(0);
    };

    /* ---------- Enter gate (desktop): the full-screen photo shrinks into the right half ---------- */
    const gate = R.querySelector<HTMLElement>(".lm-enter")!;
    const bgBox = R.querySelector<HTMLElement>(".lm-bgbox")!;
    const enter = () => {
      R.classList.remove("is-gated");
      lenis?.start();
      document.documentElement.style.overflow = "";
      const tl = gsap.timeline({ onComplete: () => { ScrollTrigger.refresh(); } });
      tl.to(gate, { autoAlpha: 0, y: -10, duration: 0.4, ease: "power2.out" }, 0)
        .to(".lm-dim", { opacity: 0, duration: 1.2, ease: "power4.inOut" }, 0)
        .fromTo(bgBox, { left: "0%" }, { left: DESK ? "50%" : "0%", top: DESK ? "0%" : "55%", duration: 1.6, ease: "power4.inOut" }, 0.1)
        .fromTo(".lm-card", { y: 80, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.6, ease: "power4.out" }, 0.75)
        .fromTo(".lm-cue", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 1.4)
        .add(start, 1.2);
    };
    if (DESK && !RM) {
      R.classList.add("is-gated");
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      gsap.set(".lm-card, .lm-cue", { autoAlpha: 0 });
      gate.addEventListener("click", enter);
      kills.push(() => { gate.removeEventListener("click", enter); document.documentElement.style.overflow = ""; });
    } else {
      gsap.set(".lm-dim", { opacity: 0 });
      gsap.set(gate, { display: "none" });
      if (!RM) gsap.from(".lm-card", { y: 60, autoAlpha: 0, duration: 1.4, ease: "power4.out", delay: 0.2 });
      start();
    }

    const ctx = gsap.context(() => {
      if (RM) return;
      // hero leaves: backdrop sinks, card rises a little, a dark veil comes over it
      if (DESK) {
        const hero = R.querySelector(".lm-hero")!;
        gsap.to(".lm-bgwrap", { yPercent: 50, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top-=50%", scrub: true } });
        gsap.to(".lm-cardwrap", { yPercent: -10, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top-=50%", scrub: true } });
        gsap.to(".lm-veil", { opacity: 1, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
      }

      // monogram window opens into the full photo
      kills.push(circleOpen({
        hold: R.querySelector<HTMLElement>(".lm-hold")!,
        frame: R.querySelector<HTMLElement>(".lm-frame")!,
        wrap: R.querySelector<HTMLElement>(".lm-frame-clip")!,
        logo: R.querySelector<HTMLElement>(".lm-frame-logo"),
        fade: [R.querySelector(".lm-craft h2")!],
      }));

      // serif lines fill in as they rise through the screen
      gsap.utils.toArray<HTMLElement>(".lm-fill").forEach((el) => {
        gsap.fromTo(el, { opacity: 0.3 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "top 58%", scrub: true } });
      });

      // two photo rows slide against each other
      kills.push(counterRows(R.querySelector<HTMLElement>(".lm-gallery")!, { rows: ".lm-row", photo: "img", firstDir: 1 }));

      // blocks rise in
      gsap.utils.toArray<HTMLElement>("[data-up]").forEach((el) => {
        gsap.from(el, { y: 60, opacity: 0, duration: 1.4, ease: "power4.out", delay: +(el.dataset.up || 0), scrollTrigger: { trigger: el, start: "top 88%" } });
      });

      // inspiration photo: frame settles from 1.4x, photo drifts inside it, thumb runs ahead
      gsap.fromTo(".lm-insp-frame", { scale: 1.4 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".lm-insp-frame", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.fromTo(".lm-insp-frame img", { yPercent: 10, scale: 1.2 }, { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".lm-insp-frame", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".lm-insp-thumb", { yPercent: 30 }, { yPercent: -90, ease: "none", scrollTrigger: { trigger: ".lm-insp-frame", start: "top bottom", end: "bottom top", scrub: true } });
      const strokes = R.querySelectorAll(".lm-sketch path");
      gsap.fromTo(strokes, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", stagger: 0.08, scrollTrigger: { trigger: ".lm-sketch", start: "top 90%", end: "bottom 45%", scrub: true } });
    }, R);
    kills.push(() => ctx.revert());

    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      kills.forEach((k) => k());
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // menu locks scroll and plays its rows in
  useEffect(() => {
    const R = root.current!;
    const l = lenisRef.current;
    if (menu) {
      l?.stop();
      gsap.fromTo(R.querySelectorAll(".lm-menu .lm-nav-row span"), { yPercent: 110 }, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.05, delay: 0.25 });
    } else if (!R.classList.contains("is-gated")) l?.start();
  }, [menu]);

  // ambient sound: soft filtered noise like wind through pines (off by default)
  const toggleSound = () => {
    if (!audio.current) {
      const ctx = new AudioContext();
      const len = ctx.sampleRate * 4, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 700;
      const gain = ctx.createGain(); gain.gain.value = 0;
      src.connect(lp).connect(gain).connect(ctx.destination); src.start();
      audio.current = { ctx, gain };
    }
    const a = audio.current;
    a.ctx.resume();
    const on = !sound;
    a.gain.gain.setTargetAtTime(on ? 0.18 : 0, a.ctx.currentTime, 0.4);
    setSound(on);
  };

  const NavRows = ({ big = false }: { big?: boolean }) => (
    <ul className={`lm-nav ${big ? "lm-nav-big" : ""}`}>
      {NAV.map((n) => (
        <li key={n} className="lm-nav-row"><a href="#" onClick={(e) => { e.preventDefault(); setMenu(false); }}><span>{n}</span></a></li>
      ))}
    </ul>
  );

  return (
    <div className="larchmere" ref={root} data-head="tan" data-foot="tan">
      {/* header */}
      <header className="lm-head">
        <a href="#" className="lm-logo" aria-label="Larchmere home">LARCHMERE</a>
        <Monogram className="lm-mark" />
        <div className="lm-head-r">
          <button className={`lm-pill lm-sound ${sound ? "is-on" : ""}`} onClick={toggleSound} aria-label={sound ? "Sound off" : "Sound on"}><Pulse /></button>
          <button className={`lm-pill lm-burger ${menu ? "is-open" : ""}`} onClick={() => setMenu((m) => !m)} aria-label="Menu"><Waves /></button>
        </div>
      </header>

      <div className={`lm-menu ${menu ? "is-open" : ""}`} aria-hidden={!menu}>
        <NavRows big />
        <div className="lm-menu-side">
          <div className="lm-social">{SOCIAL.map((p, i) => <a key={i} href="#" aria-label="Social link"><svg viewBox="0 0 24 24">{p}</svg></a>)}</div>
          <p>hello@larchmere.example</p>
        </div>
      </div>

      {/* hero */}
      <section className="lm-hero" data-tone="tan">
        <div className="lm-bgwrap">
          <div className="lm-bgbox">
            {SLIDES.map((s, i) => <img key={i} className="lm-bg-img" src={U(s.bg, 1800)} alt="" />)}
            <span className="lm-dim" />
          </div>
        </div>
        <div className="lm-hero-title">
          <h1>{HERO_TITLE}</h1>
          <button className="lm-btn lm-btn-l lm-enter" aria-label="Enter"><span className="lm-btn-bg" /><Spark /><span className="lm-btn-t">Enter</span></button>
        </div>
        <div className="lm-cardwrap">
          <div className="lm-card">
            <div className="lm-media">
              {SLIDES.map((s, i) => (
                <div key={i} className={`lm-slide ${i === 0 ? "is-on" : ""}`}>
                  <div className="lm-slide-media">
                    <img src={U(s.img, 900)} alt="" />
                    <a href="#" className="lm-view" onClick={(e) => e.preventDefault()}><Spark />View</a>
                  </div>
                </div>
              ))}
            </div>
            <div className="lm-content">
              {SLIDES.map((s, i) => (
                <div key={i} className="lm-slide-content" data-i={i}>
                  <p className="lm-upper">{s.upper}</p>
                  <h2>{s.title}</h2>
                  <p className="lm-desc">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="lm-bars">{SLIDES.map((_, i) => <button key={i} className="lm-bar" aria-label={`Slide ${i + 1}`}><i /></button>)}</div>
          </div>
        </div>
        <p className="lm-cue"><Arrow />Scroll</p>
        <span className="lm-veil" />
      </section>

      {/* craft: monogram window */}
      <section className="lm-craft" data-tone="dark">
        <h2>{CRAFT_TITLE[0]}<br />{CRAFT_TITLE[1]}</h2>
        <div className="lm-hold">
          <div className="lm-frame">
            <div className="lm-frame-clip"><img src={U(CRAFT_IMG, 2000)} alt="" /></div>
            <Monogram className="lm-frame-logo" />
          </div>
        </div>
      </section>

      {/* lines + gallery */}
      <section className="lm-gold" data-tone="tan">
        <div className="lm-lines">
          {LINES_A.map((l) => <p key={l} className="lm-fill">{l}</p>)}
        </div>
        <div className="lm-gallery">
          {GALLERY.map((row, r) => (
            <div key={r} className={`lm-row lm-row-${r}`}>
              {row.map((g) => (
                <figure key={g.id} style={{ ["--w" as string]: g.w, ["--h" as string]: g.h }}><img src={U(g.id, 700)} alt="" loading="lazy" /></figure>
              ))}
            </div>
          ))}
        </div>
        <div className="lm-lines lm-lines-b">
          {LINES_B.map((l) => <p key={l.a} className="lm-fill">{l.a}{l.b && <> <span>{l.b}</span></>}</p>)}
          <p className="lm-lead" data-up="">{LINES_B_TEXT}</p>
          <a href="#" className="lm-btn lm-btn-l" data-up="0.1"><span className="lm-btn-bg" /><Arrow /><span className="lm-btn-t">About Larchmere</span></a>
        </div>
      </section>

      {/* works */}
      <section className="lm-works" data-tone="cream">
        <div className="lm-works-logo" data-up=""><span className="lm-sq"><Monogram /></span>LARCHMERE WORKS</div>
        <p className="lm-works-text" data-up="0.1">{WORKS_TEXT}</p>
        <div className="lm-brands">
          {BRANDS.map((b, i) => (
            <a key={b.name} href="#" className="lm-brand" data-up={i * 0.12} onClick={(e) => e.preventDefault()}>
              <img src={U(b.img, 1200)} alt="" loading="lazy" />
              <span className="lm-brand-shade" />
              <div className="lm-brand-top"><p>{b.text}</p><span className="lm-more">Learn more</span></div>
              <strong>{b.name}</strong>
            </a>
          ))}
        </div>
        <div className="lm-flex" data-up="">
          <p>Flexible delivery: quick or unhurried. <span>The choice is yours.</span></p>
          <a href="#" className="lm-btn lm-btn-l"><span className="lm-btn-bg" /><House /><span className="lm-btn-t">Start here</span></a>
        </div>
        <div className="lm-clt" data-up="">
          <img src={U(CLT.img, 600)} alt="" loading="lazy" />
          <div>
            <h4>{CLT.title}</h4>
            <p>{CLT.text}</p>
            <a href="#" className="lm-btn lm-btn-m lm-sans"><span className="lm-btn-bg" /><House /><span className="lm-btn-t">Talk to us</span></a>
          </div>
        </div>
      </section>

      {/* inspiration */}
      <section className="lm-insp" data-tone="tan">
        <div className="lm-insp-media">
          <div className="lm-insp-frame"><img src={U(INSPIRE.main, 2000)} alt="" /></div>
          <div className="lm-insp-thumb"><img src={U(INSPIRE.small, 700)} alt="" /></div>
        </div>
        <h3 className="lm-insp-a">{INSPIRE.a}</h3>
        <div className="lm-insp-row">
          <div className="lm-insp-copy">
            <p data-up="">{INSPIRE.text}</p>
            <a href="#" className="lm-btn lm-btn-l" data-up="0.1"><span className="lm-btn-bg" /><Plus /><span className="lm-btn-t">Build with Larchmere</span></a>
          </div>
          <div className="lm-insp-right">
            <h3 className="lm-insp-b">{INSPIRE.b}</h3>
            <Sketch />
          </div>
        </div>
      </section>

      {/* articles */}
      <section className="lm-arts" data-tone="dark">
        <h3 data-up="">More from Larchmere</h3>
        <div className="lm-arts-row">
          {ARTICLES.map((a, i) => (
            <a key={a.title} href="#" className={`lm-art ${i === 1 ? "is-mid" : ""}`} data-up={i * 0.1} onClick={(e) => e.preventDefault()}>
              <figure><img src={U(a.img, 700)} alt="" loading="lazy" /><span className="lm-tag">Article</span></figure>
              <p>{a.title}</p>
              <span className="lm-read"><Spark />Read</span>
            </a>
          ))}
        </div>
        <p className="lm-sample">Sample articles for this design replica.</p>
      </section>

      {/* footer */}
      <footer className="lm-foot" data-tone="dark">
        <div className="lm-foot-grid">
          <NavRows big />
          <div className="lm-foot-side">
            <div className="lm-social">{SOCIAL.map((p, i) => <a key={i} href="#" aria-label="Social link"><svg viewBox="0 0 24 24">{p}</svg></a>)}</div>
            <ul className="lm-legal">{LEGAL.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
            <p className="lm-credit">Larchmere is a fictional brand. Design replica for study, after kozowood.com. Photos: Unsplash.</p>
          </div>
        </div>
        <div className="lm-giant" aria-hidden>LARCHMERE</div>
      </footer>

      {/* chat */}
      <button className={`lm-chat ${chat ? "is-open" : ""}`} onClick={() => { setChat((c) => !c); setSent(false); }} aria-label="Let's talk"><Bubble /></button>
      <div className={`lm-chat-panel ${chat ? "is-open" : ""}`} aria-hidden={!chat}>
        <h5>Let&apos;s talk</h5>
        {sent ? <p className="lm-chat-ok">Thanks. This is a design replica, so nothing was sent.</p> : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="lm-chips">
              {["Start a project", "Get the catalogue", "Ask a question"].map((c, i) => (
                <label key={c}><input type="radio" name="lm-topic" defaultChecked={!i} /><span>{c}</span></label>
              ))}
            </div>
            <input type="email" placeholder="Your email" required />
            <button type="submit" className="lm-btn lm-btn-m lm-sans"><span className="lm-btn-bg" /><span className="lm-btn-t">Send</span></button>
          </form>
        )}
      </div>
    </div>
  );
}
