"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { BRAND, NAV, HERO, NEXT_RUN, RUNS_INTRO, UPCOMING, CALENDAR, CALENDAR_SUB, MISSION, KIT, FOOTER, type Run } from "./content";
import { Mark, Wordmark, Flag, Arrow, Camera, Script, Route } from "./art";
import { ScribbleButton, wireScribbleButtons, scribbleButtonCss } from "@/lib/patterns/scribble-fill-button";
import { drawUnderline, drawUnderlineCss } from "@/lib/patterns/draw-underline";
import { centerlineWrite, drawRoutes } from "@/lib/patterns/centerline-write";
import { loopDragSlider, grabBubble, osmoEase } from "@/lib/patterns/loop-drag-slider";

gsap.registerPlugin(ScrollTrigger, SplitText);

const sliderIn = (t: number) => osmoLike(0.2, 0.5, 0.1, 1)(t);
const sliderOut = (t: number) => osmoLike(0.85, 0, 0.4, 1)(t);
const arrowEases = { out: osmoLike(0.16, 1, 0.3, 1), in: osmoLike(0.7, 0, 0.3, 1), blur: osmoLike(0.65, 0, 0.35, 1) };
function osmoLike(x1: number, y1: number, x2: number, y2: number) {
  return (t: number) => {
    let lo = 0, hi = 1, u = t;
    for (let i = 0; i < 22; i++) {
      u = (lo + hi) / 2;
      const x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
      if (x < t) lo = u; else hi = u;
    }
    return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
  };
}

function DateBits({ r, cls = "" }: { r: Run; cls?: string }) {
  return (
    <span className={`pl-date ${cls}`}>
      <span>{r.day}</span><span>.</span><span>{r.month}</span><span>.</span>
    </span>
  );
}

function NavLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`pl-links ${className}`}>
      {NAV.map((n, i) => (
        <a key={n.label} href={n.href} data-du className="pl-link">
          <span>{n.label}{i < NAV.length - 1 ? "," : ""}</span>
          <span data-du-box />
        </a>
      ))}
    </div>
  );
}

function JoinScript({ cls = "" }: { cls?: string }) {
  return <Script className={`pl-join ${cls}`} text="Join the run" w={210} h={58} size={44} color="#c75d5f" />;
}

function RunCard({ r }: { r: Run }) {
  return (
    <div className="pl-run" data-run-card>
      <div className="pl-run-wrap">
        <div className="pl-run-inner">
          <img className="pl-run-map" src={r.route === 0 ? "/paceline/map-1.jpg" : "/paceline/map-2.jpg"} alt="" />
          <Route i={r.route} className="pl-route" />
          <div className="pl-run-head">
            <p className="pl-mono-l">Upcoming run:</p>
            <DateBits r={r} cls="pl-h5" />
          </div>
          <h3 className="pl-h2 pl-run-city">{r.city}</h3>
          <div className="pl-run-hover"><JoinScript /></div>
          <div className="pl-data">
            <div className="pl-data-start"><p className="pl-mono-s">Start:</p><p>{r.start}</p></div>
            <div className="pl-data-dist"><p className="pl-mono-s">Distance:</p><p>{r.km} KM</p></div>
          </div>
        </div>
        <div className="pl-run-foot">
          <ScribbleButton label="View Run Details" href="#calendar" variant="bar" />
          <span className="pl-run-logo"><Wordmark reg /><Script className="pl-run-logo-s" text="Club" w={60} h={34} size={26} /></span>
        </div>
      </div>
    </div>
  );
}

function CalCard({ r }: { r: Run }) {
  return (
    <div className="pl-cal-slide" data-cursor="grab">
      <div className="pl-cal-inner">
        <div className="pl-cal-head">
          <div>
            <h3 className="pl-h4">{r.city}</h3>
            <DateBits r={r} cls="pl-h4 pl-dim" />
          </div>
          <ScribbleButton label="View Details" href="#runs" variant="outline" />
          <JoinScript cls="pl-join--cal" />
        </div>
        <div className="pl-data pl-data--cal">
          <div className="pl-data-start"><p className="pl-mono-s">Start:</p><p>{r.start}</p></div>
          <div className="pl-data-dist"><p className="pl-mono-s">Distance:</p><p>{r.km} KM</p></div>
        </div>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [credit, setCredit] = useState(false);
  const [sent, setSent] = useState(false);
  const menuApi = useRef<{ open: () => void; close: (cb?: () => void) => void } | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const el = root.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const params = new URLSearchParams(location.search);
    const intro = params.get("intro") !== "0" && !reduced;
    document.documentElement.classList.add("pl-doc");
    const kills: (() => void)[] = [];

    // Lenis at the reference's lerp .165, wheel x1.25
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.165, wheelMultiplier: 1.25 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(raf); lenis!.destroy(); lenisRef.current = null; });
    }
    // anchor links glide (2s)
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[href^='#']");
      if (!a || a.closest("[data-burger]")) return;
      const t = el.querySelector(a.getAttribute("href")!);
      if (!t) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(t as HTMLElement, { duration: 2 }); else (t as HTMLElement).scrollIntoView();
    };
    el.addEventListener("click", onAnchor);
    kills.push(() => el.removeEventListener("click", onAnchor));

    // calendar: endless, draggable, centred on the third run, autoplay every 4s (before the lettering is wired, so clones get their own)
    const vp = el.querySelector<HTMLElement>(".pl-cal-row");
    if (vp) {
      const s = loopDragSlider(vp, { start: 2, autoplay: 4, reduced });
      kills.push(s.kill);
      const bub = el.querySelector<HTMLElement>(".pl-cursor");
      if (bub) kills.push(grabBubble(bub, [vp]));
    }

    const ctx = gsap.context(() => {
      // ── hero reveal: headline, nav, signature, next-run bar out of blur(20px); the script draws at .5s
      const headline = el.querySelector(".pl-h1-inner"), nav = el.querySelector(".pl-nav-c"), sig = el.querySelector(".pl-sig"), bar = el.querySelector(".pl-hero-bar");
      const heroEls = [headline, nav, sig, bar].filter(Boolean) as Element[];
      const heroScript = el.querySelector<SVGSVGElement>(".pl-h1-script svg");
      const hw = heroScript ? centerlineWrite(heroScript, { mode: "manual", duration: 2, reduced }) : null;
      if (hw) kills.push(hw.kill);
      const heroReveal = () => {
        if (reduced) { gsap.set(heroEls, { autoAlpha: 1 }); return; }
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
        if (headline) tl.to(headline, { autoAlpha: 1, filter: "blur(0px)", duration: 1.4 }, 0);
        if (nav) tl.to(nav, { autoAlpha: 1, filter: "blur(0px)", duration: 1.2 }, 0.6);
        if (sig) tl.to(sig, { autoAlpha: 1, filter: "blur(0px)", duration: 1.2 }, 0.8);
        if (bar) tl.to(bar, { autoAlpha: 1, filter: "blur(0px)", duration: 1.2 }, 0.9);
        tl.call(() => { hw?.play(); }, undefined, 0.5);
        tl.call(() => { gsap.set(heroEls, { clearProps: "filter,willChange" }); });
      };
      if (!reduced) gsap.set(heroEls, { autoAlpha: 0, filter: "blur(20px)", willChange: "filter, opacity" });

      // ── loader: "someday" comes out of blur, gives way to the wordmark, both go and the veil lifts
      const loader = el.querySelector<HTMLElement>(".pl-loader");
      if (loader && intro) {
        lenis?.stop();
        document.documentElement.classList.add("pl-lock");
        const t1 = loader.querySelector(".pl-loader-text"), t2 = loader.querySelector(".pl-loader-logo"), bg = loader.querySelector(".pl-loader-bg");
        const tl = gsap.timeline({ onComplete: () => { loader.style.display = "none"; document.documentElement.classList.remove("pl-lock"); lenis?.start(); } });
        tl.to({}, { duration: 0.3 })
          .to(t1, { opacity: 1, filter: "blur(0px)", duration: 1, ease: "power2.out" })
          .to({}, { duration: 0.7 })
          .to(t1, { opacity: 0, filter: "blur(20px)", duration: 0.5, ease: "power2.in" })
          .to(t2, { opacity: 1, filter: "blur(0px)", duration: 0.8, ease: "power2.out" }, "-=0.2")
          .to({}, { duration: 0.7 })
          .to(t2, { opacity: 0, filter: "blur(20px)", duration: 0.7, ease: "power2.in" })
          .to(bg, { opacity: 0, duration: 0.7, ease: "power2.in" }, "<")
          .call(heroReveal, undefined, "<0.2");
      } else {
        if (loader) loader.style.display = "none";
        heroReveal();
      }

      // ── parallax (desktop only, like the reference's data-parallax-disable="tablet")
      if (desk && !reduced) {
        gsap.fromTo(".pl-hero-bg", { yPercent: 0 }, { yPercent: 40, ease: "none", scrollTrigger: { trigger: ".pl-hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.fromTo(".pl-cal-bg", { yPercent: -15 }, { yPercent: 15, ease: "none", scrollTrigger: { trigger: ".pl-cal", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(".pl-gal-par", { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".pl-gal-left", start: "top bottom", end: "bottom top", scrub: true } });
      }

      // ── handwriting: scroll-written lettering on desktop, static below 992px
      if (desk) {
        el.querySelectorAll<SVGSVGElement>("[data-write-scroll] svg").forEach((s) => { const w = centerlineWrite(s, { mode: "scroll", reduced }); kills.push(w.kill); });
        el.querySelectorAll<SVGSVGElement>(".pl-join").forEach((s) => {
          const w = centerlineWrite(s, { mode: "hover", hoverTarget: s.closest(".pl-run, .pl-cal-slide"), reduced });
          kills.push(w.kill);
        });
        el.querySelectorAll<SVGSVGElement>(".pl-shop").forEach((s) => {
          const w = centerlineWrite(s, { mode: "hover", hoverTarget: s.closest(".pl-kit-card, .pl-line-item"), reduced });
          kills.push(w.kill);
        });
      }
      // routes draw when their card reaches 80% of the screen, the second .5s later
      el.querySelectorAll<SVGSVGElement>(".pl-route").forEach((s, i) => kills.push(drawRoutes(s, { delay: i * 0.5, reduced })));
      // footer wordmark script: stroke draw on scroll (phones too)
      const fs = el.querySelector<SVGSVGElement>(".pl-foot-script svg");
      if (fs) { const w = centerlineWrite(fs, { mode: "scroll", start: "top 85%", duration: 2, reduced }); kills.push(w.kill); }

      // ── footer call to action: Ready? and the wordmark sharpen from blur(20px)
      const cta = el.querySelectorAll(".pl-ready, .pl-foot-word");
      if (!reduced && cta.length) {
        gsap.set(cta, { autoAlpha: 0, filter: "blur(20px)" });
        ScrollTrigger.create({
          trigger: ".pl-foot-cta-head", start: "top 80%", once: true,
          onEnter: () => {
            const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
            tl.to(cta, { autoAlpha: 1, duration: 1, stagger: 0.15 }, 0).to(cta, { filter: "blur(0px)", duration: 2.2, stagger: 0.15 }, "<");
          },
        });
      }

      // ── category slider: photo slides in from the right with a 1.05 settle, heading chars drop and rise
      const wrap = el.querySelector<HTMLElement>(".pl-cat");
      if (wrap) {
        const imgs = Array.from(wrap.querySelectorAll<HTMLElement>(".pl-cat-img"));
        const heads = Array.from(wrap.querySelectorAll<HTMLElement>(".pl-cat-h"));
        const btns = Array.from(wrap.querySelectorAll<HTMLElement>(".pl-cat-btn"));
        const splits = heads.map((h) => SplitText.create(h, { type: "chars", mask: "chars" }));
        imgs.forEach((im, i) => gsap.set(im, { xPercent: i === 0 ? 0 : 100, scale: i === 0 ? 1 : 1.05 }));
        splits.forEach((s, i) => gsap.set(s.chars, { yPercent: i === 0 ? 0 : 110 }));
        btns.forEach((b, i) => gsap.set(b, { yPercent: i === 0 ? 0 : 110 }));
        let cur = 0, busy = false, queued = 0;
        const go = (n: number) => {
          n = ((n % imgs.length) + imgs.length) % imgs.length;
          if (n === cur) { busy = false; return check(); }
          busy = true;
          const outTotal = 0.9 + splits[cur].chars.length * 0.015, inAt = outTotal * 0.85;
          const d = reduced ? 0.001 : 1;
          const tl = gsap.timeline({ onComplete: () => { busy = false; cur = n; check(); } });
          tl.to(imgs[cur], { xPercent: 100, scale: 1.05, duration: 1 * d, ease: sliderOut }, 0)
            .set(imgs[n], { xPercent: 100, scale: 1.05 }, 0)
            .to(imgs[n], { xPercent: 0, scale: 1, duration: 1.2 * d, ease: sliderIn }, inAt * d)
            .to(splits[cur].chars, { yPercent: 110, duration: 0.9 * d, ease: sliderOut, stagger: 0.015 * d }, 0)
            .set(splits[n].chars, { yPercent: 110 }, 0)
            .to(splits[n].chars, { yPercent: 0, duration: 1.1 * d, ease: sliderIn, stagger: 0.025 * d }, inAt * d)
            .to(btns[cur], { yPercent: 110, duration: 0.9 * d, ease: sliderOut }, 0.08 * d)
            .set(btns[n], { yPercent: 110 }, 0)
            .to(btns[n], { yPercent: 0, duration: 1.1 * d, ease: sliderIn }, (inAt + 0.08) * d);
        };
        const check = () => { if (!queued) return; const q = queued; queued = 0; go(cur + q); };
        const click = (dir: number) => { if (busy) queued += dir; else go(cur + dir); };
        const prev = wrap.querySelector(".pl-arrow--prev"), next = wrap.querySelector(".pl-arrow--next");
        const p = () => click(-1), nx = () => click(1);
        prev?.addEventListener("click", p); next?.addEventListener("click", nx);
        kills.push(() => { prev?.removeEventListener("click", p); next?.removeEventListener("click", nx); splits.forEach((s) => s.revert()); });
      }
    }, el);
    kills.push(() => ctx.revert());

    // arrow buttons: frost clears, a hairline ring grows and the circle swells 1.06 on hover
    const amm = gsap.matchMedia();
    amm.add("(hover: hover) and (pointer: fine)", () => {
      const offs: (() => void)[] = [];
      el.querySelectorAll<HTMLElement>(".pl-arrow").forEach((a) => {
        gsap.set(a, { backdropFilter: "blur(25px)", borderWidth: 0, borderStyle: "solid", borderColor: "rgba(255,255,255,0)", scale: 1 });
        const tl = gsap.timeline({ paused: true })
          .to(a, { backdropFilter: "blur(0px)", duration: 0.5, ease: arrowEases.blur }, 0)
          .to(a, { borderColor: "rgba(255,255,255,0.3)", duration: 0.5, ease: arrowEases.in }, 0)
          .to(a, { borderWidth: 1, duration: 0.7, ease: arrowEases.out }, 0.05)
          .to(a, { scale: 1.06, duration: 0.7, ease: arrowEases.out }, 0);
        const on = () => tl.timeScale(1).play(), off = () => tl.timeScale(1.4).reverse();
        a.addEventListener("mouseenter", on); a.addEventListener("mouseleave", off);
        offs.push(() => { a.removeEventListener("mouseenter", on); a.removeEventListener("mouseleave", off); tl.kill(); });
      });
      return () => offs.forEach((f) => f());
    });
    kills.push(() => amm.revert());

    kills.push(wireScribbleButtons(el));
    kills.push(drawUnderline(el));


    // phone menu: veil fades, logo and links sharpen out of blur while their letters rise
    const burger = el.querySelector<HTMLElement>("[data-burger]");
    if (burger) {
      const bg = burger.querySelector(".pl-burger-bg"), logo = burger.querySelector(".pl-burger-logo"), foot = burger.querySelector(".pl-burger-foot");
      const links = Array.from(burger.querySelectorAll<HTMLElement>(".pl-burger-link"));
      const top = el.querySelector<HTMLElement>(".pl-burger-line--top"), bot = el.querySelector<HTMLElement>(".pl-burger-line--bot");
      const splits = links.map((l) => SplitText.create(l.querySelector("span")!, { type: "chars", mask: "chars" }));
      gsap.set(bg, { opacity: 0 }); gsap.set([logo, foot, ...links], { opacity: 0, filter: "blur(20px)" });
      splits.forEach((s) => gsap.set(s.chars, { yPercent: 110 }));
      let open = false, busy = false, otl: gsap.core.Timeline | null = null;
      const move = () => { const ih = (top?.parentElement?.offsetHeight ?? 16), lh = top?.offsetHeight ?? 2; return (ih - lh) / 2; };
      menuApi.current = {
        open: () => {
          if (busy || open) return;
          busy = true; open = true; setMenu(true); lenis?.stop();
          otl?.kill();
          const d = move();
          otl = gsap.timeline({ defaults: { ease: "power2.out" }, onComplete: () => { busy = false; } })
            .to(bg, { opacity: 1, duration: 0.5 }, 0)
            .to(top, { y: d, rotation: 45, duration: 0.5, ease: "power2.inOut" }, 0.1)
            .to(bot, { y: -d, rotation: -45, duration: 0.5, ease: "power2.inOut" }, 0.1)
            .to(logo, { opacity: 1, filter: "blur(0px)", duration: 1 }, 0.2)
            .to(links, { opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.08 }, 0.3)
            .to(foot, { opacity: 1, filter: "blur(0px)", duration: 1 }, 0.7);
          splits.forEach((s, i) => otl!.to(s.chars, { yPercent: 0, duration: 0.9, ease: sliderIn, stagger: 0.025 }, 0.3 + i * 0.08));
        },
        close: (cb) => {
          if (busy || !open) { cb?.(); return; }
          busy = true; open = false;
          otl?.kill();
          otl = gsap.timeline({ defaults: { ease: "power2.in" }, onComplete: () => { setMenu(false); lenis?.start(); busy = false; cb?.(); } })
            .to([logo, foot], { opacity: 0, filter: "blur(20px)", duration: 0.4 }, 0)
            .to(links, { opacity: 0, filter: "blur(20px)", duration: 0.4 }, 0.1)
            .to(top, { y: 0, rotation: 0, duration: 0.5, ease: "power2.inOut" }, 0.2)
            .to(bot, { y: 0, rotation: 0, duration: 0.5, ease: "power2.inOut" }, 0.2)
            .to(bg, { opacity: 0, duration: 0.4 }, 0.4);
          splits.forEach((s, i) => otl!.to(s.chars, { yPercent: 110, duration: 0.4, ease: sliderOut, stagger: 0.015 }, i * 0.03));
        },
      };
      const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { menuApi.current?.close(); setCredit(false); } };
      document.addEventListener("keydown", esc);
      kills.push(() => { document.removeEventListener("keydown", esc); splits.forEach((s) => s.revert()); otl?.kill(); });
    }

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    kills.push(() => window.removeEventListener("load", refresh));

    return () => {
      kills.reverse().forEach((f) => { try { f(); } catch { /* */ } });
      document.documentElement.classList.remove("pl-doc", "pl-lock");
    };
  }, []);

  const toggleMenu = () => (menu ? menuApi.current?.close() : menuApi.current?.open());
  const menuGo = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    menuApi.current?.close(() => {
      const t = root.current?.querySelector(href) as HTMLElement | null;
      if (!t) return;
      if (lenisRef.current) lenisRef.current.scrollTo(t, { duration: 2 }); else t.scrollIntoView();
    });
  };

  return (
    <div className={`pl ${menu ? "is-menu" : ""}`} ref={root}>
      <style>{scribbleButtonCss + drawUnderlineCss}</style>

      <div className="pl-loader" aria-hidden="true">
        <div className="pl-loader-bg" />
        <div className="pl-loader-content">
          <h2 className="pl-h2 pl-loader-text">{BRAND.loader}</h2>
          <span className="pl-loader-logo"><Wordmark /></span>
        </div>
      </div>

      <div className="pl-cursor" aria-hidden="true"><div className="pl-cursor-bg" /></div>

      <main>
        {/* ── hero */}
        <section className="pl-hero">
          <div className="pl-hero-bg">
            <picture>
              <source media="(max-width: 767px)" srcSet="/paceline/hero-m.jpg" />
              <img src="/paceline/hero.jpg" alt="Three runners silhouetted against a blue dusk sky" />
            </picture>
          </div>
          <div className="pl-hero-c">
            <div className="pl-nav">
              <div className="pl-nav-c">
                <a href="#" className="pl-logo" aria-label="Paceline home"><Mark className="pl-logo-mark" /><Wordmark /></a>
                <NavLinks className="pl-links--nav" />
                <button className="pl-burger" type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={toggleMenu}>
                  <span className="pl-burger-icon"><span className="pl-burger-line pl-burger-line--top" /><span className="pl-burger-line pl-burger-line--bot" /></span>
                </button>
              </div>
            </div>
            <h1 className="pl-h1">
              <span className="pl-h1-inner">
                <span className="pl-h1-l">{HERO.lines[0]}</span>
                <span className="pl-h1-l pl-h1-l2">{HERO.lines[1]}</span>
                <span className="pl-h1-word"><Wordmark /></span>
              </span>
              <span className="pl-h1-script"><Script text={BRAND.script} w={150} h={90} size={76} y={68} /></span>
            </h1>
            <div className="pl-sig">
              <Script className="pl-sig-svg" text="Mara L." w={170} h={100} size={64} y={66} font="var(--pl-sign)" />
              <div className="pl-sig-text">
                <p className="pl-btn-t">{BRAND.founder}</p>
                <p>{BRAND.founderRole}</p>
              </div>
            </div>
            <div className="pl-hero-run">
              <span className="pl-tag pl-tag--phone"><span className="pl-mono-s">Next Run</span></span>
              <div className="pl-hero-bar">
                <div className="pl-hero-bar-in">
                  <span className="pl-tag pl-tag--desk"><span className="pl-mono-s">Next Run</span></span>
                  <Flag className="pl-flag" />
                  <p className="pl-btn-t">{NEXT_RUN.city} <DateBits r={NEXT_RUN} cls="pl-dim5" /></p>
                </div>
                <ScribbleButton label="Join the Run" href="#runs" variant="black" />
              </div>
            </div>
          </div>
        </section>

        {/* ── phone menu */}
        <div className="pl-burger-panel" data-burger data-lenis-prevent aria-hidden={!menu}>
          <div className="pl-burger-bg" />
          <div className="pl-burger-content">
            <div className="pl-burger-logo"><Wordmark /></div>
            <nav className="pl-burger-links">
              {NAV.map((n) => (
                <a key={n.label} href={n.href} className="pl-burger-link" onClick={menuGo(n.href)} tabIndex={menu ? 0 : -1}><span className="pl-h3">{n.label}</span></a>
              ))}
            </nav>
            <div className="pl-burger-foot">
              <div className="pl-burger-next"><i /><span><Flag className="pl-flag" /><span className="pl-btn-t">Next Run</span></span><i /></div>
              <div className="pl-burger-run">
                <h2 className="pl-h4">{NEXT_RUN.city}</h2>
                <DateBits r={NEXT_RUN} cls="pl-h4 pl-dim" />
              </div>
              <ScribbleButton label="View Run Details" href="#runs" variant="bar" onClick={menuGo("#runs")} />
            </div>
          </div>
        </div>

        {/* ── runs */}
        <section id="runs" className="pl-runs">
          <div className="pl-container pl-runs-c">
            <h2 className="pl-h1x">{RUNS_INTRO.title[0]}<br /><span className="pl-dark">{RUNS_INTRO.title[1]}</span></h2>
            <div className="pl-runs-w">
              <div className="pl-runs-text">
                <h3 className="pl-h3">{RUNS_INTRO.sub}</h3>
                <div className="pl-runs-script" data-write-scroll><Script text={RUNS_INTRO.script} w={230} h={70} size={52} color="#c75d5f" /></div>
              </div>
              <div className="pl-runs-marks pl-mono-s">
                <span className="pl-runs-m1"><Flag className="pl-flag pl-flag--s" />{RUNS_INTRO.marks[0]}<i />{RUNS_INTRO.marks[1]}</span>
                <span className="pl-runs-m2">{RUNS_INTRO.marks[2]}</span>
                <span className="pl-runs-m3">{RUNS_INTRO.marks[3]}</span>
              </div>
              <div className="pl-runs-list">
                {UPCOMING.map((r) => <RunCard key={r.city} r={r} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ── calendar */}
        <section id="calendar" className="pl-cal">
          <div className="pl-cal-bg">
            <picture>
              <source media="(max-width: 767px)" srcSet="/paceline/calendar-m.jpg" />
              <img src="/paceline/calendar.jpg" alt="A runner tying a shoe on a city pavement" />
            </picture>
            <div className="pl-cal-grad" />
          </div>
          <div className="pl-container pl-cal-c">
            <div className="pl-cal-header">
              <h2 className="pl-display">Calendar</h2>
              <div className="pl-cal-sub">
                <div className="pl-cal-line" />
                <p className="pl-h4 pl-cal-subt">{CALENDAR_SUB}</p>
              </div>
            </div>
          </div>
          <div className="pl-cal-group" aria-label="Calendar runs">
            <div className="pl-cal-row">
              <div className="pl-cal-list">
                {CALENDAR.map((r) => <CalCard key={r.city + r.day} r={r} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ── mission */}
        <section id="about" className="pl-mission">
          <div className="pl-container">
            <div className="pl-mission-h pl-grid">
              <h3 className="pl-h3 pl-dark pl-mission-l">{MISSION.label}</h3>
              <h2 className="pl-h3 pl-mission-t">{MISSION.text}</h2>
            </div>
            <div className="pl-gal pl-grid">
              <div className="pl-gal-item pl-gal-left"><div className="pl-gal-par"><img src="/paceline/mission-a.jpg" alt="A runner in a grey hoodie looking out over hills" /></div></div>
              <div className="pl-gal-item pl-gal-small">
                <img src="/paceline/mission-b.jpg" alt="A runner climbing stadium steps" />
                <div className="pl-gal-cta">
                  <p className="pl-btn-t">{MISSION.cta} <span className="pl-dim5">paceline®</span></p>
                  <ScribbleButton label="Join the Run" href="#calendar" variant="base" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── kit */}
        <section id="kit" className="pl-kit">
          <div className="pl-container pl-kit-c">
            <div className="pl-kit-h">
              <h2 className="pl-h2">{KIT.title.map((l, i) => <span key={i}>{l}{i < KIT.title.length - 1 && <br />}</span>)}</h2>
              <div className="pl-kit-tag">
                <p className="pl-mono-l">{KIT.tag}</p>
                <div className="pl-kit-script" data-write-scroll><Script text={KIT.script} w={150} h={58} size={40} color="#c75d5f" /></div>
              </div>
            </div>
            <div className="pl-kit-grid">
              <a className="pl-kit-card" href="#kit">
                <div className="pl-kit-card-img"><img src={KIT.feature.img} alt="A rust wind shell jacket" /></div>
                <div className="pl-kit-card-h"><p className="pl-btn-t">{KIT.feature.name}</p><p className="pl-dim5">{KIT.feature.price} (sample)</p></div>
                <div className="pl-kit-card-f">
                  <Script className="pl-shop" text="Shop now" w={160} h={56} size={40} color="#c75d5f" />
                  <span className="pl-tag pl-tag--gray"><span className="pl-mono-s">{KIT.feature.tag}</span></span>
                </div>
              </a>
              <div className="pl-kit-card pl-cat">
                <div className="pl-cat-imgs">
                  {KIT.categories.map((c, i) => <img key={c.name} className="pl-cat-img" src={c.img} alt="" style={{ zIndex: i === 0 ? 1 : 0 }} />)}
                </div>
                <div className="pl-cat-c">
                  <p className="pl-dim5 pl-cat-label">Popular Categories</p>
                  <div className="pl-cat-hm">
                    {KIT.categories.map((c, i) => <h3 key={c.name} className={`pl-display pl-cat-h ${i ? "is-stack" : ""}`}>{c.name}</h3>)}
                  </div>
                </div>
                <div className="pl-cat-bottom">
                  <div className="pl-cat-bm">
                    {KIT.categories.map((c, i) => <ScribbleButton key={c.name} label={c.cta} href="#kit" variant="base" className={`pl-cat-btn ${i ? "is-stack" : ""}`} />)}
                  </div>
                  <div className="pl-cat-arrows">
                    <button className="pl-arrow pl-arrow--prev" type="button" aria-label="Previous category"><Arrow dir="left" /></button>
                    <button className="pl-arrow pl-arrow--next" type="button" aria-label="Next category"><Arrow /></button>
                  </div>
                </div>
              </div>
            </div>
            <div className="pl-line">
              {KIT.lineup.map((p) => (
                <a key={p.name} href="#kit" className={`pl-line-item ${p.hide ? `is-hide-${p.hide}` : ""}`}>
                  <div className="pl-line-h"><p className="pl-btn-t">{p.name}</p><p className="pl-dim5">{p.price} (sample)</p></div>
                  <img src={p.img} alt="" />
                  <Script className="pl-shop pl-shop--s" text="Shop now" w={160} h={56} size={40} color="#c75d5f" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── footer */}
        <footer className="pl-foot">
          <div className="pl-container pl-foot-c">
            <div className="pl-foot-nav">
              <NavLinks />
              <Mark className="pl-foot-mark" />
              <div className="pl-links pl-links--end">
                <a href="#" data-du className="pl-link" onClick={(e) => e.preventDefault()}><span className="pl-social"><Camera className="pl-cam" />{BRAND.social}</span><span data-du-box /></a>
              </div>
            </div>
            <div className="pl-foot-cta">
              <div className="pl-foot-cta-head">
                <h3 className="pl-display pl-dark pl-ready">{FOOTER.ready}</h3>
                <div className="pl-foot-cta-bottom">
                  <span className="pl-foot-word"><Wordmark /></span>
                  <span className="pl-foot-script"><Script text={BRAND.script} w={150} h={90} size={76} y={68} /></span>
                </div>
              </div>
              <ScribbleButton label="Join the Run" href="#calendar" variant="base" />
            </div>
            <div className="pl-foot-bottom">
              <div className="pl-foot-row pl-grid">
                <p className="pl-btn-t pl-foot-join">{FOOTER.join}</p>
                <p className="pl-foot-body">{FOOTER.body}</p>
                <form className="pl-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                  {sent ? (
                    <p className="pl-form-done">Thanks. This is a design replica, so nothing was sent.</p>
                  ) : (
                    <>
                      <label className="sfb-sr" htmlFor="pl-email">Email</label>
                      <input id="pl-email" className="pl-field" type="email" required placeholder="Your email..." />
                      <ScribbleButton label="Sign up" type="submit" variant="field" className="pl-form-btn" />
                    </>
                  )}
                </form>
              </div>
              <div className="pl-foot-row pl-foot-row--last pl-grid">
                <p className="pl-btn-t pl-dim68 pl-foot-copy">© 2027, paceline® (sample)</p>
                <div className="pl-foot-links">
                  {FOOTER.legal.map((l) => <a key={l} href="#" data-du className="pl-link" onClick={(e) => e.preventDefault()}><span className="pl-dim68">{l}</span><span data-du-box /></a>)}
                </div>
                <div className="pl-foot-links pl-foot-links--stretch">
                  <a href={`mailto:${BRAND.email}`} data-du className="pl-link"><span className="pl-dim68">{BRAND.email}</span><span data-du-box /></a>
                  <div className="pl-credit-wrap">
                    <button type="button" data-du className="pl-link" onClick={() => setCredit((c) => !c)} aria-expanded={credit}><span className="pl-dim68">Site Credits</span><span data-du-box /></button>
                    <div className={`pl-credit ${credit ? "is-open" : ""}`} role="dialog" aria-label="Site credits">
                      <p>{FOOTER.note}</p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="pl-foot-note">{FOOTER.note}</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
