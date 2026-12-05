"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { ballGate } from "@/lib/patterns/ball-gate";
import { NAV, HERO, SERVICES, STEPS, STEP_POS, CARE, STORIES, CONTACT, PRICES, PHOTOS, FOOTER, U } from "./content";
import {
  HeroDog, Ball, BALL_SVG, Bubble, RunDog, TOYS, SLIDES, STEP_ART, DogBehind, ArrowDown, Insta, Tiktok, Chat, Bone, CurveText,
} from "./art";

gsap.registerPlugin(ScrollTrigger, SplitText);

/** pill button with a dot that hops from the right of the label to the left on hover */
function DotBtn({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`zm-btn ${className}`} data-dotbtn>
      <span className="zm-btn__l" />
      <span className="zm-btn__in"><span className="zm-btn__t">{text}</span></span>
      <span className="zm-btn__r" />
    </span>
  );
}
const Logo = () => (
  <a href="#top" className="zm-logo" aria-label="Zoomies Walk Club home">
    <RunDog className="zm-logo__dog" />
    <span className="zm-logo__word">Zoomies<br />Walk<br />Club</span>
  </a>
);
const NavLink = ({ t }: { t: string }) => (
  <a href="#top" className="zm-nav__a"><span>{t}</span></a>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [svc, setSvc] = useState(0);
  const [story, setStory] = useState(0);
  const [step, setStep] = useState(0);
  const [slots, setSlots] = useState([0, 1, 2, 2]); // left, bottom, right, top (ring order)
  const svcApi = useRef<{ next: (back?: boolean) => void } | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const DESK = matchMedia("(min-width: 1025px)").matches;
    const kills: (() => void)[] = [];
    const q = <T extends Element = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const qa = <T extends Element = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];

    let lenis: Lenis | null = null; let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    // dot buttons: measure where the dots sit around the label
    const dotBtns = qa("[data-dotbtn]").map((b) => {
      const l = b.querySelector<HTMLElement>(".zm-btn__l")!, r = b.querySelector<HTMLElement>(".zm-btn__r")!, t = b.querySelector<HTMLElement>(".zm-btn__t")!;
      const off = () => (b.offsetWidth - t.offsetWidth) / 2 - 4 - 8;
      const place = () => { gsap.set(r, { right: off() }); gsap.set(l, { left: -8 }); };
      place();
      const host = (b.closest("a,button,[data-hover]") as HTMLElement) || b;
      let tl: gsap.core.Timeline | null = null;
      const on = () => { if (!FINE) return; tl?.kill(); tl = gsap.timeline({ defaults: { duration: 0.15 } }).to(r, { right: -12 }).to(l, { left: off() }); };
      const offH = () => { if (!FINE) return; tl?.kill(); tl = gsap.timeline({ defaults: { duration: 0.15 } }).to(l, { left: -8 }).to(r, { right: off() }); };
      host.addEventListener("mouseenter", on); host.addEventListener("mouseleave", offH);
      return { place, kill: () => { host.removeEventListener("mouseenter", on); host.removeEventListener("mouseleave", offH); tl?.kill(); } };
    });
    kills.push(() => dotBtns.forEach((d) => d.kill()));
    const onResize = () => dotBtns.forEach((d) => d.place());
    addEventListener("resize", onResize); kills.push(() => removeEventListener("resize", onResize));

    // header: hides on the way down, comes back on the way up with a burger in place of the links
    const header = q(".zm-header");
    let lastY = scrollY, hidden = false;
    const onScroll = () => {
      const y = scrollY;
      if (y <= 5) { R.classList.remove("zm-scrolled"); if (hidden) { hidden = false; gsap.to(header, { yPercent: 0, duration: 0.35 }); } lastY = y; return; }
      R.classList.add("zm-scrolled");
      const down = y > lastY; lastY = y;
      if (down !== hidden) { hidden = down; gsap.to(header, { yPercent: down ? -100 : 0, duration: 0.35, overwrite: true }); }
    };
    addEventListener("scroll", onScroll, { passive: true }); kills.push(() => removeEventListener("scroll", onScroll));

    const splits: SplitText[] = [];
    /** lines rise out of masks with a slight turn, like the reference's text reveal */
    const lines = (el: Element | null, vars: gsap.TweenVars = {}, scroll = true) => {
      if (!el || RM) return null;
      const s = new SplitText(el, { type: "lines", mask: "lines", linesClass: "zm-line" }); splits.push(s);
      gsap.set(el, { opacity: 1 });
      return gsap.from(s.lines, { yPercent: 100, rotate: 30, transformOrigin: "left", stagger: 0.15, duration: 0.8, ease: "power4.out", ...(scroll ? { scrollTrigger: { trigger: el, start: "top bottom" } } : {}), ...vars });
    };
    const fadeUp = (el: Element | null, vars: gsap.TweenVars = {}, scroll = true) => {
      if (!el || RM) return;
      gsap.from(el, { yPercent: 28, opacity: 0, duration: 1.2, ease: "power2.out", ...(scroll ? { scrollTrigger: { trigger: el, start: "top bottom" } } : {}), ...vars });
    };

    let alive = true;
    let ctx: gsap.Context | null = null;
    if (!RM) gsap.set(qa(".zm-first, .zm-social a"), { opacity: 0 });
    document.fonts.ready.then(() => { if (alive) build(); });
    kills.push(() => { alive = false; ctx?.revert(); splits.forEach((s) => s.revert()); });
    const build = () => ctx = gsap.context(() => {
      if (RM) { gsap.set(".zm-first", { opacity: 1 }); return; }

      // fur sways like the reference's looping dog animation
      gsap.to(".zm-fur-b", { rotate: 1.2, transformOrigin: "50% 8%", duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".zm-fur-a", { rotate: -1.6, transformOrigin: "50% 40%", duration: 1.9, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".zm-fur-c", { y: 4, duration: 2.1, yoyo: true, repeat: -1, ease: "sine.inOut" });
      gsap.to(".zm-leash-loop", { rotate: 3, transformOrigin: "352px 392px", duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });

      // section reveals
      fadeUp(q(".zm-hero__details p"));
      lines(q(".zm-services__title"));
      lines(q(".zm-how__title"));
      lines(q(".zm-care__title"));
      fadeUp(q(".zm-care__desc"));
      fadeUp(q(".zm-care__quote"));
      lines(q(".zm-consult__title"));
      lines(q(".zm-cost__head"));
      lines(q(".zm-inst__l")); lines(q(".zm-inst__r"));

      if (DESK) {
        gsap.from(".zm-cost__card", { scrollTrigger: { trigger: ".zm-cost__grid", start: "top 97%" }, stagger: 0.05, ease: "power2.out", opacity: 0.8, duration: 1.2, clearProps: "all", y: 150 });
      } else {
        qa(".zm-cost__card").forEach((c) => gsap.from(c, { scrollTrigger: { trigger: c, start: "top bottom" }, y: 40, opacity: 0, duration: 0.6 }));
      }

      // care section: balls drift apart, the semicircle rises in, consult label slides up
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { scrub: true, trigger: ".zm-care__content", start: "top bottom", end: "center center" } });
      tl.to(".zm-care__lball", { yPercent: 50 }, 0).to(".zm-care__rball", { yPercent: -50 }, 0);
      gsap.from(".zm-care__semi", { scrollTrigger: { trigger: ".zm-care__semi", start: "bottom 95%", end: "bottom center", scrub: true }, opacity: 0, bottom: "+=260" });
      gsap.from(".zm-care__consult", { scrollTrigger: { trigger: ".zm-care__consult", start: "top 95%" }, opacity: 0, y: 200, duration: 1, ease: "power2.out" });
      gsap.from(".zm-care__arrow", { scrollTrigger: { trigger: ".zm-care__semi", start: "top 10%", end: "bottom top", scrub: true }, y: -60 });
      if (DESK) {
        // how it works: each card rides up into the pile as its quarter of the 400vh track scrolls past
        qa(".zm-card-wrap").forEach((c, i) => {
          gsap.to(c, { top: STEP_POS[i].top, rotate: STEP_POS[i].rotate, ease: "none",
            scrollTrigger: { trigger: `.zm-plash${i + 1}`, start: "top bottom", end: "bottom bottom", scrub: true,
              onEnter: () => setStep(i + 1), onLeaveBack: () => setStep(i) } });
        });
      }
    }, R);

    // hero intro, held until the gate opens
    const intro = () => {
      if (RM) return;
      const titles = DESK ? qa(".zm-hero__t") : [q(".zm-hero__mt")];
      titles.forEach((t) => gsap.set(t, { opacity: 1 }));
      const s = new SplitText(titles, { type: "lines", mask: "lines", linesClass: "zm-line" }); splits.push(s);
      gsap.from(s.lines, { yPercent: 100, rotate: 30, transformOrigin: "left", stagger: 0.2, duration: 0.8, ease: "power4.out", delay: 0.1,
        onComplete: () => { gsap.to(".zm-o", { rotate: -13, duration: 0.5, ease: "bounce.out" }); } });
      gsap.set([q(".zm-hero__small"), q(".zm-hero__msub")], { opacity: 1 });
      fadeUp(q(DESK ? ".zm-hero__small" : ".zm-hero__msub"), { delay: 0.75 }, false);
      gsap.fromTo(".zm-social a", { opacity: 0, yPercent: 50 }, { opacity: 1, yPercent: 0, stagger: 0.2, ease: "power3.out", duration: 1.4 });
    };
    lenis?.stop();
    kills.push(ballGate(R, {
      color: "#f3c3cb", ink: "#e33529", title: "fetch the ball to open the door", note: "You found a dog walking club. Play by the rules and every dog stays happy",
      ball: BALL_SVG, font: "var(--zm-display)", noteFont: "var(--zm-sans)", className: "zm-gate",
      onReveal: intro, onOpen: () => { lenis?.start(); ScrollTrigger.refresh(); },
    }));

    // services slider: 5s progress, then the toy ring turns a quarter and the next slide fades in
    const prog = q(".zm-prog__fill");
    let k = 0; const p = { v: 0 };
    let run: gsap.core.Tween | null = null;
    const ring = q(".zm-ring__wrap");
    const go = (back = false) => {
      k += back ? -1 : 1;
      const i = ((k % 3) + 3) % 3;
      setSvc(i);
      gsap.to(ring, { rotate: 90 * k, duration: RM ? 0 : 0.7 });
      gsap.to(".zm-toy", { rotate: -90 * k, duration: RM ? 0 : 0.7, onComplete: () => {
        // refill the slot now hidden at the bottom with the toy after next
        setSlots((sl) => { const n = [...sl]; const cw = ((3 - k) % 4 + 4) % 4; n[[0, 3, 2, 1][cw]] = (i + 1) % 3; return n; });
      } });
    };
    const loop = () => {
      run?.kill(); p.v = 0;
      run = gsap.fromTo(p, { v: 0 }, { v: 100, duration: 5, ease: "none", repeat: -1, repeatDelay: 0.5,
        onUpdate: () => { prog.style.transform = `scaleX(${p.v / 100})`; }, onRepeat: () => go() });
    };
    svcApi.current = { next: (back) => { go(back); loop(); } };
    if (!RM) loop();
    kills.push(() => run?.kill());

    // decor ball by the services title leans toward the pointer
    const decor = q(".zm-services__ball");
    const onDecor = (e: MouseEvent) => {
      const b = decor.getBoundingClientRect();
      gsap.to(decor, { x: (e.clientX - b.x) / 30, y: (e.clientY - b.y) / 30, duration: 1 });
    };
    // step labels drift against the pointer; dog photo cards follow it
    const onLabels = (e: MouseEvent) => {
      const x = (e.clientX / innerWidth * 100 - 50) / 2, y = (e.clientY / innerHeight * 100 - 50) / 2;
      qa(".zm-label").forEach((l, i) => gsap.to(l, { duration: 1.6, xPercent: x * (i % 2 ? 1 : -1), yPercent: y * (i % 2 ? 1 : -1) }));
    };
    const inst = q(".zm-inst");
    const onInst = (e: MouseEvent) => {
      const x = (e.clientX - inst.offsetWidth / 2) / 25, y = (e.pageY - inst.offsetTop - inst.offsetHeight / 2) / 25;
      gsap.to(".zm-dogcard", { x, y, duration: 0.8 });
    };
    // the "read a story" letters chase the cursor over the big quote
    const chars = qa(".zm-cursor span");
    const offs = [0, 10, 20, 30, 45, 60, 70, 80, 93, 104];
    const onRead = (e: MouseEvent) => {
      chars.forEach((c, i) => gsap.to(c, { duration: 1.2, delay: 0.04 * i, top: e.clientY, left: e.clientX + offs[i] + 24, ease: "power4.out" }));
    };
    const quote = q(".zm-care__quote");
    let shown = false; const ptr = { x: -1, y: -1 };
    const showChars = (on: boolean) => () => { if (shown === on) return; shown = on; gsap.to(chars, { opacity: on ? 1 : 0, duration: on ? 1 : 0.4, overwrite: "auto" }); };
    const enterQ = showChars(true), leaveQ = showChars(false);
    // scrolling moves the quote out from under a still pointer without a mouseleave, so check on scroll too
    const overQ = () => { const r = quote.getBoundingClientRect(); return ptr.x >= r.left && ptr.x <= r.right && ptr.y >= r.top && ptr.y <= r.bottom; };
    const onQScroll = () => { (overQ() ? enterQ : leaveQ)(); };
    const onPtr = (e: MouseEvent) => { ptr.x = e.clientX; ptr.y = e.clientY; };
    if (FINE && DESK) {
      addEventListener("mousemove", onPtr); addEventListener("scroll", onQScroll, { passive: true });
      kills.push(() => { removeEventListener("mousemove", onPtr); removeEventListener("scroll", onQScroll); });
      addEventListener("mousemove", onDecor); addEventListener("mousemove", onLabels); addEventListener("mousemove", onRead);
      inst.addEventListener("mousemove", onInst);
      quote.addEventListener("mouseenter", enterQ); quote.addEventListener("mouseleave", leaveQ);
      kills.push(() => {
        removeEventListener("mousemove", onDecor); removeEventListener("mousemove", onLabels); removeEventListener("mousemove", onRead);
        inst.removeEventListener("mousemove", onInst); quote.removeEventListener("mouseenter", enterQ); quote.removeEventListener("mouseleave", leaveQ);
      });
    }

    return () => { kills.forEach((f) => f()); cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);

  // story text crossfade
  useEffect(() => {
    const el = root.current?.querySelector(".zm-care__quote p");
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
  }, [story]);

  // menu: links rise in one by one
  useEffect(() => {
    const R = root.current; if (!R) return;
    document.documentElement.style.overflow = menu ? "hidden" : "";
    if (menu) {
      gsap.fromTo(R.querySelectorAll(".zm-menu__a"), { opacity: 0, y: 60 }, { duration: 0.6, stagger: 0.1, opacity: 1, y: 0, delay: 0.4, ease: "power3.out" });
      gsap.fromTo(R.querySelectorAll(".zm-menu__social a"), { opacity: 0, yPercent: 50 }, { opacity: 1, yPercent: 0, duration: 0.5, stagger: 0.1, delay: 0.8 });
    }
  }, [menu]);

  const ToyIcon = (n: number) => { const T = TOYS[n]; return <T />; };

  return (
    <div className="zoomies" ref={root} id="top">
      {/* ---------------- header */}
      <div className={`zm-overlay${menu ? " is-open" : ""}`} onClick={() => setMenu(false)} />
      <div className={`zm-menu${menu ? " is-open" : ""}`}>
        {[1, 2, 3, 4, 5].map((n) => <span key={n} className={`zm-menu__circle n${n}`} />)}
        <div className="zm-menu__mob"><RunDog className="zm-menu__dog" /><button onClick={() => setMenu(false)}>close</button></div>
        <nav className="zm-menu__nav">
          {NAV.map((t) => <a key={t} href="#top" className="zm-menu__a" onClick={() => setMenu(false)}>{t}</a>)}
          <div className="zm-menu__social"><a href="#top" aria-label="Instagram"><Insta /></a><a href="#top" aria-label="TikTok"><Tiktok /></a><a href="#top" aria-label="Message"><Chat /></a></div>
        </nav>
      </div>
      <header className="zm-header">
        <button className="zm-mob-btn" onClick={() => setMenu((m) => !m)}>menu</button>
        <div className="zm-header__left"><Logo /></div>
        <div className="zm-header__mid">
          <nav className="zm-nav">{NAV.map((t) => <NavLink key={t} t={t} />)}</nav>
          <button className={`zm-burger${menu ? " open" : ""}`} onClick={() => setMenu((m) => !m)} aria-label="Menu">
            <svg viewBox="0 0 34 14" width="34" height="14"><rect className="zm-burger__t" y="0" width="34" height="2" /><rect className="zm-burger__b" y="12" width="34" height="2" /></svg>
          </button>
        </div>
        <a href="#zm-book" className="zm-mob-btn">book</a>
        <a href="#zm-book" className="zm-book"><span className="zm-book__line" /><span className="zm-book__tab">book a walk</span></a>
      </header>

      <main>
        <div className="zm-wrap">
          {/* ---------------- hero */}
          <section className="zm-hero">
            <div className="zm-hero__titles">
              <h1 className="zm-hero__desk">
                <span className="zm-hero__t zm-hero__top zm-first">{HERO.left}</span>
                <span className="zm-hero__t zm-hero__bot zm-first">{HERO.right[0]}<span className="zm-o">{HERO.right[1]}</span>{HERO.right[2]}</span>
                <span className="zm-hero__small zm-first">{HERO.small}</span>
              </h1>
              <p className="zm-hero__msub zm-first">{HERO.small}</p>
              <p className="zm-hero__mt zm-first" aria-hidden>{HERO.left} {HERO.right[0]}<span className="zm-o">{HERO.right[1]}</span>{HERO.right[2]}</p>
              <div className="zm-social">
                <a href="#top" aria-label="Instagram"><Insta bg="#f3f3e9" /></a>
                <a href="#top" aria-label="TikTok"><Tiktok bg="#f3f3e9" /></a>
                <a href="#top" aria-label="Message us"><Chat bg="#f3f3e9" /></a>
              </div>
            </div>
            <HeroDog className="zm-hero__dog" />
            <div className="zm-hero__details"><p>{HERO.details}</p></div>
            <Bubble className="zm-hero__ball n1" seam={1} />
            <Bubble className="zm-hero__ball n2" seam={2} />
            <Bubble className="zm-hero__ball n3" seam={3} />
            <a href="#top" className="zm-hero__about"><span>about us</span></a>
            <Bubble className="zm-hero__ball n4" seam={4} />
          </section>

          {/* ---------------- services */}
          <section className="zm-services">
            <Ball className="zm-services__ball" />
            <h2 className="zm-services__title zm-h0">our services</h2>
            <div className="zm-services__arrow"><ArrowDown color="#e33529" /></div>
            <div className="zm-services__content">
              <div className="zm-services__circle" />
              <div className="zm-services__walk">
                <p className="zm-services__num zm-h4"><span>0</span><span className="zm-num"><span key={svc} className="zm-roll">{svc + 1}</span></span></p>
                <div className="zm-ring">
                  <svg className="zm-ring__active" viewBox="0 0 112 112"><circle cx="56" cy="56" r="55" fill="none" stroke="#e33529" strokeWidth="2" /></svg>
                  <div className="zm-ring__wrap">
                    {["left", "bottom", "right", "top"].map((pos, i) => (
                      <button key={pos} className={`zm-toy-slot ${pos}`} onClick={() => svcApi.current?.next()} aria-label="Next service">
                        <span className="zm-toy">{ToyIcon(slots[i])}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="zm-services__dog">
                  <button className="zm-slide-btn prev" onClick={() => svcApi.current?.next(true)} aria-label="Previous"><ArrowDown color="#e33529" /></button>
                  <button className="zm-slide-btn next" onClick={() => svcApi.current?.next()} aria-label="Next"><ArrowDown color="#e33529" /></button>
                  {SLIDES.map((S, i) => <div key={i} className={`zm-slide s${i + 1}${svc === i ? " active" : ""}`}><S /></div>)}
                </div>
                <a href="#zm-book" className="zm-tag"><DotBtn text="book now" /></a>
                <div className="zm-services__slide">
                  <div className="zm-prog"><span className="zm-prog__fill" /></div>
                  <div className="zm-services__name"><p key={svc} className="zm-h4 zm-roll">{SERVICES[svc].name}</p></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ---------------- how it works (pinned pile on desktop, swipe row on phones) */}
        <section className="zm-how">
          <div className="zm-plash">
            {[1, 2, 3, 4].map((n) => <div key={n} className={`zm-plash${n} zm-plash-n`} />)}
            <div className="zm-how__sticky">
              <div className="zm-how__inner">
                <div className="zm-how__circle" />
                {[["2", "25.4rem", "36.6rem"], ["4", "87.5rem", "43.7rem"], ["3", "61rem", "47.6rem"], ["1", "3.1rem", "45.8rem"]].map(([n, l, t]) => (
                  <span key={n} className={`zm-label${step >= +n ? " active" : ""}`} style={{ left: l, top: t }}>{n}</span>
                ))}
                <div className="zm-how__content">
                  <span />
                  <h2 className="zm-how__title zm-h4">how it works?</h2>
                  <p className="zm-how__desc zm-p2">Fill in the form and we will take it from there, treats and all.</p>
                  {STEPS.map((s, i) => {
                    const A = STEP_ART[i];
                    return (
                      <div key={i} className={`zm-card-wrap c${i + 1}`}>
                        <article className="zm-card">
                          {i === 0 && <span className="zm-card__label">process</span>}
                          <h3 className="zm-card__title zm-h8">{s.title[0]}<br />{s.title[1]}</h3>
                          <p className="zm-card__n zm-h8">{s.n}</p>
                          <p className="zm-card__desc zm-p3">{s.desc}</p>
                          <div className={`zm-card__img ${s.tint}`}><A /></div>
                        </article>
                      </div>
                    );
                  })}
                </div>
                <a href="#zm-book" className="zm-how__book"><DotBtn text="book now" /></a>
              </div>
            </div>
          </div>
          <div className="zm-how__mob">
            <div className="zm-how__mplash" /><div className="zm-how__mball" />
            <h2 className="zm-h4 zm-how__mtitle">how it works?</h2>
            <div className="zm-how__row">
              {STEPS.map((s, i) => {
                const A = STEP_ART[i];
                return (
                  <article key={i} className="zm-card">
                    <span className="zm-card__label">process</span>
                    <h3 className="zm-card__title zm-h8">{s.title[0]}<br />{s.title[1]}</h3>
                    <p className="zm-card__n zm-h8">{s.n}</p>
                    <p className="zm-card__desc zm-p3">{s.desc}</p>
                    <div className={`zm-card__img ${s.tint}`}><A /></div>
                  </article>
                );
              })}
            </div>
            <p className="zm-p2 zm-how__mdesc">Fill in the form and we will take it from there, treats and all.</p>
            <a href="#zm-book" className="zm-how__mbook"><DotBtn text="book now" /></a>
          </div>
        </section>

        {/* ---------------- care + sample stories */}
        <section className="zm-care">
          <div className="zm-care__wrap">
            <div className="zm-care__big" />
            <div className="zm-care__white" />
            <div className="zm-care__blue" />
            <div className="zm-care__semi" />
            <CurveText className="zm-care__consult" id="zm-consult-arc" text="book a meet and greet" color="#2b6786" />
            <div className="zm-care__arrow"><ArrowDown color="#2b6786" /></div>
            <div className="zm-care__content">
              <div className="zm-care__top">
                <Bubble className="zm-care__lball" seam={5} />
                <Bubble className="zm-care__rball" seam={6} />
                <p className="zm-care__desc zm-h9">{CARE.kicker}</p>
                <div className="zm-care__darrow"><ArrowDown color="#e33529" /></div>
                <h2 className="zm-care__title zm-h2">{CARE.title}</h2>
              </div>
              <div className="zm-care__balls">
                {[[0, 8, 26], [15, 0, 30], [33, 6, 24], [52, -2, 32], [72, 5, 26], [86, 12, 22]].map(([l, t, s], i) => (
                  <Bubble key={i} className="zm-care__cball" seam={i + 7} style={{ left: `${l}%`, top: `${t}rem`, width: `${s}rem`, height: `${s}rem` }} />
                ))}
              </div>
              <div className="zm-care__ruler" />
              <div className="zm-care__stories">
                <p className="zm-care__st zm-h9">sample stories</p>
                <div className="zm-track" style={{ transform: `translateX(calc(50vw - ${story + 0.5} * var(--zm-slide)))` }}>
                  {STORIES.map((s, i) => (
                    <button key={s.n} className={`zm-tslide${i === story ? " active" : ""}`} onClick={() => setStory(i)}>
                      <span className="zm-tslide__line"><span className="zm-tslide__pt" /></span>
                      <span className="zm-tslide__n zm-p2">{s.n}</span>
                      <span className="zm-tslide__name zm-p2">{s.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="zm-care__read">
                <button className="zm-tbtn prev" onClick={() => setStory((s) => (s + STORIES.length - 1) % STORIES.length)} aria-label="Previous story"><ArrowDown color="#e33529" /></button>
                <button className="zm-tbtn next" onClick={() => setStory((s) => (s + 1) % STORIES.length)} aria-label="Next story"><ArrowDown color="#e33529" /></button>
                <p className="zm-cursor" aria-hidden>{"read more".split("").map((c, i) => <span key={i}>{c === " " ? " " : c}</span>)}</p>
                <div className="zm-care__quote" onClick={() => setStory((s) => (s + 1) % STORIES.length)}><p className="zm-h4">{STORIES[story].text}</p></div>
              </div>
              <Ball className="zm-yball c1" /><Ball className="zm-yball c2" /><Ball className="zm-yball c3" /><Ball className="zm-yball c4" />
            </div>
          </div>
        </section>

        {/* ---------------- questions */}
        <section className="zm-consult" id="zm-book">
          <div className="zm-consult__top">
            <h3 className="zm-consult__title zm-h1">Got questions?</h3>
            <p className="zm-consult__desc zm-h6">Call us on <a href="#zm-book" className="zm-tel">{CONTACT.phone}</a>.</p>
            <a href="#zm-book" className="zm-consult__btn"><DotBtn text="book now" /></a>
          </div>
          <div className="zm-consult__balls">{[1, 1, 2, 3, 4, 5, 6, 7].map((n, i) => <Ball key={i} className={`zm-yball b${n}${i === 0 ? " b1a" : ""}`} />)}</div>
        </section>

        {/* ---------------- prices */}
        <section className="zm-cost">
          <div className="zm-cost__wrap">
            <div className="zm-cost__head"><Bone className="zm-cost__bone" /><h4 className="zm-cost__title zm-h4">walk prices</h4></div>
            <p className="zm-cost__sample zm-p2">sample pricing for this design replica</p>
            <div className="zm-cost__grid">
              {PRICES.map((c) => (
                <div key={c.name} className="zm-cost__card" data-hover>
                  <div className={`zm-cc${c.popular ? " pop" : ""}`}>
                    <p className="zm-cc__name zm-h9">{c.name}</p>
                    <div className="zm-cc__price"><p className="zm-p2">from</p><p className="zm-h4">{c.price}</p></div>
                    <p className="zm-cc__desc zm-p2">{c.desc}</p>
                    {c.popular && <div className="zm-cc__pop">most booked</div>}
                  </div>
                  <a href="#zm-book" className="zm-cc__btn"><DotBtn text="try it" /></a>
                </div>
              ))}
              <div className="zm-cost__card">
                <a href="#top" className="zm-cost__empty"><p className="zm-h9">all prices</p><span className="zm-cost__circle"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#f6f6ed" strokeWidth="1.4" strokeLinecap="round"><path d="M2 12h20M15 5c0 4 3 7 7 7M15 19c0-4 3-7 7-7" /></svg></span></a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- instagram + footer */}
        <section className="zm-inst">
          <div className="zm-inst__top">
            <p className="zm-inst__txt zm-inst__l zm-p2">share the love</p>
            <p className="zm-inst__txt zm-inst__r zm-p2">for your dog</p>
            <DogBehind className="zm-inst__dog" />
            <a href="#top" className="zm-inst__found"><CurveText className="zm-inst__arc" id="zm-found-arc" text="find us here" color="#e33529" bend={10} /><span className="zm-inst__ig"><Insta c="#e33529" bg="#f3f0ef" /></span></a>
          </div>
          <div className="zm-inst__content">
            <a href="#top" className="zm-inst__tag zm-h6">@zoomieswalkclub</a>
            {PHOTOS.map((id, i) => (
              <div key={id} className={`zm-dogcard d${i + 1}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={U(id, 400)} alt="A happy dog out on a walk" loading="lazy" />
              </div>
            ))}
            <div className="zm-inst__marquee" aria-hidden>
              <div className="zm-inst__mtrack">
                {[...PHOTOS, ...PHOTOS].map((id, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={U(id, 400)} alt="" loading="lazy" />
                ))}
              </div>
            </div>
          </div>
          <footer className="zm-footer">
            <div className="zm-footer__top">
              <div className="zm-footer__left">
                <a href="#top" className="zm-footer__logo" aria-label="Zoomies Walk Club"><RunDog className="zm-footer__dog" /><span>Zoomies<br />Walk<br />Club</span></a>
                <div className="zm-footer__details"><p className="zm-p2">{FOOTER.area}</p><a href="#top" className="zm-p2 zm-ul">{FOOTER.email}</a></div>
              </div>
              <div className="zm-footer__right">
                <div>{FOOTER.col1.map((t) => <a key={t} href="#top" className="zm-flink zm-p2">{t}</a>)}</div>
                <div>{FOOTER.col2.map((t) => <a key={t} href="#top" className="zm-flink zm-p2">{t}</a>)}</div>
              </div>
            </div>
            <a href="#top" className="zm-footer__mail zm-p2">{FOOTER.email}</a>
            <div className="zm-footer__bottom">
              <p className="zm-p2">© 2026 Zoomies Walk Club, a fictional brand. Prices and stories are samples.</p>
              <p className="zm-p2">Design replica of dontboardme.com for study. Photos: Unsplash.</p>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}
