"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { stickRing } from "@/lib/patterns/stick-ring";
import { callBar } from "@/lib/patterns/call-bar";
import { glideTabs } from "@/lib/patterns/glide-tabs";
import {
  U, BRAND, IMG, CONTACT, MENU, INTRO, DEPTH, SESSIONS, TRAINING, NOTES, NOTES_TITLE, PRICES, OFFER, PRICE_NOTE, HOURS,
  COMMUNITY, NEXT, BAR, FOOTNOTE, type Row,
} from "./content";
import { StudioMap } from "./StudioMap";

gsap.registerPlugin(ScrollTrigger);

const none = (e: { preventDefault: () => void }) => e.preventDefault();

/* "Pilates" with the tittle of the i replaced by a red dot */
const RedI = ({ word }: { word: string }) => {
  const i = word.indexOf("i");
  if (i < 0) return <>{word}</>;
  return (
    <>
      {word.slice(0, i)}
      <span className="mp-ri">ı<i aria-hidden /></span>
      {word.slice(i + 1)}
    </>
  );
};

/* title lines, each in its own mask, the red full stop after the last line */
function Title({ lines, as = "h2", className = "" }: { lines: string[]; as?: "h2" | "h3"; className?: string }) {
  const Tag = as;
  return (
    <Tag className={`mp-title ${className}`} aria-label={lines.join(" ").trim()}>
      {lines.map((l, i) => (
        <span className="mp-over" key={i} aria-hidden>
          <span className="mp-in">
            {l}
            {i === lines.length - 1 && <span className="mp-dot" />}
          </span>
        </span>
      ))}
    </Tag>
  );
}

const Circle = ({ className = "" }: { className?: string }) => (
  <div className={`mp-circle ${className}`} aria-hidden>
    <svg viewBox="0 0 71 71"><circle cx="35.5" cy="35.5" r="35" pathLength={1} /></svg>
  </div>
);

const RedDots = ({ className = "" }: { className?: string }) => (
  <svg className={`mp-reddots ${className}`} viewBox="0 0 96 84" aria-hidden>
    {Array.from({ length: 20 }, (_, k) => <circle key={k} cx={3 + (k % 4) * 30} cy={3 + Math.floor(k / 4) * 19.5} r="1.3" />)}
  </svg>
);

/* photo frame: slides in from its side while a cream wedge opens off it (desktop), inner layer drifts on scroll */
const Photo = ({ id, alt, w, h, from, className = "" }: { id: string; alt: string; w: number; h: number; from: "left" | "right"; className?: string }) => (
  <div className={`mp-frame ${className}`}>
    <div className={`mp-slide from-${from}`}>
      <div className="mp-img"><img src={U(id, w, h)} alt={alt} loading={className.includes("is-hero") ? "eager" : "lazy"} /></div>
      {className.includes("is-hero") && <svg className="mp-cable" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><line x1="50" y1="-2" x2="101" y2="74" /></svg>}
      <svg className="mp-wedge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden><path fillRule="evenodd" /></svg>
    </div>
  </div>
);

function Body({ body }: { body: Row["body"] }) {
  return (
    <>
      {body.map((b, i) => (
        <Fragment key={i}>
          {b.h && <h4>{b.h}</h4>}
          {b.p && <p>{b.p}</p>}
          {b.em && <p>{b.em[0]}<i>{b.em[1]}</i>{b.em[2]}</p>}
          {b.li && <ul>{b.li.map(([k, v]) => <li key={k}><b>{k}</b>{v}</li>)}</ul>}
          {b.links && (
            <p className="mp-links">
              {b.links.map((l, j) => (
                <Fragment key={l}>{j > 0 && <span className="mp-bar"> | </span>}<a href="#" onClick={none}>{l}</a></Fragment>
              ))}
            </p>
          )}
        </Fragment>
      ))}
    </>
  );
}

function RowSection({ row, extra }: { row: Row; extra?: ReactNode }) {
  return (
    <section className={`mp-row mp-anim mp-img-${row.side}`} id={`mp-${row.id}`}>
      {row.num && (
        <div className="mp-num" aria-hidden>
          <span className="mp-num-l">{row.num.label}</span>
          <span className="mp-num-v">{row.num.n}</span>
        </div>
      )}
      <div className="mp-side">
        <div className="mp-dots" aria-hidden />
        <Circle />
        {row.num && <RedDots />}
        <Photo id={row.img} alt={row.alt} w={1100} h={1100} from={row.side === "left" ? "left" : "right"} />
        <div className="mp-tpar"><Title lines={row.title} /></div>
      </div>
      <div className="mp-copy">
        <div className="mp-desc"><Body body={row.body} /></div>
        {extra}
      </div>
    </section>
  );
}

/* wedge cover: outer rectangle minus the visible quad; the quad opens from a low triangle to the full frame */
function wedgePath(p: number) {
  const ax = 31, ay = 47; // apex of the starting triangle (percent)
  const L = (a: number, b: number) => a + (b - a) * p;
  const tl = [L(ax, 0), L(ay, 0)], tr = [L(ax, 100), L(ay, 0)];
  const f = (n: number) => n.toFixed(2);
  return `M-1,-1H101V101H-1Z M${f(tl[0])},${f(tl[1])} L${f(tr[0])},${f(tr[1])} L101,101 L-1,101 Z`;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const menuRef = useRef(false);
  const menuTl = useRef<gsap.core.Timeline | null>(null);
  const barRef = useRef<{ update: () => void } | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [note, setNote] = useState(0);
  const [open, setOpen] = useState(-1);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const wide = matchMedia("(min-width: 1025px)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    if (RM) R.classList.add("is-rm");

    /* ---------- smooth scroll: Lenis on the GSAP ticker ---------- */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis();
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); lenis!.destroy(); lenisRef.current = null; });
    }

    /* ---------- wordmark: big beside the hero photo at the top, shrinks to the corner (scale .3, 2s circ.out, .5s delay) ---------- */
    const logo = R.querySelector<HTMLElement>(".mp-logo")!;
    const heroFrame = R.querySelector<HTMLElement>(".mp-hero .mp-frame")!;
    const place = () => {
      if (!matchMedia("(min-width: 992px)").matches) { R.style.removeProperty("--lx"); R.style.removeProperty("--ly"); return; }
      const lw = logo.offsetWidth, lh = logo.offsetHeight;
      const fr = heroFrame.getBoundingClientRect();
      const top = fr.top + scrollY;
      R.style.setProperty("--lx", `${Math.round(fr.left + innerWidth * 0.04 - lw - logo.offsetLeft)}px`);
      R.style.setProperty("--ly", `${Math.round(top + fr.height / 2 - lh / 2 + 20 - logo.offsetTop)}px`);
    };
    const onTop = () => R.classList.toggle("is-top", scrollY < 40 && !menuRef.current);
    place(); onTop();
    addEventListener("resize", place);
    addEventListener("scroll", onTop, { passive: true });
    document.fonts?.ready.then(() => { if (alive) place(); });
    kills.push(() => { removeEventListener("resize", place); removeEventListener("scroll", onTop); });

    /* ---------- "SCROLL" label: fades in after the intro, letters pulse; fades out (.6s) once the page moves ---------- */
    const scrollEl = R.querySelector<HTMLElement>(".mp-scroll")!;
    const letters = scrollEl.querySelectorAll("span");
    let pulse: gsap.core.Timeline | null = null;
    const onScrollLabel = () => scrollEl.classList.toggle("is-gone", scrollY > 10);
    addEventListener("scroll", onScrollLabel, { passive: true });
    kills.push(() => removeEventListener("scroll", onScrollLabel));

    /* ---------- wedge + slide reveal for a section ---------- */
    const wedge = (sec: Element) => {
      sec.querySelectorAll<SVGPathElement>(".mp-wedge path").forEach((path) => {
        if (RM || !wide) { path.setAttribute("d", wedgePath(1)); return; }
        const o = { p: 0 };
        path.setAttribute("d", wedgePath(0));
        gsap.to(o, { p: 1, duration: 2.5, ease: "circ.out", onUpdate: () => path.setAttribute("d", wedgePath(o.p)) });
      });
    };
    const draw = (sec: Element) => {
      sec.querySelectorAll<SVGSVGElement>(".mp-circle svg").forEach((svg) => {
        const c = svg.querySelector("circle")!;
        if (RM) { gsap.set(c, { strokeDashoffset: 0 }); return; }
        gsap.fromTo(c, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.5, ease: "power1.out" });
        gsap.fromTo(svg, { rotation: 0 }, { rotation: 360, duration: 1.5, ease: "power1.out", transformOrigin: "50% 50%" });
      });
    };
    R.querySelectorAll(".mp-wedge path").forEach((p) => p.setAttribute("d", wedgePath(RM || !wide ? 1 : 0)));

    /* ---------- hero intro: photo slides in from the right, wordmark lines rise 250ms later ---------- */
    const hero = R.querySelector<HTMLElement>(".mp-hero")!;
    const startHero = () => {
      if (!alive) return;
      hero.classList.add("is-in");
      setTimeout(() => alive && logo.classList.add("is-in"), 250);
      wedge(hero);
      if (!RM) {
        gsap.fromTo(scrollEl.firstElementChild, { opacity: 0, scaleY: 1.6 }, { opacity: 1, scaleY: 1, duration: 1.5, delay: 2.5 });
        pulse = gsap.timeline({ repeat: -1, repeatDelay: 2, delay: 4 });
        pulse.fromTo(letters, { opacity: 0.3 }, { opacity: 1, duration: 0.2, stagger: 0.1 }).to(letters, { opacity: 0.3, duration: 0.2, stagger: 0.1 }, "+=0.5");
      } else gsap.set(scrollEl.firstElementChild, { opacity: 1 });
    };
    const heroImg = hero.querySelector("img")!;
    if (heroImg.complete) requestAnimationFrame(startHero);
    else {
      heroImg.addEventListener("load", startHero, { once: true });
      const t = setTimeout(startHero, 2000);
      kills.push(() => clearTimeout(t));
    }

    /* ---------- section reveals at 70% of the viewport (phones show sections at once, like the reference) ---------- */
    R.querySelectorAll<HTMLElement>(".mp-anim").forEach((sec) => {
      if (RM || !desk) { sec.classList.add("is-in"); wedge(sec); }
      ScrollTrigger.create({
        trigger: sec, start: "top 70%", once: true,
        onEnter: () => { if (desk && !RM) { sec.classList.add("is-in"); wedge(sec); } draw(sec); },
      });
    });
    /* rows of the text sections rise in turn (1.5s, .35s apart) */
    R.querySelectorAll<HTMLElement>(".mp-inner").forEach((sec) => {
      const rows = sec.querySelectorAll(".mp-rise");
      if (RM) return;
      gsap.set(rows, { opacity: 0, y: 40 });
      ScrollTrigger.create({ trigger: sec, start: "top 70%", once: true, onEnter: () => gsap.to(rows, { opacity: 1, y: 0, duration: 1.5, stagger: 0.35, ease: "power1.out" }) });
    });
    /* closing link section: small line drops in, NEXT unsquashes from the right */
    const nxt = R.querySelector<HTMLElement>(".mp-next")!;
    if (!RM) {
      const pre = nxt.querySelector(".mp-next-pre"), go = nxt.querySelector(".mp-next-go");
      gsap.set(pre, { opacity: 0, y: -60 }); gsap.set(go, { opacity: 0, scaleX: 1.3, transformOrigin: "right center" });
      ScrollTrigger.create({ trigger: nxt, start: "top 70%", once: true, onEnter: () => {
        gsap.timeline().to(pre, { opacity: 0.4, y: 0, duration: 0.8 }).to(go, { opacity: 1, scaleX: 1, duration: 0.8 });
      } });
    }

    /* ---------- parallax (desktop): photos drift inside a 40px overflow, titles and copy float at their own pace ---------- */
    if (desk && !RM) {
      R.querySelectorAll<HTMLElement>(".mp-row:not(.mp-hero)").forEach((row) => {
        const st = { trigger: row, start: "top bottom", end: "bottom top", scrub: true };
        gsap.fromTo(row.querySelector(".mp-img"), { y: -40 }, { y: 40, ease: "none", scrollTrigger: st });
        gsap.fromTo(row.querySelector(".mp-tpar"), { y: 150 }, { y: -60, ease: "none", scrollTrigger: { ...st } });
        gsap.fromTo(row.querySelector(".mp-copy"), { y: 90 }, { y: -30, ease: "none", scrollTrigger: { ...st } });
      });
      gsap.fromTo(hero.querySelector(".mp-img"), { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
    }

    /* ---------- price / opening-time tabs ---------- */
    const prices = R.querySelector<HTMLElement>(".mp-prices")!;
    const track = R.querySelector<HTMLElement>(".mp-tabs-track")!;
    const tabs = glideTabs({
      track, cells: Array.from(track.children) as HTMLElement[], panels: R.querySelector<HTMLElement>(".mp-panels")!,
      duration: 1.8, ease: "expo.out", reduced: RM, onChange: (k) => { prices.dataset.tab = k; },
    });
    kills.push(tabs.kill);

    /* ---------- cursor: red dot + ring that docks on links (fine pointers, >= 992px) ---------- */
    if (desk) kills.push(stickRing({ color: "rgba(220,64,51,.7)", dot: "#dc3545", size: 30, max: 80, parent: R }));

    /* ---------- phones: sticky call / book bar after 60% of a viewport ---------- */
    const bar = callBar({ el: R.querySelector<HTMLElement>(".mp-callbar")!, threshold: 0.6, hidden: () => menuRef.current, pad: R });
    barRef.current = bar;
    kills.push(bar.kill);

    /* ---------- menu: two sheets swing up around the bottom-left corner (1s), links rise (.6s), blocks follow ---------- */
    const mtl = gsap.timeline({ paused: true });
    mtl.fromTo(".mp-menu-inner", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.15)
      .fromTo(".mp-menu-list a", { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "power1.out" }, 0.15)
      .fromTo(".mp-addr", { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.1 }, 0.15)
      .fromTo(".mp-menu-foot", { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 });
    menuTl.current = mtl;
    kills.push(() => { mtl.kill(); menuTl.current = null; });

    const refresh = () => ScrollTrigger.refresh();
    const t2 = setTimeout(refresh, 600);
    kills.push(() => clearTimeout(t2));

    return () => {
      alive = false;
      pulse?.kill();
      kills.forEach((k) => k());
      ScrollTrigger.getAll().forEach((s) => s.kill());
      gsap.killTweensOf("*");
    };
  }, []);

  /* menu open / close */
  useEffect(() => {
    menuRef.current = menu;
    const R = root.current!;
    R.classList.toggle("is-menu", menu);
    R.classList.toggle("is-top", scrollY < 40 && !menu);
    barRef.current?.update();
    const tl = menuTl.current;
    if (tl) { if (menu) tl.timeScale(1).play(); else tl.timeScale(1.4).reverse(); }
    if (menu) lenisRef.current?.stop(); else lenisRef.current?.start();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [menu]);

  const nNotes = NOTES.length;
  const tabSets = [0, 1, 2];

  return (
    <div className="marsh" ref={root}>
      {/* ---------- fixed chrome ---------- */}
      <a href="#" className="mp-logo" aria-label={`${BRAND.first} ${BRAND.second}, home`} data-stick onClick={none}>
        <span className="mp-lmask"><span className="mp-lin mp-l1">{BRAND.first}</span></span>
        <span className="mp-lmask"><span className="mp-lin mp-l2"><RedI word={BRAND.second} /></span></span>
      </a>
      <button type="button" className="mp-menubtn" data-stick aria-expanded={menu} aria-controls="mp-menu" onClick={() => setMenu((m) => !m)}>
        <span>{menu ? "close." : "menu."}</span>
        <svg viewBox="0 0 72 72" aria-hidden><circle cx="36" cy="36" r="35" /></svg>
      </button>
      <div className="mp-scroll" aria-hidden><div className="mp-scroll-in">{"SCROLL".split("").map((c, i) => <span key={i}>{c}</span>)}</div></div>

      <div className="mp-menu" id="mp-menu" aria-hidden={!menu}>
        <div className="mp-menu-inner">
          <div className="mp-menu-cols">
            <div className="mp-menu-left">
              <div className="mp-addr">
                <h5>Book a Session</h5>
                <p><a href={`tel:${CONTACT.tel}`} data-stick>{CONTACT.phone}</a><br /><a href={`mailto:${CONTACT.email}`} data-stick>{CONTACT.email}</a></p>
              </div>
              <div className="mp-addr">
                <h5>Address</h5>
                <p>{CONTACT.address.map((l, i) => <Fragment key={l}>{i > 0 && <br />}{l}</Fragment>)}</p>
              </div>
              <div className="mp-addr"><a href="#" className="mp-insta" data-stick onClick={none}>Instagram</a></div>
            </div>
            <ul className="mp-menu-list">
              {MENU.map((m, i) => (
                <li key={m} className={i === 0 ? "is-current" : ""}>
                  <a href="#" data-stick onClick={(e) => { e.preventDefault(); setMenu(false); }} tabIndex={menu ? 0 : -1}>{m}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mp-menu-foot">
            <span>2026 · Ilse Marsh Pilates is a fictional studio</span>
            <span>Design replica for the Motion Library</span>
          </div>
        </div>
      </div>

      <main className="mp-main">
        {/* ---------- hero ---------- */}
        <section className="mp-hero mp-row" aria-label={`${BRAND.first} ${BRAND.second}`}>
          <h1 className="mp-sr">{BRAND.first} {BRAND.second}, private Pilates in Larchgate, Edinburgh</h1>
          <div className="mp-side">
            <div className="mp-dots" aria-hidden />
            <Photo id={IMG.hero} alt="A Pilates client in a black top, arms folded overhead, in a pale studio" w={1400} h={934} from="right" className="is-hero" />
          </div>
        </section>

        {/* ---------- intro ---------- */}
        <section className="mp-inner mp-sm mp-intro">
          <h2 className="mp-quote">{INTRO.title}</h2>
          <div className="mp-rise mp-narrow">
            <p>{INTRO.lead}</p>
            <p className="mp-links"><a href="#" onClick={none}>{INTRO.links[0]}</a><span className="mp-bar">&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;</span><a href="#" onClick={none}>{INTRO.links[1]}</a></p>
            <p>{INTRO.after}</p>
          </div>
        </section>

        <RowSection row={DEPTH} />

        {/* ---------- studio notes (sample cards, not reviews) ---------- */}
        <section className="mp-inner mp-sm mp-notes">
          <h2 className="mp-quote">{NOTES_TITLE}</h2>
          <div className="mp-rise">
            <div className="mp-slider" aria-roledescription="carousel" aria-label="Studio notes, samples">
              <div className="mp-slides" style={{ transform: `translateX(${-note * 100}%)` }}>
                {NOTES.map((n, i) => (
                  <article className={`mp-card ${open === i ? "is-open" : ""}`} key={n.name} aria-hidden={i !== note}>
                    <div className="mp-card-in">
                      <div className="mp-card-dots" aria-hidden />
                      <span className="mp-card-ring" aria-hidden />
                      <div className="mp-card-photo"><img src={U(n.img, 760, 680)} alt="" loading="lazy" /></div>
                      <div className="mp-card-text">
                        <span className="mp-card-kick">Studio note · sample</span>
                        <h3 className="mp-card-name">{n.name}<span className="mp-dot" /></h3>
                        <span className="mp-card-sub">{n.topic}</span>
                        <span className="mp-card-logo">{BRAND.first}<br /><RedI word={BRAND.second} /></span>
                      </div>
                      <button type="button" className="mp-card-play" data-stick tabIndex={i === note ? 0 : -1}
                        aria-expanded={open === i} aria-label={open === i ? "Close note" : `Read ${n.name}'s note`}
                        onClick={() => setOpen((o) => (o === i ? -1 : i))}>
                        <svg viewBox="0 0 24 24" aria-hidden>{open === i ? <path d="M7 7l10 10M17 7L7 17" /> : <path d="M8 5.5v13l11-6.5z" />}</svg>
                      </button>
                      <blockquote className="mp-card-note"><p>{n.note}</p><cite>{n.name}, teacher (sample note)</cite></blockquote>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mp-arrows">
                <button type="button" aria-label="Previous note" data-stick onClick={() => { setOpen(-1); setNote((v) => (v - 1 + nNotes) % nNotes); }}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M15 3l-9 9 9 9" /></svg>
                </button>
                <button type="button" aria-label="Next note" data-stick onClick={() => { setOpen(-1); setNote((v) => (v + 1) % nNotes); }}>
                  <svg viewBox="0 0 24 24" aria-hidden><path d="M9 3l9 9-9 9" /></svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        <RowSection row={SESSIONS} />

        {/* ---------- prices / opening times ---------- */}
        <section className="mp-prices" data-tab="prices">
          <span className="mp-pbg" aria-hidden>
            <img src={U(IMG.prices, 520, 1000)} alt="" className="is-prices" loading="lazy" />
            <img src={U(IMG.times, 520, 1000)} alt="" className="is-times" loading="lazy" />
          </span>
          <div className="mp-tabs" role="tablist" aria-label="Prices and opening times">
            <div className="mp-tabs-track">
              {tabSets.map((s) => (
                <Fragment key={s}>
                  <button type="button" role="tab" data-tab="prices" data-stick="left" aria-hidden={s > 0}><h2 className="mp-th">Our prices<span className="mp-dot" /></h2></button>
                  <button type="button" role="tab" data-tab="times" data-stick="left" aria-hidden={s > 0}><h2 className="mp-th">Opening times<span className="mp-dot" /></h2></button>
                </Fragment>
              ))}
            </div>
          </div>
          <div className="mp-pwrap">
            <div className="mp-panels">
              <div data-panel="prices" role="tabpanel">
                {PRICES.map((b, i) => (
                  <div className="mp-pblock" key={i}>
                    {b.pre && <span className="mp-pre">{b.pre}<span className="mp-red">.</span></span>}
                    {b.h && <h5>{b.h}</h5>}
                    {b.rows.map(([k, v]) => <div className="mp-trow" key={k}><span className="mp-tk">{k}</span><span className="mp-tv">{v}</span></div>)}
                  </div>
                ))}
                <a href="#" className="mp-offer" onClick={none} data-stick>
                  <span className="mp-offer-top">{OFFER.top}</span>
                  <span className="mp-pre">{OFFER.small}<span className="mp-red">.</span></span>
                  <span className="mp-offer-cta">{OFFER.cta}</span>
                </a>
                <p className="mp-pnote">{PRICE_NOTE}</p>
              </div>
              <div data-panel="times" role="tabpanel">
                {HOURS.map(([k, v]) => <div className="mp-trow" key={k}><span className="mp-tk">{k}</span><span className="mp-tv">{v}</span></div>)}
              </div>
            </div>
            <div className="mp-btns">
              <a href="#" className="mp-btn" data-stick onClick={none}>Existing Clients Book Here</a>
              <a href="#" className="mp-btn" data-stick onClick={none}>Book Your First Session</a>
            </div>
          </div>
        </section>

        <RowSection row={TRAINING} />

        {/* ---------- community, hours, map ---------- */}
        <section className="mp-inner mp-community mp-anim">
          <div className="mp-rise mp-ctitle"><Title lines={[COMMUNITY.title]} as="h3" className="mp-page-title" /></div>
          <div className="mp-rise mp-ccopy">
            <p>{COMMUNITY.p[0]}<b>{COMMUNITY.p[1]}</b>{COMMUNITY.p[2]}</p>
            <p className="mp-links">{COMMUNITY.links.map((l, j) => <Fragment key={l}>{j > 0 && <span className="mp-bar">&nbsp;| </span>}<a href="#" onClick={none}>{l}</a></Fragment>)}</p>
            <h4>Opening Times</h4>
            <p>{COMMUNITY.hours.map(([k, v], i) => <Fragment key={k}>{i > 0 && <br />}<b>{k}</b>{v}</Fragment>)}</p>
            <h4>Find Us</h4>
            <p>{CONTACT.oneLine}</p>
            <StudioMap />
          </div>
        </section>

        {/* ---------- next page ---------- */}
        <section className="mp-next mp-anim">
          <a href="#" className="mp-next-link" aria-label={`${NEXT.pre} ${NEXT.lines.join(" ")}`} onClick={none} />
          <Circle className="is-big" />
          <div className="mp-next-in">
            <span className="mp-next-pre">{NEXT.pre}</span>
            <h2 className="mp-next-title">
              {NEXT.lines.map((l) => <span className="mp-over" key={l}><span className="mp-in">{l}</span></span>)}
            </h2>
            <span className="mp-next-go">{NEXT.cta}<span className="mp-dot" /></span>
          </div>
        </section>
        <p className="mp-foot">{FOOTNOTE}</p>
      </main>

      {/* ---------- phones: sticky call / book bar ---------- */}
      <div className="mp-callbar">
        <p>{BAR.offer}<span className="mp-red">.</span></p>
        <div><a href={`tel:${CONTACT.tel}`}>{BAR.call}</a><a href="#" onClick={none}>{BAR.book}</a></div>
      </div>
    </div>
  );
}
