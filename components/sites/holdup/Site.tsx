"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeHTrack } from "@/lib/patterns/h-track";
import { physicsPile } from "@/lib/patterns/physics-pile";
import { U, ROLLS, SCRAP, SLIDES, TODO } from "./content";

gsap.registerPlugin(ScrollTrigger);

function Badge({ small = false }) {
  return <span className={`hu-badge${small ? " hu-badge--s" : ""}`} aria-label="Hold Up!"><b>HOLD</b><b>UP!</b></span>;
}

function Roll({ k, c, sub, size = 200 }: { k: string; c: string; sub: string; size?: number }) {
  // a tape roll drawn in CSS: coloured band with its name, cream core with the badge
  return (
    <span className="hu-roll" style={{ "--c": c, width: size, height: size } as React.CSSProperties}>
      <span className="hu-roll__band"><b>{k}</b><small>{sub}</small></span>
      <span className="hu-roll__core"><Badge small /></span>
    </span>
  );
}

function Tape({ style }: { style?: React.CSSProperties }) {
  return <i className="hu-tape" style={style} aria-hidden="true" />;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [roll, setRoll] = useState(0);
  const [pulled, setPulled] = useState(false);
  const waveRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = (s: string) => R.querySelector<HTMLElement>(s)!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }

    // pinned horizontal word first
    const mm = gsap.matchMedia();
    mm.add("(min-width: 820px)", () => {
      const ht = makeHTrack({ wrap: $(".hu-word"), track: $(".hu-word__track"), lenis });
      return () => ht.kill();
    });
    kills.push(() => mm.revert());

    kills.push(physicsPile($(".hu-pile")).kill);

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".hu-hero__big span", { yPercent: 100, rotate: 6, duration: 1.1, stagger: 0.08, ease: "back.out(1.6)", delay: 0.15 });
      gsap.from(".hu-hero__top", { y: -20, autoAlpha: 0, duration: 0.8, delay: 0.5 });
      gsap.fromTo(".hu-hero__roll", { y: 160, rotate: -40 }, { y: 0, rotate: 0, duration: 1.4, ease: "expo.out", delay: 0.4 });
      gsap.to(".hu-hero__roll", { rotate: 240, y: -120, ease: "none", scrollTrigger: { trigger: ".hu-hero", start: "top top", end: "bottom top", scrub: true } });
      // scrapbook pieces slap down onto the page
      gsap.utils.toArray<HTMLElement>(".hu-scrap > *").forEach((el, i) => {
        const r = +(el.dataset.r || 0);
        gsap.fromTo(el, { y: 120, rotate: r + (i % 2 ? 12 : -12), scale: 1.15, autoAlpha: 0 }, { y: 0, rotate: r, scale: 1, autoAlpha: 1, duration: 0.8, ease: "back.out(1.8)", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(".hu-todo li").forEach((li, i) => {
        gsap.to(li, { "--done": 1, duration: 0.4, delay: i * 0.25, scrollTrigger: { trigger: ".hu-todo", start: "top 60%" } } as gsap.TweenVars);
      });
      gsap.fromTo(".hu-band", { rotate: -4 }, { rotate: 3, ease: "none", scrollTrigger: { trigger: ".hu-band", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(".hu-slide__card").forEach((el) => {
        gsap.fromTo(el, { rotate: -8 }, { rotate: 6, ease: "none", scrollTrigger: { trigger: ".hu-word", start: "top top", end: () => `+=${innerWidth * 2}`, scrub: true } });
      });
      ScrollTrigger.batch(".hu-family__item", { start: "top 90%", onEnter: (b) => gsap.from(b, { y: 80, rotate: -20, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "back.out(1.6)", overwrite: true }) });
    }, R);
    kills.push(() => ctx.revert());

    // wavy marquee: text slides along a wave path
    let off = 0, raf = 0, vis = false, lastY = scrollY, wrap = 14;
    const tp = waveRef.current!;
    const measure = () => {
      const txt = tp.parentElement as unknown as SVGTextElement, path = R.querySelector<SVGPathElement>("#hu-wave")!;
      const rep = txt.getComputedTextLength() / 7, len = path.getTotalLength();
      if (rep > 0 && len > 0) wrap = (rep / len) * 100;
    };
    document.fonts?.ready.then(measure); measure();
    const loop = () => {
      const dy = scrollY - lastY; lastY = scrollY;
      off -= 0.04 + Math.abs(dy) * 0.004;
      if (off < -wrap) off += wrap;
      tp.setAttribute("startOffset", `${off}%`);
      if (vis) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting && !RM; cancelAnimationFrame(raf); if (vis) raf = requestAnimationFrame(loop); });
    io.observe($(".hu-band"));
    kills.push(() => { io.disconnect(); cancelAnimationFrame(raf); });

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; e.preventDefault();
      const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, []);

  const line = "WHEN LIFE GETS MESSY, SOMETHING HAS TO HOLD IT TOGETHER  ✦  ";

  return (
    <div className="holdup" ref={root}>
      <button className={`hu-pull${pulled ? " is-pulled" : ""}`} onClick={() => setPulled((p) => !p)} aria-expanded={pulled}>
        <span>{pulled ? "Thanks!" : "Pull me"}</span>
      </button>
      <aside className={`hu-pullnote${pulled ? " is-on" : ""}`} aria-hidden={!pulled}>
        <b>Psst.</b> Every roll is made from recycled paper cores and tears by hand. <a href="#family">Meet the family</a>
      </aside>

      <main id="top">
        <section className="hu-hero">
          <p className="hu-hand hu-hero__note">Sticking with you<br />through every situation</p>
          <p className="hu-hero__top">WE&apos;RE <Badge /> HERE TO</p>
          <h1 className="hu-hero__big"><span>STICK</span> <span>BY</span> <span>YOU</span></h1>
          <div className="hu-hero__arc" />
          <div className="hu-hero__roll"><Roll {...ROLLS[4]} size={300} /></div>
        </section>

        <section className="hu-scrapbook">
          <div className="hu-scrap">
            <div className="hu-todo" data-r="-6">
              <Tape style={{ left: "38%", top: -14, rotate: "4deg" }} />
              <h3 className="hu-hand">To-do list</h3>
              <ul>{TODO.map((t) => <li key={t} className="hu-hand">{t}</li>)}</ul>
            </div>
            <figure className="hu-photo hu-photo--a" data-r="-8"><Tape style={{ left: "30%", top: -12, rotate: "-6deg" }} /><img src={U(SCRAP.craft)} alt="Kids drawing with markers" loading="lazy" /></figure>
            <div className="hu-kraft" data-r="2">
              <Tape style={{ left: "40%", top: -14, rotate: "-2deg" }} />
              <p>DIY FAIL, MOVING DAY CHAOS, SCHOOL PROJECT EMERGENCY, LAST-MINUTE FIXES. WE ALWAYS STICK AROUND.</p>
            </div>
            <figure className="hu-photo hu-photo--b" data-r="7"><Tape style={{ right: -20, top: 20, rotate: "40deg" }} /><img src={U(SCRAP.gift)} alt="A wrapped gift" loading="lazy" /></figure>
            <figure className="hu-photo hu-photo--c" data-r="-4"><Tape style={{ left: -16, top: 30, rotate: "-40deg" }} /><img src={U(SCRAP.box)} alt="A roll of tape" loading="lazy" /></figure>
            <figure className="hu-photo hu-photo--d" data-r="9"><img src={U(SCRAP.wrap)} alt="A pink present" loading="lazy" /></figure>
            <p className="hu-hand hu-scrap__scribble" data-r="-6">we&apos;ve got you ↘</p>
          </div>
        </section>

        <section className="hu-band" aria-label={line}>
          <svg viewBox="0 0 1600 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs><path id="hu-wave" d="M-1700 140 C -1400 30, -1140 230, -860 120 S -320 30, -20 140 C 280 250, 540 30, 800 130 S 1340 250, 1640 140 C 1940 30, 2200 230, 2480 120 S 3020 30, 3320 140" /></defs>
            <use href="#hu-wave" className="hu-band__fill" />
            <text className="hu-band__text" dy="30"><textPath ref={waveRef} href="#hu-wave" startOffset="0%">{line.repeat(7)}</textPath></text>
          </svg>
        </section>

        <section className="hu-word" id="uses">
          <div className="hu-word__track">
            <p className="hu-word__lead">FOR THE EVERYDAY<br />MOMENTS.</p>
            {SLIDES.map((s) => (
              <div key={s.word} className="hu-slide">
                <h2>{s.word}</h2>
                <figure className="hu-slide__card"><img src={U(s.img, 700)} alt="" loading="lazy" /></figure>
                <div className="hu-slide__roll"><Roll {...ROLLS[s.roll]} size={220} /></div>
                <p className="hu-hand hu-slide__note">{s.note} <svg viewBox="0 0 80 40" aria-hidden="true"><path d="M2 30 C 30 2, 50 2, 76 20 M66 10 l10 10 -13 4" fill="none" stroke="currentColor" strokeWidth="2" /></svg></p>
              </div>
            ))}
          </div>
        </section>

        <section className="hu-family" id="family">
          <h2>Meet the family</h2>
          <div className="hu-family__row">
            {ROLLS.map((r, i) => (
              <button key={r.k} className={`hu-family__item${roll === i ? " is-on" : ""}`} onClick={() => setRoll(i)} aria-pressed={roll === i}>
                <Roll {...r} size={170} />
              </button>
            ))}
          </div>
          <div className="hu-family__info" key={roll}>
            <h3>{ROLLS[roll].k}</h3><p>{ROLLS[roll].sub}</p><p className="hu-hand">{ROLLS[roll].use}</p>
          </div>
        </section>
      </main>

      <footer className="hu-foot">
        <nav><a href="#family">OUR FAMILY</a><a href="#uses">ABOUT</a><a href="#top">NEWS</a><a href="#top">CONTACT</a></nav>
        <div className="hu-foot__badge"><Badge /></div>
        <p className="hu-foot__big">STICK<br />BY YOU</p>
        <div className="hu-pile" aria-label="Tape rolls you can throw around">
          {ROLLS.map((r) => <a key={r.k} data-body href="#family" className="hu-pile__roll" aria-label={r.k}><Roll {...r} size={190} /></a>)}
          <a data-body href="#top" className="hu-pile__btn" aria-label="Instagram">◎</a>
          <a data-body href="#top" className="hu-pile__btn" aria-label="Facebook">f</a>
          <a data-body href="#top" className="hu-pile__btn hu-pile__btn--s" aria-label="Email">@</a>
        </div>
        <p className="hu-foot__fine">© 2026 Hold Up! Tape Co. A fictional brand built for the Motion Library. Photos: Unsplash. Throw the rolls.</p>
      </footer>
    </div>
  );
}
