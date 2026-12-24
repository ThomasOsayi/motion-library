"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { maskSlotHero } from "@/lib/patterns/mask-slot-hero";
import { stickyScaleStack } from "@/lib/patterns/sticky-scale-stack";
import {
  NAV_L, NAV_R, MENU_PRIMARY, MENU_SECONDARY, MENU_CARDS, HERO, INTRO, STACK, SYSTEMS, PUSH, STATEMENT, EDITORIAL, JOURNAL, NEWS, FOOT,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

/* original mark: a low sun sitting on the horizon */
function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" aria-hidden="true">
      <path d="M8 18a12 12 0 0 1 24 0Z" fill="currentColor" />
      <rect x="0" y="20.5" width="40" height="2" rx="1" fill="currentColor" />
    </svg>
  );
}
function Arrow({ dir = 1 }: { dir?: 1 | -1 }) {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" style={{ transform: dir < 0 ? "scaleX(-1)" : undefined }}>
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}
function Plus() {
  return <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.3" /></svg>;
}

/* split text: words clip, chars rise from 100% with a 10ms stagger */
function Split({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  let ci = 0;
  return (
    <div className={`dw-split ${className ?? ""}`} data-anim-text aria-label={text} style={{ ["--extra-delay" as string]: `${delay}s` }}>
      {text.split(" ").map((w, wi) => (
        <span key={wi}>
          <span className="dw-w" aria-hidden="true">
            {[...w].map((c, k) => <span key={k} className="dw-c" style={{ ["--char-index" as string]: ci++ }}>{c}</span>)}
          </span>
          {wi < text.split(" ").length - 1 ? " " : null}
        </span>
      ))}
    </div>
  );
}

function Button({ label, variant = "grey", large, href = "#top", icon }: { label: string; variant?: string; large?: boolean; href?: string; icon?: boolean }) {
  return (
    <a className={`dw-btn -${variant}${large ? " -large" : ""}`} href={href}>
      <span className="dw-btn-in">
        <span className="dw-btn-label" data-label={label}><span>{label}</span></span>
        {icon ? <Arrow /> : null}
      </span>
    </a>
  );
}

function Carousel({ children, perView, label }: { children: React.ReactNode[]; perView: 2 | 3; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  useEffect(() => {
    const t = track.current!;
    const calc = () => {
      const item = t.firstElementChild as HTMLElement | null;
      if (!item) return;
      const step = item.offsetWidth + 8;
      const visible = Math.max(1, Math.round((t.clientWidth - 2 * parseFloat(getComputedStyle(t).paddingLeft)) / step));
      const total = Math.max(1, t.children.length - visible + 1);
      setPages(total);
      setPage(Math.min(total - 1, Math.round(t.scrollLeft / step)));
    };
    calc();
    t.addEventListener("scroll", calc, { passive: true });
    addEventListener("resize", calc);
    // drag to scroll on fine pointers
    let down = false, sx = 0, sl = 0, moved = false;
    const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; t.classList.add("is-drag"); };
    const pm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; t.scrollLeft = sl - dx; };
    const pu = () => { if (!down) return; down = false; t.classList.remove("is-drag"); const item = t.firstElementChild as HTMLElement; const step = item.offsetWidth + 8; t.scrollTo({ left: Math.round(t.scrollLeft / step) * step, behavior: "smooth" }); };
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    t.addEventListener("pointerdown", pd); addEventListener("pointermove", pm); addEventListener("pointerup", pu); t.addEventListener("click", click, true);
    return () => {
      t.removeEventListener("scroll", calc); removeEventListener("resize", calc);
      t.removeEventListener("pointerdown", pd); removeEventListener("pointermove", pm); removeEventListener("pointerup", pu); t.removeEventListener("click", click, true);
    };
  }, []);
  const go = (i: number) => {
    const t = track.current!; const item = t.firstElementChild as HTMLElement; const step = item.offsetWidth + 8;
    t.scrollTo({ left: Math.max(0, Math.min(pages - 1, i)) * step, behavior: "smooth" });
  };
  return (
    <div className={`dw-carousel -v${perView}`} aria-label={label}>
      <div className="dw-car-track" ref={track}>
        {children.map((c, i) => <div className="dw-car-item" key={i} data-anim-slide style={{ ["--index" as string]: i }}>{c}</div>)}
      </div>
      <div className="dw-car-controls dw-container">
        <nav className="dw-car-nav">
          <button className="dw-btn -grey -icon" aria-label="Previous" onClick={() => go(page - 1)}><span className="dw-btn-in"><Arrow dir={-1} /></span></button>
          <button className="dw-btn -grey -icon" aria-label="Next" onClick={() => go(page + 1)}><span className="dw-btn-in"><Arrow /></span></button>
        </nav>
        <ul className="dw-car-dots">
          {Array.from({ length: pages }).map((_, i) => (
            <li key={i}><button aria-label={`Page ${i + 1}`} className={i === page ? "is-active" : ""} onClick={() => go(i)} /></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover: hover)").matches;
    const kills: (() => void)[] = [];
    const html = document.documentElement;

    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      kills.push(() => lenis?.destroy());
    }
    (el as HTMLElement & { __lenis?: Lenis | null }).__lenis = lenis;

    // loader: black sheet with a round window that turns in and then opens over the whole page
    const loader = el.querySelector<HTMLElement>(".dw-loader")!;
    const hole = loader.querySelector<SVGCircleElement>("circle")!;
    const setReady = () => el.classList.add("is-ready");
    const skip = reduced || new URLSearchParams(location.search).get("intro") === "0";
    if (skip) { loader.remove(); setReady(); }
    else {
      lenis?.stop();
      const W = innerWidth, H = innerHeight;
      hole.setAttribute("cx", String(W / 2)); hole.setAttribute("cy", String(H / 2));
      const s = { r: 6, rot: -45 };
      const full = Math.hypot(W, H) / 2 + 20;
      const draw = () => { hole.setAttribute("r", String(s.r)); };
      const tl = gsap.timeline({ onComplete: () => { loader.remove(); lenis?.start(); } });
      tl.to(s, { r: 25, rot: 0, duration: 0.6, ease: "power2.out", onUpdate: draw, delay: 0.25 });
      tl.to(s, { r: full, duration: 1.2, ease: "expo.inOut", onUpdate: draw });
      tl.to(loader.querySelector(".dw-loader-veil"), { opacity: 0, duration: 1.2, ease: "expo.inOut" }, "<");
      tl.add(setReady, ">-1");
      kills.push(() => tl.kill());
    }

    // header: full-width transparent bar that clips into a centred frosted pill over the first screen of scroll
    const header = el.querySelector<HTMLElement>(".dw-header")!;
    const onHead = () => {
      const p = Math.min(1, Math.max(0, scrollY / (innerHeight * 0.5)));
      const compact = innerWidth <= 1440 ? 1000 : innerWidth < 1600 ? 1100 : 1300;
      const clipX = innerWidth >= 1000 ? Math.max(0, (header.clientWidth - compact) / 2) * p : 0;
      header.style.setProperty("--clip-x", `${clipX}px`);
      header.style.setProperty("--hp", p.toFixed(3));
      header.classList.toggle("is-solid", p > 0.5 || el.classList.contains("menu-open"));
    };
    onHead();
    addEventListener("scroll", onHead, { passive: true });
    addEventListener("resize", onHead);
    kills.push(() => { removeEventListener("scroll", onHead); removeEventListener("resize", onHead); });

    // hero: title halves start as one sentence, then drift to the edges once ready
    const heroEl = el.querySelector<HTMLElement>(".dw-hero")!;
    const lineB = heroEl.querySelector<HTMLElement>(".dw-hero-line.-b")!;
    const dummyB = heroEl.querySelector<HTMLElement>(".dw-hero-dummy .-b")!;
    const setOffset = () => heroEl.style.setProperty("--offset", `${dummyB.offsetLeft - lineB.offsetLeft}px`);
    setOffset(); addEventListener("resize", setOffset);
    kills.push(() => removeEventListener("resize", setOffset));
    if (fine && !reduced) {
      kills.push(maskSlotHero({
        root: heroEl,
        mask: heroEl.querySelector<HTMLElement>("[data-mask]")!,
        inner: heroEl.querySelector<HTMLElement>("[data-inner]")!,
        slot: heroEl.querySelector<HTMLElement>("[data-slot]")!,
        images: Array.from(heroEl.querySelectorAll<HTMLElement>("[data-image]")),
        radius: 12,
      }));
    }

    // in-view classes for split text and slide-ins
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-inview"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -10% 0px" });
    el.querySelectorAll("[data-anim-text], [data-anim-slide], [data-anim-fade]").forEach((n) => io.observe(n));
    kills.push(() => io.disconnect());

    // stacking cards under the giant title (desktop): the heading's bottom padding (and the list's negative top
    // margin) makes the first card start over the lower part of the sticky name, as in the reference
    const head = el.querySelector<HTMLElement>(".dw-stack-head")!;
    const stack = el.querySelector<HTMLElement>(".dw-stack")!;
    const title = head.querySelector<HTMLElement>(".dw-stack-title span")!;
    const fitTitle = () => {
      const avail = head.clientWidth - 16;
      let fs = 100;
      for (let k = 0; k < 3; k++) {
        title.style.fontSize = `${fs}px`;
        const w = title.getBoundingClientRect().width;
        if (!w) break;
        fs = (fs * avail) / w;
      }
      title.style.fontSize = `${fs}px`;
    };
    const setPad = () => {
      fitTitle();
      if (innerWidth < 1000) { stack.style.removeProperty("--pad-off"); return; }
      stack.style.setProperty("--pad-off", "0px");
      const card = el.querySelector<HTMLElement>(".dw-card")!;
      const t = card.getBoundingClientRect().height;
      const mb = parseFloat(getComputedStyle(head).marginBottom);
      const o = head.getBoundingClientRect().height - innerWidth * 0.12;
      stack.style.setProperty("--pad-off", `${Math.max(0, t - mb - o)}px`);
    };
    setPad(); addEventListener("resize", setPad);
    document.fonts?.ready.then(() => { setPad(); ScrollTrigger.refresh(); });
    const onLoad = () => { setPad(); ScrollTrigger.refresh(); }; addEventListener("load", onLoad); kills.push(() => removeEventListener("load", onLoad));
    kills.push(() => removeEventListener("resize", setPad));
    if (innerWidth >= 1000 && !reduced) {
      const cards = Array.from(el.querySelectorAll<HTMLElement>(".dw-card"));
      kills.push(stickyScaleStack(cards.slice(0, -1), {
        blocks: Array.from(el.querySelectorAll<HTMLElement>(".dw-stack-block")).map((b, i) => ({ el: b, start: i ? "top 50%" : "top 50%", end: i ? "bottom 50%" : "bottom 40%" })),
      }));
    }

    // soft parallax on framed photos (data-speed, relative to the viewport centre)
    const par = Array.from(el.querySelectorAll<HTMLElement>("[data-speed]"));
    const onPar = () => {
      if (reduced) return;
      const vh = innerHeight;
      par.forEach((p) => {
        const r = (p.parentElement as HTMLElement).getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const d = r.top + r.height / 2 - vh / 2;
        p.style.transform = `translate3d(0, ${d * Number(p.dataset.speed)}px, 0) scale(1.12)`;
      });
    };
    onPar(); addEventListener("scroll", onPar, { passive: true });
    kills.push(() => removeEventListener("scroll", onPar));

    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { kills.forEach((k) => k()); html.classList.remove("dw-menu-lock"); };
  }, []);

  useEffect(() => {
    const el = root.current!;
    const lenis = (el as HTMLElement & { __lenis?: Lenis | null }).__lenis;
    el.classList.toggle("menu-open", menu);
    el.querySelector(".dw-header")?.classList.toggle("is-solid", menu || scrollY > innerHeight * 0.25);
    if (menu) lenis?.stop(); else lenis?.start();
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [menu]);

  return (
    <div className="driftway" ref={root} id="top">
      <div className="dw-loader" aria-hidden="true">
        <svg width="100%" height="100%">
          <defs>
            <mask id="dw-hole">
              <rect width="100%" height="100%" fill="#fff" />
              <circle cx="50%" cy="50%" r="6" fill="#000" />
            </mask>
          </defs>
          <rect className="dw-loader-veil" width="100%" height="100%" fill="#000" mask="url(#dw-hole)" />
        </svg>
      </div>

      <div className="dw-scrim" onClick={() => setMenu(false)} />
      <header className="dw-header">
        <div className="dw-header-in">
          <div className="dw-bar">
            <div className="dw-bar-l">
              <button className={`dw-burger ${menu ? "is-open" : ""}`} aria-expanded={menu} aria-label="Open or close menu" onClick={() => setMenu((m) => !m)}>
                <span className="-open"><i /><i /></span>
                <span className="-close"><i /><i /></span>
              </button>
              <ul className="dw-nav">{NAV_L.map((n, i) => <li key={n} className={i ? "dw-hide-sm" : ""}><a href="#top"><span className="dw-ul">{n}</span></a></li>)}</ul>
            </div>
            <a className="dw-logo" href="#top" aria-label="Driftway home">
              <span className="dw-logo-word">Driftway</span>
              <Mark className="dw-logo-mark" />
            </a>
            <div className="dw-bar-r">
              <ul className="dw-nav">{NAV_R.map((n, i) => <li key={n} className={i ? "" : "dw-hide-sm"}><a href="#enquire"><span className="dw-ul">{n}</span></a></li>)}</ul>
            </div>
          </div>
          <div className="dw-menu" aria-hidden={!menu}>
            <div className="dw-menu-navs">
              <ul className="dw-menu-primary">{MENU_PRIMARY.map((n, i) => <li key={n} style={{ ["--i" as string]: i }}><a href="#top" onClick={() => setMenu(false)}><span className="dw-ul">{n}</span></a></li>)}</ul>
              <ul className="dw-menu-secondary">{MENU_SECONDARY.map((n) => <li key={n}><a href="#top" className="dw-ul">{n}</a></li>)}</ul>
            </div>
            <ul className="dw-menu-cards">
              {MENU_CARDS.map((c, i) => (
                <li key={c.title} style={{ ["--i" as string]: i }}>
                  <div className="dw-menu-card-img"><img src={c.img} alt="" /></div>
                  <a href="#top" onClick={() => setMenu(false)}>{c.title}</a>
                  <span>{c.sub}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main>
        {/* hero: the full-bleed photo clips into the middle slot while satellites slide in */}
        <section className="dw-hero">
          <div className="dw-hero-sticky">
            <div className="dw-hero-mask" data-mask>
              <div className="dw-hero-inner" data-inner>
                <div className="dw-hero-bg">
                  <picture><source media="(max-width: 699px)" srcSet={HERO.imgM} /><img src={HERO.img} alt="" /></picture>
                </div>
                <h1 className="dw-hero-title" aria-label={HERO.lines.join(" ")}>
                  <Split text={HERO.lines[0]} className="dw-hero-line -a" delay={0.2} />
                  <Split text={HERO.lines[1]} className="dw-hero-line -b" delay={0.35} />
                </h1>
                <div className="dw-hero-dummy" aria-hidden="true"><div>{HERO.lines[0]}</div><div className="-b">{HERO.lines[1]}</div></div>
                <div className="dw-hero-bottom">
                  <div className="dw-hero-bottom-in">
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2v11M4 9l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
                    <span>{HERO.scroll}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="dw-hero-gridwrap">
              <div className="dw-hero-grid">
                <div className="dw-hero-col">
                  <div className="dw-hero-img" data-image><img src={HERO.sats[0]} alt="" /></div>
                  <div className="dw-hero-img -small" data-image><img src={HERO.sats[1]} alt="" /></div>
                </div>
                <div className="dw-hero-col"><div className="dw-hero-slot" data-slot /></div>
                <div className="dw-hero-col">
                  <div className="dw-hero-img -small" data-image><img src={HERO.sats[2]} alt="" /></div>
                  <div className="dw-hero-img" data-image><img src={HERO.sats[3]} alt="" /></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dw-container dw-intro">
          <p data-anim-slide>{INTRO}</p>
        </section>

        {/* giant sticky name with cards stacking through it */}
        <section className="dw-stack">
          <div className="dw-stack-head">
            <h2 className="dw-stack-title" aria-label={STACK.title}><span aria-hidden="true">{STACK.title}</span></h2>
          </div>
          <div className="dw-stack-inner dw-container">
            <ul className="dw-stack-list">
              {STACK.cards.map((c, i) => (
                <li className="dw-card" key={i}>
                  <img src={c.img} alt="" />
                  {c.title ? (
                    <div className="dw-card-content">
                      <p className="dw-h-md">{c.title}</p>
                      <Button label={c.cta!} variant="blur" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="dw-stack-col -left"><div className="dw-stack-block"><p className="dw-eyebrow">{STACK.left.eyebrow}</p><p className="dw-h-2xs dw-mute">{STACK.left.text}</p></div></div>
            <div className="dw-stack-col -right"><div className="dw-stack-block"><p className="dw-eyebrow">{STACK.right.eyebrow}</p><p className="dw-h-2xs dw-mute">{STACK.right.text}</p></div></div>
          </div>
        </section>

        <section className="dw-systems">
          <div className="dw-container dw-center">
            <h2 className="dw-h-xl"><Split text={SYSTEMS.title} /></h2>
            <Button label={SYSTEMS.cta} />
          </div>
          <Carousel perView={2} label="Technology features">
            {SYSTEMS.tiles.map((t) => (
              <article className="dw-feature" key={t.label}>
                <img src={t.img} alt="" draggable={false} />
                <div className="dw-feature-in">
                  <div className="dw-feature-text"><p className="dw-eyebrow">{t.label}</p><h3 className="dw-h-xs">{t.title}</h3></div>
                  <button className="dw-btn -blur -icon" aria-label={`More about ${t.label}`}><span className="dw-btn-in"><Plus /></span></button>
                </div>
              </article>
            ))}
          </Carousel>
        </section>

        <div className="dw-container-xl">
          <div className="dw-push">
            <div className="dw-push-content">
              <Mark className="dw-push-icon" />
              <h2 className="dw-h-lg"><Split text={PUSH.title} /></h2>
              <Button label={PUSH.cta} variant="blur" large />
            </div>
            <div className="dw-push-img"><picture data-speed="-0.1"><source media="(max-width: 999px)" srcSet={PUSH.imgM} /><img src={PUSH.img} alt="" /></picture></div>
          </div>
        </div>

        <section className="dw-container-xl dw-statement"><p className="dw-h-2xl" data-anim-slide>{STATEMENT}</p></section>

        <section className="dw-editorial dw-container-xl">
          <div className="dw-editorial-content" data-anim-slide>
            <p>{EDITORIAL.text}</p>
            <Button label={EDITORIAL.cta} />
          </div>
          <div className="dw-editorial-img"><img src={EDITORIAL.img} alt="" data-speed="-0.05" /></div>
        </section>

        <section className="dw-journal">
          <div className="dw-container dw-center"><h2 className="dw-h-xl"><Split text={JOURNAL.title} /></h2></div>
          <Carousel perView={3} label="Journal">
            {JOURNAL.items.map((j) => (
              <article className="dw-article" key={j.title}>
                <div className="dw-article-img"><img src={j.img} alt="" draggable={false} /></div>
                <div className="dw-article-text">
                  <h3><a href="#top" className="dw-h-xs">{j.title}</a></h3>
                  <p className="dw-sm dw-grey">{j.date}</p>
                </div>
              </article>
            ))}
          </Carousel>
        </section>

        <section className="dw-news dw-container" id="enquire">
          <div className="dw-news-content">
            <div className="dw-news-head">
              <p className="dw-eyebrow dw-grey">{NEWS.eyebrow}</p>
              <h2 className="dw-h-sm">{NEWS.title}</h2>
            </div>
            <form className="dw-form" onSubmit={(e) => e.preventDefault()}>
              <input className="dw-input" placeholder="Zip code" aria-label="Zip code" />
              <div className="dw-form-row">
                <input type="email" placeholder="name@email.com" aria-label="Email" />
                <button className="dw-btn -black -pill" type="submit"><span className="dw-btn-in"><span className="dw-btn-label" data-label="Register"><span>Register</span></span><Arrow /></span></button>
              </div>
            </form>
          </div>
          <div className="dw-news-img"><img src={NEWS.img} alt="" data-speed="-0.05" /></div>
        </section>
      </main>

      <footer className="dw-foot dw-container">
        <Mark className="dw-foot-mark" />
        <div className="dw-foot-top">
          <div className="dw-foot-about"><p className="dw-lg">{FOOT.title}</p><p className="dw-lg dw-mute">{FOOT.text}</p></div>
          <ul className="dw-foot-nav">{FOOT.nav.map((n) => <li key={n}><a href="#top" className="dw-ul">{n}</a></li>)}</ul>
        </div>
        <div className="dw-foot-mid">
          <div className="dw-foot-news">
            <p className="dw-md">Newsletter</p>
            <form className="dw-form" onSubmit={(e) => e.preventDefault()}>
              <input className="dw-input" placeholder="Zip code" aria-label="Zip code" />
              <div className="dw-form-row">
                <input type="email" placeholder="name@email.com" aria-label="Email" />
                <button className="dw-btn -black -pill" type="submit"><span className="dw-btn-in"><span className="dw-btn-label" data-label="Register"><span>Register</span></span><Arrow /></span></button>
              </div>
            </form>
          </div>
          <div className="dw-foot-cols">
            {FOOT.cols.map((c, i) => <ul key={i}>{c.map((l) => <li key={l}><a href="#top" className="dw-ul">{l}</a></li>)}</ul>)}
          </div>
          <ul className="dw-foot-social" aria-label="Social links (sample)">
            {["IG", "FB", "IN", "YT", "X"].map((s) => <li key={s}><a href="#top">{s}</a></li>)}
          </ul>
        </div>
        <div className="dw-foot-bot">
          <p>{FOOT.copy}</p>
          <div>{FOOT.legal.map((l) => <a key={l} href="#top">{l}</a>)}</div>
        </div>
      </footer>
    </div>
  );
}
