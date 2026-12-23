"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { lineRise } from "@/lib/patterns/line-rise";
import { makeSmokeField } from "@/lib/patterns/smoke-field";
import { frostWindow } from "@/lib/patterns/frost-window";
import { BRAND, PRACTITIONER, NAV, STATS, FOCUS, STEPS, FOUNDATIONS, POSTS, DISCLAIMER } from "./content";

/* ---------- original SVG pieces ---------- */
function Mono({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M13.5 9.5v21M11 9.5h6.5c6.6 0 10.5 4.3 10.5 10.5s-3.9 10.5-10.5 10.5H11" />
        <path d="M16.5 27.5c.4-5.6 3.6-9 9-10.1-.3 5.6-3.6 9.2-9 10.1z" />
        <path d="M16.5 27.5c2.4-2.9 4.6-4.8 7.2-6.4" />
      </g>
    </svg>
  );
}
function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <path d="M4.5 18.5C4.8 10.8 9.6 5.6 19.5 5c-.4 9.4-5.6 14.3-15 13.5z" /><path d="M4.5 18.5C8 14 11.4 11 15.5 9" />
      </g>
    </svg>
  );
}
function Arrow() {
  return <svg className="dh-arw" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 16.5l9-9M9 7.5h7.5V15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function Icon({ name, className = "" }: { name: string; className?: string }) {
  const p: Record<string, ReactNode> = {
    figure: <><circle cx="32" cy="12" r="5" pathLength={1} /><path d="M10 22c8 5 14 6 22 6s14-1 22-6M32 28v14M32 42l-9 14M32 42l9 14" pathLength={1} /></>,
    leaf: <><path d="M32 56C16 46 10 30 14 12c10 2 18 10 18 22 0-12 8-20 18-22 4 18-2 34-18 44z" pathLength={1} /><path d="M32 56V30M18 36c6 2 10 6 14 12M46 36c-6 2-10 6-14 12" pathLength={1} /></>,
    drop: <><path d="M32 8C24 22 16 30 16 40a16 16 0 0032 0c0-10-8-18-16-32z" pathLength={1} /><path d="M24 42c0 5 3 8 8 9M10 54c8-4 14-4 22 0s14 4 22 0" pathLength={1} /></>,
  };
  return <svg className={`dh-ico ${className}`} viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{p[name]}</g></svg>;
}
function Social({ k }: { k: "ig" | "yt" | "fb" }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="2">
      {k === "ig" && <><rect x="6" y="6" width="24" height="24" rx="7" /><circle cx="18" cy="18" r="5.5" /><circle cx="25" cy="11" r="1" fill="currentColor" /></>}
      {k === "yt" && <><rect x="4" y="9" width="28" height="18" rx="6" /><path d="M15 13.5v9l8-4.5z" fill="currentColor" /></>}
      {k === "fb" && <><circle cx="18" cy="18" r="13" /><path d="M20 30V17h4M16 21h8M20 17c0-3 1-4.5 4-4.5" /></>}
    </g></svg>
  );
}

function Cta({ children, variant = "", href = "#" }: { children: ReactNode; variant?: string; href?: string }) {
  return (
    <a href={href} className={`dh-cta ${variant}`} onClick={(e) => e.preventDefault()}>
      <span className="dh-cta-t">{children}</span>
      <span className="dh-cta-c"><span className="dh-cta-d" /><span className="dh-cta-a a1"><Arrow /></span><span className="dh-cta-a a2"><Arrow /></span></span>
    </a>
  );
}
function TitleRow({ children, light = false, plain = false }: { children: ReactNode; light?: boolean; plain?: boolean }) {
  return (
    <div className={`dh-trow${light ? " is-light" : ""}${plain ? " is-plain" : ""}`} data-fade>
      <LeafMark className="dh-trow-i" /><span className="dh-label">{children}</span>{!plain && <i className="dh-trow-b" data-border />}
    </div>
  );
}
const br = (s: string) => s.split("\n").flatMap((l, i) => (i ? [<br key={i} />, l] : [l]));

function Paren({ items, kind }: { items: string[]; kind: string }) {
  if (kind === "full") return <div className="dh-items is-full"><span>(</span>{items.map((t) => <span key={t}>{t}</span>)}<span>)</span></div>;
  const list = kind === "pair" ? [items[0], ...items] : items;
  return <div className={`dh-items is-${kind}`}>{list.map((t, k) => <div className={`dh-item${kind === "pair" && k === 0 ? " ghost" : ""}`} key={k}><span>(</span><span>{t}</span><span>)</span></div>)}</div>;
}
function Progress({ on }: { on: number }) {
  return <div className="dh-prog">{Array.from({ length: 6 }, (_, i) => <i key={i} className={i < on ? "on" : ""} />)}</div>;
}

/* ---------- blog slider (loop, 2s autoplay, 900ms slides, 20px gap) ---------- */
function Journal() {
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(POSTS.length);
  const [anim, setAnim] = useState(true);
  const auto = useRef(true);
  const busy = useRef(false);
  const all = [...POSTS, ...POSTS, ...POSTS];
  const go = (d: number) => { if (busy.current) return; busy.current = true; setAnim(true); setI((v) => v + d); };
  useEffect(() => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) return;
    const id = setInterval(() => { if (auto.current && document.visibilityState === "visible") go(1); }, 2900);
    return () => clearInterval(id);
  }, []);
  const onEnd = () => {
    busy.current = false;
    if (i >= POSTS.length * 2 || i < POSTS.length) { setAnim(false); setI((v) => ((v - POSTS.length) % POSTS.length + POSTS.length) % POSTS.length + POSTS.length); }
  };
  return (
    <div className="dh-blog-r">
      <div className="dh-swiper">
        <div ref={track} className="dh-track" onTransitionEnd={(e) => { if (e.target === track.current) onEnd(); }}
          style={{ transform: `translate3d(calc(${-i} * (var(--sw) + 20px)), 0, 0)`, transition: anim ? "transform .9s ease" : "none" }}>
          {all.map((p, k) => (
            <a href="#" className="dh-slide" key={k} onClick={(e) => e.preventDefault()} aria-hidden={k < POSTS.length || k >= POSTS.length * 2 ? true : undefined} tabIndex={k < POSTS.length || k >= POSTS.length * 2 ? -1 : undefined}>
              <div className="dh-slide-pic"><img src={p.img} alt="" loading="lazy" /><i className="dh-slide-ov" /><span className="dh-badge">{p.tag}</span></div>
              <h3 className="dh-slide-t">{p.title}</h3>
            </a>
          ))}
        </div>
      </div>
      <div className="dh-blog-b">
        <p className="dh-body m-only">Want more like this?</p>
        <Cta>Read the Full Journal</Cta>
        <div className="dh-arrows">
          <button aria-label="Previous" onClick={() => { auto.current = false; go(-1); }}><svg viewBox="0 0 16 16"><path d="M10 3L5 8l5 5M5 8h9" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg></button>
          <button aria-label="Next" onClick={() => { auto.current = false; go(1); }}><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5M11 8H2" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg></button>
        </div>
      </div>
    </div>
  );
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const L = lenisRef.current;
    if (L) (menu ? L.stop() : L.start());
  }, [menu]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 768px)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const $ = <T extends Element = HTMLElement>(s: string) => R.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(R.querySelectorAll(s)) as T[];
    const em = () => parseFloat(getComputedStyle(R).fontSize);
    const kills: (() => void)[] = [];
    if (RM) R.classList.add("rm");

    // smoke (hero second screen and footer)
    $$<HTMLCanvasElement>("[data-smoke]").forEach((c, k) => {
      const s = makeSmokeField(c, k === 0
        ? { base: "#2b1b11", smoke: "#a3876b", glow: "#e6d6c2", seed: 2.3, zoom: 0.95, density: 0.9, vignette: 0.55, speed: 0.03, haze: 0.55 }
        : { base: "#140d08", smoke: "#6f5c4a", glow: "#e0d3c3", seed: 7.1, zoom: 0.6, density: 0.42, vignette: 0.7, speed: 0.025, rise: 1.3, haze: 0.15 });
      kills.push(s.dispose);
    });
    // frosted foundations panels with a clear window
    $$("[data-frost]").forEach((p) => { const hole = p.parentElement!.querySelector<HTMLElement>("[data-hole]"); if (hole) kills.push(frostWindow(p, hole, { radius: 0.75 * em(), panelRadius: em(), minWidth: 768 })); });

    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis({ duration: 2.4, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); lenisRef.current = null; });
    }

    // phone header: hide on the way down, back on the way up (plain listener, Lenis-safe)
    let lastY = scrollY;
    const head = $(".dh-nav");
    const onScroll = () => {
      const y = scrollY;
      if (innerWidth <= 767) { if (y > lastY && y > 50) head.classList.add("is-up"); else if (y < lastY) head.classList.remove("is-up"); }
      else head.classList.remove("is-up");
      lastY = y;
    };
    addEventListener("scroll", onScroll, { passive: true });
    kills.push(() => removeEventListener("scroll", onScroll));

    if (RM) { R.classList.add("is-in"); return () => kills.forEach((k) => k()); }

    let alive = true;
    const ctx = gsap.context(() => {
      /* ---------- load ---------- */
      const tl = gsap.timeline();
      tl.fromTo(".dh-nav", { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "sine.out" }, 0.1);
      tl.fromTo(".dh-hero-bg img", { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1, ease: "sine.out" }, 0);
      tl.fromTo(".dh-stat, .dh-hero-sub .dh-cta", { opacity: 0, yPercent: 50 }, { opacity: 1, yPercent: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" }, 0.7);
      $$(".dh-stat .dh-ico").forEach((s, k) => tl.fromTo(s.querySelectorAll("path,circle"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: k ? 2.42 : 2.23, ease: "power1.inOut" }, 0.5 + k * 0.1));
      kills.push(lineRise(R, { selector: ".dh-hero h1", from: 50, mask: false, each: 0.15, duration: 0.6, ease: "power1.out", delay: 0.5, enter: 1.5 }));
      kills.push(lineRise(R, { selector: ".dh-hero-txt", from: 100, each: 0.05, duration: 0.6, ease: "power1.out", delay: 1, enter: 1.5 }));
      (document.fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(() => { if (alive) R.classList.add("is-in"); }));

      /* ---------- hero scroll ---------- */
      if (desk) {
        gsap.to(".dh-hero-sec", { y: () => -20 * em(), ease: "none", scrollTrigger: { trigger: ".dh-hero-wrap", start: "top top", end: "center top", scrub: 0.8, invalidateOnRefresh: true } });
      } else {
        gsap.to(".dh-hero-sec", { y: () => 10 * em(), ease: "none", scrollTrigger: { trigger: ".dh-hero-wrap", start: "top top", end: "center top", scrub: 0.8, invalidateOnRefresh: true } });
        gsap.to(".dh-hero-sub", { y: () => -5 * em(), ease: "none", scrollTrigger: { trigger: ".dh-hero-wrap", start: "top top", end: "center top", scrub: 0.8, invalidateOnRefresh: true } });
        const line = $(".dh-hsl-line"), first = $(".dh-hsl-block");
        gsap.to(line, { x: () => -first.offsetWidth, duration: 10, ease: "none", repeat: -1 });
      }

      /* ---------- smoke philosophy: parallax background, steps fade through ---------- */
      if (desk) gsap.to(".dh-phil-bg", { y: () => -20 * em(), ease: "none", scrollTrigger: { trigger: ".dh-phil", start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true } });
      $$(".dh-phil-step").forEach((s, k, arr) => {
        const last = k === arr.length - 1;
        const [a, b, c, d, yEnd, yTo] = desk ? [0.4, 0.55, 0.65, 0.8, last ? 1 : 0.8, last ? 30 : 20] : [0.2, 0.45, last ? 2 : 0.55, 0.7, last ? 1 : 0.8, 30];
        const t = gsap.timeline({ scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
        t.set(s, { opacity: 0, y: 0 }, 0)
          .to(s, { opacity: 1, duration: b - a, ease: "none" }, a)
          .to(s, { y: () => yTo * em(), duration: yEnd - a, ease: "none" }, a);
        if (!last) t.to(s, { opacity: 0, duration: d - c, ease: "none" }, c);
        t.set({}, {}, 1);
      });

      /* ---------- generic reveals ---------- */
      $$("[data-fade]").forEach((el) => gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.8, ease: "sine.out", scrollTrigger: { trigger: el, start: "top 75%", once: true } }));
      $$("[data-border]").forEach((el) => gsap.fromTo(el, { width: "0%" }, { width: "100%", duration: 1, ease: "power1.out", scrollTrigger: { trigger: el.parentElement!, start: "top 75%", once: true } }));
      kills.push(lineRise(R, { selector: "[data-title]", from: 50, mask: false, each: 0.1, duration: 0.6, ease: "power1.out", enter: 0.75 }));
      kills.push(lineRise(R, { selector: "[data-lines]", from: 100, each: 0.1, duration: 0.9, ease: "power1.out", enter: 0.8 }));

      /* ---------- areas of focus: photo settles, frosted label follows the pointer ---------- */
      $$(".dh-card").forEach((c) => gsap.fromTo(c.querySelector("img"), { scale: 1.1 }, { scale: 1, duration: 0.4, ease: "power1.out", scrollTrigger: { trigger: c, start: "top 75%", once: true } }));
      if (fine) {
        const pill = $(".dh-cc-pill");
        const qx = gsap.quickTo(pill, "x", { duration: 0.6, ease: "power3" }), qy = gsap.quickTo(pill, "y", { duration: 0.6, ease: "power3" });
        const mv = (e: PointerEvent) => { qx(e.clientX - innerWidth * 0.45); qy(e.clientY - innerHeight * 0.53); };
        addEventListener("pointermove", mv);
        kills.push(() => removeEventListener("pointermove", mv));
        $$(".dh-card").forEach((c) => {
          c.addEventListener("pointerenter", () => pill.classList.add("on"));
          c.addEventListener("pointerleave", () => pill.classList.remove("on"));
        });
      }

      /* ---------- the path forward: steps stack up as each photo arrives ---------- */
      if (desk) {
        const steps = $$(".dh-step"), thumbs = $$(".dh-thumb-pic"), tTitle = $(".dh-thumb-t"), idx = $(".dh-idx-n");
        const set = (k: number) => { tTitle.textContent = STEPS[k].thumb; idx.textContent = String(k + 1); };
        $$(".dh-pic").forEach((p, k) => {
          ScrollTrigger.create({
            trigger: p, start: "top 75%", end: "bottom 50%",
            onEnter: () => { steps[k].classList.add("on"); thumbs[k].classList.add("on"); set(k); },
            onEnterBack: () => { steps[k].classList.add("on"); thumbs[k].classList.add("on"); set(k); },
            onLeaveBack: () => { if (k > 0) { steps[k].classList.remove("on"); thumbs[k].classList.remove("on"); set(k - 1); } },
          });
          const box = p.querySelector(".dh-pic-box")!, img = p.querySelector("img")!, inner = p.querySelector(".dh-pic-in")!;
          const pt = gsap.timeline({ scrollTrigger: { trigger: p, start: "top 80%", once: true } });
          pt.fromTo(box, { width: "10em", height: "10em" }, { width: "38.75em", height: "50em", duration: 0.8, ease: "power1.out", clearProps: "width,height" }, 0)
            .fromTo(img, { scale: 1.1 }, { scale: 1, duration: 0.6, ease: "power1.out" }, 0.2)
            .fromTo(inner, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "sine.out" }, 0.6);
          gsap.fromTo(img, { y: () => -6.25 * em() }, { y: () => 6.25 * em(), ease: "none", immediateRender: false, scrollTrigger: { trigger: p, start: "top bottom", end: "bottom top", scrub: 0.8, invalidateOnRefresh: true } });
        });
        gsap.fromTo(".dh-bar i", { height: "0%" }, { height: "100%", ease: "none", scrollTrigger: { trigger: ".dh-pics", start: "top 65%", end: "bottom 90%", scrub: 0.8 } });
      }

      /* ---------- footer: the block rises out of the page and the smoke sinks ---------- */
      if (desk) {
        gsap.fromTo(".dh-foot", { y: () => -15 * em() }, { y: 0, ease: "none", scrollTrigger: { trigger: ".dh-foot-wrap", start: "top bottom", end: "top 30%", scrub: 0.5, invalidateOnRefresh: true } });
        gsap.fromTo(".dh-foot-bg", { y: 0 }, { y: () => 15 * em(), ease: "none", scrollTrigger: { trigger: ".dh-foot-wrap", start: "top bottom", end: "bottom top", scrub: 0.5, invalidateOnRefresh: true } });
      }
    }, R);

    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => { alive = false; clearTimeout(t); ctx.revert(); kills.forEach((k) => k()); };
  }, []);

  const navLinks = NAV.map((n, k) => (
    <span key={n} className="dh-nl-w">{k > 0 && <i className="dh-dot" />}<a href="#" className="dh-nl" onClick={(e) => e.preventDefault()}>{n}</a></span>
  ));

  return (
    <div className="dhara" ref={root}>
      {/* ---------- header ---------- */}
      <nav className="dh-nav">
        <div className="dh-con dh-nav-in">
          <a href="#" className="dh-brand" aria-label={BRAND} onClick={(e) => e.preventDefault()}><Mono /></a>
          <div className="dh-links">{navLinks}</div>
          <div className="dh-nav-cta"><Cta variant="is-glass">Book a Consultation</Cta></div>
          <button className="dh-menu-btn" onClick={() => setMenu(true)} aria-expanded={menu}>Menu <i /></button>
        </div>
      </nav>
      <div className={`dh-mnav${menu ? " open" : ""}`} aria-hidden={!menu}>
        <div className="dh-mnav-h"><div className="dh-con dh-nav-in">
          <a href="#" className="dh-brand" aria-label={BRAND} onClick={(e) => e.preventDefault()}><Mono /></a>
          <button className="dh-menu-btn" onClick={() => setMenu(false)}>Close <i /></button>
        </div></div>
        <div className="dh-mnav-c">
          <div className="dh-mnav-links">
            <div className="dh-mnav-head">Discover</div>
            {NAV.map((n) => <a key={n} href="#" className="dh-mnl" onClick={(e) => { e.preventDefault(); setMenu(false); }}>{n}</a>)}
          </div>
          <div className="dh-mnav-bot">
            <div><div className="dh-mnav-head">Direct contact:</div><a className="dh-mlink" href="#" onClick={(e) => e.preventDefault()}>hello@dhara-ayurveda.example</a></div>
            <div><div className="dh-mnav-head">Social media:</div><div className="dh-soc">{(["ig", "yt", "fb"] as const).map((k) => <a key={k} href="#" aria-label={k} onClick={(e) => e.preventDefault()}><Social k={k} /></a>)}</div></div>
          </div>
        </div>
      </div>

      {/* frosted label that trails the pointer over the focus cards */}
      <div className="dh-cc" aria-hidden="true"><div className="dh-cc-pill">Explore This Focus</div></div>

      {/* ---------- hero ---------- */}
      <div className="dh-hero">
        <div className="dh-hero-wrap">
          <section className="dh-hero-sec">
            <div className="dh-hero-bg">
              <img className="d-only" src="/dhara/hero.jpg" alt={`${PRACTITIONER}, stock portrait of a fictional practitioner`} />
              <img className="m-only" src="/dhara/hero-m.jpg" alt="" />
              <i className="dh-hero-ov" />
            </div>
            <div className="dh-con"><div className="dh-h1w"><h1 className="dh-h1">Quiet ritual for everyday balance</h1></div></div>
            <div className="dh-con dh-hero-bot">
              <div className="dh-stats">
                {STATS.map((s) => (
                  <div className="dh-stat" key={s.title}><Icon name={s.icon} /><div><h2 className="dh-stat-t">{s.title}</h2><p className="dh-stat-s">{s.text}</p></div></div>
                ))}
              </div>
              <div className="dh-hero-sub">
                <p className="dh-hero-txt d-only">{PRACTITIONER} offers one-to-one Ayurvedic consultations by video, with gentle food, routine and lifestyle guidance shaped around your nature and the season you are in.</p>
                <p className="dh-hero-txt m-only">One-to-one Ayurvedic guidance, shaped around your nature.</p>
                <Cta>Discover Your Dosha</Cta>
              </div>
            </div>
          </section>
        </div>
      </div>
      <section className="dh-hsl m-only" aria-label="Practice notes">
        <div className="dh-hsl-line">
          {[0, 1].map((b) => (
            <div className="dh-hsl-block" key={b} aria-hidden={b ? true : undefined}>
              {STATS.map((s) => <div className="dh-stat" key={s.title}><Icon name={s.icon} /><div><h2 className="dh-stat-t">{s.title}</h2><p className="dh-stat-s">{s.text}</p></div></div>)}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- philosophy over smoke ---------- */}
      <div className="dh-phil">
        <section className="dh-phil-sec">
          <div className="dh-phil-bgw"><canvas className="dh-phil-bg" data-smoke /></div>
          <div className="dh-phil-blk">
            <div className="dh-phil-step g30">
              <TitleRow light>The Ayurvedic View</TitleRow>
              <h2 className="dh-h1 is-focused">Old Knowledge, Shaped Around You</h2>
            </div>
          </div>
          <div className="dh-phil-blk is-next">
            <div className="dh-phil-step g150">
              <TitleRow light>The Ayurvedic View</TitleRow>
              <p className="dh-sub40">In Ayurveda no two people are alike. What steadies one person can unsettle another, even when what they feel looks the same.</p>
            </div>
          </div>
          <div className="dh-phil-blk is-next">
            <div className="dh-phil-step g150">
              <TitleRow light>The Ayurvedic View</TitleRow>
              <div className="dh-g30">
                <p className="dh-sub30 sm22">{PRACTITIONER} looks at your constitution, where your balance sits today and the shape of your ordinary days, then builds a plan around you rather than a standard checklist: working with causes, not just the surface.</p>
                <Cta>Book a Private Consultation</Cta>
              </div>
            </div>
          </div>
          <div className="dh-phil-spacer" />
        </section>
      </div>

      {/* ---------- areas of focus ---------- */}
      <section className="dh-sec dh-focus">
        <div className="dh-con">
          <TitleRow>Areas of Focus</TitleRow>
          <div className="dh-grid2">
            <div className="dh-g30">
              <h2 className="dh-h2" data-title>Gentle Support for the Things You Feel Every Day</h2>
              <p className="dh-body" data-lines>Six areas of steady practice, drawn from tradition and refined through years of one-to-one sessions</p>
            </div>
          </div>
          <div className="dh-cards">
            {FOCUS.map((f) => (
              <a href="#" className="dh-card" key={f.title} onClick={(e) => e.preventDefault()}>
                <div className="dh-card-bg"><img src={f.img} alt="" loading="lazy" /><i /></div>
                <div className="dh-card-c">
                  <div className="dh-card-top"><div className="dh-card-ico"><Icon name={f.icon} /></div><h3 className="dh-sub30 med">{br(f.title)}</h3></div>
                  <p className="dh-t20 dh-card-txt">{f.text}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="dh-sec-cta" data-fade><Cta>See All 6 Areas of Focus</Cta></div>
        </div>
      </section>

      {/* ---------- your path forward ---------- */}
      <section className="dh-hwj">
        <div className="dh-con"><TitleRow>Your Wellness Journey</TitleRow></div>
        <div className="dh-con">
          <div className="dh-hwj-grid">
            <div className="dh-hwj-stickw">
              <div className="dh-hwj-stick">
                <div className="dh-hwj-l">
                  <div className="dh-g30">
                    <h2 className="dh-h2" data-title>A Path Shaped Around You</h2>
                    <p className="dh-body" data-fade>Five unhurried steps, from the first questionnaire to the follow-up sessions that keep the plan in tune with your life</p>
                  </div>
                  <div className="d-only" data-fade><Cta variant="is-outline">Start Your Wellness Journey</Cta></div>
                  <div className="dh-thumbs" data-fade>
                    <div className="dh-thumb-t">{STEPS[0].thumb}</div>
                    <div className="dh-thumb-pics">{STEPS.map((s, k) => <img key={s.n} className={`dh-thumb-pic${k === 0 ? " on" : ""}`} src={s.img} alt="" loading="lazy" />)}</div>
                  </div>
                </div>
                <div className="dh-hwj-c" data-fade>
                  <div className="dh-bar"><i /></div>
                  <div className="dh-steps">
                    {STEPS.map((s, k) => (
                      <div className={`dh-step s${k + 1}${k === 0 ? " on" : ""}`} key={s.n}>
                        <div className="dh-step-tb"><span className="dh-step-n">({s.n})</span><h3 className="dh-step-t">{br(s.title)}</h3></div>
                        <p className="dh-body">{s.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="dh-idx"><span className="dh-idx-n d-only">1</span><span className="d-only">/ 5 steps</span><span className="m-only">5 steps</span></div>
                  <div className="m-only dh-hwj-mcta" data-fade><Cta variant="is-outline">Start Your Wellness Journey</Cta></div>
                </div>
              </div>
            </div>
            <div className="dh-pics">
              {STEPS.map((s) => (
                <div className="dh-pic" key={s.n}>
                  <div className="dh-pic-box"><img src={s.img} alt="" loading="lazy" /></div>
                  <div className="dh-pic-in"><div className="dh-pic-row"><span className="dh-pic-n">{s.n}</span><span className="dh-t24">step</span></div><div className="dh-pic-t">{br(s.pic)}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- foundations: stacked screens with frosted panels ---------- */}
      <section className="dh-fay">
        <div className="dh-fs">
          <div className="dh-fs-bg"><img src="/dhara/b1.jpg" alt="" loading="lazy" /><i className="dh-fs-ov" /></div>
          <div className="dh-fs-cam is-1">
            <div className="dh-con"><p className="dh-body dh-fs-top">An old system of living well, made simple</p></div>
            <div className="dh-fs-h1"><h2 className="dh-h1 is-focused" data-title>The Foundations of Ayurveda</h2></div>
            <div className="dh-con">
              <div className="dh-items is-row">{["The Three Doshas", "The Six Tastes", "Prakriti & Vikriti", "Dinacharya"].map((t) => <div className="dh-item" key={t}><span>(</span><span>{t}</span><span>)</span></div>)}</div>
            </div>
            <Progress on={1} />
          </div>
        </div>
        {FOUNDATIONS.map((f, k) => (
          <div className="dh-fs" key={f.title}>
            <div className="dh-fs-bg"><img src={f.img} alt="" loading="lazy" /></div>
            <div className="dh-fs-cam">
              <div className="dh-panel">
                <div className="dh-panel-glass" data-frost />
                <div className="dh-panel-grid">
                  <div className="dh-panel-l">
                    <div className="dh-g40">
                      <TitleRow light plain>The Foundations of Ayurveda</TitleRow>
                      <h3 className="dh-sub100">{f.title}</h3>
                      <div className="dh-msub">{f.sub}</div>
                    </div>
                    <p className="dh-body30 d-only">{f.body}</p>
                    <p className="dh-body30 m-only">{f.bodyM}</p>
                  </div>
                  <div className="dh-panel-r">
                    <i className="dh-hole" data-hole />
                    <div className="dh-panel-rt">
                      <a href="#" className="dh-tlink" onClick={(e) => e.preventDefault()}>{f.link}</a>
                      <p className="dh-t20 dh-just d-only">{f.aside}</p>
                    </div>
                    <div className="d-only"><Paren items={f.items} kind={f.kind} /></div>
                  </div>
                </div>
              </div>
              <Progress on={k + 2} />
            </div>
          </div>
        ))}
        <div className="dh-fs">
          <div className="dh-fs-bg"><img src="/dhara/b1.jpg" alt="" loading="lazy" /><i className="dh-fs-ov" /></div>
          <div className="dh-fs-cam is-last">
            <div className="dh-fs-last">
              <p className="dh-sub30 med" data-lines>Old wisdom is only useful once it meets your real life. That is where this work starts.</p>
              <Cta>Read the Full Approach</Cta>
            </div>
            <Progress on={6} />
          </div>
        </div>
      </section>

      {/* ---------- journal ---------- */}
      <section className="dh-sec dh-blog">
        <div className="dh-con">
          <TitleRow light>From the Journal</TitleRow>
          <div className="dh-blog-grid">
            <div className="dh-blog-l">
              <h2 className="dh-h2">Notes from <span className="dh-hl">{PRACTITIONER}</span></h2>
              <p className="dh-body">Old wisdom, written for ordinary days.</p>
            </div>
            <Journal />
          </div>
        </div>
      </section>

      {/* ---------- footer over smoke ---------- */}
      <div className="dh-foot-wrap">
        <footer className="dh-foot">
          <div className="dh-foot-bgw"><canvas className="dh-foot-bg" data-smoke /></div>
          <div className="dh-con dh-foot-in">
            <TitleRow light>Begin Your Journey</TitleRow>
            <div className="dh-foot-cta">
              <h2 className="dh-h1 is-footer">Shall We Begin?</h2>
              <div className="dh-foot-cta-b">
                <p className="dh-body">Private consultations are kept to a small number each month, so every client gets proper time and attention. (Sample policy.)</p>
                <Cta>Request an Initial Consultation</Cta>
              </div>
            </div>
            <div className="dh-fblock">
              <div className="dh-fgrid">
                <div className="dh-fl">
                  <div className="dh-flogo"><Mono /><span>DHARA AYURVEDA</span></div>
                  <p className="dh-t20 d-only">{DISCLAIMER}</p>
                </div>
                <form className="dh-form d-only" onSubmit={(e) => e.preventDefault()}>
                  <div className="dh-g12"><div className="dh-t24m">Be the first to know</div><div className="dh-t20">Seasonal notes, a few times a year. Nothing else.</div></div>
                  <div className="dh-form-row"><input type="email" placeholder="Your email address" aria-label="Email" /><button type="submit">Ok</button></div>
                </form>
                <div className="dh-fr">
                  <div className="dh-fcol"><div className="dh-t24m">Navigation</div><div className="dh-flinks">{["Home", ...NAV.slice(0, 5), "Dosha Quiz", "Contact"].map((n) => <a key={n} href="#" onClick={(e) => e.preventDefault()}>{n}</a>)}</div></div>
                  <div className="dh-fcol"><div className="dh-t24m">Social Media</div><div className="dh-flinks is-soc">{["Instagram", "YouTube", "Facebook"].map((n) => <a key={n} className="d-only" href="#" onClick={(e) => e.preventDefault()}>{n}</a>)}{(["ig", "yt", "fb"] as const).map((k) => <a key={k} className="m-only dh-sic" href="#" aria-label={k} onClick={(e) => e.preventDefault()}><Social k={k} /></a>)}</div></div>
                  <div className="dh-fcol m-only"><div className="dh-t24m">Legal</div><div className="dh-flinks">{["Disclaimer", "Privacy Policy", "Terms of Service", "Scope of Practice"].map((n) => <a key={n} href="#" onClick={(e) => e.preventDefault()}>{n}</a>)}</div></div>
                </div>
              </div>
              <p className="dh-t20 m-only dh-fdis">{DISCLAIMER}</p>
              <div className="dh-fbot">
                <div className="dh-t18">&copy;2026. <span className="up">Dhara Ayurveda.</span> A fictional practice.</div>
                <div className="dh-flegal d-only">{["Disclaimer", "Privacy Policy", "Terms of Service", "Scope of Practice"].map((n) => <a key={n} href="#" onClick={(e) => e.preventDefault()}>{n}</a>)}</div>
                <div className="dh-fnote">Design replica after <a href="https://www.vaishaliayurveda.com" target="_blank" rel="noreferrer">vaishaliayurveda.com</a></div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
