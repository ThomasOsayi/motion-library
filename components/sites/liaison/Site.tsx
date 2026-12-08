"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";
import { cardGrow } from "@/lib/patterns/card-grow";
import { bracketRoles, depthDrift } from "@/lib/patterns/bracket-roles";
import { pairMerge } from "@/lib/patterns/pair-merge";
import { makeHTrack } from "@/lib/patterns/h-track";
import { makeLoopLenis } from "@/lib/patterns/lap-palette";
import {
  U, NAV, CONTACT, HEROES, CARD, BRIEF, ROLES, DRIFT, PAIRING, STEPS, CLIENTS_BG, CATEGORIES, CLIENTS, SERVICES, JOURNAL,
  OUTRO_TEXT, FOOTNOTE,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

const BP = 768;
const LABEL_REPEAT = 8;

/* small registered-style mark: a ringed L (our own device) */
const Mk = () => (
  <svg className="ln-mk" viewBox="0 0 20 20" aria-hidden>
    <circle cx="10" cy="10" r="8.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M7.6 5.4v9.1h5.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
  </svg>
);
const Marked = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <span className={`ln-marked ${className}`}>{children}<Mk /></span>
);
/* the wordmark: LIAIS(O)N with thin italic brackets around the O */
const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`ln-wm ${className}`} aria-label="Liaison">
    LIAIS<span className="ln-wm__b">(</span>O<span className="ln-wm__b">)</span>N
  </span>
);
const Device = ({ className = "" }: { className?: string }) => (
  <span className={`ln-device ${className}`} aria-hidden>
    <span className="ln-wm__b">(</span>O<span className="ln-wm__b">)</span>
  </span>
);
const P = ({ c }: { c: string }) => <><em>(</em>{c}<em>)</em></>;
const lines = (a: string[]) => a.map((l, i) => <Fragment key={i}>{l}{i < a.length - 1 && <br />}</Fragment>);

/* ---------- the business card (intro and its endless-page clone) ---------- */
function Card({ cardRef }: { cardRef?: React.Ref<HTMLDivElement> }) {
  return (
    <div className="ln-card" ref={cardRef}>
      <div className="ln-card__contact ln-h">
        {CONTACT.name}<br />
        <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.phone}</a><br />
        <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.email}</a>
      </div>
      <h1 className="ln-card__logo">
        <Wordmark />
        <span className="ln-card__city">{CARD.city}</span>
      </h1>
      <div>
        <h2 className="ln-card__text ln-t">{lines(CARD.tagline)}</h2>
        <p className="ln-card__scroll ln-h">{CARD.scroll}</p>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [menu, setMenu] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => el.querySelector<T>(s)!;
    const qa = <T extends HTMLElement = HTMLElement>(s: string) => [...el.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) el.classList.add("is-rm");
    if (!("ontouchstart" in document.documentElement)) el.classList.add("has-hover");
    const raf0 = requestAnimationFrame(() => el.classList.add("is-loaded"));
    const kills: (() => void)[] = [];
    let alive = true;

    const header = q(".ln-header");
    const popup = q(".ln-popup");
    const navMain = q(".ln-nav__main");

    /* ---------- media popup: slides up after 2 s, leaves with the intro or on (X), remembered ---------- */
    let popupGone = false;
    try { popupGone = localStorage.getItem("liaison-popup") === "1"; } catch { /* storage blocked */ }
    const desk = () => innerWidth > BP;
    if (popupGone) popup.style.display = "none";
    else {
      gsap.set(popup, { y: 0, yPercent: desk() ? 100 : -120 });
      gsap.to(popup, { yPercent: 0, delay: RM ? 0.6 : 2, duration: RM ? 0.01 : 0.8, ease: "power1.out" });
    }
    const hidePopup = (remember = false) => {
      if (popupGone) return;
      popupGone = true;
      if (remember) { try { localStorage.setItem("liaison-popup", "1"); } catch { /* storage blocked */ } }
      gsap.to(popup, { yPercent: desk() ? 100 : -120, duration: 0.4, ease: "power1.in", overwrite: true, onComplete: () => { popup.style.display = "none"; } });
    };
    const closeBtn = q(".ln-popup__close");
    const onClose = () => hidePopup(true);
    closeBtn.addEventListener("click", onClose);
    kills.push(() => closeBtn.removeEventListener("click", onClose));

    /* ---------- cursor follower: "(Click to open)" over the journal ---------- */
    const follower = q(".ln-follower");
    const onMove = (e: MouseEvent) => { follower.style.left = `${e.clientX}px`; follower.style.top = `${e.clientY}px`; };
    document.addEventListener("mousemove", onMove);
    const link = q(".ln-journal__link");
    const fOn = () => follower.classList.add("is-active"), fOff = () => follower.classList.remove("is-active");
    link.addEventListener("mouseenter", fOn); link.addEventListener("mouseleave", fOff);
    kills.push(() => { document.removeEventListener("mousemove", onMove); link.removeEventListener("mouseenter", fOn); link.removeEventListener("mouseleave", fOff); });

    /* ---------- header: slides its items in after 150 ms of hover (desktop) ---------- */
    let ht = 0;
    const hIn = () => { if (innerWidth <= 1025) return; ht = window.setTimeout(() => header.classList.add("is-active"), 150); };
    const hOut = () => { clearTimeout(ht); header.classList.remove("is-active"); };
    header.addEventListener("mouseenter", hIn); header.addEventListener("mouseleave", hOut);
    kills.push(() => { header.removeEventListener("mouseenter", hIn); header.removeEventListener("mouseleave", hOut); clearTimeout(ht); });

    /* ---------- client categories: hover (or click to hold) lights up that category in the roster ---------- */
    const brandList = q(".ln-brands__list");
    const catList = q(".ln-cbg .ln-cats");
    let chosen = false;
    const setCat = (i: string) => { brandList.dataset.activeCategory = i; catList.dataset.activeCategory = i; };
    const catKills = [...catList.querySelectorAll<HTMLElement>("li")].map((li) => {
      const en = () => { if (!chosen) setCat(li.dataset.category!); };
      const ck = (e: MouseEvent) => { e.stopPropagation(); if (chosen) { chosen = false; setCat("0"); return; } chosen = true; setCat(li.dataset.category!); };
      li.addEventListener("mouseenter", en); li.addEventListener("click", ck);
      return () => { li.removeEventListener("mouseenter", en); li.removeEventListener("click", ck); };
    });
    const catLeave = () => { if (!chosen) setCat("0"); };
    const bodyClick = () => { chosen = false; setCat("0"); };
    catList.addEventListener("mouseleave", catLeave);
    document.body.addEventListener("click", bodyClick);
    kills.push(() => { catKills.forEach((k) => k()); catList.removeEventListener("mouseleave", catLeave); document.body.removeEventListener("click", bodyClick); });

    /* ---------- active section in the nav: the last anchor whose top passed 200 px ---------- */
    const anchors = NAV.map((n) => q(`[data-anchor="${n.slug}"]`));
    const onScroll = () => {
      let idx = 0;
      anchors.forEach((a, i) => { if (a.getBoundingClientRect().top <= 200) idx = i + 1; });
      if (q(".ln-outro").getBoundingClientRect().top <= 200 && desk()) idx = 0;
      navMain.dataset.index = String(idx);
    };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- laps of the endless page: new hero photo and new sample covers ---------- */
    let heroIdx = 0, coverIdx = 0, seenOutro = false;
    const heroImgs = qa(".ln-bg__img");
    const nextHero = () => {
      heroIdx = (heroIdx + 1) % HEROES.length;
      heroImgs.forEach((h) => { h.style.backgroundImage = `url(${HEROES[heroIdx]})`; });
    };
    const nextCovers = () => {
      coverIdx++;
      qa(".ln-group").forEach((g, i) => {
        const c = STEPS[i].covers[coverIdx % STEPS[i].covers.length];
        const img = g.querySelector<HTMLImageElement>(".ln-cover img")!;
        img.src = U(c.id, Math.round(1600 * Math.min(1.4, c.ratio)), 1600);
        g.querySelector<HTMLElement>(".ln-cover")!.style.setProperty("--r", String(c.ratio));
        g.querySelector(".ln-cover__t strong")!.textContent = c.title;
        g.querySelector(".ln-cover__t em")!.textContent = c.credit;
      });
    };

    const mm = gsap.matchMedia();
    mm.add({ desktop: `(min-width: ${BP + 1}px)`, mobile: `(max-width: ${BP}px)` }, (ctx) => {
      const isDesk = !!ctx.conditions?.desktop;
      const local: (() => void)[] = [];

      /* smooth scroll: Lenis with infinite wrap on desktop (the last section is a clone of the hero) */
      if (isDesk && !RM) {
        const { lenis, kill } = makeLoopLenis({ duration: 1.1, syncTouch: false });
        lenisRef.current = lenis;
        let last = 0;
        lenis.on("scroll", (l: Lenis) => {
          const s = l.scroll;
          if (s < last - l.limit / 2) { nextCovers(); requestAnimationFrame(() => ScrollTrigger.refresh()); }
          last = s;
        });
        local.push(() => { kill(); lenisRef.current = null; });
      }

      /* reduced motion: static page, no pins, no scrubbing; the halves are shown already together */
      if (RM) {
        gsap.set([q(".ln-pair__front"), q(".ln-pair__back")], { x: 0, scale: 0.3 });
        const ct = ScrollTrigger.create({
          trigger: q(".ln-pair"), start: "top-=200 top", endTrigger: q(".ln-projects"), end: "bottom top",
          onToggle: (s) => { header.dataset.color = s.isActive && isDesk ? "black" : "white"; },
        });
        local.push(() => { ct.kill(); gsap.set([q(".ln-pair__front"), q(".ln-pair__back")], { clearProps: "transform" }); });
        return () => local.forEach((k) => k());
      }

      /* 1. intro: the card grows from 0.667 to 1 over one screen, the photo fades to 0.1 over the intro */
      local.push(cardGrow({
        stage: q(".ln-stage"), card: q(".ln-intro .ln-card"), grow: isDesk, from: 0.667,
        bg: q(".ln-intro .ln-bg"), intro: q(".ln-intro"), bgTo: 0.1,
        onLeave: () => el.classList.add("is-scrolled"), onEnterBack: () => el.classList.remove("is-scrolled"),
        onIntroLeave: () => hidePopup(),
      }));

      /* 2. role words pinned in their brackets, photos drifting at depth */
      local.push(bracketRoles({
        box: q(".ln-roles"), words: qa(".ln-roles__w"), until: q(".ln-pair"), end: isDesk ? "top bottom" : "top 60%",
      }));
      local.push(depthDrift({
        root: q(".ln-agency"), pointer: isDesk, speeds: isDesk,
        items: qa(".ln-drift").map((d, i) => ({ el: d, speed: DRIFT[i].speed, lag: DRIFT[i].lag })),
      }));

      /* 3. the two halves of the photo meet behind the headline, then shrink to a print */
      local.push(pairMerge({ section: q(".ln-pair"), front: q(".ln-pair__front"), back: q(".ln-pair__back"), mode: isDesk ? "scrub" : "toggle" }));

      /* 4. horizontal showcase; each label column rolls up at its own inertia */
      if (isDesk) {
        const labels = qa(".ln-label");
        const setters = labels.map((l) => gsap.quickTo(l, "yPercent", { duration: 0.5, ease: "power1.out" }));
        const track = makeHTrack({
          wrap: q(".ln-projects"), track: q(".ln-showcase"), drag: false,
          onUpdate: (p) => labels.forEach((l, i) => setters[i](-p * 100 * parseFloat(l.parentElement!.dataset.inertia || "1"))),
        });
        local.push(() => { track.kill(); gsap.set(labels, { clearProps: "transform" }); });
      }

      /* 5. client photo stays fixed under the roster and service lists, then leaves with them */
      const cbg = q(".ln-cbg"), services = q(".ln-services"), list = q(".ln-brands__list"), cbgHead = q(".ln-cbg .ln-cbg__head");
      const vis = ScrollTrigger.create({
        trigger: services, start: "top bottom", end: "bottom top",
        onToggle: (s) => cbg.classList.toggle("is-on", s.isActive),
        // leaves with the end of the lists; on phones it also rides up with the roster before holding at the top
        onUpdate: () => {
          const r = services.getBoundingClientRect();
          gsap.set(cbg, { y: !isDesk && r.top > 0 ? r.top : Math.min(0, r.bottom - innerHeight) });
        },
      });
      const head = isDesk ? ScrollTrigger.create({
        trigger: list, start: "top 40%+=200px", end: () => `+=${list.offsetHeight * 2}`,
        onUpdate: (s) => gsap.set(cbgHead, { y: -list.getBoundingClientRect().height * 2 * s.progress }),
        onLeaveBack: () => gsap.set(cbgHead, { y: 0 }),
      }) : null;
      local.push(() => { vis.kill(); head?.kill(); cbg.classList.remove("is-on"); gsap.set([cbg, cbgHead], { clearProps: "transform" }); });

      /* 6. service headings stack at the top (one heading height apart) until the contact */
      if (isDesk) {
        const hs = qa(".ln-sgroup__h");
        const hh = hs[0].querySelector("span")!.offsetHeight;
        hs.forEach((h, i) => {
          const st = ScrollTrigger.create({ trigger: h, pin: h, pinSpacing: false, start: `top ${hh * (i + 1)}`, endTrigger: q(".ln-contact"), end: "top top" });
          local.push(() => st.kill());
        });
      }

      /* 7. journal: the header pins at mid screen while the photo column drifts up at 0.9 */
      const jp = ScrollTrigger.create({ trigger: q(".ln-journal__head"), start: "50% 50%", endTrigger: q(".ln-journal"), end: "80% 50%", pin: true, pinSpacing: false });
      local.push(() => jp.kill());
      if (isDesk) local.push(depthDrift({ root: q(".ln-journal"), pointer: false, items: [{ el: q(".ln-journal__imgs"), speed: 0.9 }] }));

      /* 8. header goes black over the light pairing scene and the showcase */
      if (isDesk) {
        const ct = ScrollTrigger.create({
          trigger: q(".ln-pair"), start: "top-=200 top", endTrigger: services, end: "top bottom",
          onToggle: (s) => { header.dataset.color = s.isActive ? "black" : "white"; },
        });
        local.push(() => { ct.kill(); header.dataset.color = "white"; });
      }

      /* 9. endless page: dark shade over the clone shrinks as it arrives; laps swap the hero photo */
      if (isDesk) {
        const sh = gsap.fromTo(q(".ln-outro__shadow"), { height: "50vh" }, {
          height: 0, ease: "none", scrollTrigger: { trigger: q(".ln-contact"), start: "bottom 50%", end: "bottom top", scrub: true },
        });
        const o1 = ScrollTrigger.create({ trigger: q(".ln-outro"), start: "top bottom", onEnter: () => { seenOutro = true; el.classList.add("is-looped"); } });
        const o2 = ScrollTrigger.create({ trigger: q(".ln-pair"), start: "top bottom", onEnter: () => { if (seenOutro) { seenOutro = false; nextHero(); } } });
        local.push(() => { sh.scrollTrigger?.kill(); sh.kill(); o1.kill(); o2.kill(); });
      }

      ScrollTrigger.refresh();
      return () => local.forEach((k) => k());
    });

    /* images load late: refresh measurements once they are in */
    const imgs = qa<HTMLImageElement>("img");
    let pending = 0;
    const done = () => { if (alive && --pending === 0) ScrollTrigger.refresh(); };
    imgs.forEach((i) => { if (!i.complete) { pending++; i.addEventListener("load", done, { once: true }); i.addEventListener("error", done, { once: true }); } });
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });

    return () => {
      alive = false;
      cancelAnimationFrame(raf0);
      mm.revert();
      kills.forEach((k) => k());
      gsap.killTweensOf(popup);
    };
  }, []);

  /* lock the page while the phone menu is open */
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [menu]);

  const go = (slug: string) => {
    setMenu(false);
    const el = root.current?.querySelector<HTMLElement>(slug === "top" ? ".ln-intro" : `[data-anchor="${slug}"]`);
    if (!el) return;
    const l = lenisRef.current;
    const y = slug === "top" ? 1 : el.getBoundingClientRect().top + scrollY;
    if (l) l.scrollTo(y, { duration: 2.5, easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) });
    else scrollTo({ top: y, behavior: "smooth" });
  };

  const subscribe = (e: FormEvent) => { e.preventDefault(); setSent(true); };

  return (
    <div className="liaison" ref={root}>
      {/* ---------- fixed chrome ---------- */}
      <header className={`ln-header ${menu ? "is-mobile-open" : ""}`} data-color="white">
        <div className="ln-header__c">
          <button type="button" className="ln-header__btn" onClick={() => setMenu((m) => !m)} aria-expanded={menu}>
            <span className="ln-header__open">Menu</span><span className="ln-header__close">Close</span>
          </button>
          <a href="#" className="ln-header__logo" onClick={(e) => { e.preventDefault(); go("top"); }} aria-label="Liaison, back to top">
            <Wordmark />
          </a>
          <nav className="ln-nav">
            <ul className="ln-nav__main" data-index="0">
              {NAV.map((n) => (
                <li key={n.slug}><a href={`#${n.slug}`} className="ln-item" onClick={(e) => { e.preventDefault(); go(n.slug); }}><span>{n.label}</span></a></li>
              ))}
            </ul>
            <ul className="ln-nav__contact">
              <li><a href="#" className="ln-item" onClick={(e) => e.preventDefault()}>{CONTACT.email}</a></li>
              <li><a href="#" className="ln-item" onClick={(e) => e.preventDefault()}>{CONTACT.insta}</a></li>
            </ul>
            <ul className="ln-nav__lang ln-item">
              <li className="is-on"><a href="#" onClick={(e) => e.preventDefault()}>en</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>it</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <div className="ln-popup">
        <button type="button" className="ln-popup__close" aria-label="Close"><em>(</em>X<em>)</em></button>
        <a href="#" onClick={(e) => e.preventDefault()}>
          <h3 className="ln-h">{JOURNAL.popupTitle}</h3>
          <p className="ln-t">{JOURNAL.popupText}</p>
        </a>
      </div>

      <div className="ln-follower" aria-hidden><span className="ln-t"><em>(</em>Click to open<em>)</em></span></div>

      {/* ---------- intro: photo, growing card, paper column ---------- */}
      <section className="ln-intro">
        <div className="ln-intro__bgwrap">
          <div className="ln-bg"><div className="ln-bg__img" style={{ backgroundImage: `url(${HEROES[0]})` }} /></div>
        </div>
        <div className="ln-stage">
          <div className="ln-stage__frame"><Card /></div>
        </div>
        <div className="ln-brief" data-anchor="agency">
          <div className="ln-brief__text">
            <p>{lines(BRIEF.lead)}</p>
            <h3>{lines(BRIEF.big)}</h3>
            <p>{lines(BRIEF.body)}</p>
            <h5>{lines(BRIEF.small)}</h5>
          </div>
          <Device className="ln-brief__device" />
        </div>
      </section>

      {/* ---------- agency: role words in brackets, drifting photos ---------- */}
      <section className="ln-agency">
        <div className="ln-agency__services">
          <div className="ln-agency__imgs">
            {DRIFT.map((d, i) => (
              <div key={d.id} className={`ln-drift ln-drift--${i + 1}`}>
                <div className="ln-drift__c" style={{ paddingBottom: `${d.ratio * 100}%` }}>
                  <img src={U(d.id, 640, Math.round(640 * d.ratio))} alt="" loading="lazy" />
                </div>
              </div>
            ))}
          </div>
          <div className="ln-roles ln-h ln-h--m" data-index="1">
            {ROLES.map((r) => <p key={r} className="ln-roles__w"><Marked>{r}</Marked></p>)}
          </div>
        </div>
      </section>

      {/* ---------- pairing: two halves of one photo meet behind the headline ---------- */}
      <section className="ln-pair">
        <div className="ln-pair__content" data-anchor="pairing">
          <div className="ln-pair__text ln-pair__text--1"><p>{lines(PAIRING.intro)}</p></div>
          <h2 className="ln-pair__headline">{PAIRING.headline.split(" ").slice(0, -1).join(" ")} <Marked>{PAIRING.headline.split(" ").pop()}</Marked></h2>
          <div className="ln-pair__text ln-pair__text--2">
            <p>{lines(PAIRING.after)}</p>
            <p>{lines(PAIRING.close)}</p>
          </div>
          <div className="ln-pair__footer"><strong>{PAIRING.footer[0]}</strong>&nbsp;<strong>{PAIRING.footer[1]}</strong></div>
          <div className="ln-pair__img ln-pair__front">
            <div className="ln-pair__frame"><img src={U(PAIRING.photo, 852, 1200, 78)} alt="Two models in red, side by side" /></div>
          </div>
          <div className="ln-pair__img ln-pair__back">
            <div className="ln-pair__frame"><img src={U(PAIRING.photo, 852, 1200, 78)} alt="" /><i className="ln-pair__ghost" /></div>
          </div>
        </div>
      </section>

      {/* ---------- projects: horizontal showcase of the three steps ---------- */}
      <section className="ln-projects">
        <div className="ln-showcase">
          {STEPS.map((s) => {
            const c = s.covers[0];
            return (
              <div key={s.n} className="ln-group">
                <div className="ln-cover" style={{ "--r": c.ratio } as CSSProperties}>
                  <h2 className="ln-cover__t"><strong>{c.title}</strong> <Marked><em>{c.credit}</em></Marked></h2>
                  <img src={U(c.id, Math.round(1600 * Math.min(1.4, c.ratio)), 1600)} alt="" />
                  <span className="ln-cover__s">Sample work</span>
                </div>
                <div className="ln-group__labels" data-inertia={s.inertia}>
                  {Array.from({ length: LABEL_REPEAT }, (_, k) => (
                    <div key={k} className="ln-label" aria-hidden={k > 0}>
                      <h3 className="ln-label__h"><Marked>{s.word}</Marked></h3>
                      <p className="ln-label__t"><span><P c={s.n} /></span>{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          <div className="ln-cbg-panel" aria-hidden>
            <div className="ln-cbg__in">
              <img src={U(CLIENTS_BG, 1920, 1280, 74)} alt="" />
              <div className="ln-cbg__head">
                <h3 className="ln-cbg__h"><Marked>Clients</Marked></h3>
                <ul className="ln-cats ln-h" data-active-category="0">{CATEGORIES.map((c, i) => <li key={c} data-category={i + 1}><span>{c}</span></li>)}</ul>
                <p className="ln-cbg__sample ln-t">sample roster</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* fixed copy of the client photo that stays under the lists */}
      <Clients />

      {/* ---------- services: client roster, then three stacked service lists ---------- */}
      <section className="ln-services">
        <div className="ln-brands">
          <div className="ln-brands__head">
            <h3 className="ln-cbg__h"><Marked>Clients</Marked></h3>
            <p className="ln-cbg__sample ln-t">sample roster</p>
          </div>
          <div className="ln-brands__content ln-h">
            <ul className="ln-brands__list" data-active-category="0">
              {[...CLIENTS].sort((a, b) => a[0].localeCompare(b[0])).map(([name, cat], i, arr) => {
                const letter = name[0].toUpperCase();
                const rep = i > 0 && arr[i - 1][0][0].toUpperCase() === letter;
                return (
                  <li key={name} data-category={cat} className={rep ? "is-rep" : ""}>
                    <span className="ln-brands__l"><P c={letter} /></span><span>{name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="ln-sgroups" data-anchor="services">
          {SERVICES.map((g) => (
            <div key={g.n} className="ln-sgroup">
              <h3 className="ln-sgroup__h"><span>{g.title}</span><sup><P c={g.n} /></sup></h3>
              <div className="ln-sgroup__lc">
                <ul className="ln-sgroup__list ln-h">
                  {g.items.map(([a, t]) => <li key={t}><em>{a}</em><span>{t}</span></li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- journal ---------- */}
      <section className="ln-journal">
        <div className="ln-journal__content" data-anchor="journal">
          <a href="#" className="ln-journal__link" onClick={(e) => e.preventDefault()} aria-label="Open the journal" />
          <div className="ln-journal__head ln-h">
            <div className="ln-journal__grid">
              <h3><P c={JOURNAL.label} /></h3>
              <p>{JOURNAL.text}</p>
            </div>
          </div>
          <div className="ln-journal__imgs">
            {JOURNAL.photos.map((p) => (
              <div key={p} className="ln-journal__img"><img src={U(p, 360, 480)} alt="" loading="lazy" /></div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section className="ln-contact ln-h" data-anchor="contact">
        <Device className="ln-contact__device" />
        <div className="ln-contact__text">
          {OUTRO_TEXT.map((t, i) => <Fragment key={i}><p>{t}</p>{i < OUTRO_TEXT.length - 1 && <br />}</Fragment>)}
        </div>
        <div className="ln-contact__infos">
          <div className="ln-contact__info">
            <P c={CONTACT.name} /><br />
            <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.email}</a><br />
            <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.phone}</a><br />
            <a href="#" onClick={(e) => e.preventDefault()}>{CONTACT.insta}</a>
          </div>
        </div>
        <div className={`ln-news ${newsletter ? "is-active" : ""}`}>
          <p className="ln-news__h"><button type="button" onClick={() => setNewsletter(true)}><P c="Newsletter" /></button></p>
          <form className="ln-news__form" onSubmit={subscribe}>
            {sent ? <p className="ln-news__ok">Thank you. This is a sample form, nothing was sent.</p> : (
              <>
                <input type="text" placeholder="Your full name*" aria-label="Your full name" required />
                <input type="email" placeholder="Your email*" aria-label="Your email" required />
                <input type="text" placeholder="Your company" aria-label="Your company" />
                <input type="submit" value="Subscribe" />
              </>
            )}
          </form>
        </div>
        <p className="ln-foot">{FOOTNOTE}</p>
      </section>

      {/* ---------- clone of the intro: the page loops back to the top from here (desktop) ---------- */}
      <section className="ln-outro" aria-hidden>
        <div className="ln-outro__bg">
          <div className="ln-bg__img" style={{ backgroundImage: `url(${HEROES[0]})` }} />
          <div className="ln-outro__shadow" />
        </div>
        <div className="ln-outro__frame"><Card /></div>
      </section>
    </div>
  );
}

function Clients() {
  return (
    <div className="ln-cbg" aria-hidden>
      <div className="ln-cbg__in">
        <img src={U(CLIENTS_BG, 1920, 1280, 74)} alt="" />
        <div className="ln-cbg__head">
          <h3 className="ln-cbg__h"><Marked>Clients</Marked></h3>
          <ul className="ln-cats ln-h" data-active-category="0">{CATEGORIES.map((c, i) => <li key={c} data-category={i + 1}><span>{c}</span></li>)}</ul>
          <p className="ln-cbg__sample ln-t">sample roster</p>
        </div>
      </div>
    </div>
  );
}
