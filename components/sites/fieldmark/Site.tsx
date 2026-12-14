"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { stripExpand } from "@/lib/patterns/strip-expand";
import { deckThrow } from "@/lib/patterns/deck-throw";
import { ballPit } from "@/lib/patterns/ball-pit";
import { tagScatter } from "@/lib/patterns/tag-scatter";
import { hideHeader } from "@/lib/patterns/hide-header";
import {
  SURNAV, PHONE, MENUS, HERO, BIG_TITLE, CONCEPTS, COMMIT, PROJECTS, STATS, CLIENTS, VISION, ENV, QUOTES, BIG3D, NEWS, FAQ,
  CONTACT, PAPER, NEWSLETTER, FOOTER,
} from "./content";
import { Footballer, Baller, Keeper, CourtLines, Globe, Chevron, Plus, Download, Mail, CourtIcon, MapIcon, Crest, Park, Court3D, Logo } from "./art";

gsap.registerPlugin(ScrollTrigger);

const img = (n: string) => `/fieldmark/${n}.jpg`;

/* ---------- small UI atoms ---------- */

/** Letters of a label, each delayed 10ms more than the last (the reference's char roll). */
const Chars = ({ t }: { t: string }) => (
  <>{[...t].map((c, i) => <span key={i} className="fm-ch" style={{ transitionDelay: `${i * 10}ms` }}>{c === " " ? " " : c}</span>)}</>
);

/** Filled CTA with chamfered corners: on hover the label rolls up and a copy rolls in, the fill darkens. */
const Btn = ({ children, tone = "black", href = "#", onClick, type }: { children: string; tone?: "black" | "white" | "blue" | "green" | "grey"; href?: string; onClick?: () => void; type?: "submit" }) => {
  const inner = (
    <span className="fm-btn__roll" aria-hidden="true">
      <span className="fm-btn__r"><Chars t={children} /></span>
      <span className="fm-btn__r"><Chars t={children} /></span>
    </span>
  );
  if (type) return <button type={type} className={`fm-btn fm-btn--${tone}`} aria-label={children}>{inner}</button>;
  return <a href={href} className={`fm-btn fm-btn--${tone}`} aria-label={children} onClick={(e) => { if (onClick) { e.preventDefault(); onClick(); } else if (href === "#") e.preventDefault(); }}>{inner}</a>;
};

/** Secondary CTA: label + round arrow whose disc stretches into a pill behind the label on hover. */
const Arw = ({ children, light = false, onClick, dir = "right", as = "a" }: { children?: string; light?: boolean; onClick?: () => void; dir?: "right" | "down"; as?: "a" | "span" }) => {
  const body = (
    <>
      <span className="fm-arw__bg" />
      {children && <span className="fm-arw__t">{children}</span>}
      <span className="fm-arw__c"><Chevron dir={dir} /></span>
    </>
  );
  if (as === "span") return <span className={`fm-arw${light ? " fm-arw--light" : ""}`}>{body}</span>;
  return <a href="#" className={`fm-arw${light ? " fm-arw--light" : ""}`} onClick={(e) => { e.preventDefault(); onClick?.(); }}>{body}</a>;
};

const Tag = ({ children, tone = "blue" }: { children: string; tone?: string }) => <span className={`fm-tag fm-tag--${tone}`}>{children}</span>;
const STag = ({ children, c = "" }: { children: string; c?: string }) => <p className={`fm-stag ${c}`}>{children}</p>;

/** Big display heading split into masked lines (revealed by the page script). */
const Lines = ({ lines, as: As = "h2", c = "", mode = "up" }: { lines: readonly string[]; as?: "h1" | "h2" | "h3" | "p"; c?: string; mode?: "up" | "left" | "scrub" }) => (
  <As className={c} data-lines={mode}>
    {lines.map((l, i) => <span className="fm-ln" key={i}><span className="fm-ln__i">{l}</span></span>)}
  </As>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState<string | null>(null);
  const [mob, setMob] = useState(false);
  const [mobSub, setMobSub] = useState<string | null>(null);
  const [faq, setFaq] = useState<number | null>(null);
  const [viewer, setViewer] = useState<null | "multi" | "five">(null);
  const [q, setQ] = useState(0);
  const [proj, setProj] = useState(0);
  const deckRef = useRef<ReturnType<typeof deckThrow> | null>(null);

  /* ---------- page motion ---------- */
  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 799px)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    R.dataset.rm = String(RM);

    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis({ lerp: 0.12 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    (R as HTMLDivElement & { lenis?: Lenis | null }).lenis = lenis;

    /* header hides on the way down, returns on the way up (plain listener, README Lessons) */
    const header = R.querySelector<HTMLElement>(".fm-nav")!;
    kills.push(hideHeader(header, { after: 160, minDelta: 4, cls: "is-hidden" }));
    const mheader = R.querySelector<HTMLElement>(".fm-mnav");
    if (mheader) kills.push(hideHeader(mheader, { after: 160, minDelta: 4, cls: "is-hidden" }));
    const onTop = () => R.classList.toggle("is-down", scrollY > innerHeight);
    addEventListener("scroll", onTop, { passive: true });
    kills.push(() => removeEventListener("scroll", onTop));

    const ctx = gsap.context(() => {
      const q = <T extends Element = HTMLElement>(s: string, p: ParentNode = R) => [...p.querySelectorAll(s)] as T[];

      /* ---------- hero intro: court lines draw, athletes pop, title lines rise, strip slides in ---------- */
      const lines = q<SVGPathElement>(".fm-hero__lines path");
      const aths = q(".fm-hero .fm-athw");
      const tlines = q(".fm-hero h1 .fm-ln__i");
      const track = R.querySelector<HTMLElement>(".fm-hero__track")!;
      const setupScroll = () => {
        if (!alive) return;
        ctx.add(() => {
        if (!RM) kills.push(stripExpand({
          section: R.querySelector<HTMLElement>(".fm-hero")!,
          intro: R.querySelector<HTMLElement>(".fm-hero__first")!,
          track,
          item: R.querySelector<HTMLElement>(".fm-hero__tile--grow")!,
          layer: R.querySelector<HTMLElement>(".fm-hero__layer")!,
          clone: R.querySelector<HTMLElement>(".fm-hero__clone")!,
          target: R.querySelector<HTMLElement>(".fm-hero__frame")!,
          expand: !phone,
        }));
        buildRest();
        });
        ScrollTrigger.refresh();
      };
      if (RM) {
        gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 0 });
        requestAnimationFrame(setupScroll);
      } else {
        gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
        gsap.set(lines[0], { strokeDashoffset: -1 });
        gsap.set(aths, { scale: 0 });
        gsap.set(tlines, { yPercent: 120 });
        gsap.set(track, { x: innerWidth });
        const tl = gsap.timeline({ delay: 0.25, onComplete: setupScroll });
        tl.to(aths, { scale: 1, duration: 1, stagger: 0.1, ease: "power3.out" }, 0.2);
        tl.to(lines[1], { strokeDashoffset: 0, duration: 0.8, ease: "none" }, 0);
        tl.to(lines[0], { strokeDashoffset: 0, duration: 0.8, ease: "none" }, ">");
        tl.to(lines[2], { strokeDashoffset: 0, duration: 0.8, ease: "none" }, "<");
        tl.to(track, { x: 0, duration: 1.2, ease: "power3.out" }, "<-0.4");
        tl.to(tlines, { yPercent: 0, duration: 0.6, stagger: 0.2, ease: "power3.out" }, 0.45);
      }

      /* chromatic title: the colour fringe leans toward the pointer */
      const h1 = R.querySelector<HTMLElement>(".fm-hero h1")!;
      const mv = (e: PointerEvent) => {
        const r = h1.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
        h1.style.setProperty("--fx", `${(-dx * 6).toFixed(2)}px`);
        h1.style.setProperty("--fy", `${(-dy * 4).toFixed(2)}px`);
      };
      if (!RM && !phone) { addEventListener("pointermove", mv); kills.push(() => removeEventListener("pointermove", mv)); }

      function buildRest() {
        if (RM) { q(".fm-ln__i").forEach((l) => gsap.set(l, { yPercent: 0, x: 0, autoAlpha: 1 })); }

        /* big statement: lines slide in from the left (x -50vw, fade, .9s power3.out, .1s apart) */
        q("[data-lines='left']").forEach((el) => {
          const ls = q(".fm-ln__i", el);
          if (RM) return;
          gsap.set(ls, { x: "-50vw", autoAlpha: 0 });
          ScrollTrigger.create({ trigger: el, start: "top 85%", once: true, onEnter: () => ls.forEach((l, i) => gsap.to(l, { x: "0%", autoAlpha: 1, duration: 0.9, ease: "power3.out", delay: i * 0.1 })) });
        });
        /* headings: masked lines rise (y 120% to 0, .6s power3.out, .2s apart) */
        q("[data-lines='up']").forEach((el) => {
          if (el.closest(".fm-hero")) return;
          const ls = q(".fm-ln__i", el);
          if (RM) return;
          gsap.set(ls, { yPercent: 120 });
          ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => gsap.to(ls, { yPercent: 0, duration: 0.6, stagger: 0.2, ease: "power3.out" }) });
        });

        /* commitments: scrubbed lines + scattering value pills */
        const commit = R.querySelector<HTMLElement>(".fm-commit")!;
        if (!RM) kills.push(tagScatter(commit, { tags: q(".fm-bigtag", commit), lines: q(".fm-ln__i", commit), mobile: phone }));

        /* concept cards: the floating 3D card drifts down the photo as it passes (desktop) */
        if (!RM && !phone) q(".fm-concept").forEach((c) => {
          const mini = c.querySelector<HTMLElement>(".fm-mini")!;
          gsap.fromTo(mini, { y: 0 }, { y: () => c.querySelector<HTMLElement>(".fm-concept__w")!.offsetHeight * 0.18, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
          gsap.fromTo(c.querySelector(".fm-concept__img img"), { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: c, start: "top bottom", end: "bottom top", scrub: true } });
        });

        /* testimonials: cards fly up from 100vh and unscale (.9s power3.out, .15s apart) at half visibility */
        const tst = R.querySelector<HTMLElement>(".fm-quotes")!;
        const cards = q(".fm-quote__in", tst);
        if (!RM && !phone) {
          gsap.set(cards, { scale: 0, y: "100vh" });
          ScrollTrigger.create({ trigger: tst, start: "top 50%", once: true, onEnter: () => gsap.to(cards, { scale: 1, y: "0vh", stagger: 0.15, ease: "power3.out", duration: 0.9, delay: 0.2 }) });
          q(".fm-quote", tst).forEach((c, i) => gsap.fromTo(c, { y: 0 }, { y: (i % 2 ? -1 : 1) * innerWidth * 0.03, ease: "none", scrollTrigger: { trigger: tst, start: "top bottom", end: "bottom top", scrub: true } }));
        }

        /* footer ball pit */
        const pit = R.querySelector<HTMLCanvasElement>(".fm-pit canvas")!;
        const b = (n: string) => `/fieldmark/balls/${n}.svg`;
        kills.push(ballPit(pit, {
          kinds: phone
            ? [{ src: b("volley"), r: 30 }, { src: b("basket"), r: 30, bounce: 0.7 }, { src: b("soccer"), r: 30 }, { src: b("shuttle"), r: 20, air: 0.035 }, { src: b("baseball"), r: 13, density: 3 }]
            : [{ src: b("volley"), r: 42 }, { src: b("basket"), r: 42, bounce: 0.7 }, { src: b("soccer"), r: 42 }, { src: b("shuttle"), r: 28, air: 0.035, density: 1.4 }, { src: b("baseball"), r: 16, density: 14 }],
          rows: phone ? 6 : 9,
          radius: (w) => (phone ? innerWidth / 375 : innerWidth / 1440),
          repel: { radius: 100, strength: 1 },
        }));

        /* plain fades for small blocks */
        if (!RM) q("[data-rise]").forEach((el) => gsap.fromTo(el, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));
      }
    }, R);

    /* deck of projects */
    const deckCards = [...R.querySelectorAll<HTMLElement>(".fm-proj")];
    const deck = deckThrow(deckCards, { step: () => innerWidth * (phone ? 8 / 375 : 10 / 1440), shade: 14, depth: 2, onChange: setProj });
    deckRef.current = deck;
    kills.push(deck.kill);

    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => {
      alive = false;
      kills.forEach((k) => k());
      ctx.revert();
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
    };
  }, []);

  /* escape closes menus and the viewer */
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); setViewer(null); setMob(false); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  useEffect(() => {
    const L = (root.current as (HTMLDivElement & { lenis?: Lenis | null }) | null)?.lenis;
    if (viewer || mob) L?.stop(); else L?.start();
  }, [viewer, mob]);

  /* ---------- 3D viewer: drag to turn ---------- */
  const view = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!viewer) return;
    const el = view.current!;
    const spin = el.querySelector<HTMLElement>(".fm-c3d__spin")!, tilt = el.querySelector<HTMLElement>(".fm-c3d__tilt")!;
    let rz = -30, rx = 58, down = false, px = 0, py = 0, vz = 0.08, raf = 0;
    const apply = () => { spin.style.transform = `rotateZ(${rz}deg)`; tilt.style.transform = `rotateX(${rx}deg)`; };
    const loop = () => { if (!down) { rz += vz; vz += (0.08 - vz) * 0.02; } apply(); raf = requestAnimationFrame(loop); };
    const pd = (e: PointerEvent) => { down = true; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY; rz += dx * 0.4; vz = dx * 0.4; rx = Math.max(20, Math.min(78, rx - dy * 0.25)); };
    const pu = () => { down = false; };
    el.addEventListener("pointerdown", pd); el.addEventListener("pointermove", pm); el.addEventListener("pointerup", pu); el.addEventListener("pointercancel", pu);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) raf = requestAnimationFrame(loop); else apply();
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerdown", pd); el.removeEventListener("pointermove", pm); el.removeEventListener("pointerup", pu); el.removeEventListener("pointercancel", pu); };
  }, [viewer]);

  const toTop = () => { const L = (root.current as HTMLDivElement & { lenis?: Lenis | null }).lenis; if (L) L.scrollTo(0, { duration: 1.6 }); else scrollTo(0, 0); };
  const cur = MENUS.find((m) => m.id === menu);

  /* ---------- markup ---------- */
  const megaCol = (col: (typeof MENUS)[number]["cols"][number], ci: number, id: string) => (
    <div className="fm-mega__col" key={ci}>
      {col.title && <p className="fm-mega__h">{col.title}</p>}
      {col.cards && (
        <div className="fm-mega__cards">
          {col.cards.map((c) => (
            <a href="#" className="fm-ncard" key={c.label} onClick={(e) => e.preventDefault()}>
              <span><span className="fm-ncard__l">{c.label}</span><span className="fm-ncard__d">{c.desc}</span></span>
              <span className="fm-ncard__a"><Chevron /></span>
            </a>
          ))}
        </div>
      )}
      {col.feature === "3d" && (
        <div className="fm-mega__3d">
          {(["multi", "five"] as const).map((v) => (
            <button className="fm-n3d" key={v} onClick={() => { setMenu(null); setViewer(v); }}>
              <span className="fm-n3d__top"><Globe /><Court3D tone="grey" five={v === "five"} /></span>
              <span className="fm-n3d__leg">{v === "multi" ? "[ 3D multisport ]" : "[ 3D five-a-side ]"}</span>
              <Arw as="span">Explore</Arw>
            </button>
          ))}
        </div>
      )}
      {col.feature === "badge" && (
        <div className="fm-mega__badge">
          <div className="fm-badge">
            <svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="78" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="100" cy="100" r="56" fill="#fff" /><path id={`bp${id}`} d="M100 100m-66 0a66 66 0 1 1 132 0a66 66 0 1 1-132 0" fill="none" /><text fontSize="13" fontWeight="800" fill="#fff" letterSpacing="3"><textPath href={`#bp${id}`}>SAFE PLAY CHARTER  SAMPLE BADGE  </textPath></text><text x="100" y="108" textAnchor="middle" fontSize="22" fontWeight="900" fill="#4270be">FMK</text></svg>
          </div>
          <Arw>{id === "about" ? "Our mission" : "Standards and safety"}</Arw>
        </div>
      )}
      {col.feature === "article" && (
        <div className="fm-mega__art">
          <STag>[ Article ]</STag>
          <div className="fm-mega__artimg"><img src={img("n3")} alt="" /></div>
          <div className="fm-tags"><Tag tone="blue">Environment</Tag><Tag tone="green">Sport</Tag></div>
          <p className="fm-h6">Where play and the planet meet: our sample guide</p>
          <Arw>Read the article</Arw>
        </div>
      )}
      {col.feature === "jobs" && (
        <div className="fm-mega__art">
          <STag>[ Careers ]</STag>
          <p className="fm-h6">Build the courts of tomorrow with us (sample listings)</p>
          <Arw>See our openings</Arw>
        </div>
      )}
    </div>
  );

  return (
    <div className="fieldmark" ref={root} data-menu={menu ? "open" : "closed"}>
      {/* ================= header (desktop) ================= */}
      <header className={`fm-nav${menu ? " is-sub" : ""}`}>
        <div className="fm-sur">
          <a href="#" className="fm-ulink" onClick={(e) => e.preventDefault()}>{SURNAV.papers}</a>
          <a href="#" className="fm-ulink" onClick={(e) => e.preventDefault()}>{PHONE}</a>
          <button className="fm-lang">{SURNAV.lang} <Chevron dir="down" /></button>
          <Btn tone="blue">{SURNAV.contact}</Btn>
        </div>
        <div className={`fm-main${menu ? " subopen" : ""}`}>
          <a href="#" className="fm-main__logo" aria-label="Fieldmark home" onClick={(e) => { e.preventDefault(); toTop(); }}><Logo /></a>
          <ul className="fm-main__list">
            {MENUS.map((m) => (
              <li key={m.id}>
                <button className={`fm-mlink${menu === m.id ? " is-on" : ""}`} aria-expanded={menu === m.id} onClick={() => setMenu(menu === m.id ? null : m.id)}>
                  {m.label} <Chevron dir={menu === m.id ? "up" : "down"} />
                </button>
              </li>
            ))}
            <li><a href="#news" className="fm-mlink">Our news</a></li>
          </ul>
          <a href="#" className="fm-3dcta" onClick={(e) => { e.preventDefault(); setViewer("multi"); }}>
            <Globe />
            <span className="fm-3dcta__t" aria-label="Our courts in 3D">
              {["Our courts", "in 3D"].map((w, wi) => <span className="fm-3dcta__w" key={wi}>{[...w].map((c, i) => <span key={i} className="fm-3ch" data-c={c} style={{ transitionDelay: `${(wi * 10 + i) * 10}ms` }}>{c === " " ? " " : c}</span>)}</span>)}
            </span>
            <span className="fm-3dcta__arr"><Chevron /><Chevron /></span>
          </a>
          <div className={`fm-lines${menu ? " visible" : ""}`}><i className="k" /><i className="g" /><i className="b" /></div>
          <div className={`fm-mega${menu ? " visible" : ""}`} aria-hidden={!menu}>
            <div className="fm-mega__in" key={menu || "none"}>
              {cur && cur.cols.map((c, i) => megaCol(c, i, cur.id))}
            </div>
          </div>
          <div className={`fm-shadow${menu ? " visible" : ""}`} onClick={() => setMenu(null)} />
        </div>
      </header>

      {/* ================= header (phone) ================= */}
      <header className={`fm-mnav${mob ? " is-open" : ""}`}>
        <div className="fm-mnav__bar">
          <button className="fm-burger" aria-label={mob ? "Close menu" : "Open menu"} aria-expanded={mob} onClick={() => setMob(!mob)}><span /><span /><span /></button>
          <a href="#" className="fm-mnav__logo" onClick={(e) => e.preventDefault()}><Logo /></a>
          <a href="#contact" className="fm-mnav__mail" aria-label="Contact"><Mail /></a>
        </div>
        <div className="fm-mpanel" aria-hidden={!mob}>
          <div className="fm-mpanel__in">
            {MENUS.map((m) => (
              <div className={`fm-macc${mobSub === m.id ? " open" : ""}`} key={m.id}>
                <button className="fm-macc__h" onClick={() => setMobSub(mobSub === m.id ? null : m.id)}>{m.label}<span className="fm-macc__a"><Chevron dir={mobSub === m.id ? "up" : "down"} /></span></button>
                <div className="fm-macc__b"><div>
                  {m.cols.flatMap((c) => c.cards ?? []).map((c) => (
                    <a href="#" className="fm-ncard" key={c.label} onClick={(e) => e.preventDefault()}><span><span className="fm-ncard__l">{c.label}</span><span className="fm-ncard__d">{c.desc}</span></span><span className="fm-ncard__a"><Chevron /></span></a>
                  ))}
                </div></div>
              </div>
            ))}
            <a href="#news" className="fm-macc__h fm-macc__link" onClick={() => setMob(false)}>Our news</a>
            <button className="fm-macc__h fm-macc__3d" onClick={() => { setMob(false); setViewer("multi"); }}><Globe /> <span className="fm-cap">Our courts in 3D</span><Chevron /></button>
            <div className="fm-mpanel__foot">
              <a href="#" className="fm-mbtn" onClick={(e) => e.preventDefault()}>{SURNAV.papers}</a>
              <a href="#" className="fm-mbtn" onClick={(e) => e.preventDefault()}>{PHONE}</a>
              <Btn tone="blue">{SURNAV.contact}</Btn>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* ================= hero ================= */}
        <section className="fm-hero">
          <div className="fm-hero__first">
            <div className="fm-hero__illu"><CourtLines /></div>
            <div className="fm-hero__top">
              <div className="fm-hero__title">
                <div className="fm-athw fm-athw--foot"><Footballer /></div>
                <div className="fm-athw fm-athw--ball"><Baller /></div>
                <Lines as="h1" lines={HERO.title} c="fm-h1" />
              </div>
              <div className="fm-hero__list">
                <div className="fm-hero__track">
                  {HERO.strip.map((s, i) => (
                    <div className={`fm-hero__tile${i === 5 ? " fm-hero__tile--grow" : ""}`} key={s}>
                      <img src={img(s)} alt={i === 5 ? "Players on a five-a-side pitch (sample)" : ""} loading={i < 6 ? "eager" : "lazy"} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="fm-hero__next"><div className="fm-hero__frame"><img src={img("big")} alt="" /></div></div>
          <div className="fm-hero__mobilemedia"><img src={img("big")} alt="" /></div>
          <div className="fm-hero__stage">
            <div className="fm-hero__layer">
              <div className="fm-hero__clone"><img src={img("big")} alt="" /></div>
            </div>
          </div>
        </section>

        {/* ================= big statement ================= */}
        <section className="fm-big">
          <Lines as="h2" lines={BIG_TITLE} c="fm-h4" mode="left" />
        </section>

        {/* ================= concept cards ================= */}
        {CONCEPTS.map((c, i) => (
          <section className="fm-concept" key={c.img}>
            <div className="fm-concept__w">
              <div className="fm-concept__img"><img src={img(c.img)} alt="" loading="lazy" /></div>
              <button className="fm-mini" onClick={() => setViewer(i ? "five" : "multi")} aria-label={`Explore the ${i ? "five-a-side pitch" : "multisport court"} in 3D`}>
                <span className="fm-mini__top"><span className="fm-mini__leg">{c.legend}</span></span>
                <span className="fm-mini__view"><Court3D tone="white" five={i === 1} /></span>
                <Arw as="span">Explore in 3D</Arw>
              </button>
              <div className="fm-concept__c">
                <div className="fm-concept__h">
                  <div className="fm-tags"><Tag tone={c.tagTone}>{c.tag}</Tag></div>
                  <h3 className="fm-h6 fm-h6--w">{c.title.map((l, k) => <Fragment key={k}>{l}<br /></Fragment>)}</h3>
                </div>
                <Btn tone="white">{c.cta}</Btn>
              </div>
              <span className="fm-concept__line" />
            </div>
          </section>
        ))}

        {/* ================= commitments ================= */}
        <section className="fm-commit">
          <Lines as="h2" lines={COMMIT.title} c="fm-h3 fm-commit__h" mode="scrub" />
          <div className="fm-commit__list">
            {COMMIT.tags.map((t, i) => <div className="fm-bigtag-w" key={t}><span className={`fm-bigtag fm-bigtag--${["green", "beige", "blue"][i % 3]}`}>{t}</span></div>)}
          </div>
        </section>

        {/* ================= projects deck ================= */}
        <section className="fm-projs">
          <div className="fm-projs__head">
            <Lines as="h2" lines={["Discover our", "projects"]} c="fm-h3 fm-h3--w" />
            <Arw light>See all</Arw>
          </div>
          <div className="fm-projs__body">
            <div className="fm-deck">
              {PROJECTS.map((p, i) => (
                <article className="fm-proj" key={p.img} aria-hidden={proj !== i}>
                  <div className="fm-proj__in">
                    <div className="fm-proj__img"><img src={img(p.img)} alt="" loading="lazy" /></div>
                    <div className="fm-proj__info">
                      <STag>{`[${i + 1}/${PROJECTS.length}]`}</STag>
                      <h3 className="fm-h6">{p.title.map((l, k) => <Fragment key={k}>{l}<br /></Fragment>)}</h3>
                      <div className="fm-proj__meta">
                        <p><CourtIcon /><span>{p.spec}</span></p>
                        <p><MapIcon /><span>{p.region}</span></p>
                      </div>
                      <Btn tone="black">View the case study</Btn>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="fm-projs__ctrl">
              <button className="fm-round" aria-label="Previous project" onClick={() => deckRef.current?.prev()}><Chevron dir="up" /></button>
              <button className="fm-round" aria-label="Next project" onClick={() => deckRef.current?.next()}><Chevron dir="down" /></button>
            </div>
          </div>
        </section>

        <div className="fm-vide" />

        {/* ================= figures ================= */}
        <section className="fm-figs">
          <STag c="fm-stag--rule">[ Fieldmark ]</STag>
          <h2 className="fm-pxl" data-rise>In a few figures <small>(sample figures)</small></h2>
          <div className="fm-figs__row">
            {STATS.map((s, i) => <p className="fm-h6" key={i} data-rise>{s.pre}<span className="fm-hi">{s.hi}</span>{s.rest}</p>)}
          </div>
        </section>

        {/* ================= clients ================= */}
        <section className="fm-clients">
          <div className="fm-clients__card">
            <p className="fm-h5 fm-clients__t">
              {CLIENTS.text[0]}<br />{CLIENTS.text[1]}<br />{CLIENTS.text[2]}<span className="fm-hi fm-hi--l">{CLIENTS.text[3]}</span>{CLIENTS.text[4]}
            </p>
            <div className="fm-clients__logos">
              {CLIENTS.crests.map((c, i) => <div className="fm-clients__logo" key={c.name} data-rise><Crest {...c} i={i} /></div>)}
            </div>
            <p className="fm-clients__note">Sample clients: fictional names for this replica.</p>
          </div>
        </section>

        {/* ================= vision ================= */}
        <section className="fm-vision">
          <div className="fm-vision__img" data-rise><Park /></div>
          <div className="fm-vision__txt">
            <STag>{VISION.tag}</STag>
            <p className="fm-h7">{VISION.a}</p>
            <p className="fm-h7">{VISION.b}</p>
            <Btn tone="black">{VISION.cta}</Btn>
          </div>
        </section>

        {/* ================= environment ================= */}
        <section className="fm-env">
          <STag c="fm-stag--rule">{ENV.tag}</STag>
          <div className="fm-env__grid">
            <div>
              <Lines as="h2" lines={ENV.title} c="fm-h3s" />
              <div className="fm-env__cols">
                {ENV.cols.map((c) => <div key={c.h} data-rise><p className="fm-pl fm-b">{c.h}</p><p className="fm-pl">{c.p}</p></div>)}
              </div>
              <Btn tone="black">{ENV.cta}</Btn>
            </div>
            <div className="fm-env__img" data-rise><img src={img("s4")} alt="" loading="lazy" /></div>
          </div>
        </section>

        {/* ================= testimonials ================= */}
        <section className="fm-quotes">
          <div className="fm-quotes__head">
            <STag c="fm-stag--blue">[ They tell it ]</STag>
            <h2 className="fm-h3 fm-h3--w" data-lines="up">
              <span className="fm-ln"><span className="fm-ln__i">Our players</span></span>
              <span className="fm-ln"><span className="fm-ln__i">and our clients</span></span>
              <span className="fm-ln"><span className="fm-ln__i fm-lblue">speak up</span></span>
            </h2>
            <p className="fm-quotes__note">Sample testimonials, written for this replica.</p>
          </div>
          <div className="fm-quotes__cards" style={{ ["--qi" as string]: q }}>
            {QUOTES.map((t, i) => (
              <figure className="fm-quote" key={t.name} style={{ left: `${t.pos[0]}vw`, top: `${t.pos[1]}vw` }}>
                <div className="fm-quote__in" style={{ ["--r" as string]: `${t.rot}deg` }}>
                  <figcaption>
                    <span className="fm-av" style={{ background: ["#73a2f1", "#e4dbc2", "#73c993", "#4270be"][i] }}>{t.name.replace(/^(Mr|Ms|Mrs)\. /, "")[0]}</span>
                    <span><b>{t.name}</b><small>{t.role}</small></span>
                  </figcaption>
                  <blockquote>{t.text}</blockquote>
                </div>
              </figure>
            ))}
          </div>
          <div className="fm-quotes__ctrl">
            <button className="fm-round fm-round--grey" aria-label="Previous testimonial" disabled={q === 0} onClick={() => setQ(Math.max(0, q - 1))}><Chevron dir="left" /></button>
            <button className="fm-round" aria-label="Next testimonial" disabled={q === QUOTES.length - 1} onClick={() => setQ(Math.min(QUOTES.length - 1, q + 1))}><Chevron /></button>
          </div>
        </section>

        {/* ================= big 3D card ================= */}
        <section className="fm-b3d">
          <div className="fm-b3d__card">
            <div className="fm-b3d__txt">
              <Globe c="fm-globe--lg" />
              <STag>{BIG3D.tag}</STag>
              <Lines as="h2" lines={BIG3D.title} c="fm-h6" />
              <Btn tone="black" onClick={() => setViewer("multi")}>{BIG3D.cta}</Btn>
            </div>
            <button className="fm-b3d__view" onClick={() => setViewer("multi")} aria-label="Open the 3D court"><Court3D tone="white" /></button>
          </div>
        </section>

        {/* ================= news ================= */}
        <section className="fm-news" id="news">
          <STag c="fm-stag--rule">[ News ]</STag>
          <div className="fm-news__head">
            <h2 className="fm-pxl">All the latest from Fieldmark</h2>
            <Btn tone="black">See all</Btn>
          </div>
          <div className="fm-news__grid">
            {NEWS.map((n) => (
              <a href="#" className="fm-art" key={n.img} onClick={(e) => e.preventDefault()} data-rise>
                <div className="fm-art__img"><img src={img(n.img)} alt="" loading="lazy" /></div>
                <div className="fm-art__body">
                  <div className="fm-art__top"><Tag tone={n.tone}>{n.tag}</Tag><STag>{n.date}</STag></div>
                  <h3 className="fm-h8">{n.title.map((l, k) => <Fragment key={k}>{l} </Fragment>)}</h3>
                  <Arw as="span">Read the article</Arw>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ================= FAQ ================= */}
        <section className="fm-faq">
          <div className="fm-faq__l">
            <STag>[ FAQ ]</STag>
            <h2 className="fm-h7">Got questions? Don&apos;t stay on the bench, read our answers.</h2>
            <div className="fm-faq__ath"><Keeper /></div>
          </div>
          <div className="fm-faq__list">
            {FAQ.map((f, i) => (
              <div className={`fm-faqi${faq === i ? " open" : ""}`} key={i}>
                <button className="fm-faqi__q" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}><span>{f.q}</span><Plus /></button>
                <div className="fm-faqi__a"><div><p className="fm-pm">{f.a}</p></div></div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= contact + paper ================= */}
        <section className="fm-contact" id="contact">
          <div className="fm-paper-w">
            <a href="#" className="fm-paper" onClick={(e) => e.preventDefault()}>
              <span className="fm-paper__th"><Logo /></span>
              <span className="fm-paper__t"><b>{PAPER.title}</b><small>{PAPER.meta}</small></span>
              <Download />
            </a>
          </div>
          <div className="fm-contact__card">
            <i className="fm-dot" />
            <STag c="fm-contact__tag">{CONTACT.tag}</STag>
            <div className="fm-avs">{["#4270be", "#e4dbc2", "#73c993"].map((c, i) => <span key={c} className="fm-av fm-av--lg" style={{ background: c }}>{"JMS"[i]}</span>)}</div>
            <p className="fm-contact__t"><span className="fm-green">{CONTACT.lead}</span> {CONTACT.text}</p>
            <Btn tone="green" href={`mailto:hello@fieldmark.example`}>{CONTACT.cta}</Btn>
            <p className="fm-pm fm-contact__call">{CONTACT.call} <a href="#" onClick={(e) => e.preventDefault()}>{PHONE}</a></p>
          </div>
        </section>

        {/* ================= newsletter + ball pit ================= */}
        <section className="fm-nl">
          <div className="fm-nl__card">
            <STag c="fm-stag--w">{NEWSLETTER.tag}</STag>
            <h2 className="fm-h7 fm-h7--w">{NEWSLETTER.title[0]}<br />{NEWSLETTER.title[1]}</h2>
            <form className="fm-nl__form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder={NEWSLETTER.placeholder} aria-label={NEWSLETTER.placeholder} />
              <Btn tone="black" type="submit">{NEWSLETTER.cta}</Btn>
            </form>
            <p className="fm-nl__fine">{NEWSLETTER.fine} <a href="#" onClick={(e) => e.preventDefault()}>{NEWSLETTER.link}</a></p>
          </div>
          <div className="fm-pit"><canvas aria-label="A pile of sports balls you can push with the pointer" role="img" /><span className="fm-pit__floor" /></div>
          <p className="fm-wordmark" aria-hidden="true">FIELDMARK</p>
        </section>
      </main>

      {/* ================= footer ================= */}
      <footer className="fm-foot">
        <div className="fm-foot__cols">
          {FOOTER.cols.map((c) => (
            <div key={c.h}><p className="fm-foot__h">{c.h}</p><ul>{c.links.map((l) => <li key={l}><a href="#" onClick={(e) => e.preventDefault()}>{l}</a></li>)}</ul></div>
          ))}
          <div className="fm-foot__papers">
            <p className="fm-foot__h">Our white papers</p>
            <a href="#" className="fm-paper fm-paper--dark" onClick={(e) => e.preventDefault()}>
              <span className="fm-paper__th"><Logo /></span>
              <span className="fm-paper__t"><b>{PAPER.title}</b><small>{PAPER.meta}</small></span>
              <Download />
            </a>
            <a href="#" className="fm-foot__all" onClick={(e) => e.preventDefault()}>All our white papers</a>
          </div>
        </div>
        <div className="fm-foot__mid">
          <p className="fm-cap">{FOOTER.support}</p>
          <p className="fm-foot__note">{FOOTER.footnote}</p>
        </div>
        <div className="fm-foot__bot">
          <p><b>&copy; 2026 Fieldmark.</b> <span>All rights reserved.</span> <a href="#" onClick={(e) => e.preventDefault()}>{FOOTER.legal[0]}</a> <span>{FOOTER.legal[1]} {FOOTER.legal[2]}</span></p>
          <div className="fm-foot__soc" aria-label="Social links (sample)">
            {["f", "in", "yt", "ig", "x"].map((s) => <a href="#" key={s} aria-label={s} onClick={(e) => e.preventDefault()}>{s}</a>)}
          </div>
        </div>
      </footer>

      <button className="fm-totop" aria-label="Back to top" onClick={toTop}><Chevron dir="up" /></button>

      {/* ================= 3D viewer ================= */}
      <div className={`fm-viewer${viewer ? " open" : ""}`} aria-hidden={!viewer} role="dialog" aria-label="3D court viewer">
        {viewer && (
          <>
            <div className="fm-viewer__bar">
              <p className="fm-cap">{viewer === "multi" ? "Multisport court in 3D" : "Five-a-side pitch in 3D"}</p>
              <p className="fm-pm">Drag to turn and tilt. A light sample model.</p>
              <button className="fm-viewer__x" onClick={() => setViewer(null)} aria-label="Close the 3D viewer">Close</button>
            </div>
            <div className="fm-viewer__stage" ref={view}><Court3D spin={false} tone="grey" five={viewer === "five"} /></div>
          </>
        )}
      </div>
    </div>
  );
}
