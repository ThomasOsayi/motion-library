"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { nameStack } from "@/lib/patterns/name-stack";
import { scaleHandoff } from "@/lib/patterns/scale-handoff";
import { U, BRAND, PROJECTS, ABOUT, REEL, SERVICES, CLIENTS, OFFICES, CONTACT, SOCIALS, LEGAL, NAV } from "./content";

gsap.registerPlugin(ScrollTrigger);

const EASE = "cubic-bezier(.32,.94,.6,1)";

function Clock({ tz }: { tz: string }) {
  const [t, setT] = useState<[string, string]>(["--", "--"]);
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => { const [h, m] = f.format(new Date()).split(":"); setT([h, m]); };
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, [tz]);
  return <span className="hp-clock">{t[0]}<span className="hp-colon">:</span>{t[1]}</span>;
}

function FooterContent({ cls = "" }: { cls?: string }) {
  return (
    <ul className={`hp-fc hp-grid ${cls}`}>
      <li className="hp-fc-item">
        {OFFICES.map((o) => (
          <div className="hp-office" key={o.city}><p>{o.city}</p>&nbsp;<Clock tz={o.tz} /></div>
        ))}
      </li>
      <li className="hp-fc-item">
        <p>Work with us:</p>
        <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        <p>{CONTACT.founderLabel}</p>
        <p>{CONTACT.founder}</p>
      </li>
      <li className="hp-fc-item">
        <ul className="hp-socials">{SOCIALS.map((s) => <li key={s}><a href="#" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
      </li>
      <li className="hp-fc-item">
        <ul className="hp-socials">{LEGAL.map((s) => <li key={s}><a href="#" onClick={(e) => e.preventDefault()}>{s}</a></li>)}</ul>
      </li>
    </ul>
  );
}

const Word = ({ w, k }: { w: string; k: string }) => (
  <span className={`hp-lw hp-lw-${k}`}>
    {[...w].map((c, i) => <span key={i} className="hp-lt">{c}</span>)}
  </span>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [contact, setContact] = useState(false);
  const [blend, setBlend] = useState(true);
  const [mini, setMini] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const DESK = () => innerWidth >= 1024;
    const kills: (() => void)[] = [];
    let alive = true;
    let raf = 0;
    if (!RM && FINE) {
      const lenis = new Lenis({ lerp: 0.1 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    /* ---------- split logo: huge at the centre, small placeholders while browsing, full-width wordmark at the footer */
    const L = R.querySelector<HTMLElement>(".hp-lw-l")!;
    const A = R.querySelector<HTMLElement>(".hp-lw-a")!;
    const Rr = R.querySelector<HTMLElement>(".hp-lw-r")!;
    const ph = R.querySelector<HTMLElement>(".hp-foot-logo")!;
    const geo = { fs: 0, cap: 0, s: 0.12, ax: 0, pad: 0, foot: 0 };
    const layoutLogo = () => {
      const vw = innerWidth;
      const pad = DESK() ? Math.min(vw * 0.0052083, 10) : 10;
      [L, A, Rr].forEach((el) => { el.style.fontSize = "100px"; el.style.transform = "none"; });
      const wl = L.offsetWidth, wa = A.offsetWidth, wr = Rr.offsetWidth, gap = 26;
      const fs = ((vw - 2 * pad) / (wl + wa + wr + 2 * gap)) * 100;
      const cap = fs * 0.73;
      const aLeft = pad + ((wl + gap) * fs) / 100;
      [L, A, Rr].forEach((el) => { el.style.fontSize = `${fs}px`; el.style.marginTop = `${-cap / 2}px`; });
      L.style.left = `${pad}px`;
      Rr.style.right = `${pad}px`;
      A.style.left = `${aLeft}px`;
      const small = (vw * (DESK() ? 1.14583 : 3.73333)) / 100;
      const s = small / cap;
      const aw = (wa * fs) / 100;
      geo.fs = fs; geo.cap = cap; geo.s = s; geo.pad = pad;
      geo.ax = vw / 2 - (aw * s) / 2 - aLeft;
      geo.foot = innerHeight / 2 - cap / 2 - pad;
      ph.style.height = `${cap}px`;
    };
    const setSmall = () => {
      gsap.set(L, { scale: geo.s, transformOrigin: "0% 50%", x: 0, y: 0 });
      gsap.set(A, { scale: geo.s, transformOrigin: "0% 50%", x: geo.ax, y: 0 });
      gsap.set(Rr, { scale: geo.s, transformOrigin: "100% 50%", x: 0, y: 0 });
    };
    let footTl: gsap.core.Timeline | null = null;
    const buildFootTl = () => {
      footTl?.scrollTrigger?.kill(); footTl?.kill();
      footTl = gsap.timeline({ scrollTrigger: { trigger: R.querySelector(".hp-footer"), start: "top bottom", end: "bottom bottom", scrub: true } });
      footTl.fromTo(L, { y: 0, scale: geo.s, x: 0 }, { y: geo.foot, scale: 1, ease: "none", duration: 1, immediateRender: false }, 0)
        .fromTo(A, { y: 0, scale: geo.s, x: geo.ax }, { y: geo.foot, scale: 1, x: 0, ease: "none", duration: 1, immediateRender: false }, 0)
        .fromTo(Rr, { y: 0, scale: geo.s, x: 0 }, { y: geo.foot, scale: 1, ease: "none", duration: 1, immediateRender: false }, 0);
    };

    /* ---------- hero name stack */
    const hero = R.querySelector<HTMLElement>(".hp-hero")!;
    const ns = nameStack({
      hero,
      triggers: [...R.querySelectorAll<HTMLElement>(".hp-trigger")],
      titles: [...R.querySelectorAll<HTMLElement>(".hp-title")],
      rest: [...R.querySelectorAll<HTMLElement>(".hp-rest-item")],
      assets: [...R.querySelectorAll<HTMLElement>(".hp-asset")].map((wrap) => ({ wrap, fig: wrap.firstElementChild as HTMLElement })),
      onActive: (i) => R.querySelectorAll<HTMLElement>(".hp-asset").forEach((a, k) => (a.dataset.on = Math.abs(k - i) <= 1 ? "1" : "0")),
      snapTo: (el) => {
        const y = el.getBoundingClientRect().top + scrollY;
        if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1 });
        else scrollTo({ top: y, behavior: "smooth" });
      },
    });
    kills.push(() => ns.kill());

    const start = async () => {
      await document.fonts.ready;
      if (!alive) return;
      layoutLogo();
      const intro = () => {
        setLoaded(true);
        ns.play();
        buildFootTl();
        ScrollTrigger.refresh();
      };
      if (RM) { setSmall(); setBlend(false); intro(); return; }
      // loader: the wordmark fills the white screen, then shrinks into the small centre-line placeholders
      gsap.set([L, A, Rr], { scale: 1, x: 0, y: 0 });
      lenisRef.current?.stop();
      const tl = gsap.timeline({ delay: 0.5 });
      tl.from([L, A, Rr], { yPercent: 40, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 }, 0)
        .to(L, { scale: geo.s, transformOrigin: "0% 50%", duration: 1.2, ease: "power2.inOut" }, 2)
        .to(A, { scale: geo.s, x: geo.ax, transformOrigin: "0% 50%", duration: 1.2, ease: "power2.inOut" }, 2)
        .to(Rr, { scale: geo.s, transformOrigin: "100% 50%", duration: 1.2, ease: "power2.inOut" }, 2)
        .to(".hp-loader", { autoAlpha: 0, duration: 0.6, ease: "power1.out" }, 2.5)
        .add(() => { setBlend(false); }, 2.5)
        .add(() => { lenisRef.current?.start(); intro(); }, 2.8);
      kills.push(() => tl.kill());
    };
    start();

    /* blend: solid white over the hero, difference once the hero is behind us */
    const blendSt = ScrollTrigger.create({
      trigger: hero, start: "top top", end: "bottom 50%",
      onLeave: () => setBlend(true), onEnterBack: () => setBlend(false),
    });
    kills.push(() => blendSt.kill());

    /* minified logo on phones once the page moves */
    const onScroll = () => setMini(scrollY > 5 && scrollY < document.documentElement.scrollHeight - innerHeight - 20);
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- about: lines fade up, the last word rises into place */
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (RM) return;
      gsap.fromTo(".hp-about-last", { y: "45vh" }, { y: "0vh", ease: "power1.out",
        scrollTrigger: { trigger: ".hp-about-title", start: "top 65%", end: "bottom top", scrub: true } });
    });
    const reveals = [...R.querySelectorAll<HTMLElement>("[data-line]")];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    reveals.forEach((el) => io.observe(el));
    kills.push(() => io.disconnect());

    /* ---------- services handoff */
    kills.push(scaleHandoff({
      left: [...R.querySelectorAll<HTMLElement>(".hp-svc-left li")],
      right: [...R.querySelectorAll<HTMLElement>(".hp-svc-right li > span")],
      markers: [...R.querySelectorAll<HTMLElement>(".hp-svc-mark li")],
      line: 0.52,
    }));

    /* ---------- client wall: the two columns breathe apart and back as it passes */
    mm.add("(min-width: 1024px)", () => {
      if (RM) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".hp-clients-list", start: "top 55%", end: "bottom 40%", scrub: true } });
      tl.addLabel("s")
        .to(".hp-cl-l", { x: -100, stagger: 0.2, duration: 0.6, ease: "sine.out" }, "s")
        .to(".hp-cl-r", { x: 100, stagger: 0.2, duration: 0.6, ease: "sine.out" }, "s")
        .to(".hp-cl-l", { x: 0, stagger: 0.2, duration: 0.6, ease: "sine.out" }, "s+=0.6")
        .to(".hp-cl-r", { x: 0, stagger: 0.2, duration: 0.6, ease: "sine.out" }, "s+=0.6");
    });
    kills.push(() => mm.revert());

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(() => { layoutLogo(); setSmall(); buildFootTl(); ScrollTrigger.refresh(); }, 150);
    };
    addEventListener("resize", onResize);
    kills.push(() => removeEventListener("resize", onResize));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      footTl?.scrollTrigger?.kill(); footTl?.kill();
      cancelAnimationFrame(raf);
      lenisRef.current?.destroy(); lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const l = lenisRef.current;
    if (navOpen || contact) l?.stop(); else l?.start();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setContact(false); setNavOpen(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [navOpen, contact]);

  const go = (sel: string) => {
    setNavOpen(false); setContact(false);
    const el = document.querySelector<HTMLElement>(sel);
    if (!el) return;
    const y = el.getBoundingClientRect().top + scrollY;
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 1.4 }); else scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div ref={root} className={`harlow ${loaded ? "is-loaded" : ""} ${contact ? "is-contact" : ""} ${navOpen ? "is-nav" : ""}`} style={{ ["--ease" as string]: EASE }}>
      <div className="hp-loader" aria-hidden />

      {/* nav: desktop row top-right, phone full-screen panel */}
      <nav className={`hp-nav ${navOpen ? "is-open" : ""} ${blend && !navOpen ? "is-blend" : ""} ${contact ? "is-contact" : ""}`}>
        <ul className="hp-nav-list">
          {NAV.map((n, i) => (
            <li key={n} className="hp-nav-item">
              <button
                className={`hp-nav-link ${i === 0 && !contact ? "is-active" : ""}`}
                onClick={() => (n === "Contact" ? setContact((c) => !c) : go(n === "Home" ? ".hp-hero" : n === "Work" ? ".hp-clients" : ".hp-about"))}
              >{n}</button>
            </li>
          ))}
        </ul>
        <div className="hp-nav-foot"><FooterContent cls="hp-fc-center" /></div>
      </nav>
      <button aria-label={navOpen || contact ? "Close navigation" : "Open navigation"} className={`hp-toggle ${navOpen || contact ? "is-open" : ""}`}
        onClick={() => (contact ? setContact(false) : setNavOpen((o) => !o))}>
        <span className="hp-burger"><i /><i /></span>
        <span className="hp-cross"><i /><i /></span>
      </button>

      <a href="#" aria-label="Harlow & Finch, back to top" className={`hp-logo ${blend ? "is-blend" : ""} ${mini ? "is-mini" : ""}`}
        onClick={(e) => { e.preventDefault(); go(".hp-hero"); }}>
        <Word w={BRAND.left} k="l" />
        <Word w={BRAND.mid} k="a" />
        <Word w={BRAND.right} k="r" />
      </a>

      <main>
        {/* hero: client-name stack over full-bleed stills */}
        <section className="hp-hero">
          <div className="hp-hero-wrap">
            <div className="hp-triggers">{PROJECTS.map((p) => <div key={p.title} className="hp-trigger" />)}</div>
            <div className="hp-hero-inner">
              <div className="hp-hero-sticky">
                <div className="hp-titles">
                  <div className="hp-titles-wrap">
                    {PROJECTS.map((p) => (
                      <div key={p.title} className="hp-title"><a href="#" onClick={(e) => e.preventDefault()} className="hp-h1">{p.title}</a></div>
                    ))}
                  </div>
                </div>
                <div className="hp-rest">
                  <ul>{PROJECTS.slice(1).map((p) => <li key={p.title} className="hp-rest-item hp-h1">{p.title}</li>)}</ul>
                </div>
                <div className="hp-assets">
                  {PROJECTS.map((p, i) => (
                    <div key={p.title} className="hp-asset" data-on={i < 2 ? "1" : "0"}>
                      <figure>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={U(p.img, 2000)} alt="" loading={i < 2 ? "eager" : "lazy"} />
                      </figure>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* about */}
        <section className="hp-about">
          <h1 className="hp-about-title">
            {ABOUT.title.map((w, i) => (
              <span key={w} className={`hp-about-line ${i === ABOUT.title.length - 1 ? "is-last" : ""}`} data-line style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className={i === ABOUT.title.length - 1 ? "hp-about-last" : ""}>{w}</span>
              </span>
            ))}
          </h1>
          <div className="hp-grid">
            <div className="hp-about-wrap">
              <p className="hp-about-copy hp-h4" data-line>{ABOUT.copy}</p>
              <button className="hp-btn" onClick={() => go(".hp-services")}>About</button>
            </div>
          </div>
        </section>

        {/* services: reel with the scale handoff list */}
        <section className="hp-services">
          <div className="hp-reel-wrap">
            <div className="hp-reel-inner hp-grid">
              <figure className="hp-reel">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={U(REEL, 2000)} alt="" loading="lazy" />
              </figure>
            </div>
          </div>
          <ul className="hp-svc hp-svc-left hp-h2l" aria-hidden>
            {SERVICES.map((s) => <li key={s}><span>{s}</span></li>)}
          </ul>
          <ul className="hp-svc hp-svc-right hp-h2l">
            {SERVICES.map((s) => <li key={s}><span>{s}</span></li>)}
            <li className="hp-svc-spacer" aria-hidden>&nbsp;</li>
          </ul>
          <ul className="hp-svc hp-svc-mark hp-h2l" aria-hidden>
            {SERVICES.map((s) => <li key={s}><span>{s}</span></li>)}
          </ul>
        </section>

        {/* client wall */}
        <section className="hp-clients">
          <div className="hp-clients-list">
            {CLIENTS.map(([l, r], i) => (
              <div className="hp-cl-row" key={i}>
                <span className="hp-cl hp-cl-l hp-h3">{l.lg ? <span className={`hp-lg hp-lg-${l.lg}`}>{l.t}</span> : l.t}</span>
                <span className="hp-cl hp-cl-r hp-h3">{r.lg ? <span className={`hp-lg hp-lg-${r.lg}`}>{r.t}</span> : r.t}</span>
              </div>
            ))}
          </div>
        </section>

        <footer className="hp-footer">
          <FooterContent />
          <p className="hp-note">Harlow &amp; Finch is a fictional company. Clients, projects and people are sample content. Design replica of bennettandclive.com for the Motion Library; photography from Unsplash.</p>
          <div className="hp-foot-logo" aria-hidden />
        </footer>
      </main>

      {/* contact modal */}
      <section className={`hp-contact ${contact ? "is-open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) setContact(false); }}>
        <div className="hp-contact-wrap" onClick={(e) => { if (e.target === e.currentTarget) setContact(false); }}>
          <div className="hp-contact-title-wrap"><h2 className="hp-contact-title hp-h1">Contact</h2></div>
          <FooterContent cls="hp-fc-anim" />
        </div>
      </section>
    </div>
  );
}
