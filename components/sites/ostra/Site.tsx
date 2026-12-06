"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { promoPopup } from "@/lib/patterns/promo-popup";
import { scrollCollage } from "@/lib/patterns/scroll-collage";
import { cubeFlip, type CubeFlip } from "@/lib/patterns/cube-flip";
import {
  U, BRAND, WORDMARK, LOADER_WORD, HERO_LINES, HERO_YEAR, HERO_IMAGES, INTRO, DUO, CONTACT, PRODUCT, NEXT,
  NAV, FOOTER, LEGAL, NOTE,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

/* ---------- drawn pieces (all original) ---------- */
// "OS" ligature: a didone O (thick sides, hairline top and bottom) with a swash S cutting through its right side
const Monogram = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 66 50" aria-hidden>
    <path className="os-mono-o" fillRule="evenodd" fill="currentColor"
      d="M22 1C10.4 1 2 11.7 2 25s8.4 24 20 24 20-10.7 20-24S33.6 1 22 1zm1 1.2c6.3 0 11.2 10.2 11.2 22.8S29.3 47.8 23 47.8 11.8 37.6 11.8 25 16.7 2.2 23 2.2z" />
    <path className="os-mono-s" pathLength={1} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"
      d="M60 9.5C57.6 4.6 52.6 2.6 47.6 3.6 41 5 39.6 12.4 44.8 16.8c4.6 3.9 13.8 6.6 15 14.6 1.1 7.6-5.2 15.4-14 15.4-5.2 0-9.6-2.6-11.6-6.6" />
  </svg>
);
const Chevron = () => (
  <svg className="os-chev" viewBox="0 0 11 10" aria-hidden>
    <path d="M1 1l3.6 4L1 9" /><path d="M6 1l3.6 4L6 9" />
  </svg>
);
const Globe = () => (
  <svg className="os-globe" viewBox="0 0 20 20" aria-hidden>
    <circle cx="10" cy="10" r="8.6" /><ellipse cx="10" cy="10" rx="3.8" ry="8.6" /><path d="M1.6 7h16.8M1.6 13h16.8M10 1.4v17.2" />
  </svg>
);
const withGlobe = (s: string) => {
  const [a, b] = s.split("@");
  return b === undefined ? s : (<>{a}<Globe />{b}</>);
};

const Btn = ({ label, href, onClick }: { label: string; href: string; onClick?: (e: React.MouseEvent) => void }) => (
  <a className="os-btn" data-btn href={href} onClick={onClick}>
    <Chevron />
    <span className="os-btn-roll"><i>{label}</i><i aria-hidden>{label}</i></span>
  </a>
);

const CubeHeading = ({ lines, script, className = "" }: { lines: string[]; script: string; className?: string }) => (
  <h2 className={`os-cube-h ${className}`} data-cube>
    {lines.map((l) => <span key={l} className="os-cline">{l}</span>)}
    <span className="os-cline os-sline"><span className="os-script" data-script><span className="os-script-in">{script}</span></span></span>
  </h2>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const menuApi = useRef<(open: boolean) => void>(() => {});
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const R = root.current!;
    const q = new URLSearchParams(location.search);
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const PHONE = innerWidth <= 580;
    const INTRO_ON = !RM && q.get("intro") !== "0";
    const kills: (() => void)[] = [];
    let alive = true;
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    /* ---------- smooth scroll: wheel target eased at 0.1 per frame, like the reference's own engine ---------- */
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!RM && FINE) {
      lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    const page = R.querySelector<HTMLElement>(".os-page")!;
    const hero = R.querySelector<HTMLElement>(".os-hero")!;

    /* ---------- page colour eases to the data-bg of the last section on screen (2 s) ---------- */
    const bgSecs = Array.from(R.querySelectorAll<HTMLElement>("[data-bg]"));
    let curBg = "";
    const bgTick = () => {
      let c = curBg;
      for (const s of bgSecs) {
        const r = s.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) c = s.dataset.bg!;
      }
      if (c !== curBg) { curBg = c; R.style.backgroundColor = c; }
    };
    gsap.ticker.add(bgTick);
    kills.push(() => gsap.ticker.remove(bgTick));

    /* ---------- hero collage: photos at 1/5, 0, 1/8, 1/3 extra speed; letters rise after the loader ---------- */
    kills.push(scrollCollage(hero, {
      items: ".os-hero-img",
      letters: ".os-wm-l",
      intro: INTRO_ON ? { delay: 2.5 + 0.5, duration: 3, stagger: 0.05, from: 20 } : false,
      scroll: () => (RM ? 0 : lenis ? lenis.scroll : scrollY),
    }));

    /* ---------- loader: monogram draws, spaced name fades in, then the white sheet lifts away (expo.inOut 2 s) ---------- */
    const loader = R.querySelector<HTMLElement>(".os-loader")!;
    const overlay = R.querySelector<HTMLElement>(".os-overlay")!;
    let introTl: gsap.core.Timeline | null = null;
    if (INTRO_ON) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      const letters = loader.querySelectorAll(".os-loader-word span");
      const s = loader.querySelector<SVGPathElement>(".os-mono-s")!;
      const o = loader.querySelector<SVGPathElement>(".os-mono-o")!;
      gsap.set(letters, { opacity: 0 });
      gsap.set(s, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(o, { opacity: 0, scale: 0.9, transformOrigin: "50% 50%" });
      gsap.set(page, { y: innerHeight });
      introTl = gsap.timeline({ delay: 0.5 })
        .to(o, { opacity: 1, scale: 1, duration: 1.4, ease: "expo.out" }, 0)
        .to(s, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0.2)
        .to(letters, { opacity: 1, duration: 2, stagger: 0.02, ease: "expo.out" }, 0)
        .to(loader, { y: -innerHeight, duration: 2, ease: "expo.inOut" }, 2.5)
        .to(page, { y: 0, duration: 2, ease: "expo.inOut", clearProps: "transform" }, 2.5)
        .to(overlay, { autoAlpha: 0, duration: 2 }, 2.5)
        .add(() => {
          loader.style.display = "none";
          document.documentElement.style.overflow = "";
          lenis?.start();
          ScrollTrigger.refresh();
        });
    } else {
      loader.style.display = "none";
      gsap.set(overlay, { autoAlpha: 0 });
    }
    kills.push(() => { introTl?.kill(); document.documentElement.style.overflow = ""; });

    /* ---------- promo popup: fades in 5 s after load, CLOSE / backdrop / Esc fade it out (1 s) ---------- */
    const popEl = R.querySelector<HTMLElement>(".os-popup")!;
    if (q.get("popup") !== "0") {
      const pop = promoPopup(popEl, {
        delay: q.get("popup") === "1" ? 0.2 : 5, fade: RM ? 0 : 1,
        close: ".os-popup-close", backdrop: ".os-popup-bg",
        onOpen: () => lenis?.stop(), onClose: () => lenis?.start(),
      });
      kills.push(pop.kill);
    } else popEl.style.display = "none";

    /* ---------- desktop index nav: chevron marks the current page, links glide to sections ---------- */
    const goTo = (href: string) => {
      const t = href === "#os-top" ? 0 : (R.querySelector<HTMLElement>(href) ?? null);
      if (t === null) return;
      if (lenis) lenis.scrollTo(t, { duration: 2, easing: (x: number) => (x < 0.5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2) });
      else if (t === 0) scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
      else (t as HTMLElement).scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    const anchorClick = (e: Event) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
      if (!a || !R.contains(a)) return;
      e.preventDefault();
      if (R.dataset.menu === "1") menuApi.current(false);
      goTo(a.getAttribute("href")!);
    };
    R.addEventListener("click", anchorClick);
    kills.push(() => R.removeEventListener("click", anchorClick));

    /* ---------- rolling-letter buttons: chars roll up 100% (1 s expo.out, 10 ms stagger), chevron slides out ---------- */
    const btns = Array.from(R.querySelectorAll<HTMLElement>("[data-btn]"));
    btns.forEach((b) => b.querySelectorAll("i").forEach((i) => {
      const t = i.textContent || "";
      i.innerHTML = Array.from(t).map((c) => `<span class="os-ch">${c === " " ? "&nbsp;" : c}</span>`).join("");
    }));
    if (FINE && !RM) {
      btns.forEach((b) => {
        const [l1, l2] = Array.from(b.querySelectorAll("i")).map((i) => i.querySelectorAll(".os-ch"));
        const paths = b.querySelectorAll(".os-chev path");
        const enter = () => {
          gsap.to(paths, { x: 10, opacity: 0, duration: 1, stagger: -0.05, ease: "expo.out", overwrite: true });
          gsap.fromTo(l1, { opacity: 1 }, { opacity: 0, duration: 1, stagger: 0.01, ease: "expo.out" });
          gsap.fromTo(l2, { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.01, ease: "expo.out" });
          gsap.to([...l1, ...l2], { yPercent: -100, duration: 1, stagger: 0.01, ease: "expo.out", overwrite: "auto" });
        };
        const leave = () => {
          gsap.killTweensOf(paths);
          gsap.fromTo(paths, { x: -10, opacity: 0 }, { x: 0, opacity: 1, duration: 1, stagger: -0.1, ease: "expo.out" });
          gsap.fromTo(l1, { opacity: 0 }, { opacity: 1, duration: 1, stagger: 0.01, ease: "expo.out" });
          gsap.fromTo(l2, { opacity: 1 }, { opacity: 0, duration: 1, stagger: 0.01, ease: "expo.out" });
          gsap.to([...l1, ...l2], { yPercent: 0, duration: 1, stagger: 0.01, ease: "expo.out", overwrite: "auto" });
        };
        b.addEventListener("mouseenter", enter);
        b.addEventListener("mouseleave", leave);
        kills.push(() => { b.removeEventListener("mouseenter", enter); b.removeEventListener("mouseleave", leave); });
      });
    }

    /* ---------- script words write themselves: a clipping box widens over the word ---------- */
    const writeScript = (box: HTMLElement, delay = 0, dur = 2.2) => {
      const inner = box.firstElementChild as HTMLElement;
      if (RM) { box.style.width = "auto"; return; }
      gsap.fromTo(box, { width: 0 }, { width: () => inner.offsetWidth, duration: dur, delay, ease: "power1.inOut", onComplete: () => { box.style.width = "auto"; } });
    };

    /* ---------- cube headings: letters turn in on 3D cubes (1.4 s, 40 ms stagger) when the heading enters ---------- */
    const flips: CubeFlip[] = [];
    const headSts: ScrollTrigger[] = [];
    R.querySelectorAll<HTMLElement>("[data-cube]").forEach((h) => {
      let n = 0;
      const mine: CubeFlip[] = [];
      h.querySelectorAll<HTMLElement>(".os-cline:not(.os-sline)").forEach((line) => {
        const f = cubeFlip(line, { start: n, stagger: 40 });
        n += f.count;
        mine.push(f);
        flips.push(f);
      });
      const box = h.querySelector<HTMLElement>("[data-script]")!;
      if (RM) { mine.forEach((f) => f.play(0)); box.style.width = "auto"; return; }
      gsap.set(box, { width: 0 });
      headSts.push(ScrollTrigger.create({
        trigger: h, start: "top bottom", once: true,
        onEnter: () => { mine.forEach((f) => f.play(0)); writeScript(box, 0.3); },
      }));
    });
    // banner script and the mobile-menu letters
    R.querySelectorAll<HTMLElement>("[data-banner] [data-script]").forEach((box) => {
      if (RM) { box.style.width = "auto"; return; }
      gsap.set(box, { width: 0 });
      headSts.push(ScrollTrigger.create({ trigger: box.closest("h3")!, start: "top bottom", once: true, onEnter: () => writeScript(box, 0.2, 1.8) }));
    });
    const menuFlips = Array.from(R.querySelectorAll<HTMLElement>(".os-menu-list a span")).map((s, i) => cubeFlip(s, { start: i * 2, perspective: "2.2em", depth: "0.5em", gap: "0.04em" }));
    kills.push(() => { headSts.forEach((s) => s.kill()); flips.forEach((f) => f.kill()); menuFlips.forEach((f) => f.kill()); });

    /* ---------- stagger paragraphs: split into measured lines, each rises 100% (2 s expo.out, 0.1 s stagger) ---------- */
    const stagSts: ScrollTrigger[] = [];
    document.fonts.ready.then(() => {
      if (!alive) return;
      R.querySelectorAll<HTMLElement>("[data-stagger]").forEach((p) => {
        const words = (p.textContent || "").split(/\s+/).filter(Boolean);
        p.innerHTML = words.map((w) => `<span class="os-w">${w}</span>`).join(" ");
        const lines: string[][] = [];
        let top = -1;
        p.querySelectorAll<HTMLElement>(".os-w").forEach((w) => {
          if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; }
          lines[lines.length - 1].push(w.textContent || "");
        });
        p.innerHTML = lines.map((l) => `<span class="os-line"><span>${l.join(" ")}</span></span>`).join("");
        p.classList.add("is-split");
        const inner = p.querySelectorAll(".os-line > span");
        if (RM) return;
        gsap.set(inner, { opacity: 0, yPercent: 100 });
        stagSts.push(ScrollTrigger.create({
          trigger: p, start: "top 83.33%", once: true,
          onEnter: () => gsap.to(inner, { opacity: 1, yPercent: 0, duration: 2, stagger: 0.1, ease: "expo.out" }),
        }));
      });
      ScrollTrigger.refresh();
    });
    kills.push(() => stagSts.forEach((s) => s.kill()));

    /* ---------- duo photos: the small one drifts up 5vw as the pair crosses the centre ---------- */
    const ctx = gsap.context(() => {
      if (RM) return;
      const duo = R.querySelector<HTMLElement>(".os-duo")!;
      gsap.fromTo(duo.querySelectorAll(".os-duo-wrap")[1], { y: () => innerWidth * 0.05 }, {
        y: 0, ease: "power2.out", scrollTrigger: { trigger: duo, start: "top center", end: "bottom center", scrub: true, invalidateOnRefresh: true },
      });
    }, R);
    kills.push(() => ctx.revert());

    /* ---------- "what we do": hover darkens the word, the rule retracts right, the script writes in ---------- */
    if (!PHONE && FINE) {
      const a = R.querySelector<HTMLElement>(".os-next a")!;
      const word = a.querySelector<HTMLElement>(".os-next-word")!;
      const hr = a.querySelector<HTMLElement>(".os-next-hr")!;
      const box = a.querySelector<HTMLElement>("[data-script-next]")!;
      const inner = box.firstElementChild as HTMLElement;
      gsap.set(box, { width: 0 });
      let busy = false;
      const enter = () => {
        if (busy) return;
        busy = true;
        gsap.set(box, { opacity: 1 });
        gsap.set(hr, { transformOrigin: "right" });
        gsap.to(word, { color: "#34342e", duration: 1 });
        gsap.to(hr, { scaleX: 0, duration: 1, ease: "expo.out" });
        gsap.fromTo(box, { width: 0 }, { width: () => inner.offsetWidth, duration: 1.8, ease: "power1.inOut", onComplete: () => { busy = false; } });
      };
      const leave = () => {
        gsap.delayedCall(busy ? 1.8 : 0, () => {
          busy = true;
          gsap.to(word, { color: "#c19a5b", duration: 1 });
          gsap.set(hr, { transformOrigin: "left" });
          gsap.to(box, { opacity: 0, duration: 1 });
          gsap.to(hr, { scaleX: 1, delay: 0.5, duration: 1, ease: "expo.out", onComplete: () => { busy = false; gsap.set(box, { width: 0 }); } });
        });
      };
      a.addEventListener("mouseenter", enter);
      a.addEventListener("mouseleave", leave);
      kills.push(() => { a.removeEventListener("mouseenter", enter); a.removeEventListener("mouseleave", leave); });
    }

    /* ---------- phone menu: dark sheet slides in from the right (1 s expo.inOut) while the page shifts half a screen ---------- */
    const menuEl = R.querySelector<HTMLElement>(".os-menu")!;
    let animating = false;
    menuApi.current = (open: boolean) => {
      if (animating) return;
      animating = true;
      const d = RM ? 0 : 1;
      R.dataset.menu = open ? "1" : "";
      setMenu(open);
      if (open) {
        menuEl.style.display = "flex";
        gsap.fromTo(page, { x: 0 }, { x: -innerWidth / 2, duration: d, ease: "expo.inOut" });
        gsap.fromTo(menuEl, { x: innerWidth }, { x: 0, duration: d, ease: "expo.inOut", onComplete: () => { animating = false; } });
        gsap.fromTo(menuEl.querySelector(".os-menu-close"), { opacity: 0 }, { opacity: 1, delay: 0.5 * d, duration: d });
        gsap.fromTo(menuEl.querySelectorAll(".os-menu-contact a"), { opacity: 0, y: innerHeight * 0.02 }, { opacity: 1, y: 0, delay: 0.5 * d, duration: 2 * d, stagger: 0.15, ease: "expo.out" });
        menuFlips.forEach((f) => f.play(200));
      } else {
        menuFlips.forEach((f) => f.reset());
        gsap.fromTo(page, { x: -innerWidth / 2 }, { x: 0, duration: d, ease: "expo.inOut", clearProps: "transform" });
        gsap.to(menuEl, { x: innerWidth, duration: d, ease: "expo.inOut", onComplete: () => { animating = false; menuEl.style.display = "none"; } });
      }
    };

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      kills.forEach((k) => k());
      lenis?.destroy();
      lenisRef.current = null;
      R.style.backgroundColor = "";
    };
  }, []);

  return (
    <div className="ostra" ref={root} id="os-top">
      {/* loader */}
      <div className="os-loader" aria-hidden>
        <div className="os-loader-logo">
          <Monogram className="os-loader-mono" />
          <div className="os-loader-word">{Array.from(LOADER_WORD).map((c, i) => <span key={i}>{c === " " ? " " : c}</span>)}</div>
        </div>
      </div>

      {/* fixed chrome */}
      <a className="os-logo" href="#os-top" aria-label={`${BRAND}, home`}><Monogram /></a>
      <button className="os-menu-btn" onClick={() => menuApi.current(!menu)} aria-expanded={menu}>Menu</button>
      <nav className="os-nav" aria-label="Main">
        <Chevron />
        <ul>{NAV.map((n, i) => <li key={n.label}><a href={n.href} className={i === 0 ? "is-active" : ""} aria-current={i === 0 ? "page" : undefined}>{n.label}</a></li>)}</ul>
      </nav>
      <div className="os-menu" aria-hidden={!menu}>
        <button className="os-menu-close" onClick={() => menuApi.current(false)}>Close</button>
        <ul className="os-menu-list">{NAV.map((n, i) => <li key={n.label}><a href={n.href} className={i === 0 ? "is-active" : ""}><span>{n.label}</span></a></li>)}</ul>
        <ul className="os-menu-contact">
          <li><a href="mailto:hello@example.com"><i>Send us a message</i></a></li>
          <li><a href="#os-contact"><i>Book a call</i></a></li>
        </ul>
      </div>

      {/* promo popup */}
      <div className="os-popup">
        <div className="os-popup-wrap">
          <button className="os-popup-close">Close</button>
          <div className="os-popup-image"><img src={U(PRODUCT.img, 900)} alt={PRODUCT.alt} /></div>
          <div className="os-popup-text">
            <h3 className="os-h-r">{PRODUCT.lines.map((l) => <span key={l} className="os-hl">{l}</span>)}</h3>
            <p className="os-p-m">{PRODUCT.text}</p>
            <Btn label={PRODUCT.cta} href="#os-shop" />
          </div>
        </div>
        <div className="os-popup-bg" />
      </div>

      <div className="os-page">
        <div className="os-overlay" />

        {/* hero: gold wordmark in a collage of photos */}
        <header className="os-hero" data-bg="#f9f5ef">
          <div className="os-hero-heading">
            <ul>{HERO_LINES.map((l) => <li key={l}>{withGlobe(l)}</li>)}</ul>
            <h1 className="os-wm" aria-label={BRAND}>{Array.from(WORDMARK).map((c, i) => <span key={i} className="os-wm-l" aria-hidden>{c}</span>)}</h1>
            <p className="os-year">{HERO_YEAR}</p>
          </div>
          <div className="os-hero-imgs">
            {HERO_IMAGES.map((im) => (
              <div key={im.id} className="os-hero-img" data-speed={im.speed}><img src={U(im.id, 1100)} alt={im.alt} /></div>
            ))}
          </div>
        </header>

        {/* turnkey statement */}
        <section className="os-text os-l1" data-bg="#ffffff" id="os-studio">
          <div className="os-grid">
            <h3 className="os-t-r">{INTRO.title}</h3>
            <CubeHeading lines={INTRO.lines} script={INTRO.script} />
            <p className="os-p-m" data-stagger>{INTRO.text}</p>
            <ul className="os-links">{INTRO.links.map((l) => <li key={l.label}><Btn label={l.label} href={l.href} /></li>)}</ul>
          </div>
        </section>

        {/* duo photos */}
        <figure className="os-duo" data-bg="#ffffff" id="os-work">
          <div className="os-grid">
            {DUO.map((d) => (
              <div key={d.id} className="os-duo-block"><div className="os-duo-wrap"><img src={U(d.id, 1400)} alt={d.alt} /></div></div>
            ))}
          </div>
        </figure>

        {/* contact */}
        <section className="os-text os-l2" data-bg="#f9f5ef" id="os-contact">
          <div className="os-grid">
            <h3 className="os-t-r">{CONTACT.title}</h3>
            <CubeHeading lines={CONTACT.lines} script={CONTACT.script} />
            <ul className="os-links">{CONTACT.links.map((l) => <li key={l.label}><Btn label={l.label} href={l.href} /></li>)}</ul>
            <p className="os-p-m" data-stagger>{CONTACT.text}</p>
          </div>
        </section>

        {/* product banner */}
        <section className="os-banner" id="os-shop">
          <div className="os-grid">
            <div className="os-banner-image"><img src={U(PRODUCT.img, 1100)} alt={PRODUCT.alt} /></div>
            <div className="os-banner-text">
              <h3 className="os-h-r" data-banner>
                {PRODUCT.lines.map((l) => <span key={l} className="os-hl">{l}</span>)}
                <span className="os-hl os-hl-s"><span className="os-script" data-script><span className="os-script-in">{PRODUCT.script}</span></span></span>
              </h3>
              <h4 className="os-t-m">{PRODUCT.tag}</h4>
              <p>{PRODUCT.text}</p>
              <Btn label={PRODUCT.cta} href="#os-shop" />
            </div>
          </div>
        </section>

        {/* next page */}
        <section className="os-next" data-bg="#f9f5ef">
          <h3 className="os-t-r">{NEXT.title}</h3>
          <a href="#os-studio">
            <h2 className="os-next-word">{NEXT.word}</h2>
            <hr className="os-next-hr" />
            <span className="os-next-script"><span className="os-script" data-script-next><span className="os-script-in">{NEXT.script}</span></span></span>
          </a>
        </section>

        <footer className="os-footer">
          <ul>
            {FOOTER.map((l) => <li key={l}>{withGlobe(l)}</li>)}
            <li>{LEGAL.map((l, i) => <span key={l}>{i ? " • " : ""}<a href="#os-top"><u>{l}</u></a></span>)}</li>
            <li className="os-note">{NOTE}</li>
          </ul>
        </footer>
      </div>
    </div>
  );
}
