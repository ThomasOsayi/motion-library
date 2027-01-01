"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import {
  BRAND, NAV, WORDS, HERO, EMPHASIS, ABOUT, SIGN, OFFERS_INTRO, OFFERS, GALLERY, ETHICS_TAG, ETHICS, NOTES_TITLE, NOTES, FOOTER,
} from "./content";
import { Mark, Swallow, Swoosh, Flourish, KiteEmblem, SproutEmblem, CatEmblem, Wordmark } from "./art";
import { pillLoader } from "@/lib/patterns/pill-loader";
import { curveStack } from "@/lib/patterns/curve-stack";
import { arcMarquee } from "@/lib/patterns/arc-marquee";
import { tornFrame } from "@/lib/patterns/torn-frame";

gsap.registerPlugin(ScrollTrigger, SplitText);

const C = { page: "#f4f1e8", olive: "#6d7056", sage: "#9c9d89", sand: "#afa285", blue: "#d6e4e8" };
const BACK = "back.out(1.7)";

function b(s: string): ReactNode {
  return s.split(/(\*[^*]+\*)/).map((p, i) => (p.startsWith("*") ? <strong key={i}>{p.slice(1, -1)}</strong> : <Fragment key={i}>{p}</Fragment>));
}

function Btn({ children, href = "#contact", light }: { children: ReactNode; href?: string; light?: boolean }) {
  return (
    <a href={href} className={`sr-btn${light ? " is-light" : ""}`}>
      <span className="sr-btn-t">{children}</span>
      <span className="sr-btn-bg" aria-hidden="true" />
    </a>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

function Cap({ colour, z }: { colour: string; z?: number }) {
  return (
    <div className="cs-cap" data-cs-cap style={z ? { zIndex: z } : undefined}>
      <div className="cs-circle" data-cs-circle style={{ background: colour }} />
    </div>
  );
}

const EMBLEM = { kite: KiteEmblem, sprout: SproutEmblem, cat: CatEmblem };
const OFFER_BG = [C.page, C.blue, C.olive];
const ETH_BG = [C.page, C.olive, C.sage, C.sand, C.page];
const TORN = [5, 11, 17, 23, 31].map((s) => tornFrame(s, { amp: 1.4, steps: 24 }));

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [word, setWord] = useState(WORDS[0]);
  const [drop, setDrop] = useState(false);
  const [slide, setSlide] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const menuOpen = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const el = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const q = new URLSearchParams(location.search);
    const u = parseFloat(getComputedStyle(el).fontSize) || 16;
    const kills: (() => void)[] = [];
    const splits: SplitText[] = [];
    let alive = true;

    // word of the day (by day of year)
    const day = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 864e5);
    setWord(WORDS[day % WORDS.length]);
    if (!RM) gsap.fromTo(el.querySelector(".sr-word b"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", delay: 0.2 });

    // Lenis as on the reference: lerp .08, wheelMultiplier 1.25
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 1.25 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis?.destroy(); lenisRef.current = null; });
    }

    // nav: hides on scroll down past 80px (.8s), back on scroll up (plain listener, see Lessons)
    const n = nav.current!;
    let last = scrollY, hidden = false;
    const onScroll = () => {
      const y = scrollY, d = y - last;
      if (Math.abs(d) < 4) return;
      if (d > 0 && y > 80 && !hidden && !menuOpen.current) { gsap.to(n, { yPercent: -100, duration: 0.8, ease: "power2.out", overwrite: "auto" }); hidden = true; setDrop(false); }
      else if (d < 0 && hidden) { gsap.to(n, { yPercent: 0, duration: 0.8, ease: "power2.out", overwrite: "auto" }); hidden = false; }
      last = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    // scroll reveals: headings by character (desktop), paragraphs by masked line (desktop)
    const reveal = () => {
      if (RM || !desk) return;
      el.querySelectorAll<HTMLElement>("[data-a='t']").forEach((t) => {
        const s = SplitText.create(t, { type: "words,chars" }); splits.push(s);
        gsap.from(s.chars, { opacity: 0, x: 2 * u, y: u, duration: 0.8, ease: BACK, stagger: { amount: 0.5 }, scrollTrigger: { trigger: t, start: "top 80%", once: true } });
      });
      el.querySelectorAll<HTMLElement>("[data-a='p']").forEach((t) => {
        const s = SplitText.create(t, { type: "lines", mask: "lines", linesClass: "sr-line" }); splits.push(s);
        gsap.from(s.lines, { y: 1.5 * u, duration: 0.8, ease: "power2.out", stagger: { amount: 0.25 }, scrollTrigger: { trigger: t, start: "top 80%", once: true } });
      });
      // arch portrait: the arch grows from half height while the photo springs up from below
      const arch = el.querySelector<HTMLElement>(".sr-arch")!, img = arch.querySelector("img")!;
      const h = arch.offsetHeight;
      const tl = gsap.timeline({ scrollTrigger: { trigger: arch, start: "top bottom", once: true } });
      tl.fromTo(arch, { height: h * 0.5 }, { height: h, duration: 0.8, ease: "power2.out", clearProps: "height" }, 0)
        .fromTo(img, { scale: 2.5, yPercent: 100 }, { scale: 1, yPercent: 0, duration: 2, ease: "elastic.out(1, 0.7)" }, 0);
    };

    // sample notes rise in from the lower right
    if (!RM) {
      gsap.from(el.querySelectorAll(".sr-slide"), {
        y: 7 * u, x: 2 * u, duration: 0.8, ease: "back.out(2)", stagger: { amount: 0.5 },
        scrollTrigger: { trigger: el.querySelector(".sr-track"), start: "top 80%", once: true },
      });
    }

    // curved section edges swell as they come up
    kills.push(curveStack(el));

    // orbit rings behind the gallery: 0 to 1.2 at 40%, .9 at 65%, back to 0 (smoothed scrub)
    if (!RM) {
      const pic = el.querySelector<HTMLElement>(".sr-pic")!;
      const rings = [el.querySelector(".sr-plain"), el.querySelector(".sr-ring")];
      const tl = gsap.timeline({ scrollTrigger: { trigger: pic, start: "top bottom", end: "bottom 20%", scrub: 0.5 } });
      tl.fromTo(rings, { scale: 0 }, { scale: 1.2, duration: 0.4, ease: "none" })
        .to(rings, { scale: 0.9, duration: 0.25, ease: "none" })
        .to(rings, { scale: 0, duration: 0.35, ease: "none" });
    } else gsap.set([el.querySelector(".sr-plain"), el.querySelector(".sr-ring")], { scale: 1 });

    // arc marquee over the footer hill
    const arc = el.querySelector<HTMLElement>(".sr-arc")!;
    kills.push(arcMarquee(arc, arc.querySelector<HTMLElement>(".sr-arc-t")!, { speed: 2, bend: 6, spacer: "-", spacerColor: C.olive }));

    // mobile menu: a circle pours out of the centre, lines cross, links rise by character
    const menu = el.querySelector<HTMLElement>(".sr-menu")!;
    const mchars: HTMLElement[] = [];
    menu.querySelectorAll<HTMLElement>(".sr-menu-links a").forEach((a) => {
      const s = SplitText.create(a, { type: "chars", mask: "chars", charsClass: "sr-mchar" }); splits.push(s); mchars.push(...(s.chars as HTMLElement[]));
    });
    const bl = el.querySelectorAll<HTMLElement>(".sr-burger i");
    menuTl.current = gsap.timeline({ paused: true })
      .set(menu, { display: "flex" })
      .fromTo(menu.querySelector(".sr-menu-bg"), { scale: 0, xPercent: -50, yPercent: -50 }, { scale: 1, xPercent: -50, yPercent: -50, duration: 1.5, ease: BACK }, 0)
      .to(bl[0], { y: 2, rotation: 45, duration: 0.8, ease: BACK }, 0)
      .to(bl[1], { y: -2, rotation: -45, width: 1.5 * u, duration: 0.8, ease: BACK }, 0)
      .to(el.querySelector(".sr-burger"), { backgroundColor: C.sage, duration: 0.8, ease: "power2.inOut" }, 0)
      .fromTo(mchars, { y: 2 * u, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, ease: BACK, stagger: { amount: 0.5 } }, 0);
    if (RM) menuTl.current.duration(0.01);

    // loader (desktop, every visit like the reference; ?intro=0 skips)
    const stage = el.querySelector<HTMLElement>(".sr-hero-bg")!, pill = el.querySelector<HTMLElement>(".sr-pill")!;
    const count = el.querySelector<HTMLElement>(".sr-count")!, bird = el.querySelector<HTMLElement>(".sr-bird")!;
    const heroContent = el.querySelector<HTMLElement>(".sr-hero-content")!;
    const heroIn = () => {
      if (!alive) return;
      gsap.set([heroContent, n], { opacity: 1 });
      gsap.fromTo(n.querySelector(".sr-nav-row"), { opacity: 0, yPercent: -100 }, { opacity: 1, yPercent: 0, duration: 0.6, ease: "power2.out" });
      gsap.fromTo(n, { backgroundColor: "rgba(244,241,232,0)" }, { backgroundColor: C.page, duration: 0.6, ease: "power2.out" });
      const h1 = SplitText.create(heroContent.querySelector("h1")!, { type: "words,chars" }); splits.push(h1);
      const sub = SplitText.create(heroContent.querySelector("h2")!, { type: "words,chars" }); splits.push(sub);
      const txt = SplitText.create(heroContent.querySelector("p")!, { type: "lines", mask: "lines" }); splits.push(txt);
      gsap.from(h1.chars, { opacity: 0, x: 2 * u, y: u, duration: 0.8, ease: BACK, stagger: { amount: 0.5 } });
      gsap.from(sub.chars, { opacity: 0, x: 2 * u, y: u, duration: 0.8, ease: BACK, stagger: { amount: 0.5 }, delay: 0.25 });
      gsap.from(txt.lines, { y: 1.5 * u, duration: 0.6, ease: "power2.out", stagger: { amount: 0.1 }, delay: 0.5 });
      gsap.from(heroContent.querySelector(".sr-swoosh"), { y: 1.5 * u, opacity: 0, duration: 0.6, ease: "power2.out", delay: 0.5 });
    };
    const done = () => {
      if (!alive) return;
      el.classList.remove("is-loading");
      lenis?.start();
      document.documentElement.style.overflow = "";
      reveal();
      ScrollTrigger.refresh();
    };
    if (desk && !RM && q.get("intro") !== "0") {
      history.scrollRestoration = "manual"; scrollTo(0, 0);
      el.classList.add("is-loading");
      lenis?.stop(); document.documentElement.style.overflow = "hidden";
      gsap.set([heroContent, n], { opacity: 0 });
      const tl = pillLoader({ stage, pill, count, float: bird, colour: C.olive, onReveal: heroIn, onDone: done });
      kills.push(() => { tl.kill(); document.documentElement.style.overflow = ""; });
    } else {
      if (desk) pillLoader.skip({ stage, pill, count, colour: C.olive });
      el.classList.remove("is-loading");
      gsap.set([heroContent, n], { opacity: 1 });
      reveal();
    }

    return () => {
      alive = false;
      kills.forEach((k) => k());
      splits.forEach((s) => s.revert());
      menuTl.current?.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.killTweensOf("*");
    };
  }, []);

  // dropdown closes on any outside click
  useEffect(() => {
    if (!drop) return;
    const off = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest(".sr-drop")) setDrop(false); };
    addEventListener("click", off);
    return () => removeEventListener("click", off);
  }, [drop]);

  // ---------- sample notes slider (1.25 / 1.8 / 3.5 per view, .6s osmo ease, drag, keys) ----------
  useEffect(() => {
    const t = track.current!;
    const slides = [...t.children] as HTMLElement[];
    let i = 0, x = 0, startX = 0, startOff = 0, dragging = false, moved = false;
    const per = () => (innerWidth >= 992 ? 3.5 : innerWidth >= 480 ? 1.8 : 1.25);
    const maxOff = () => Math.max(0, slides.reduce((s, el) => s + el.offsetWidth, 0) - parseFloat(getComputedStyle(slides.at(-1)!).paddingRight) - t.parentElement!.clientWidth);
    const lastIndex = () => { const m = maxOff(); return Math.max(0, slides.findIndex((s) => s.offsetLeft >= m - 1)); };
    const go = (k: number) => {
      i = Math.max(0, Math.min(k, lastIndex() === -1 ? slides.length - 1 : lastIndex()));
      x = -Math.min(slides[i].offsetLeft, maxOff());
      t.style.transform = `translate3d(${x}px,0,0)`;
      setSlide(i); setEdge({ start: i === 0, end: -x >= maxOff() - 1 });
    };
    const lay = () => { t.style.setProperty("--per", String(per())); go(i); };
    lay();
    const down = (e: PointerEvent) => { dragging = true; moved = false; startX = e.clientX; startOff = x; t.classList.add("is-drag"); t.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX; if (Math.abs(dx) > 4) moved = true;
      const nx = Math.min(60, Math.max(-maxOff() - 60, startOff + dx));
      t.style.transform = `translate3d(${nx}px,0,0)`;
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return; dragging = false; t.classList.remove("is-drag");
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? Math.max(1, Math.round(-dx / slides[0].offsetWidth)) : -Math.max(1, Math.round(dx / slides[0].offsetWidth))));
      else go(i);
    };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); } };
    const key = (e: KeyboardEvent) => {
      const r = t.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === "ArrowRight") go(i + 1); else if (e.key === "ArrowLeft") go(i - 1);
    };
    const wheel = (e: WheelEvent) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 20) { e.preventDefault(); go(i + (e.deltaX > 0 ? 1 : -1)); } };
    t.addEventListener("pointerdown", down); t.addEventListener("pointermove", move); t.addEventListener("pointerup", up); t.addEventListener("pointercancel", up);
    t.addEventListener("click", click, true); t.addEventListener("wheel", wheel, { passive: false });
    addEventListener("keydown", key); addEventListener("resize", lay);
    (t as HTMLElement & { __go?: (k: number) => void }).__go = (k) => go(k);
    return () => {
      t.removeEventListener("pointerdown", down); t.removeEventListener("pointermove", move); t.removeEventListener("pointerup", up); t.removeEventListener("pointercancel", up);
      t.removeEventListener("click", click, true); t.removeEventListener("wheel", wheel);
      removeEventListener("keydown", key); removeEventListener("resize", lay);
    };
  }, []);
  const step = (d: number) => (track.current as (HTMLDivElement & { __go?: (k: number) => void }) | null)?.__go?.(slide + d);

  const toggleMenu = () => {
    const tl = menuTl.current; if (!tl) return;
    menuOpen.current = !menuOpen.current;
    if (menuOpen.current) { tl.timeScale(1).play(); lenisRef.current?.stop(); nav.current?.classList.add("is-menu"); }
    else { tl.timeScale(2).reverse(); lenisRef.current?.start(); gsap.delayedCall(0.8, () => { if (!menuOpen.current) nav.current?.classList.remove("is-menu"); }); }
  };
  const closeMenu = () => { if (menuOpen.current) toggleMenu(); };

  return (
    <div className="sorel is-loading" ref={root} id="top">
      <nav className="sr-nav" ref={nav} aria-label="Main">
        <div className="sr-xxl">
          <div className="sr-nav-row">
            <div className="sr-nav-left">
              <a href="#top" className="sr-logo" aria-label={`${BRAND.first} ${BRAND.last}, home`}><Mark /></a>
              <div className="sr-links">
                {NAV.links.map((l) => (
                  <a key={l.label} href={l.href} className="sr-link"><span className="sr-link-t">{l.label}</span><span className="sr-link-bg" /></a>
                ))}
                <div className={`sr-drop${drop ? " is-open" : ""}`}>
                  <button type="button" className="sr-link" aria-expanded={drop} onClick={() => setDrop((v) => !v)}>
                    <span className="sr-link-t">Sessions</span>
                    <svg className="sr-chev" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 1l4 4 4-4" /></svg>
                    <span className="sr-link-bg" />
                  </button>
                  <div className="sr-drop-list">
                    {NAV.sessions.map((l) => (
                      <a key={l.label} href={l.href} className="sr-link" onClick={() => setDrop(false)}><span className="sr-link-t">{l.label}</span><span className="sr-link-bg" /></a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <a href="#practice" className="sr-word"><span className="sr-tag">Word of the day</span><b suppressHydrationWarning>{word}</b></a>
            <Btn>{NAV.cta}</Btn>
          </div>
          <div className="sr-burger-row">
            <a href="#top" className="sr-logo" aria-label={`${BRAND.first} ${BRAND.last}, home`}><Mark /></a>
            <button type="button" className="sr-burger" aria-label="Menu" onClick={toggleMenu}><i /><i /></button>
          </div>
        </div>
      </nav>

      <div className="sr-menu" aria-hidden="true">
        <div className="sr-menu-links">
          {[...NAV.links, ...NAV.sessions, { label: NAV.book, href: "#contact" }].map((l) => (
            <a key={l.label} href={l.href} onClick={closeMenu}>{l.label}</a>
          ))}
        </div>
        <div className="sr-menu-bg" />
      </div>

      <header className="sr-hero">
        <div className="sr-xxl">
          <div className="sr-grid sr-hero-grid">
            <div className="sr-hero-content">
              <h1>{BRAND.first} {BRAND.last}</h1>
              <div className="sr-hero-sub">
                <h2 className="sr-h3">{HERO.role}</h2>
                <div className="sr-hero-right">
                  <Swoosh className="sr-swoosh" />
                  <p>{HERO.line}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sr-bird-row">
          <span className="sr-dot" /><span className="sr-dash" />
          <div className="sr-bird"><Swallow /></div>
          <span className="sr-dash" /><span className="sr-dot" />
        </div>
        <div className="sr-hero-bg" aria-hidden="true">
          <div className="sr-pill" />
          <p className="sr-count" />
        </div>
      </header>

      <main className="sr-main">
        <section className="sr-emph-wrap">
          <div className="sr-emph sr-emph-1">
            <div className="sr-xl"><div className="sr-grid">
              <h2 data-a="t"><span className="sr-indent">{EMPHASIS.one.lead}</span>{EMPHASIS.one.rest}</h2>
            </div></div>
          </div>
          <div className="sr-emph sr-emph-2">
            <div className="sr-xl"><div className="sr-grid">
              <div className="sr-emph-c">
                <p className="sr-tag sr-center">{EMPHASIS.two.tag}</p>
                <h2 className="sr-center" data-a="t">{EMPHASIS.two.text}</h2>
              </div>
            </div></div>
          </div>
          <div className="sr-emph sr-emph-3">
            <div className="sr-xl"><div className="sr-grid">
              <div className="sr-emph-c">
                <h2 data-a="t">{EMPHASIS.three.text}</h2>
                <p className="sr-tag">{EMPHASIS.three.tag}</p>
              </div>
              <div className="sr-emph-b"><Btn href="#practice">{EMPHASIS.three.cta}</Btn></div>
            </div></div>
          </div>
          <div className="sr-flowers" aria-hidden="true">
            <img className="sr-f1" src="/sorel/flower1.webp" alt="" width={640} height={640} />
            <img className="sr-f2" src="/sorel/flower2.webp" alt="" width={640} height={640} />
          </div>
        </section>

        <section className="sr-about" id="practice">
          <div className="sr-xxl"><div className="sr-grid">
            <div className="sr-deco sr-deco-a"><span className="sr-dot" /><i /></div>
            <div className="sr-deco sr-deco-b"><i /><span className="sr-dot" /></div>
            <div className="sr-arch-cell">
              <div className="sr-arch"><img src="/sorel/portrait.webp" alt="Sample portrait standing in for the fictional practitioner" width={800} height={1200} /></div>
            </div>
            <div className="sr-about-c">
              <p className="sr-tag">{ABOUT.tag}</p>
              <h2 data-a="t">{ABOUT.text}</h2>
            </div>
          </div></div>
        </section>

        <section className="sr-sign">
          <div className="sr-xxl"><div className="sr-grid">
            <h2 data-a="t">{SIGN.title}</h2>
            <div className="sr-sign-c">
              <p data-a="p">{b(SIGN.body[0])}<br /><br />{b(SIGN.body[1])}</p>
              <Btn>{SIGN.cta}</Btn>
            </div>
            <div className="sr-sign-art"><Flourish /></div>
          </div></div>
        </section>

        <section className="sr-offers">
          <div className="sr-offer sr-offer-0 is-dark">
            <Cap colour={C.olive} />
            <div className="sr-offer-body" style={{ zIndex: 1 }}>
              <div className="sr-xxl"><div className="sr-grid">
                <div className="sr-offer-c">
                  <p className="sr-tag">{OFFERS_INTRO.tag}</p>
                  <h2 data-a="t">{OFFERS_INTRO.title}</h2>
                </div>
              </div></div>
            </div>
          </div>
          {OFFERS.map((o, k) => {
            const Art = EMBLEM[o.art];
            const dark = k === 2;
            return (
              <div key={o.id} id={o.id} className={`sr-offer${dark ? " is-dark" : ""}`}>
                <Cap colour={OFFER_BG[k]} z={[2, 3, 5][k]} />
                <div className="sr-offer-body" style={{ zIndex: [3, 4, 6][k] }}>
                  <div className="sr-xxl"><div className="sr-grid">
                    <div className="sr-svc">
                      <div className="sr-svc-art"><Art /></div>
                      <div className="sr-svc-b">
                        <h3 data-a="t">{o.title.map((t, j) => <Fragment key={j}>{j ? <br /> : null}{t}</Fragment>)}</h3>
                        <div className="sr-svc-row">
                          <ul className="sr-svc-list">
                            {o.list.map((t) => <li key={t}><span data-a="p">{t}</span><span className="sr-dot" /></li>)}
                          </ul>
                          <div className="sr-svc-d">
                            {o.body.map((p, j) => <p key={j} data-a="p">{b(p)}</p>)}
                            <Btn light={dark}>{o.cta}</Btn>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div></div>
                </div>
              </div>
            );
          })}
          <div className="sr-offers-foot"><div className="cs-circle" style={{ background: C.olive }} /></div>
        </section>

        <section className="sr-pic" aria-label="Inside the practice">
          <div className="sr-pic-bg" aria-hidden="true">
            <div className="sr-pic-track">
              <div className="sr-pic-c">
                <div className="sr-plain" />
                <div className="sr-ring-w"><div className="sr-ring" /></div>
              </div>
            </div>
          </div>
          <div className="sr-gal-wrap">
            <div className="sr-xxl">
              <div className="sr-grid sr-gal">
                {GALLERY.map((g, k) => (
                  <figure key={g.src} className={`i${k + 1}`}>
                    <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" style={{ clipPath: TORN[k] }} />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sr-eth">
          <div className="sr-eth-c">
            <p className="sr-tag sr-center">{ETHICS_TAG}</p>
            <div className="sr-eth-list">
              {ETHICS.map((e, k) => {
                const dark = k > 0 && k < 4;
                const item = (
                  <div className={`sr-eth-item${dark ? " is-dark" : ""}`} style={{ background: ETH_BG[k], zIndex: k ? k + 1 : 0 }}>
                    <div className="sr-xxl"><div className="sr-eth-in">
                      <div className="sr-eth-top"><p className="sr-eth-t" data-a="t">{e.t}</p><p className="sr-eth-t" data-a="t">({String(k + 1).padStart(2, "0")})</p></div>
                      <p data-a="p">{b(e.body)}</p>
                    </div></div>
                  </div>
                );
                if (!k) return <Fragment key={e.t}>{item}</Fragment>;
                return (
                  <div key={e.t} className={`sr-eth-w is-${k + 1}`} style={{ zIndex: k + 2 }}>
                    <Cap colour={ETH_BG[k]} z={k + 1} />
                    {item}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="sr-notes" aria-label="Sample notes">
          <div className="sr-xxl"><div className="sr-notes-c">
            <h2 data-a="t">{NOTES_TITLE}</h2>
            <div className="sr-slider">
              <div className="sr-track" ref={track}>
                {NOTES.map((t, k) => (
                  <div key={k} className="sr-slide">
                    <div className={`sr-card c${k + 1}`}>
                      <p>{t.text}</p>
                      <p className="sr-tag">{t.who}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="sr-slide-nav">
                <button type="button" className="sr-arrow is-prev" aria-label="Previous note" disabled={edge.start} onClick={() => step(-1)}><Arrow /></button>
                <button type="button" className="sr-arrow" aria-label="Next note" disabled={edge.end} onClick={() => step(1)}><Arrow /></button>
              </div>
            </div>
          </div></div>
        </section>

        <section className="sr-arcsec" id="contact">
          <a className="sr-arc" href="#contact" aria-label={NAV.cta}><span className="sr-arc-t">{NAV.cta}</span></a>
          <div className="sr-arc-circle" aria-hidden="true"><i /></div>
        </section>

        <footer className="sr-foot">
          <div className="sr-xxl"><div className="sr-grid">
            <div className="sr-foot-a">
              <p className="sr-tag">{FOOTER.tag}</p>
              <p className="sr-h3 sr-serif">{FOOTER.line}</p>
            </div>
            <div className="sr-foot-links">
              <div className="sr-foot-col">
                <p className="sr-tag">{FOOTER.contact.tag}</p>
                <div><a href={`mailto:${FOOTER.contact.email}`}>{FOOTER.contact.email}</a><a href="#contact">{FOOTER.contact.phone}</a></div>
              </div>
              <div className="sr-foot-col">
                <p className="sr-tag">{FOOTER.hours.tag}</p>
                <div><p>{FOOTER.hours.days}</p><p>{FOOTER.hours.addr[0]}<br />{FOOTER.hours.addr[1]}</p></div>
              </div>
            </div>
            <div className="sr-foot-logo">
              <Wordmark first={BRAND.first} last={BRAND.last} />
              <div className="sr-legal">
                <div><a href="#top">{FOOTER.legal[0]}</a><span>|</span><a href="#top">{FOOTER.legal[1]}</a></div>
                <p>{FOOTER.copy}</p>
                <p><em>{FOOTER.credit}</em></p>
              </div>
            </div>
          </div></div>
        </footer>
      </main>
    </div>
  );
}
