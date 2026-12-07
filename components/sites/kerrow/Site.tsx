"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import Lenis from "lenis";
import { facadePeel } from "@/lib/patterns/facade-peel";
import { enquiryPanel } from "@/lib/patterns/enquiry-panel";
import {
  U, BRAND, MONO, NAV, HERO, ABOUT, WORKS, WORKS_HEAD, PROCESS, NOTE, CTA, FOOT, MENU, LOADER, ENQUIRY, STEPS, type Field,
} from "./content";

gsap.registerPlugin(ScrollTrigger, CustomEase);

// the reference's easing set
const EASE = { secondary: "kr-secondary", menu: "kr-menu", transition: "kr-transition", textloader: "kr-textloader", tertiary: "kr-tertiary" };
let eased = false;
const makeEases = () => {
  if (eased) return;
  eased = true;
  CustomEase.create(EASE.secondary, "0.16, 1, 0.35, 1");
  CustomEase.create(EASE.menu, ".7,0,.22,1");
  CustomEase.create(EASE.transition, "0.76, 0, 0.24, 1");
  CustomEase.create(EASE.textloader, "0.83, 0, 0.17, 1");
  CustomEase.create(EASE.tertiary, "0.53, 0.23, 0.25, 1");
};

/* split a text block into its visual lines, each in an overflow mask: returns the inner lines */
function splitLines(el: HTMLElement): HTMLElement[] {
  const text = el.dataset.text ?? (el.textContent || "").trim();
  el.dataset.text = text;
  const indent = el.dataset.indent;
  const words = text.split(/\s+/);
  el.innerHTML = words.map((w, i) => `<span class="kr-w${i === 0 && indent ? " kr-indent" : ""}">${w}</span>`).join(" ");
  const spans = [...el.querySelectorAll<HTMLElement>(".kr-w")];
  const rows: string[][] = [];
  let last = -1e9;
  spans.forEach((s, i) => {
    const t = s.offsetTop;
    if (Math.abs(t - last) > 3) { rows.push([]); last = t; }
    rows[rows.length - 1].push(i === 0 && indent ? `<span class="kr-indent">${s.textContent}</span>` : s.textContent || "");
  });
  el.innerHTML = rows.map((r) => `<span class="kr-line"><span class="kr-line-in">${r.join(" ")}</span></span>`).join("");
  return [...el.querySelectorAll<HTMLElement>(".kr-line-in")];
}
function unsplit(el: HTMLElement) {
  const t = el.dataset.text;
  if (t == null) return;
  const indent = el.dataset.indent;
  if (indent) { const [a, ...b] = t.split(/\s+/); el.innerHTML = `<span class="kr-indent">${a}</span> ${b.join(" ")}`; } else el.textContent = t;
}

/* rolling label used by every pill and text link */
const Roll = ({ children, tone }: { children: React.ReactNode; tone?: "black" }) => (
  <span className="kr-roll"><span className="kr-roll-t" data-tone={tone}>{children}</span></span>
);
const Dot = () => <span className="kr-dot" aria-hidden />;
const Pill = ({ label, onClick, cls = "", data }: { label: string; onClick?: () => void; cls?: string; data?: Record<string, string> }) => (
  <button type="button" className={`kr-btn ${cls}`} onClick={onClick} {...data}>
    <Roll>{label}</Roll>
    <Dot />
  </button>
);
const PillLink = ({ label }: { label: string }) => (
  <a href="#" className="kr-btn" onClick={(e) => e.preventDefault()}>
    <Roll>{label}</Roll>
    <Dot />
  </a>
);

const Reveal = ({ cls, id, alt, w = 1400, eager }: { cls: string; id: string; alt: string; w?: number; eager?: boolean }) => (
  <div className={`kr-reveal ${cls}`} data-reveal>
    <div className="kr-cover" data-cover />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={U(id, w)} alt={alt} loading={eager ? "eager" : "lazy"} data-img />
  </div>
);

const pad = (n: number) => String(n).padStart(2, "0");

function FieldView({ f }: { f: Field }) {
  if (f.kind === "text") {
    return (
      <div className="kr-field" data-field>
        <label htmlFor={`kr-${f.name}`}>{f.label} {f.required && <span className="kr-req">*</span>}</label>
        <input id={`kr-${f.name}`} name={f.name} type={f.type || "text"} placeholder={f.placeholder} required={f.required} />
        {f.required && <div className="kr-err" data-error>Please fill this in.</div>}
        {f.note && <div className="kr-support">{f.note}</div>}
      </div>
    );
  }
  if (f.kind === "area") {
    return (
      <div className="kr-field" data-field>
        <label htmlFor={`kr-${f.name}`}>{f.label} {f.required && <span className="kr-req">*</span>}</label>
        <textarea id={`kr-${f.name}`} name={f.name} placeholder={f.placeholder} required={f.required} />
      </div>
    );
  }
  return (
    <div className="kr-field" data-field>
      <div className="kr-flabel">{f.label} {f.required && <span className="kr-req">*</span>} {f.hint && <span className="kr-hint">{f.hint}</span>}</div>
      <div className="kr-choices" {...(f.required ? { "data-required-group": "" } : {})}>
        {f.options.map((op) => (
          <label className="kr-choice" key={op}>
            <input type={f.multi ? "checkbox" : "radio"} name={f.name} value={op} />
            <span>{op}</span>
          </label>
        ))}
      </div>
      {f.required && <div className="kr-err" data-error>Please choose at least one option.</div>}
      {f.note && <div className="kr-support">{f.note}</div>}
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);
  const [clock, setClock] = useState({ time: "8:30 AM", open: false, year: 2026 });

  useEffect(() => {
    makeEases();
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    let raf = 0;
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ duration: 0.8 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    const lock = (on: boolean) => {
      if (on) { lenis?.stop(); document.documentElement.style.overflow = "hidden"; }
      else { lenis?.start(); document.documentElement.style.overflow = ""; }
    };

    /* ---------- footer clock (Saltmarsh Bay runs on east-coast Australian time) ---------- */
    const tick = () => {
      const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Australia/Sydney" }));
      const m = d.getHours() * 60 + d.getMinutes(), day = d.getDay();
      setClock({ time: d.toLocaleTimeString("en-US", { hour: "numeric", minute: "numeric" }), open: day >= 1 && day <= 5 && m >= 510 && m < 1020, year: d.getFullYear() });
    };
    tick();
    const clockT = setInterval(tick, 60000);
    kills.push(() => clearInterval(clockT));

    /* ---------- hero: facade drifts up and peels off on "View project" ---------- */
    const hero = R.querySelector<HTMLElement>(".kr-hero")!;
    const peel = facadePeel({
      hero,
      cover: hero.querySelector<HTMLElement>(".kr-hero-cover")!,
      peel: hero.querySelector<HTMLElement>(".kr-hero-peel")!,
      top: hero.querySelector<HTMLElement>(".kr-hero-facade"),
      under: hero.querySelector<HTMLElement>(".kr-hero-interior"),
      underShade: hero.querySelector<HTMLElement>(".kr-hero-ishade"),
      scrollShade: hero.querySelector<HTMLElement>(".kr-hero-sshade"),
      triggers: [hero.querySelector<HTMLElement>(".kr-hero-link")!],
    });
    kills.push(peel.kill);

    /* ---------- enquiry drawer ---------- */
    const contact = R.querySelector<HTMLElement>(".kr-contact")!;
    const enquiry = enquiryPanel({
      root: contact,
      box: contact.querySelector<HTMLElement>(".kr-contact-box")!,
      overlay: contact.querySelector<HTMLElement>(".kr-contact-overlay"),
      lines: [...contact.querySelectorAll<HTMLElement>(".kr-cl-in")],
      image: contact.querySelector<HTMLElement>(".kr-contact-img img"),
      imageCover: contact.querySelector<HTMLElement>(".kr-contact-img [data-cover]"),
      openers: [...R.querySelectorAll<HTMLElement>("[data-contact]")],
      closers: [contact.querySelector<HTMLElement>(".kr-contact-close")!],
      steps: [...contact.querySelectorAll<HTMLElement>(".kr-step")],
      progress: contact.querySelector<HTMLElement>(".kr-progress"),
      onState: (open) => { lock(open); if (open) closeMenu(); },
      onSubmit: () => setSent(true),
    });
    kills.push(enquiry.kill);

    /* ---------- full-screen menu: drops from the top (box height, never clip-path) ---------- */
    const menu = R.querySelector<HTMLElement>(".kr-menu")!;
    const menuLinks = menu.querySelectorAll<HTMLElement>(".kr-ml-in");
    gsap.set(menu, { height: 0 });
    gsap.set(menuLinks, { yPercent: 100 });
    let menuOpen = false;
    let mtl: gsap.core.Timeline | null = null;
    const openMenu = () => {
      if (menuOpen) return;
      menuOpen = true; lock(true); menu.classList.add("is-open"); menu.setAttribute("aria-hidden", "false");
      mtl?.kill();
      mtl = gsap.timeline()
        .to(menu, { height: "100dvh", duration: RM ? 0 : 1, ease: EASE.menu })
        .to(menuLinks, { yPercent: 0, duration: RM ? 0 : 1.15, stagger: RM ? 0 : 0.0425, ease: EASE.secondary }, RM ? 0 : "-=0.45");
    };
    function closeMenu() {
      if (!menuOpen) return;
      menuOpen = false; menu.setAttribute("aria-hidden", "true");
      if (!enquiry.isOpen()) lock(false);
      mtl?.kill();
      mtl = gsap.timeline({ onComplete: () => menu.classList.remove("is-open") })
        .to(menu, { height: 0, duration: RM ? 0 : 0.5, ease: EASE.menu })
        .set(menuLinks, { yPercent: 102 });
    }
    const menuBtns = [...R.querySelectorAll<HTMLElement>("[data-menu]")];
    const mClose = menu.querySelector<HTMLElement>(".kr-menu-close")!;
    const toggleMenu = () => (menuOpen ? closeMenu() : openMenu());
    menuBtns.forEach((b) => b.addEventListener("click", toggleMenu));
    mClose.addEventListener("click", closeMenu);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeMenu(); };
    document.addEventListener("keydown", onKey);
    kills.push(() => { menuBtns.forEach((b) => b.removeEventListener("click", toggleMenu)); mClose.removeEventListener("click", closeMenu); document.removeEventListener("keydown", onKey); mtl?.kill(); });

    /* ---------- mini nav: pills rise in past 500px (plain scroll listener) ---------- */
    const mini = [...R.querySelectorAll<HTMLElement>(".kr-mini > *")];
    gsap.set(mini, { y: 0, yPercent: 102, visibility: "visible" });
    let miniIn = false;
    const onScroll = () => {
      const want = scrollY > 500;
      if (want === miniIn) return;
      miniIn = want;
      gsap.to(want ? mini : [...mini].reverse(), { yPercent: want ? 0 : 102, duration: RM ? 0 : 0.875, stagger: RM ? 0 : want ? 0.1 : 0.05, ease: EASE.secondary, overwrite: true });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    /* ---------- image reveals: black cover fades (0.6 s), photo settles from 1.05 (1.2 s) at top 90% ---------- */
    const reveals = [...R.querySelectorAll<HTMLElement>("[data-reveal]")].filter((c) => !c.closest(".kr-contact"));
    if (!RM) {
      reveals.forEach((c) => {
        const cover = c.querySelector("[data-cover]"), img = c.querySelector<HTMLImageElement>("[data-img]");
        gsap.set(cover, { autoAlpha: 1 }); gsap.set(img, { scale: 1.05 });
        const st = ScrollTrigger.create({
          trigger: c, start: "top 90%", once: true,
          onEnter: () => {
            const go = () => { gsap.to(img, { scale: 1, duration: 1.2, ease: EASE.secondary }); gsap.to(cover, { autoAlpha: 0, duration: 0.6 }); };
            if (!img || img.complete) go(); else img.addEventListener("load", go, { once: true });
          },
        });
        kills.push(() => st.kill());
      });
    } else reveals.forEach((c) => gsap.set(c.querySelector("[data-cover]"), { autoAlpha: 0 }));

    /* ---------- split line reveals ---------- */
    const scrollSplits = [...R.querySelectorAll<HTMLElement>("[data-lines-scroll]")];
    const heroSplits = [...R.querySelectorAll<HTMLElement>("[data-lines-hero]")];
    const sts: ScrollTrigger[] = [];
    let built = false;
    const buildSplits = () => {
      if (RM || !alive || built) return;
      built = true;
      scrollSplits.forEach((el) => {
        const lines = splitLines(el);
        gsap.set(lines, { yPercent: 120 });
        sts.push(ScrollTrigger.create({
          trigger: el, start: "top 80%", once: true,
          onEnter: () => gsap.to(lines, { yPercent: 0, duration: 1, stagger: 0.0625, ease: EASE.secondary, onComplete: () => unsplit(el) }),
        }));
      });
    };
    kills.push(() => { sts.forEach((s) => s.kill()); [...scrollSplits, ...heroSplits].forEach(unsplit); });

    /* ---------- process stages fade up ---------- */
    if (!RM) {
      const items = R.querySelectorAll(".kr-stage");
      gsap.set(items, { opacity: 0, y: 20 });
      const st = ScrollTrigger.create({
        trigger: R.querySelector(".kr-stages"), start: "top 80%", once: true,
        onEnter: () => gsap.to(items, { opacity: 1, y: 0, stagger: 0.0625, duration: 1, ease: EASE.secondary }),
      });
      kills.push(() => st.kill());
    }

    /* ---------- loader, then the page transition in ---------- */
    const loader = R.querySelector<HTMLElement>(".kr-loader")!;
    const pageIn = () => {
      if (!alive) return;
      const tl = gsap.timeline({ defaults: { ease: EASE.secondary, duration: 1 } });
      tl.from(".kerrow .kr-nav-home", { yPercent: 120 }, 0.1)
        .from(".kerrow .kr-nav-li", { yPercent: 200, stagger: 0.0625 }, "-=0.9")
        .from(".kerrow .kr-nav-cta > *", { yPercent: 120 }, "-=1")
        .from(".kerrow .kr-nav-menu > *", { yPercent: 120 }, "-=0.9")
        .fromTo(".kerrow .kr-hero-zoom", { scale: 1.1 }, { scale: 1, duration: 1.8 }, 0)
        .from(".kerrow .kr-hero-details > *", { yPercent: 200, stagger: 0.125 }, 0);
      heroSplits.forEach((el) => {
        const lines = splitLines(el);
        tl.from(lines, { yPercent: 120, stagger: 0.0825, onComplete: () => unsplit(el) }, 0);
      });
      kills.push(() => tl.kill());
    };
    if (RM) {
      loader.style.display = "none";
    } else {
      lock(true);
      scrollTo(0, 0);
      const tl = gsap.timeline({ defaults: { ease: EASE.transition, duration: 1 } });
      tl.set(".kerrow .kr-loader-dup", { yPercent: 100 }, 0)
        .to(".kerrow .kr-loader-main", { yPercent: -100, ease: EASE.textloader, duration: 0.875 }, 0)
        .to(".kerrow .kr-loader-dup", { yPercent: 0, ease: EASE.textloader, duration: 0.875 }, 0)
        .fromTo(".kerrow .kr-loader-line", { xPercent: -100 }, { xPercent: 58 }, 0)
        .to(".kerrow .kr-loader-line", { xPercent: 100 }, 1.2)
        .call(() => { lock(false); pageIn(); }, [], 1.59)
        .to(loader, { autoAlpha: 0, duration: 0.35, ease: EASE.tertiary }, 1.6)
        .set(loader, { display: "none" });
      kills.push(() => tl.kill());
    }

    // build scroll splits once fonts settle, then refresh triggers
    const ready = () => { if (!alive) return; buildSplits(); ScrollTrigger.refresh(); };
    (document.fonts?.ready ?? Promise.resolve()).then(ready);
    const onLoad = () => { if (alive) ScrollTrigger.refresh(); };
    addEventListener("load", onLoad);
    kills.push(() => removeEventListener("load", onLoad));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      cancelAnimationFrame(raf);
      lenis?.destroy();
      document.documentElement.style.overflow = "";
      gsap.set(".kerrow *", { clearProps: "transform,opacity,visibility,height,width" });
    };
  }, []);

  return (
    <div className="kerrow" ref={root}>
      {/* loader */}
      <div className="kr-loader" aria-hidden>
        <div className="kr-loader-in">
          <div className="kr-loader-content">
            <div className="kr-loader-mono">
              <div className="kr-loader-main">{MONO}</div>
              <div className="kr-loader-dup">{MONO}</div>
            </div>
            <div className="kr-loader-text">{LOADER}</div>
          </div>
          <svg className="kr-loader-svg" viewBox="0 0 20 20"><path d="M10 2a8 8 0 1 1-7.4 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
        </div>
        <div className="kr-loader-line" />
      </div>

      {/* enquiry drawer */}
      <div className="kr-contact" aria-hidden>
        <div className="kr-contact-overlay" />
        <div className="kr-contact-box" data-lenis-prevent>
          <div className="kr-contact-inner">
            <div className="kr-contact-head">
              <div>
                <div className="kr-cl"><div className="kr-cl-in kr-eyebrow">{ENQUIRY.eyebrow}</div></div>
                <p className="kr-contact-intro"><span className="kr-cl"><span className="kr-cl-in">{ENQUIRY.intro}</span></span></p>
              </div>
              <div className="kr-contact-aside">
                <button type="button" className="kr-contact-close kr-hov"><Roll>Close</Roll></button>
                <div className="kr-contact-img" data-reveal>
                  <div className="kr-cover" data-cover />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(ENQUIRY.image.id, 400)} alt={ENQUIRY.image.alt} loading="lazy" />
                </div>
              </div>
            </div>
            {sent ? (
              <div className="kr-thanks">
                <div className="kr-eyebrow">(Thank you)</div>
                <p>This is a design replica, so nothing was sent. On a real site your enquiry would now be with the studio.</p>
              </div>
            ) : (
              <form className="kr-form" onSubmit={(e) => e.preventDefault()} noValidate>
                <div className="kr-progress-wrap"><div className="kr-progress" /></div>
                {STEPS.map((s, i) => (
                  <div className="kr-step" key={i}>
                    <div className="kr-step-top">
                      <div className="kr-step-title"><span className="kr-eyebrow">{s.group}</span><span>({pad(i + 1)}/{pad(STEPS.length)})</span></div>
                      {s.fields.map((f) => <FieldView f={f} key={f.name} />)}
                    </div>
                    <div className="kr-step-nav">
                      {i > 0 && <button type="button" className="kr-prev kr-hov" data-step-back><Roll>Back</Roll></button>}
                      <button type="button" className="kr-next kr-hov" data-step-next><Roll tone="black">{i === STEPS.length - 1 ? "Submit" : "Next"}&rarr;</Roll></button>
                    </div>
                  </div>
                ))}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* full-screen menu */}
      <div className="kr-menu" aria-hidden>
        <div className="kr-menu-inner">
          <div className="kr-menu-head">
            <div className="kr-wordmark">{BRAND}</div>
            <button type="button" className="kr-menu-close kr-hov"><Roll>Close</Roll></button>
          </div>
          <nav className="kr-menu-links">
            {MENU.map((m) => (
              <a href="#" key={m} className="kr-hov" onClick={(e) => e.preventDefault()}>
                <span className="kr-ml"><span className="kr-ml-in"><Roll>{m}</Roll></span></span>
              </a>
            ))}
          </nav>
          <div className="kr-menu-bottom">
            {[FOOT.social, ...FOOT.legal].map((l, i) => (
              <a href="#" key={l} className={`kr-hov ${i === 1 ? "kr-gap" : ""}`} onClick={(e) => e.preventDefault()}>
                <span className="kr-ml"><span className="kr-ml-in"><Roll>{l}</Roll></span></span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* mini nav */}
      <div className="kr-mini">
        <Pill label="Get in touch" data={{ "data-contact": "" }} />
        <button type="button" className="kr-mini-menu kr-hov" data-menu><Roll>Menu</Roll></button>
      </div>

      <header className="kr-nav">
        <div className="kr-nav-left"><a href="#" className="kr-nav-home kr-wordmark" onClick={(e) => e.preventDefault()}>{BRAND}</a></div>
        <nav className="kr-nav-links" aria-label="Main">
          <ul>
            {NAV.map((n, i) => (
              <li className="kr-nav-li" key={n}>
                <a href="#" className="kr-hov" onClick={(e) => e.preventDefault()}><Roll>{n}</Roll></a>
                {i < NAV.length - 1 && <span>,</span>}
              </li>
            ))}
          </ul>
        </nav>
        <div className="kr-nav-right">
          <div className="kr-nav-cta"><Pill label="Get in touch" data={{ "data-contact": "" }} /></div>
          <div className="kr-nav-menu"><button type="button" className="kr-hov" data-menu><Roll>Menu</Roll></button></div>
        </div>
      </header>

      <main>
        <section className="kr-hero">
          <div className="kr-hero-sticky">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="kr-hero-interior" src={U(HERO.interior.id, 2000)} alt={HERO.interior.alt} />
            <div className="kr-hero-ishade" />
            <div className="kr-hero-cover">
              <div className="kr-hero-zoom">
                <div className="kr-hero-peel">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="kr-hero-facade" src={U(HERO.facade.id, 2000)} alt={HERO.facade.alt} />
                </div>
              </div>
            </div>
            <div className="kr-hero-sshade" />
            <div className="kr-hero-grad" />
            <div className="kr-hero-details">
              <div className="kr-hd-label">{HERO.label}</div>
              <div>{HERO.project}</div>
              <div>{HERO.year}</div>
              <a href="#" className="kr-hero-link kr-hov" onClick={(e) => e.preventDefault()}><Roll>{HERO.link}</Roll><Dot /></a>
            </div>
            <div className="kr-hero-bottom">
              <h1 className="kr-hero-h" data-lines-hero>{HERO.heading}</h1>
              <div className="kr-hero-scroll" data-lines-hero>{HERO.scroll}</div>
            </div>
          </div>
          <div className="kr-hero-spacer" aria-hidden />
        </section>

        <section className="kr-about">
          <h2 className="kr-display kr-about-h">{ABOUT.heading[0]}<br />{ABOUT.heading[1]}</h2>
          <div className="kr-grid kr-about-img-row">
            <Reveal cls="kr-about-img" id={ABOUT.image.id} alt={ABOUT.image.alt} w={900} />
          </div>
          <div className="kr-grid kr-about-content">
            <div className="kr-about-text">
              {ABOUT.paragraphs.map((p, i) => <p className="kr-large" data-lines-scroll key={i}>{p}</p>)}
              <PillLink label={ABOUT.cta} />
            </div>
            <div className="kr-eyebrow kr-about-eyebrow">{ABOUT.eyebrow}</div>
          </div>
        </section>

        <section className="kr-works">
          <h2 className="kr-works-h" aria-label={`${WORKS_HEAD.top} ${WORKS_HEAD.bottom}`}>
            <span className="kr-display" aria-hidden>{WORKS_HEAD.top}</span>
            <span className="kr-works-row" aria-hidden>
              <span className="kr-display kr-works-w">{WORKS_HEAD.bottom}</span>
              <span className="kr-display">({pad(WORKS.length)})</span>
            </span>
          </h2>
          <div className="kr-grid kr-works-list">
            {WORKS.map((w, i) => (
              <a href="#" className={`kr-work kr-work-${i + 1}`} key={w.name} onClick={(e) => e.preventDefault()}>
                <Reveal cls={`kr-work-img is-${w.orient}`} id={w.id} alt={w.alt} w={w.orient === "portrait" ? 1000 : 1400} />
                <div className="kr-work-meta">
                  <div className="kr-work-title"><span className="kr-work-idx">({pad(i + 1)})</span><span>{w.name}</span></div>
                  <div className="kr-work-aside">
                    <div className="kr-work-year">{w.year}</div>
                    <div className="kr-work-cta">{WORKS_HEAD.view} &rarr;</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div className="kr-works-cta"><PillLink label={WORKS_HEAD.cta} /></div>
        </section>

        <section className="kr-grid kr-process">
          <div className="kr-process-left">
            <div className="kr-eyebrow">{PROCESS.eyebrow}</div>
            <Reveal cls="kr-process-img" id={PROCESS.image.id} alt={PROCESS.image.alt} w={800} />
            <ol className="kr-stages">
              {PROCESS.stages.map((s, i) => (
                <li className="kr-stage" key={s}>
                  <div className="kr-stage-row"><span className="kr-stage-idx">({pad(i + 1)})</span><span>{s}</span></div>
                  <div className="kr-stage-line" />
                </li>
              ))}
            </ol>
          </div>
          <div className="kr-process-aside">
            <p className="kr-h3" data-lines-scroll data-indent="1"><span className="kr-indent">{PROCESS.first}</span> {PROCESS.p1}</p>
            <p className="kr-h3" data-lines-scroll>{PROCESS.p2}</p>
            <PillLink label={PROCESS.cta} />
          </div>
        </section>

        <section className="kr-note">
          <div className="kr-eyebrow">{NOTE.eyebrow}</div>
          <div className="kr-grid kr-note-grid">
            <div className="kr-note-left">
              <Reveal cls="kr-note-img" id={NOTE.left.id} alt={NOTE.left.alt} w={1100} />
              <div className="kr-note-msg">{NOTE.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>
              <div className="kr-note-owner"><div>{NOTE.name}</div><div>{NOTE.role}</div></div>
            </div>
            <a href="#" className="kr-note-aside" onClick={(e) => e.preventDefault()}>
              <div className="kr-note-cover" data-reveal>
                <div className="kr-cover" data-cover />
                <div className="kr-note-grad" />
                <div className="kr-note-zoom">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(NOTE.aside.id, 1100)} alt={NOTE.aside.alt} loading="lazy" data-img />
                </div>
                <div className="kr-note-card">
                  <div>{NOTE.project}</div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={U(NOTE.cover.id, 500)} alt={NOTE.cover.alt} loading="lazy" />
                  <div>{NOTE.place}</div>
                </div>
              </div>
              <div className="kr-note-meta">
                <div className="kr-note-details"><span className="kr-note-year">({NOTE.year})</span><span>{NOTE.project}</span></div>
                <div>{WORKS_HEAD.view} &rarr;</div>
              </div>
            </a>
          </div>
        </section>

        <section className="kr-cta">
          <h2 className="kr-display kr-cta-h" data-lines-scroll>{CTA.lines[0]}</h2>
          <h2 className="kr-display kr-cta-h kr-cta-h2" data-lines-scroll>{CTA.lines[1]}</h2>
          <div className="kr-cta-btn"><Pill label={CTA.button} data={{ "data-contact": "" }} /></div>
        </section>
      </main>

      <footer className="kr-foot">
        <div className="kr-grid kr-foot-top">
          <div className="kr-foot-img">
            <Reveal cls="kr-foot-file" id={FOOT.image.id} alt={FOOT.image.alt} w={700} />
            <svg className="kr-foot-mono" viewBox="0 0 300 160" aria-label={BRAND}>
              <text x="0" y="148" textLength="300" lengthAdjust="spacingAndGlyphs">{MONO}</text>
            </svg>
          </div>
          <div className="kr-foot-nav">
            <div className="kr-eyebrow">(Navigation)</div>
            <ul>
              {FOOT.nav.map((n, i) => (
                <li key={n}>
                  {i === FOOT.nav.length - 1 ? (
                    <button type="button" className="kr-hov" data-contact><Roll tone="black">{n}</Roll></button>
                  ) : (
                    <a href="#" className="kr-hov" onClick={(e) => e.preventDefault()}><Roll tone="black">{n}</Roll></a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="kr-foot-details">
            <div className="kr-eyebrow">{FOOT.aboutEyebrow}</div>
            <p className="kr-foot-about">{FOOT.about}</p>
            <div className="kr-eyebrow kr-foot-info-h">(Info)</div>
            <div className="kr-foot-info">
              {FOOT.info.map(([k, v]) => <div key={k}><b>{k}</b> {v}</div>)}
            </div>
            <div className="kr-badge" aria-label={FOOT.badge}>
              <svg viewBox="0 0 60 44" aria-hidden><rect width="60" height="44" fill="currentColor" /><path d="M14 34 L24 10 L34 34 M18 26 H30" stroke="#fcfcfc" strokeWidth="4" fill="none" /><path d="M44 12 V30 M35 21 H53" stroke="#fcfcfc" strokeWidth="4" /></svg>
              <span>Sample<br />member<br />badge</span>
            </div>
          </div>
        </div>
        <div className="kr-grid kr-foot-bottom">
          <div className="kr-foot-copy">
            <div>&copy; {clock.year} {BRAND}</div>
            <div>{clock.time} Saltmarsh Bay, we are {clock.open ? "open" : "closed"}</div>
          </div>
          <div className="kr-foot-legal">
            {FOOT.legal.map((l) => <a href="#" key={l} className="kr-hov" onClick={(e) => e.preventDefault()}><Roll tone="black">{l}</Roll></a>)}
          </div>
          <div className="kr-foot-links">
            <a href="#" className="kr-hov" onClick={(e) => e.preventDefault()}><Roll tone="black">{FOOT.social}</Roll></a>
            <p className="kr-foot-note">{FOOT.note}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
