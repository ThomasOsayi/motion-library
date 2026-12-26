"use client";

import { useEffect, useRef, useState, type MouseEvent as RME } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import Lenis from "lenis";
import { proximitySwell } from "@/lib/patterns/proximity-swell";
import { areaBubble } from "@/lib/patterns/area-bubble";
import { inertiaStrip } from "@/lib/patterns/inertia-strip";
import { RayCurtain, rayCurtainCss } from "@/lib/patterns/ray-curtain";
import { Crest, Dot, ArrowUR, ArrowDR, Close, Chevron, Arches, Bubble, Sun, Mark } from "./art";
import { NAV, HERO, ABOUT, SERVICES, WORK, VENUE, PARTNERS, CTA, FOOTER, FORM } from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, InertiaPlugin);

const NAME = "SOVRANE";
const LG = () => innerWidth >= 1024;

/** A wordmark whose letters scale with its box (container query units), fitted once fonts load. */
function Wordmark({ className, letterClass = "sv-wl" }: { className?: string; letterClass?: string }) {
  return (
    <span className={`sv-wm ${className ?? ""}`} aria-label="Sovrane">
      <span className="sv-wm-in" aria-hidden>
        {NAME.split("").map((c, i) => <span key={i} className={letterClass}>{c}</span>)}
      </span>
    </span>
  );
}

function fitMarks(R: HTMLElement) {
  R.querySelectorAll<HTMLElement>(".sv-wm-in").forEach((el) => {
    el.style.fontSize = "100px";
    const w = el.scrollWidth;
    if (w) el.style.fontSize = `${(100 / w) * 100}cqw`;
  });
}

/** The reference's reveal kit: each [data-sec] runs once as it nears the viewport; its [data-a] children play in order. */
function animateSections(R: HTMLElement, introShift: number, splits: SplitText[]) {
  R.querySelectorAll<HTMLElement>("[data-sec]").forEach((sec) => {
    let N = parseFloat(sec.dataset.sec || "0") || 0;
    if (sec.hasAttribute("data-intro")) N = Math.max(0, N - introShift);
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: "top bottom-=50", once: true } });
    let first = true;
    sec.querySelectorAll<HTMLElement>("[data-a]").forEach((el) => {
      if (el.closest("[data-sec]") !== sec) return;
      const t = el.dataset.a;
      if (t === "fade-m" && LG()) return;
      const j = first; first = false;
      if (t === "split") {
        const sp = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "svline" });
        splits.push(sp);
        el.classList.add("is-split");
        const d = { yPercent: 200, stagger: 0.06, duration: 1.5, ease: "circ.inOut" };
        if (j) tl.from(sp.lines, { ...d, delay: Math.max(0, N - 0.3) });
        else tl.from(sp.lines, { ...d, delay: -0.3 }, "-=0.75");
      } else if (t === "rise") {
        const d = { yPercent: 200, duration: 1.5, ease: "circ.inOut" };
        const parts = el.querySelectorAll(".sv-x-in");
        if (j) tl.from(parts, { ...d, delay: Math.max(0, N - 0.3) });
        else tl.from(parts, { ...d, delay: -0.3 }, "-=0.75");
      } else if (t === "expand") {
        const parts = el.querySelectorAll(".sv-x-in");
        const d = { yPercent: 200, stagger: 0.06, duration: 1.5, ease: "circ.inOut" };
        if (j) tl.from(parts, { ...d, delay: Math.max(0, N - 0.3) });
        else tl.from(parts, { ...d, delay: -0.3 }, "-=0.75");
        tl.fromTo(el, { width: () => el.scrollWidth }, { width: "100%", duration: 0.7, ease: "circ.inOut", delay: -0.3, clearProps: "width",
          onComplete: () => el.classList.add("is-wide") }, "+=0.1");
      } else if (t === "fade" || t === "fade-m") {
        const d = { y: 25, opacity: 0, duration: 0.8, ease: "power3.inOut" };
        if (j) tl.from(el, { ...d, delay: N }); else tl.from(el, d, "-=0.7");
      } else if (t === "line") {
        if (j) tl.from(el, { scaleX: 0, duration: 1, ease: "circ.inOut", delay: N }); else tl.from(el, { scaleX: 0, duration: 0.8, ease: "circ.inOut" }, "-=0.6");
      } else if (t === "scale") {
        const d = { scale: 0, duration: 1.2, ease: "power3.inOut" };
        if (j) tl.from(el, { ...d, delay: N }); else tl.from(el, d, "-=0.8");
      } else if (t === "image") {
        const d = { scale: 0.8, opacity: 0, filter: "blur(20px)", duration: 1.4, ease: "circ.out", clearProps: "filter" };
        if (j) tl.from(el, { ...d, delay: N }); else tl.from(el, d, "-=0.7");
      }
    });
  });
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [menu, setMenu] = useState(false);
  const [about, setAbout] = useState(false);
  const [form, setForm] = useState(false);
  const [lb, setLb] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const lbRef = useRef<HTMLDivElement>(null);

  // modal scroll lock
  const locked = about || form || lb !== null;
  useEffect(() => {
    const l = lenisRef.current;
    if (locked) { l?.stop(); document.documentElement.style.overflow = "hidden"; }
    else { l?.start(); document.documentElement.style.overflow = ""; }
  }, [locked]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setAbout(false); setForm(false); setLb(null); setMenu(false); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const R = root.current!;
    let alive = true;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const q = new URLSearchParams(location.search);
    const intro = !RM && q.get("intro") !== "0";
    const onHash = () => { if (location.hash === "#plan") setForm(true); };
    if (q.get("form") === "1") setForm(true);
    onHash(); addEventListener("hashchange", onHash);
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
    const kills: (() => void)[] = [];
    const splits: SplitText[] = [];

    fitMarks(R);
    document.fonts?.ready.then(() => { if (alive) { fitMarks(R); ScrollTrigger.refresh(); } });
    const onResize = () => fitMarks(R);
    addEventListener("resize", onResize);

    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM && FINE) {
      lenis = new Lenis({ smoothWheel: true, wheelMultiplier: 1 });
      lenisRef.current = lenis;
      (window as unknown as { lenis?: Lenis }).lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // header: small past the hero + statement, hidden while scrolling down further (plain scroll listener)
    const services = R.querySelector<HTMLElement>("#services")!;
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, M = services.offsetTop;
      R.classList.toggle("is-small", y >= M - 25);
      R.classList.toggle("is-hide", y > last && y > M + innerHeight);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      const logo = R.querySelector<HTMLElement>(".sv-logo")!;
      const letters = logo.querySelectorAll(".sv-wl");
      const done = () => { logo.classList.add("is-done"); gsap.set(logo, { clearProps: "top,bottom,width" }); R.classList.add("is-ready"); };
      if (intro) {
        const draws = R.querySelectorAll<SVGPathElement>(".sv-loader .sv-draw");
        const dots = R.querySelectorAll(".sv-loader .sv-dot");
        gsap.set(draws, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(dots, { scale: 0, transformOrigin: "50% 50%" });
        const c = gsap.timeline({ delay: 0.2 });
        draws.forEach((d, i) => c.to(d, { strokeDashoffset: 0, duration: 2, ease: "power3.out" }, i * 0.1));
        dots.forEach((d, i) => c.to(d, { scale: 1, duration: 1, ease: "power3.out", delay: i * 0.1 }, i * 0.1));
        gsap.set(letters, { yPercent: 200 });
        const tl = gsap.timeline({ delay: 0.5, onComplete: done });
        const top = innerWidth >= 768 ? 50 : 28;
        tl.to(letters, { yPercent: 0, duration: 1, stagger: 0.05, ease: "circ.inOut" })
          .fromTo(logo, { top: () => innerHeight - 40 - logo.offsetHeight, bottom: "auto" },
            { top, width: () => Math.min(200, Math.max(120, innerWidth * 0.15)), duration: 1, ease: "circ.inOut" }, "+=0.7")
          .to(".sv-loader .sv-crest", { scale: 0, duration: 1, ease: "circ.inOut" }, "<")
          .to(".sv-loader-bg", { opacity: 0, duration: 1, ease: "circ.inOut" }, "<")
          .set(".sv-loader", { pointerEvents: "none" }, "<");
      } else {
        R.querySelector<HTMLElement>(".sv-loader")!.style.display = "none";
        done();
      }

      if (!RM) animateSections(R, intro ? 0 : 2.4, splits);

      // hero photos swell near the cursor; the field and the CTA sun lean toward it
      if (!RM) {
        const wrap = R.querySelector<HTMLElement>(".sv-hero-imgs")!;
        kills.push(proximitySwell(wrap, wrap.querySelectorAll<HTMLElement>(".sv-hp img"), { magnets: [R.querySelector<HTMLElement>(".sv-cta-sun")!] }));
      }

      // the hero ground turns navy as the statement arrives
      ScrollTrigger.create({
        trigger: "#about", start: "top center",
        onEnter: () => gsap.to(R, { "--bghero": "#1d2642", duration: RM ? 0 : 1.1, ease: "power3.inOut" }),
        onLeaveBack: () => gsap.to(R, { "--bghero": "#4c181a", duration: RM ? 0 : 1.1, ease: "power3.inOut" }),
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (RM) return;
        const sec = R.querySelector("#about")!;
        const st = { trigger: sec, start: "top top", end: "bottom bottom", scrub: 0.9, invalidateOnRefresh: true };
        gsap.fromTo(".sv-about-img", { scale: 0 }, { scale: 1, ease: "none", scrollTrigger: st });
        gsap.fromTo(".sv-about-img img", { scale: 1.4 }, { scale: 1, ease: "none", scrollTrigger: { ...st } });
      });
      mm.add("(min-width: 768px)", () => {
        if (RM) return;
        gsap.utils.toArray<HTMLElement>("[data-par]").forEach((el) => {
          const n = parseFloat(el.dataset.par || "10");
          gsap.fromTo(el, { yPercent: -n }, { yPercent: n, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });

      // the inline photo in the project title opens once the row is on screen
      const pi = R.querySelector<HTMLElement>(".sv-proj-img");
      if (pi) {
        if (RM) pi.style.width = "auto";
        else gsap.to(pi, { width: () => pi.firstElementChild!.getBoundingClientRect().width, ease: "circ.inOut", duration: 0.5, delay: 0.5,
          scrollTrigger: { trigger: ".sv-proj", start: "top+=120 bottom" }, onComplete: () => { pi.style.width = "auto"; } });
      }

      // collaborators: a slow loop that runs backwards while you scroll up
      const mq = R.querySelector<HTMLElement>(".sv-marq")!;
      const g = mq.querySelector<HTMLElement>(".sv-marq-g")!;
      if (!RM) {
        const loop = gsap.to(mq, { x: () => -g.offsetWidth, duration: 25, ease: "none", repeat: -1 });
        let py = scrollY;
        const dir = () => { const y = scrollY; if (y !== py) gsap.to(loop, { timeScale: y > py ? 1 : -1, duration: 0.3, overwrite: true }); py = y; };
        addEventListener("scroll", dir, { passive: true });
        kills.push(() => removeEventListener("scroll", dir));
      }
    }, R);

    // the round bubble that follows the pointer over the statement and portrait
    const stage = R.querySelector<HTMLElement>(".sv-about-stage")!;
    kills.push(areaBubble(stage, R.querySelector<HTMLElement>(".sv-about-c")!, R.querySelector<HTMLElement>(".sv-bubble")!, {
      tracker: R.querySelector<HTMLElement>("#about")!, onClick: () => setAbout(true),
    }));

    // project strip
    const strip = R.querySelector<HTMLElement>(".sv-strip")!;
    const s = inertiaStrip(strip, {
      track: strip.querySelector<HTMLElement>(".sv-strip-track")!, list: strip.querySelector<HTMLElement>(".sv-strip-list")!,
      bar: strip.querySelector<HTMLElement>(".sv-strip-bar")!, rail: strip.querySelector<HTMLElement>(".sv-strip-rail")!, controls: strip.querySelector<HTMLElement>(".sv-strip-ctl")!,
    });
    kills.push(s.kill);

    const refresh = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      alive = false;
      clearTimeout(refresh);
      kills.forEach((k) => k());
      ctx.revert();
      splits.forEach((sp) => sp.revert());
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      removeEventListener("hashchange", onHash);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = "";
    };
  }, []);

  // lightbox slider
  useEffect(() => {
    if (lb === null) return;
    const el = lbRef.current!;
    const list = el.querySelector<HTMLElement>(".sv-lb-list")!;
    const track = el.querySelector<HTMLElement>(".sv-lb-track")!;
    const n = WORK.strip.length;
    let i = lb, w = track.clientWidth;
    gsap.set(list, { x: -i * w });
    const go = (k: number, anim = true) => {
      i = gsap.utils.wrap(0, n, k);
      gsap.to(list, { x: -i * w, duration: anim ? 0.55 : 0, ease: "power3.out", onUpdate: () => { d.update(); } });
    };
    const d = Draggable.create(list, {
      type: "x", bounds: { minX: -(n - 1) * w, maxX: 0 }, edgeResistance: 0.85, inertia: true, cursor: "grab", activeCursor: "grabbing",
      snap: { x: (v: number) => Math.round(v / w) * w }, onThrowComplete() { i = Math.round(-this.x / w); },
    })[0];
    const prev = () => go(i - 1), next = () => go(i + 1);
    const pb = el.querySelector(".sv-lb-prev")!, nb = el.querySelector(".sv-lb-next")!;
    pb.addEventListener("click", prev); nb.addEventListener("click", next);
    const key = (e: KeyboardEvent) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    const rs = () => { w = track.clientWidth; d.applyBounds({ minX: -(n - 1) * w, maxX: 0 }); go(i, false); };
    addEventListener("keydown", key); addEventListener("resize", rs);
    return () => { d.kill(); pb.removeEventListener("click", prev); nb.removeEventListener("click", next); removeEventListener("keydown", key); removeEventListener("resize", rs); };
  }, [lb]);

  const plan = (e: RME) => { e.preventDefault(); setMenu(false); setSent(false); setForm(true); };
  const jump = (e: RME<HTMLAnchorElement>) => {
    const id = e.currentTarget.getAttribute("href")!;
    const t = document.querySelector<HTMLElement>(id);
    setMenu(false);
    if (!t) return;
    e.preventDefault();
    if (lenisRef.current) lenisRef.current.scrollTo(t); else t.scrollIntoView();
  };

  return (
    <div ref={root} className={`sv${menu ? " menu-open" : ""}`}>
      <style>{rayCurtainCss(".sv", ".sv-modal.is-open")}</style>

      {/* loader: crest drawn in the middle, the wordmark rises at the bottom, then flies up into the header */}
      <div className="sv-loader">
        <div className="sv-loader-bg" />
        <Crest className="sv-crest" draw />
      </div>
      <a href="#top" className="sv-logo" aria-label="Sovrane Events, back to top" onClick={(e) => { e.preventDefault(); setMenu(false); lenisRef.current ? lenisRef.current.scrollTo(0) : scrollTo({ top: 0 }); }}>
        <Wordmark />
      </a>

      <header className="sv-head">
        <div className="sv-menu">
          <nav className="sv-nav" aria-label="Main">
            <span className="sv-nav-rule" />
            {NAV.map((n) => <div className="sv-nav-i" key={n.href}><a href={n.href} onClick={jump} tabIndex={menu ? 0 : -1}>{n.label}</a></div>)}
          </nav>
          <button className="sv-menu-btn" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>Menu</button>
        </div>
      </header>

      <main id="top">
        <section className="sv-hero">
          <div className="sv-hero-c" data-sec="2.7" data-intro>
            <h1 data-a="split">{HERO.title[0]}<br />{HERO.title[1]}</h1>
            <div data-a="fade"><a className="sv-btn" href="#plan" onClick={plan}><Dot />{HERO.cta}<Dot /></a></div>
          </div>
          <div className="sv-hero-imgs" data-sec="2.8" data-intro>
            {HERO.photos.map((p) => (
              <div key={p.src} className={`sv-hp ${p.cls}`} data-a="image"><img src={p.src} alt={p.alt} /></div>
            ))}
          </div>
        </section>

        <section id="about" className="sv-about">
          <div className="sv-about-stage">
            <div className="sv-about-c" data-sec>
              <h2 data-a="split">{ABOUT.statement}</h2>
              <button className="sv-bubble-m" data-a="fade-m" onClick={() => setAbout(true)}>
                <span>{ABOUT.more}</span><Bubble id="sv-bub-m" />
              </button>
              <div className="sv-about-img" data-a="fade-m">
                <img src={ABOUT.portrait.src} alt={ABOUT.portrait.alt} />
                <span className="sv-sample">{ABOUT.tag}</span>
              </div>
              <button className="sv-sr" onClick={() => setAbout(true)}>{ABOUT.more} about the founder</button>
            </div>
            <div className="sv-bubble" aria-hidden><div className="sv-bubble-in"><span>{ABOUT.more}</span><Bubble id="sv-bub" /></div></div>
          </div>
          <Arches className="sv-arches" />
        </section>

        <section id="services" className="sv-services">
          <div className="sv-ctn" data-sec>
            <p className="sv-tag" data-a="fade"><Dot c="#B99184" /><span>{SERVICES.tag}</span></p>
            <div className="sv-svc">
              <span className="sv-svc-rule" data-a="line" />
              <div className="sv-svc-grid">
                {SERVICES.items.map((s) => (
                  <div className="sv-svc-i" data-a="fade" key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="sv-work">
          <div className="sv-proj is-open" data-sec>
            <div className="sv-proj-head sv-ctn">
              <h3 data-a="rise" aria-label={WORK.title.join(" ")}>
                <span className="sv-x"><span className="sv-x-in sv-proj-t" aria-hidden><span>{WORK.title[0]}</span><span className="sv-proj-img"><img src={WORK.thumb} alt="" /></span><span>{WORK.title[1]}</span></span></span>
              </h3>
              <span className="sv-proj-arrow" data-a="fade"><ArrowDR /></span>
            </div>
            <div className="sv-proj-body" data-a="fade">
              <div className="sv-proj-clip">
                <div className="sv-proj-inner">
                  <span className="sv-proj-rule" />
                  <div className="sv-proj-grid">
                    <div className="sv-strip">
                      <div className="sv-strip-track">
                        <div className="sv-strip-list">
                          {WORK.strip.map((im, i) => (
                            <div className="sv-strip-s" key={im.s} style={{ ["--d" as string]: `${0.01 + i * 0.05}s` }}>
                              <div className="sv-strip-f"><img src={im.s} alt={`${WORK.label}, photo ${i + 1} of ${WORK.strip.length}`} width={150} height={150} draggable={false} onClick={() => setLb(i)} /></div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="sv-strip-ctl">
                        <p>{WORK.scroll}</p>
                        <div className="sv-strip-rail"><span className="sv-strip-bar" /></div>
                      </div>
                    </div>
                    <div className="sv-proj-txt">
                      <p>{WORK.text}</p>
                      <div className="sv-proj-meta"><p className="sv-rose">{WORK.year}</p><Dot c="#B99184" /><p>{WORK.kind}</p><p className="sv-rose">· {WORK.label}</p></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sv-venue">
          <div className="sv-ctn" data-sec>
            <h2 className="sv-venue-t" data-a="expand">
              <span className="sv-x"><span className="sv-x-in">{VENUE.title[0]}</span></span>
              <span className="sv-x"><span className="sv-x-in">{VENUE.title[1]}</span></span>
            </h2>
            <div className="sv-venue-grid">
              <div className="sv-venue-txt" data-a="fade">
                <p className="sv-venue-p">{VENUE.body[0]}<br /><br />{VENUE.body[1]}</p>
                <div className="sv-facts">{VENUE.facts.map((f) => <p key={f}>{f}</p>)}</div>
                <a className="sv-btn2" href="#plan" onClick={plan}>{VENUE.cta}<ArrowUR /></a>
              </div>
              <div className="sv-venue-img" data-a="fade">
                <img data-par="10" src={VENUE.img.src} alt={VENUE.img.alt} />
                <span className="sv-sample">{VENUE.note}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="sv-partners">
          <div className="sv-partners-in" data-sec>
            <p className="sv-tag" data-a="fade"><Dot c="#B99184" /><span>{PARTNERS.tag}</span><span className="sv-rose">({PARTNERS.note})</span></p>
            <div className="sv-marq-v" data-a="fade">
              <div className="sv-marq">
                {[0, 1, 2, 3].map((g) => (
                  <div className="sv-marq-g" key={g} aria-hidden={g > 0}>
                    {PARTNERS.names.map((n, i) => <Mark key={n} name={n} i={i} />)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sv-cta">
          <div className="sv-cta-c" data-sec="0.5">
            <h2 data-a="split">{CTA.title}</h2>
            <div data-a="fade"><a className="sv-btn" href="#plan" onClick={plan}><Dot />{CTA.cta}<Dot /></a></div>
          </div>
          <div className="sv-cta-sun" data-sec="0.2"><span className="sv-sun-w" data-a="scale"><Sun className="sv-sun" /></span></div>
        </section>
      </main>

      <footer className="sv-foot" data-par="10">
        <div className="sv-ctn sv-foot-top">
          <div className="sv-foot-grid">
            <div className="sv-foot-a">
              <p>{FOOTER.about}</p>
              <a className="sv-btn2" href="#plan" onClick={plan}>{FOOTER.cta}<ArrowUR /></a>
            </div>
            <div className="sv-foot-l">{FOOTER.social.map((s) => <a key={s} href="#top" onClick={(e) => e.preventDefault()}>{s}</a>)}</div>
            <Crest className="sv-foot-crest" />
          </div>
        </div>
        <div className="sv-foot-mark">
          <Wordmark className="sv-big" letterClass="sv-bl" />
          <div className="sv-foot-row">
            <p>{FOOTER.copy}</p>
            <div className="sv-foot-r"><a href="#top" onClick={(e) => e.preventDefault()}>{FOOTER.privacy}</a><p>{FOOTER.note}</p></div>
          </div>
        </div>
      </footer>

      {/* about modal (navy) */}
      <div className={`sv-modal sv-modal-about${about ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label={ABOUT.name} aria-hidden={!about} data-lenis-prevent>
        <button className="sv-close" onClick={() => setAbout(false)} aria-label="Close"><Close /></button>
        <RayCurtain from="#232E51" to="#849BB9" id="sv-ra" />
        <div className="sv-ma">
          <div className="sv-ma-top">
            <h3>{ABOUT.name} <span className="sv-rose">({ABOUT.tag})</span></h3>
            <div className="sv-ma-bio">{ABOUT.bio.map((b) => <p key={b}>{b}</p>)}</div>
          </div>
          <div className="sv-ma-pic">
            <h4>{ABOUT.years.map((w, i) => <span key={w} className={`sv-yr sv-yr${i + 1}`}><span>{w}</span></span>)}</h4>
            <div className="sv-ma-shade" />
            <img src={ABOUT.wide.src} alt={ABOUT.wide.alt} />
          </div>
        </div>
      </div>

      {/* plan your event modal (oxblood) */}
      <div className={`sv-modal sv-modal-form${form ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label={FORM.title} aria-hidden={!form} data-lenis-prevent>
        <button className="sv-close" onClick={() => setForm(false)} aria-label="Close"><Close /></button>
        <RayCurtain from="#4c181a" to="#DF5616" id="sv-rf" />
        <div className="sv-mf">
          <h3>{FORM.title}</h3>
          <div className="sv-mf-body">
            {sent ? <p className="sv-sent">{FORM.sent}</p> : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <div className="sv-fgrid">
                  {FORM.fields.map((f) => (
                    <label key={f.name} className={f.wide ? "wide" : ""}><p>{f.label}</p><input type={f.type ?? "text"} name={f.name} placeholder={f.ph} /></label>
                  ))}
                  <label className="wide"><p>Event type</p>
                    <div className="sv-sel"><select name="type" defaultValue=""><option value="">Choose an event type</option>{FORM.types.map((t) => <option key={t}>{t}</option>)}</select></div>
                  </label>
                  <label><p>Guests</p><input name="guests" placeholder="Number of guests" /></label>
                  <label><p>Event date</p><input type="date" name="date" /></label>
                  <label className="wide"><p>Event details</p><textarea name="details" placeholder="Tell us about your event" /></label>
                  <div className="wide">
                    <p className="sv-q">{FORM.vault} <span className="sv-tip" tabIndex={0}>i<span className="sv-tip-b"><span>{FORM.vaultTip}</span></span></span></p>
                    <div className="sv-radios">
                      {["Yes", "No"].map((v) => <label key={v} className="sv-radio"><input type="radio" name="vault" value={v} /><span className="sv-rb"><span /></span><span>{v}</span></label>)}
                    </div>
                  </div>
                </div>
                <button className="sv-btn2 sv-white" type="submit">{FORM.submit}<ArrowUR /></button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* project lightbox */}
      <div className={`sv-lb${lb !== null ? " is-open" : ""}`} aria-hidden={lb === null} data-lenis-prevent>
        <div className="sv-lb-scrim" onClick={() => setLb(null)} />
        <button className="sv-close" onClick={() => setLb(null)} aria-label="Close"><Close /></button>
        {lb !== null && (
          <div className="sv-lb-w" ref={lbRef}>
            <div className="sv-lb-slider">
              <button className="sv-lb-prev" aria-label="Previous photo"><Chevron dir={-1} /></button>
              <button className="sv-lb-next" aria-label="Next photo"><Chevron dir={1} /></button>
              <div className="sv-lb-track"><div className="sv-lb-list">
                {WORK.strip.map((im, i) => <div className="sv-lb-s" key={im.l}><img src={im.l} alt={`${WORK.label}, photo ${i + 1}`} draggable={false} /></div>)}
              </div></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
