"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { RollLabel, charRollCss } from "@/lib/patterns/char-roll-label";
import { wanderBlobs } from "@/lib/patterns/wander-blobs";
import { reviewDeck } from "@/lib/patterns/review-deck";
import { lineRise } from "@/lib/patterns/line-rise";
import { Logo, PlumMark, Icon, TickGauge, RegionMap, Phone, type IconName } from "./art";
import { NAV, QUICK, MENU, HERO, JOURNEY, PAINS, GAUGE, TABS, BADGES, REVIEWS, CHAT, MAP, ARTICLES, CTA, FOOT } from "./content";

gsap.registerPlugin(ScrollTrigger);

const ROLL = charRollCss(".sp .sp-btn:hover, .sp .sp-qa:hover, .sp .sp-flink:hover, .sp .sp-top:hover", { cls: "sp-roll" });

function Btn({ label, size = "small", tag = false, href = "#how", className = "", onClick }: { label: string; size?: "small" | "medium"; tag?: boolean; href?: string; className?: string; onClick?: () => void }) {
  return (
    <a href={href} className={`sp-btn sp-btn--${size}${tag ? " sp-btn--tag" : ""} ${className}`} onClick={onClick ? (e) => { e.preventDefault(); onClick(); } : undefined}>
      <span className="sp-btn-bg" aria-hidden="true" />
      <RollLabel text={label} className="sp-roll" />
      <span className="sp-btn-icon"><Icon name="arrow" size={20} /></span>
      {tag && <FreeTag className="sp-btn-tag" />}
    </a>
  );
}

function FreeTag({ className = "" }: { className?: string }) {
  return (
    <span className={`sp-free ${className}`}>
      <Icon name="euro" size={13} />
      <span>Free</span>
    </span>
  );
}

function Tooltips({ m = false }: { m?: boolean }) {
  const a = m ? "m-tooltip" : "tooltip";
  return (
    <>
      <div className="sp-tip sp-tip--ai" data-anim={a}>
        <div className="sp-tip-row">
          <span className="sp-tip-ico sp-tip-ico--pink"><Icon name="spark" size={14} /></span>
          <span className="sp-tip-text"><b>AI switched on</b><small>Analysis in progress...</small></span>
        </div>
      </div>
      <div className="sp-tip sp-tip--diag" data-anim={a}>
        <div className="sp-tip-row sp-tip-row--between">
          <span className="sp-tip-row"><span className="sp-tip-ico sp-tip-ico--pink"><Icon name="warn" size={13} /></span><b>Live diagnosis</b></span>
          <span className="sp-tip-dot" />
        </div>
        <div className="sp-tip-bar"><i data-bar /></div>
        <div className="sp-tip-row sp-tip-row--between"><small>Result in under 2 min</small><em data-pct>0%</em></div>
      </div>
      <div className="sp-tip sp-tip--garage" data-anim={a}>
        <div className="sp-tip-row sp-tip-row--between">
          <span className="sp-tip-row"><span className="sp-tip-ico sp-tip-ico--red"><Icon name="pin" size={14} /></span><b>Garage found!</b></span>
          <small>1.2 km</small>
        </div>
        <div className="sp-tip-row sp-tip-row--between">
          <span className="sp-tip-g"><b>Harrowfield Motors (sample)</b><span className="sp-tip-stars">Vetted partner</span></span>
          <span className="sp-tip-badge">Open</span>
        </div>
      </div>
    </>
  );
}

function Marquee({ m = false }: { m?: boolean }) {
  const tiles = [...JOURNEY.tiles, ...JOURNEY.tiles, ...JOURNEY.tiles];
  return (
    <div className="sp-marquee" data-anim={m ? "m-marquee" : "marquee"}>
      <span className="sp-marquee-label">{JOURNEY.marquee}</span>
      <div className="sp-marquee-mask">
        <div className="sp-marquee-track" data-track>
          {tiles.map((t, i) => (
            <span className="sp-marquee-item" key={i} aria-hidden={i >= JOURNEY.tiles.length}>
              <Icon name={i % 3 === 0 ? "car" : i % 3 === 1 ? "fuel" : "spark"} size={22} />
              <b>{t}</b>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** endless horizontal drift of a track whose content is repeated three times */
function loopTrack(track: HTMLElement, pxPerS: number, reversed: boolean, hoverEl?: HTMLElement | null) {
  let x = 0, last = performance.now(), raf = 0, paused = false, onScreen = true;
  const third = () => track.scrollWidth / 3;
  const tick = (t: number) => {
    const dt = Math.min(64, t - last); last = t;
    if (!paused && onScreen) {
      x += (reversed ? 1 : -1) * pxPerS * dt / 1000;
      const w = third();
      if (w > 0) { if (x <= -w) x += w; if (x > 0) x -= w; }
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
    raf = requestAnimationFrame(tick);
  };
  if (reversed) x = -third();
  raf = requestAnimationFrame(tick);
  const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; });
  io.observe(track);
  const fine = matchMedia("(min-width: 1024px)").matches;
  const pe = () => { paused = true; }, pl = () => { paused = false; };
  if (fine && hoverEl) { hoverEl.addEventListener("mouseenter", pe); hoverEl.addEventListener("mouseleave", pl); }
  return () => { cancelAnimationFrame(raf); io.disconnect(); hoverEl?.removeEventListener("mouseenter", pe); hoverEl?.removeEventListener("mouseleave", pl); };
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [shown, setShown] = useState(0);
  const [combo, setCombo] = useState(false);
  const [menu, setMenu] = useState(false);
  const [art, setArt] = useState(0);
  const [email, setEmail] = useState("");
  const [loader, setLoader] = useState(true);
  const lenisRef = useRef<Lenis | null>(null);
  const deckRef = useRef<ReturnType<typeof reviewDeck> | null>(null);
  const busyTab = useRef(false);
  const shownRef = useRef(0);

  /* ---------- main effect ---------- */
  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, p: ParentNode = R) => p.querySelector(s) as T | null;
    const $$ = <T extends Element = HTMLElement>(s: string, p: ParentNode = R) => [...p.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const DESK = matchMedia("(min-width: 62em)").matches;
    const MOB = matchMedia("(max-width: 47.9375em)").matches;
    const qs = new URLSearchParams(location.search);
    let alive = true;
    const kills: (() => void)[] = [];
    const ctx = gsap.context(() => {}, R);

    /* lenis on desktop like the reference: duration 1.2, expo-like ease, wheelMultiplier .8 */
    let lenis: Lenis | null = null;
    if (!RM && matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
      lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 0.8 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); lenisRef.current = null; });
    }

    ctx.add(() => {
      /* ---------- loader + entrance ---------- */
      const navTop = $(".sp-navtop")!;
      const qa = $$(".sp-qa");
      const pill = $(".sp-qa-pill");
      const heroTitle = $(".sp-hero-title")!;
      const heroDesc = $(".sp-hero-desc")!;
      const heroScroll = $(".sp-hero-scroll")!;
      const heroMedia = $(".sp-hero-media")!;
      const seen = sessionStorage.getItem("sparkplum-intro") === "1";
      const skip = RM || qs.get("intro") === "0" || seen;
      const runHero = (delay: number) => {
        if (RM) return;
        kills.push(lineRise(R, { selector: ".sp-hero-title", duration: 1.5, ease: "expo.out", each: 0.12, enter: 1.2, delay: delay + 0.8 }));
        gsap.fromTo(heroMedia, { autoAlpha: 0.5 }, { autoAlpha: 1, duration: 1.5, ease: "power2.out", delay });
        gsap.fromTo(heroDesc, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", delay: delay + 1.0 });
        gsap.fromTo(heroScroll, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", delay: delay + 1.6 });
      };
      const header = (delay: number) => {
        if (RM) { gsap.set([navTop, ...qa, pill], { autoAlpha: 1 }); return; }
        gsap.fromTo(navTop, { autoAlpha: 0, y: -20 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: "expo.out", delay });
        gsap.fromTo(qa, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.15, delay: delay + 0.3 });
        if (pill) gsap.fromTo(pill, { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: "back.out(2)", delay: delay + 0.7 });
      };
      gsap.set(heroTitle, { autoAlpha: 1 });
      if (skip) {
        setLoader(false);
        header(0.05); runHero(0.15);
      } else {
        const L = $(".sp-loader")!;
        const pct = $(".sp-loader-pct")!;
        const bar = $(".sp-loader-bar i")!;
        const box = $(".sp-loader-progress")!;
        const mark = $(".sp-loader-mark")!;
        const word = $(".sp-loader-word")!;
        lenis?.stop();
        const v = { p: 0 };
        const tl = gsap.timeline({ onComplete: () => { if (!alive) return; sessionStorage.setItem("sparkplum-intro", "1"); setLoader(false); lenis?.start(); } });
        tl.fromTo([mark, word], { autoAlpha: 0.25 }, { autoAlpha: 1, duration: 0.9, ease: "power3.out" }, 0);
        tl.to(v, { p: 100, duration: 2.2, ease: "power2.inOut", onUpdate: () => { pct.textContent = `${Math.round(v.p)}%`; bar.style.transform = `scaleX(${v.p / 100})`; } }, 0);
        tl.addLabel("reveal", ">");
        tl.to(box, { autoAlpha: 0, duration: 0.2, ease: "power2.in" }, "reveal");
        tl.to(word, { autoAlpha: 0, duration: 0.35, ease: "power2.in" }, "reveal");
        tl.to(mark, { scale: 6, duration: 0.6, ease: "power2.in" }, "reveal");
        tl.to(L, { autoAlpha: 0, duration: 0.6, ease: "power2.inOut" }, "reveal+=0.15");
        tl.to(mark, { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, "reveal+=0.6");
        tl.call(() => { header(0); runHero(0.1); }, undefined, "reveal+=0.2");
        kills.push(() => tl.kill());
      }

      /* ---------- header hide / show (plain scroll listener) ---------- */
      const navW = $(".sp-nav")!;
      const navBottom = $(".sp-navbottom")!;
      const howSec = $(".sp-how")!;
      let hidden = false, lastY = scrollY;
      const target = () => (MOB ? navTop : navW);
      const hide = () => { if (hidden) return; hidden = true; gsap.to(target(), { yPercent: -130, duration: 0.45, ease: "power2.inOut", overwrite: "auto" }); if (MOB) gsap.to(navBottom, { yPercent: 130, duration: 0.45, ease: "power2.inOut", overwrite: "auto" }); };
      const show = () => { if (!hidden) return; hidden = false; gsap.to(target(), { yPercent: 0, duration: 0.45, ease: "power3.out", overwrite: "auto" }); if (MOB) gsap.to(navBottom, { yPercent: 0, duration: 0.45, ease: "power3.out", overwrite: "auto" }); };
      const keepEnd = () => { const n = $(".sp-gauge")!; const r = n.getBoundingClientRect(); return r.top + scrollY + r.height / 2; };
      const onNav = () => {
        const y = scrollY, dir = y > lastY ? 1 : y < lastY ? -1 : 0; lastY = y;
        const hr = howSec.getBoundingClientRect();
        const inHow = hr.top < innerHeight && hr.bottom > 0;
        if (inHow) { hide(); return; }
        if (y < keepEnd()) { show(); return; }
        if (y > innerHeight * 0.5 && dir === 1) hide(); else if (dir === -1) show();
      };
      addEventListener("scroll", onNav, { passive: true });
      kills.push(() => removeEventListener("scroll", onNav));

      /* ---------- hero journey ---------- */
      const sec = $(".sp-hero")!;
      const ui = $(".sp-hero-ui")!;
      const overlay = $(".sp-hero-overlay")!;
      const pink = $(".sp-hero-pink")!;
      const parked = $(".sp-parked")!;
      const phone = $(".sp-journey-phone")!;
      const tips = $$("[data-anim='tooltip']");
      const head = $(".sp-journey-head")!, body = $(".sp-journey-body")!, cta = $(".sp-journey-cta")!;
      const mq = $("[data-anim='marquee']")!, mqLabel = $(".sp-marquee-label", mq)!;
      const diagFill = (tip: HTMLElement | null) => {
        if (!tip) return null;
        const fill = $("[data-bar]", tip)!, pctEl = $("[data-pct]", tip)!;
        const v = { n: 0 };
        gsap.set(fill, { width: "0%" });
        const t = gsap.timeline({ paused: true });
        t.to(fill, { width: "78%", duration: 2.4, ease: "power2.out" }, 0).to(v, { n: 78, duration: 2.4, ease: "power2.out", onUpdate: () => { pctEl.textContent = `${Math.round(v.n)}%`; } }, 0);
        return t;
      };
      if (RM) {
        $$(".sp-tip [data-bar]").forEach((b) => (b.style.width = "78%"));
        $$(".sp-tip [data-pct]").forEach((b) => (b.textContent = "78%"));
      }
      const goNext = () => {
        const y = DESK && !RM ? scrollY + innerHeight * 1.85 : ($(".sp-hero-mobile")!.getBoundingClientRect().top + scrollY);
        if (lenis) lenis.scrollTo(y, { duration: DESK ? 3.6 : 1.6, easing: (t) => t });
        else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" });
      };
      heroScroll.addEventListener("click", goNext);
      kills.push(() => heroScroll.removeEventListener("click", goNext));

      if (DESK && !RM) {
        const fillTl = diagFill($(".sp-tip--diag", parked));
        let filled = false;
        const runFill = () => { if (!filled && fillTl) { filled = true; fillTl.play(); } };
        gsap.set(parked, { autoAlpha: 0 });
        gsap.set(pink, { autoAlpha: 0 });
        gsap.set(phone, { autoAlpha: 0 });
        gsap.set(tips, { autoAlpha: 0, scale: 0.85, y: 20 });
        gsap.set(head, { autoAlpha: 0, y: 40 }); gsap.set(body, { autoAlpha: 0, y: 30 }); gsap.set(cta, { autoAlpha: 0, y: 20 });
        gsap.set(mq, { autoAlpha: 0, y: 20 }); gsap.set(mqLabel, { autoAlpha: 0, y: 16 });
        const H_END = 0.15, P1 = 0.3, P2 = H_END + P1, C = P2 + 0.07, X = C + 0.08;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: sec, start: "top top", end: () => "+=" + innerHeight * 1.9, scrub: true, pin: true, invalidateOnRefresh: true },
        });
        tl.fromTo(ui, { opacity: 1 }, { opacity: 0, ease: "none", duration: H_END, immediateRender: false }, 0);
        tl.fromTo(heroMedia, { left: 0, right: 0, bottom: 0, borderRadius: 0 }, { left: 10, right: 10, bottom: 10, borderRadius: 32, ease: "none", duration: H_END, immediateRender: false }, 0);
        tl.fromTo($(".sp-hero-img", heroMedia), { x: 0 }, { x: -10, ease: "none", duration: H_END, immediateRender: false }, 0);
        tl.fromTo(pink, { autoAlpha: 0 }, { autoAlpha: 1, ease: "none", duration: P1 / 2, immediateRender: false }, H_END);
        tl.fromTo(overlay, { backgroundColor: "rgba(0,0,0,0.35)" }, { backgroundColor: "rgba(0,0,0,0.6)", ease: "none", duration: P1, immediateRender: false }, H_END);
        // the phone rises from below the fold to the middle, then slides to its parked spot on the right
        const dx = () => -(phone.offsetLeft + phone.offsetWidth / 2 - innerWidth / 2);
        tl.fromTo(phone, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03, ease: "none", immediateRender: false }, H_END - 0.02);
        tl.fromTo(phone, { x: dx, y: () => innerHeight * 0.75, scale: 1.25, rotation: -6 }, { x: dx, y: 0, scale: 1.12, rotation: 0, ease: "power1.out", duration: P1, immediateRender: false }, H_END);
        tl.to(phone, { x: 0, scale: 1, ease: "power2.inOut", duration: 0.1 }, P2);
        tl.fromTo(parked, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01, ease: "none", immediateRender: false }, P2 - 0.02);
        tips.forEach((t, i) => tl.fromTo(t, { autoAlpha: 0, scale: 0.85, y: 20 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.06, ease: "back.out(1.4)", immediateRender: false, onComplete: t.classList.contains("sp-tip--diag") ? runFill : undefined }, C + 0.05 + i * 0.04));
        tl.fromTo(head, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out", immediateRender: false }, X);
        tl.fromTo(body, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out", immediateRender: false }, X + 0.04);
        tl.fromTo(cta, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out", immediateRender: false }, X + 0.08);
        tl.fromTo(mq, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.06, ease: "power2.out", immediateRender: false }, X + 0.1);
        tl.fromTo(mqLabel, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.05, ease: "power2.out", immediateRender: false }, X + 0.13);
      } else {
        // phones / tablets: the intro photo insets as it scrolls away, the phone section reveals on its own
        const intro = $(".sp-hero-intro")!;
        if (!RM) {
          gsap.timeline({ scrollTrigger: { trigger: intro, start: "top top", end: "bottom top", scrub: true } })
            .fromTo(heroMedia, { left: 0, right: 0, bottom: 0, borderRadius: 0 }, { left: 10, right: 10, bottom: 10, borderRadius: 32, ease: "none" }, 0);
          const mob = $(".sp-hero-mobile")!;
          const mph = $(".sp-mphone", mob)!;
          const mtips = $$("[data-anim='m-tooltip']", mob);
          const fillTl = diagFill($(".sp-tip--diag", mob));
          const t = gsap.timeline({ paused: true, onComplete: () => { fillTl?.play(); } });
          t.fromTo(mph, { autoAlpha: 0, scale: 0.92 }, { autoAlpha: 1, scale: 1, duration: 0.8, ease: "power2.out" }, 0);
          t.fromTo(mtips, { autoAlpha: 0, scale: 0.85, y: 16 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, stagger: 0.12, ease: "back.out(1.4)" }, 0.35);
          ScrollTrigger.create({ trigger: mph, start: "top 85%", end: "bottom 15%", animation: t, toggleActions: "play reverse play reverse" });
          ([[".sp-mhead", 24], [".sp-mbody", 20], ["[data-anim='m-marquee']", 24], [".sp-mcta", 24]] as [string, number][]).forEach(([s, y]) => {
            const el = $(s, mob); if (!el) return;
            gsap.set(el, { autoAlpha: 0, y });
            ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" }) });
          });
        }
      }
      // marquees
      $$("[data-track]").forEach((tr) => {
        if (RM || tr.offsetParent === null) return;
        kills.push(loopTrack(tr, 50, false, tr.closest<HTMLElement>(".sp-marquee")));
      });

      /* ---------- generic reveals ---------- */
      if (!RM) {
        kills.push(lineRise(R, { selector: "[data-split]", duration: 1.2, ease: "expo.out", each: 0.12, enter: 0.75 }));
        $$("[data-up]").forEach((el) => {
          const y = Number(el.dataset.up) || 24;
          gsap.set(el, { autoAlpha: 0, y });
          ScrollTrigger.create({ trigger: el, start: "top 85%", onEnter: () => gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out", delay: Number(el.dataset.delay) || 0 }), onLeaveBack: () => gsap.to(el, { autoAlpha: 0, y, duration: 0.4, ease: "power2.in" }) });
        });
      }

      /* ---------- gauge ---------- */
      const gauge = $(".sp-gauge-box")!, gtext = $(".sp-gauge-text-in")!;
      const pains = $(".sp-pains")!;
      if (!RM) {
        gsap.set(gauge, { autoAlpha: 0, y: 30 }); gsap.set(gtext, { autoAlpha: 0, y: 20 });
        const gin = () => { gsap.to(gauge, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out", overwrite: "auto" }); gsap.to(gtext, { autoAlpha: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power2.out", overwrite: "auto" }); };
        const gout = (y: number) => { gsap.to(gauge, { autoAlpha: 0, y, duration: 0.6, ease: "power2.in", overwrite: "auto" }); gsap.to(gtext, { autoAlpha: 0, y: 20, duration: 0.4, ease: "power2.in", overwrite: "auto" }); };
        ScrollTrigger.create({ trigger: gauge, start: "top 85%", end: "bottom 15%", onEnter: gin, onEnterBack: gin, onLeave: () => gout(-40), onLeaveBack: () => gout(40) });
        kills.push(loopTrack($(".sp-pains-track", pains)!, 50, true, pains));
      }
      const goHow = (e: Event) => { e.preventDefault(); const y = howSec.getBoundingClientRect().top + scrollY + 120; if (lenis) lenis.scrollTo(y, { duration: 1.6 }); else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" }); };
      const gbtn = $(".sp-gauge-btn")!;
      gbtn.addEventListener("click", goHow);
      kills.push(() => gbtn.removeEventListener("click", goHow));

      /* ---------- how it works: first panel reveal ---------- */
      revealPanel(0, true);

      /* ---------- reviews ---------- */
      const rev = $(".sp-reviews")!;
      const deck = reviewDeck($(".sp-rv-cards", rev)!, { interval: 3000 });
      deckRef.current = deck;
      kills.push(() => { deck.kill(); deckRef.current = null; });
      const cardsBox = $(".sp-rv-cards", rev)!, navB = $$(".sp-rv-nav button", rev), descP = $$(".sp-rv-desc p", rev), uline = $(".sp-rv-underline", rev);
      if (!RM) { gsap.set(cardsBox, { autoAlpha: 0, y: 50 }); gsap.set(navB, { autoAlpha: 0, y: 18 }); gsap.set(descP, { autoAlpha: 0, y: 24 }); }
      const rio = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          deck.setActive(true);
          if (uline) {
            const keys = rev.querySelectorAll<HTMLElement>(".sp-rv-key");
            const k = keys[keys.length - 1], wrapEl = uline.parentElement!;
            let ox = 0, oy = 0, n: HTMLElement | null = k ?? null; while (n && n !== wrapEl) { ox += n.offsetLeft; oy += n.offsetTop; n = n.offsetParent as HTMLElement | null; }
            if (k && n === wrapEl) { uline.style.left = `${ox}px`; uline.style.top = `${oy + k.offsetHeight - 4}px`; uline.style.width = `${k.offsetWidth}px`; uline.style.height = `${k.offsetWidth * 31 / 290}px`; uline.style.bottom = "auto"; }
            uline.classList.add("is-on");
          }
          if (!RM) { gsap.to(cardsBox, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", overwrite: "auto" }); gsap.to(navB, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.08, ease: "power2.out", overwrite: "auto" }); gsap.to(descP, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1, ease: "power2.out", overwrite: "auto" }); }
        } else {
          deck.setActive(false);
          if (!RM) { gsap.to(cardsBox, { autoAlpha: 0, y: 50, duration: 0.45, ease: "power2.in", overwrite: "auto" }); }
        }
      }, { threshold: 0, rootMargin: "-15% 0px -15% 0px" });
      rio.observe(rev);
      kills.push(() => rio.disconnect());
      const onKey = (e: KeyboardEvent) => {
        const r = rev.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
        const tag = (document.activeElement as HTMLElement | null)?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.key === "ArrowRight") deck.next(); else if (e.key === "ArrowLeft") deck.prev();
      };
      addEventListener("keydown", onKey);
      kills.push(() => removeEventListener("keydown", onKey));

      /* ---------- chat panels ---------- */
      const chat = $(".sp-chat")!;
      const wrap = $(".sp-chat-wrap", chat)!;
      const msgs = $$("[data-msg]", chat);
      const bgs = $$(".sp-chat-bg", chat);
      if (!RM) {
        gsap.set(msgs, { autoAlpha: 0, y: 24 });
        const loop = gsap.timeline({ paused: true, repeat: -1 });
        loop.to({}, { duration: 2 })
          .to(msgs, { autoAlpha: 0, y: 24, duration: 0.5, ease: "power2.in", stagger: { each: 0.15, from: "end" } })
          .to(msgs, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.15 }, "+=1");
        const intro = gsap.timeline({ paused: true, onComplete: () => { loop.play(0); } });
        intro.to(msgs, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" });
        ScrollTrigger.create({ trigger: chat, start: "top 80%", onEnter: () => intro.play(), onEnterBack: () => { intro.play(); loop.play(); }, onLeave: () => loop.pause(), onLeaveBack: () => { loop.pause(); intro.reverse(); } });
        let hTween: gsap.core.Tween | null = null;
        if (!MOB) {
          hTween = gsap.to(wrap, { x: () => -(wrap.scrollWidth - innerWidth), ease: "none", scrollTrigger: { trigger: wrap, start: "top top", end: () => "+=" + (wrap.scrollWidth - innerWidth), scrub: true, pin: true, invalidateOnRefresh: true } });
        }
        bgs.forEach((b, i) => {
          gsap.set(b, { autoAlpha: 0.5, scale: 1.04 });
          const st = hTween && i > 0 ? { trigger: b, containerAnimation: hTween, start: "left 80%", toggleActions: "play none none reverse" } : { trigger: hTween ? wrap : b, start: "top 80%", toggleActions: "play none none reverse" };
          gsap.to(b, { autoAlpha: 1, scale: 1, duration: 1.5, ease: "power2.out", scrollTrigger: st });
        });
      }

      /* ---------- map ---------- */
      const mapSec = $(".sp-map")!;
      const t2 = $$("[data-tier='2']", mapSec), t3 = $$("[data-tier='3']", mapSec), pins = $$(".sp-pin", mapSec);
      const mapBox = $(".sp-map-art", mapSec)!, hub = $(".sp-pin--hub", mapSec);
      const mapUps = $$("[data-mup]", mapSec);
      if (RM) { t2.forEach((p) => p.setAttribute("fill", "#fda6bf")); t3.forEach((p) => p.setAttribute("fill", "#fe3144")); }
      else {
        gsap.set(mapUps, { autoAlpha: 0, y: 24 });
        gsap.set(mapBox, { autoAlpha: 0, y: 28, scale: 0.97, transformOrigin: "50% 50%" });
        gsap.set(pins, { autoAlpha: 0, y: 18, scale: 0.96 });
        const pulse = hub ? gsap.to(hub, { scale: 1.08, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }) : null;
        const mt = gsap.timeline({ paused: true, onComplete: () => { pulse?.play(); }, onReverseComplete: () => { pulse?.pause().progress(0); } });
        mt.addLabel("m", 0);
        mt.to(mapUps, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power2.out" }, 0);
        mt.to(mapBox, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "power2.out" }, "m");
        mt.to(t2, { attr: { fill: "#fda6bf" }, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "m+=0.6");
        mt.to(t3, { attr: { fill: "#fe3144" }, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "m+=1.0");
        mt.to(pins, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.08, ease: "power2.out" }, "m+=1.55");
        ScrollTrigger.create({ trigger: mapSec, start: "top 72%", onEnter: () => mt.play(), onEnterBack: () => mt.play(), onLeaveBack: () => mt.reverse() });
      }

      /* ---------- articles ---------- */
      const blog = $(".sp-blog")!;
      const bcards = $$(".sp-art", blog);
      if (!RM) {
        gsap.set(bcards, { autoAlpha: 0, y: 50 });
        gsap.set($$(".sp-blog-nav button, .sp-blog-more", blog), { autoAlpha: 0, y: 30 });
        gsap.set($$(".sp-dot", blog), { autoAlpha: 0, scale: 0 });
        const bt = gsap.timeline({ paused: true });
        bt.to(bcards, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }, 0.3)
          .to($$(".sp-blog-nav button", blog), { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" }, "-=0.4")
          .to($$(".sp-dot", blog), { autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: "back.out(2)" }, "-=0.3")
          .to($$(".sp-blog-more", blog), { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out" }, "-=0.3");
        ScrollTrigger.create({ trigger: blog, start: "top 75%", onEnter: () => bt.play(), onEnterBack: () => bt.play(), onLeaveBack: () => bt.reverse() });
      }
      const rail = $(".sp-arts", blog)!;
      let raf = 0;
      const onRail = () => {
        if (matchMedia("(min-width: 75em)").matches) return;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const c = rail.getBoundingClientRect(); const mid = c.left + c.width / 2;
          let best = 0, d = 1e9;
          bcards.forEach((k, i) => { const r = k.getBoundingClientRect(); const dd = Math.abs(r.left + r.width / 2 - mid); if (dd < d) { d = dd; best = i; } });
          setArt(best);
        });
      };
      rail.addEventListener("scroll", onRail, { passive: true });
      kills.push(() => { rail.removeEventListener("scroll", onRail); cancelAnimationFrame(raf); });

      /* ---------- cta ---------- */
      const ctaSec = $(".sp-cta")!;
      kills.push(wanderBlobs($(".sp-cta-bg", ctaSec)!, { base: "#e36362", color: "245,211,255" }));
      const arc = $<SVGCircleElement>(".sp-cta-arc", ctaSec)!, val = $(".sp-cta-val", ctaSec)!;
      const CIRC = 2 * Math.PI * 195, SWEEP = 307;
      const off = (p: number) => CIRC * (1 - (SWEEP * Math.max(0, Math.min(p, 100))) / 100 / 360);
      arc.style.strokeDasharray = `${CIRC}`;
      const ups = $$("[data-cta-up]", ctaSec);
      const st = { v: 0 };
      if (RM) { arc.style.strokeDashoffset = `${off(CTA.value)}`; val.textContent = `${CTA.value}%`; }
      else {
        arc.style.strokeDashoffset = `${CIRC}`;
        gsap.set(ups, { autoAlpha: 0, y: 24 });
        let breath: gsap.core.Tween | null = null;
        const ct = gsap.timeline({ paused: true, onComplete: () => {
          if (breath) return;
          st.v = CTA.value;
          breath = gsap.to(st, { v: CTA.value - 5, duration: 1.5, ease: "sine.inOut", repeat: -1, yoyo: true, onUpdate: () => { val.textContent = `${Math.round(st.v)}%`; arc.style.strokeDashoffset = `${off(st.v)}`; } });
        } });
        ct.to(ups, { autoAlpha: 1, y: 0, duration: 1.3, ease: "power2.out" });
        ct.to(arc, { strokeDashoffset: off(CTA.value), duration: 0.8, ease: "power2.out" }, "-=0.2");
        ct.to(st, { v: CTA.value, duration: 0.8, ease: "power2.out", onUpdate: () => { val.textContent = `${Math.round(st.v)}%`; } }, "<");
        ScrollTrigger.create({ trigger: ctaSec, start: "top 75%", onEnter: () => ct.play(), onEnterBack: () => ct.play(), onLeaveBack: () => { breath?.kill(); breath = null; ct.reverse(); } });
      }

      /* ---------- footer ---------- */
      const foot = $(".sp-foot")!;
      const wm = $(".sp-foot-wordmark", foot)!;
      if (!RM) {
        gsap.fromTo(wm, { top: MOB ? -10 : -30 }, { top: MOB ? "3rem" : "9rem", yPercent: MOB ? 4 : 10, ease: "none", scrollTrigger: { trigger: foot, start: "top bottom", end: "bottom top", scrub: true } });
        const fups = $$("[data-fup]", foot);
        fups.forEach((el) => gsap.from(el, { opacity: 0, y: 20, duration: 0.8, ease: "expo.out", scrollTrigger: { trigger: el, start: "top bottom", toggleActions: "play none none none" } }));
        gsap.from($$(".sp-fcol", foot), { opacity: 0, y: 25, duration: 0.7, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: $(".sp-flinks", foot)!, start: "top bottom" } });
        gsap.from($(".sp-fdiv", foot)!, { scaleX: 0, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: $(".sp-fdiv", foot)!, start: "top bottom" } });
      }
    });

    /* panel reveal used by the tab switcher too */
    function revealPanel(i: number, first = false) {
      const p = R.querySelectorAll<HTMLElement>(".sp-panel")[i];
      if (!p || RM) return;
      p.querySelectorAll<HTMLElement>(".sp-row").forEach((row) => {
        const ph = row.querySelector(".sp-phcard"), info = row.querySelector(".sp-info"), bad = row.querySelectorAll(".sp-badge");
        gsap.set([ph, info], { autoAlpha: 0, y: 40 });
        if (bad.length) gsap.set(bad, { autoAlpha: 0, y: 12, scale: 0.95 });
        const io = new IntersectionObserver(([e]) => {
          if (!e.isIntersecting) return;
          io.disconnect();
          gsap.to(ph, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out" });
          gsap.to(info, { autoAlpha: 1, y: 0, duration: 1, ease: "power2.out", delay: 0.15 });
          if (bad.length) gsap.to(bad, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15, ease: "power2.out", delay: 0.6 });
        }, { rootMargin: "0px 0px -20% 0px" });
        io.observe(row);
        kills.push(() => io.disconnect());
      });
      if (!first) requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()));
    }
    (R as HTMLDivElement & { __reveal?: (i: number) => void }).__reveal = revealPanel;

    const onLoad = () => ScrollTrigger.refresh();
    addEventListener("load", onLoad);
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => {
      alive = false;
      removeEventListener("load", onLoad);
      kills.forEach((k) => k());
      ctx.revert();
    };
  }, []);

  /* ---------- tab switching (fade out .3, swap, fade in .4, scroll to panels) ---------- */
  const switchTab = (i: number) => {
    if (i === shownRef.current || busyTab.current) return;
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTab(i);
    setCombo(false);
    const panels = R.querySelector<HTMLElement>(".sp-panels")!;
    const y = panels.getBoundingClientRect().top + scrollY - 120;
    if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 0.8 }); else scrollTo({ top: y, behavior: RM ? "auto" : "smooth" });
    const cur = R.querySelectorAll<HTMLElement>(".sp-panel")[shownRef.current];
    const reveal = (R as HTMLDivElement & { __reveal?: (i: number) => void }).__reveal;
    if (RM) { shownRef.current = i; setShown(i); return; }
    busyTab.current = true;
    gsap.to(cur, { autoAlpha: 0, duration: 0.3, ease: "power2.in", onComplete: () => {
      shownRef.current = i; setShown(i);
      requestAnimationFrame(() => {
        const nx = R.querySelectorAll<HTMLElement>(".sp-panel")[i];
        gsap.set(cur, { clearProps: "opacity,visibility" });
        reveal?.(i);
        gsap.fromTo(nx, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out", onComplete: () => { busyTab.current = false; ScrollTrigger.refresh(); } });
      });
    } });
  };

  /* menu: lock scroll */
  useEffect(() => {
    const l = lenisRef.current;
    if (menu) { l?.stop(); document.documentElement.style.overflow = "hidden"; }
    else { l?.start(); document.documentElement.style.overflow = ""; }
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [menu]);

  const valid = /\S+@\S+\.\S+/.test(email);
  const toTop = () => { if (lenisRef.current) lenisRef.current.scrollTo(0, { duration: 1.5 }); else scrollTo({ top: 0, behavior: "smooth" }); };

  const quick = (cls = "") => (
    <div className={`sp-navbottom ${cls}`}>
      {QUICK.map((q, i) => (
        <a key={q.label} href={q.href} className="sp-qa">
          <span className="sp-qa-text">
            <RollLabel text={q.label} className="sp-roll sp-qa-label" />
            <Icon name={q.icon as IconName} size={18} />
          </span>
          {i === 0 && <span className="sp-qa-pill"><Icon name="euro" size={13} /><span>Free</span></span>}
        </a>
      ))}
    </div>
  );

  return (
    <div className={`sp${menu ? " is-menu" : ""}`} ref={root} id="top">
      <style>{ROLL}</style>

      {loader && (
        <div className="sp-loader" aria-hidden="true">
          <div className="sp-loader-brand">
            <span className="sp-loader-mark"><PlumMark size={44} /></span>
            <span className="sp-loader-word">Sparkplum</span>
          </div>
          <div className="sp-loader-progress"><span className="sp-loader-bar"><i /></span><span className="sp-loader-pct">0%</span></div>
        </div>
      )}

      {/* ---------- header ---------- */}
      <header className="sp-nav">
        <div className="sp-navtop">
          <a href="#top" className="sp-navlogo"><Logo /></a>
          <nav className="sp-navcenter" aria-label="Main">
            {NAV.map((n) => <a key={n.label} href={n.href} className="sp-navlink">{n.label}</a>)}
          </nav>
          <div className="sp-navright">
            <div className="sp-lang"><a href="#top" className="is-active">EN</a><a href="#top">FR</a></div>
            <a href="#top" className="sp-iconbtn" aria-label="Open the app (sample)"><Icon name="login" size={22} /></a>
            <button className="sp-iconbtn sp-burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
              <span className="sp-glyph sp-glyph--b"><Icon name="burger" size={18} /></span>
              <span className="sp-glyph sp-glyph--c"><Icon name="close" size={18} /></span>
            </button>
          </div>
        </div>
        {quick()}
      </header>

      <div className="sp-menu-scrim" onClick={() => setMenu(false)} aria-hidden="true" />
      <div className="sp-menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!menu}>
        <div className="sp-menu-ph" />
        <nav className="sp-menu-links">
          {MENU.map((m, i) => <a key={m} href="#how" style={{ transitionDelay: menu ? `${0.15 + i * 0.03}s` : "0s" }} onClick={() => setMenu(false)}>{m}</a>)}
        </nav>
        <div className="sp-menu-foot">
          <div className="sp-menu-soc">{(["insta", "tiktok", "x", "in"] as IconName[]).map((n) => <a key={n} href="#top" aria-label={n}><Icon name={n} size={20} /></a>)}</div>
          <div className="sp-menu-lang"><a href="#top">FR</a><a href="#top" className="is-active">EN</a></div>
        </div>
      </div>

      <main>
        {/* ---------- hero + phone journey ---------- */}
        <section className="sp-hero" aria-label="Sparkplum">
          <div className="sp-hero-intro">
            <div className="sp-hero-media">
              <picture>
                <source media="(max-width: 47.9375em)" srcSet="/sparkplum/hero-m.jpg" />
                <img className="sp-hero-img" src="/sparkplum/hero.jpg" alt="A family loading the boot of their car" />
              </picture>
              <div className="sp-hero-overlay" />
            </div>
            <div className="sp-hero-ui">
              <div className="sp-hero-text">
                <h1 className="sp-hero-title">{HERO.title}</h1>
                <p className="sp-hero-desc">{HERO.sub}</p>
              </div>
              <button className="sp-hero-scroll">{HERO.scroll}<span><Icon name="down" size={18} /></span></button>
            </div>
          </div>
          <div className="sp-hero-pink" />
          <div className="sp-parked">
            <div className="sp-parked-bg" />
            <div className="sp-journey-glow" />
            <div className="sp-journey-content">
              <h2 className="sp-journey-head">{JOURNEY.headline} <span>{JOURNEY.accent}</span></h2>
              <p className="sp-journey-body">{JOURNEY.body}</p>
              <Btn label={JOURNEY.cta} tag className="sp-journey-cta" />
            </div>
            <Marquee />
          </div>
          <div className="sp-journey-phone">
            <Phone screen="home" />
            <Tooltips />
          </div>
          <div className="sp-hero-mobile">
            <div className="sp-mgrad" />
            <div className="sp-mphone"><Phone screen="home" /><Tooltips m /></div>
            <h2 className="sp-mhead">{JOURNEY.headline} <span>{JOURNEY.accent}</span></h2>
            <p className="sp-mbody">{JOURNEY.body}</p>
            <Marquee m />
            <div className="sp-mcta"><Btn label={JOURNEY.cta} tag /></div>
          </div>
        </section>

        {/* ---------- gauge ---------- */}
        <section className="sp-gauge" aria-label="Car repair worries">
          <span className="sp-gblur sp-gblur--l" aria-hidden="true" />
          <span className="sp-gblur sp-gblur--r" aria-hidden="true" />
          <div className="sp-gauge-inner">
            <h2 className="sp-gauge-title" data-split>{GAUGE.title}</h2>
            <div className="sp-pains">
              <div className="sp-pains-track">
                {[...PAINS, ...PAINS, ...PAINS].map((p, i) => (
                  <div className="sp-pain" key={i} aria-hidden={i >= PAINS.length}>
                    <p>{p.label}</p>
                    <Icon name={p.icon as IconName} size={44} />
                  </div>
                ))}
              </div>
            </div>
            <div className="sp-gauge-box">
              <TickGauge />
              <p className="sp-gauge-text"><span className="sp-gauge-text-in">{GAUGE.pre} <b>{GAUGE.hi}</b> {GAUGE.post}</span></p>
            </div>
            <a href="#how" className="sp-gauge-btn">{GAUGE.btn}<span><Icon name="down" size={16} /></span></a>
          </div>
        </section>

        {/* ---------- how it works ---------- */}
        <section className="sp-how" id="how" aria-label="How it works">
          <div className="sp-how-in">
            <h2 className="sp-how-title" data-split>How it works</h2>
            <p className="sp-how-sub" data-up="16">See how Sparkplum looks after you at every step of your car&apos;s upkeep</p>
            <div className="sp-tabs" data-up="24">
              <div className="sp-tabs-track" role="tablist">
                {TABS.map((t, i) => (
                  <button key={t.name} role="tab" aria-selected={tab === i} className={`sp-tab${tab === i ? " is-active" : ""}`} onClick={() => switchTab(i)}
                    onKeyDown={(e) => { const n = e.key === "ArrowRight" ? (i + 1) % 4 : e.key === "ArrowLeft" ? (i + 3) % 4 : -1; if (n >= 0) { e.preventDefault(); (e.currentTarget.parentElement!.children[n] as HTMLElement).focus(); switchTab(n); } }}>
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
            <div className={`sp-combo${combo ? " is-open" : ""}`} data-up="24">
              <button className="sp-combo-btn" aria-haspopup="listbox" aria-expanded={combo} onClick={() => setCombo((c) => !c)}>
                <span>{TABS[tab].name}</span><Icon name="chev" size={20} />
              </button>
              <ul className="sp-combo-list" role="listbox">
                {TABS.map((t, i) => <li key={t.name} role="option" aria-selected={tab === i} className={tab === i ? "is-sel" : ""} onClick={() => switchTab(i)}>{t.name}</li>)}
              </ul>
            </div>
            <div className="sp-panels">
              {TABS.map((t, ti) => (
                <div key={t.name} className={`sp-panel${shown === ti ? " is-active" : ""}`} role="tabpanel">
                  {t.rows.map((r, ri) => (
                    <div className={`sp-row${ri % 2 ? " sp-row--rev" : ""}`} key={ri}>
                      <div className="sp-phcard">
                        <div className="sp-phdev"><Phone screen={r.screen} /></div>
                        {ri === 0 && BADGES.map((b, bi) => <span key={b} className={`sp-badge sp-badge--${["tl", "tr", "bl"][bi]}`}><Icon name="check" size={18} />{b}</span>)}
                      </div>
                      <div className="sp-info">
                        <span className="sp-info-tag">{t.name}</span>
                        <h3 className="sp-info-title">{r.title}</h3>
                        <p className="sp-info-desc">{r.text}</p>
                        <Btn label={r.cta} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- reviews ---------- */}
        <section className="sp-reviews" aria-label="Sample reviews">
          <div className="sp-rv-in">
            <div className="sp-rv-left">
              <div className="sp-rv-titlewrap">
                <h2 className="sp-rv-title" data-split>{REVIEWS.title[0]} <span className="sp-rv-key">{REVIEWS.title[1]}</span></h2>
                <span className="sp-rv-underline" aria-hidden="true">
                  <svg viewBox="0 0 290 31" preserveAspectRatio="none"><path d="M3 20c58-9 140-14 284-8M40 27c60-6 130-8 205-4" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>
                </span>
              </div>
              <div className="sp-rv-desc">
                <p>{REVIEWS.p1[0]} <strong>{REVIEWS.p1[1]}</strong> {REVIEWS.p1[2]}</p>
                <p>{REVIEWS.p2}</p>
              </div>
            </div>
            <div className="sp-rv-right">
              <div className="sp-rv-cards">
                {REVIEWS.cards.map((c, i) => (
                  <article className="sp-rv-card" data-deck-card key={i}>
                    <div className="sp-rv-card-in">
                      <div className="sp-rv-head"><h3>{c.title}</h3><span className="sp-rv-chip">Sample</span></div>
                      <p className="sp-rv-text">{c.text}</p>
                      <div className="sp-rv-foot">
                        <span className="sp-rv-av" aria-hidden="true">{c.name[0]}</span>
                        <span className="sp-rv-who"><b>{c.name}</b><small>{c.place}</small></span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="sp-rv-nav">
                <button aria-label="Previous sample review" onClick={() => deckRef.current?.prev()}><Icon name="left" size={22} /></button>
                <button aria-label="Next sample review" onClick={() => deckRef.current?.next()}><Icon name="arrow" size={22} /></button>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- chat panels (horizontal) ---------- */}
        <section className="sp-chat" aria-label="A Sparkplum conversation (sample)">
          <div className="sp-chat-wrap">
            <div className="sp-chat-card">
              <div className="sp-chat-bg"><img src="/sparkplum/chat-1.jpg" alt="A driver on the phone at the wheel" loading="lazy" /></div>
              <div className="sp-msgs">
                {CHAT.map((m, i) => (
                  <div key={i} className={`sp-msg sp-msg--${m.who}`} data-msg>
                    {m.who === "bot" && <span className="sp-av sp-av--bot"><PlumMark size={20} /></span>}
                    {"audio" in m ? (
                      <div className="sp-bub sp-bub--audio">
                        <span className="sp-play"><Icon name="play" size={12} /></span>
                        <span className="sp-wave">{Array.from({ length: 22 }).map((_, k) => <i key={k} />)}</span>
                        <small>{m.audio}</small>
                      </div>
                    ) : (
                      <div className={`sp-bub sp-bub--${m.who}`}><p>{m.text}</p></div>
                    )}
                    {m.who === "client" && <span className="sp-av">S</span>}
                  </div>
                ))}
              </div>
            </div>
            <div className="sp-chat-card">
              <div className="sp-chat-bg"><img src="/sparkplum/chat-2.jpg" alt="A driver checking her phone next to her car" loading="lazy" /></div>
            </div>
          </div>
        </section>

        {/* ---------- network map ---------- */}
        <section className="sp-map" id="network" aria-label="Sparkplum network">
          <div className="sp-map-in">
            <div className="sp-map-content">
              <div className="sp-map-text">
                <span className="sp-map-tag" data-mup><Icon name="pin" size={14} />{MAP.tag}</span>
                <h2 className="sp-map-title" data-split>{MAP.t1a} <span className="is-muted">{MAP.t1b}</span> {MAP.t1c}</h2>
                <h2 className="sp-map-title" data-split>{MAP.t2}</h2>
              </div>
              <a href="#network" className="sp-search" data-mup>
                <span className="sp-search-in"><span className="sp-search-ph">{MAP.search}</span><span className="sp-search-cur">|</span></span>
                <span className="sp-search-btn"><Icon name="plate" size={26} /></span>
              </a>
              <div className="sp-map-links" data-mup>
                <b>{MAP.q}</b>
                <p>{MAP.desc}</p>
                <a href="#network" className="sp-map-link">{MAP.link}<Icon name="arrow" size={16} /></a>
              </div>
            </div>
            <div className="sp-map-art">
              <div className="sp-map-box">
                <RegionMap />
                {MAP.pins.map((p) => (
                  <span key={p.name} className={`sp-pin${p.hub ? " sp-pin--hub" : ""}`} style={{ left: `${(p.x / 720) * 100}%`, top: `${(p.y / 690) * 100}%` }}>
                    <Icon name="pin" size={15} />{p.name}
                  </span>
                ))}
              </div>
              <small className="sp-map-note">{MAP.note}</small>
            </div>
          </div>
        </section>

        {/* ---------- articles ---------- */}
        <section className="sp-blog" id="articles" aria-label="Articles">
          <div className="sp-blog-head">
            <h2 className="sp-blog-title" data-split>Toolbox: our articles</h2>
            <div className="sp-blog-nav">
              <button aria-label="Previous article" disabled={art === 0} onClick={() => setArt((a) => Math.max(0, a - 1))}><Icon name="left" size={22} /></button>
              <button aria-label="Next article" disabled={art === ARTICLES.length - 1} onClick={() => setArt((a) => Math.min(ARTICLES.length - 1, a + 1))}><Icon name="arrow" size={22} /></button>
            </div>
          </div>
          <div className="sp-arts">
            {ARTICLES.map((a, i) => (
              <article key={a.title} className={`sp-art${art === i ? " is-active" : ""}`} onMouseEnter={() => { if (matchMedia("(min-width: 75em)").matches) setArt(i); }} onClick={() => setArt(i)}>
                <div className="sp-art-content">
                  <h3 className="sp-art-title">{a.title}</h3>
                  <div className="sp-art-foot">
                    <div className="sp-art-tags">{a.tags.map((t) => <span key={t} className="sp-tag">{t}</span>)}<span className="sp-tag sp-tag--s">Sample article</span></div>
                    <a href="#articles" className="sp-art-link" aria-label={`Read ${a.title}`}><Icon name="arrow" size={20} /></a>
                  </div>
                </div>
                <div className="sp-art-img"><img src={a.img} alt="" loading="lazy" /></div>
              </article>
            ))}
          </div>
          <div className="sp-dots">{ARTICLES.map((a, i) => <button key={a.title} className={`sp-dot${art === i ? " is-active" : ""}`} aria-label={`Article ${i + 1}`} onClick={() => setArt(i)} />)}</div>
          <Btn label="See more" className="sp-blog-more" href="#articles" />
        </section>

        {/* ---------- cta ---------- */}
        <section className="sp-cta" aria-label="Diagnose your car">
          <div className="sp-cta-card">
            <div className="sp-cta-bg" aria-hidden="true" />
            <div className="sp-cta-in">
              <div className="sp-cta-content">
                <div className="sp-cta-text">
                  <h3 className="sp-cta-sub" data-cta-up>{CTA.sub}</h3>
                  <h2 className="sp-cta-title" data-cta-up>{CTA.title}</h2>
                </div>
                <span data-cta-up className="sp-cta-btnwrap"><Btn label={CTA.btn} size="medium" tag /></span>
              </div>
              <div className="sp-cta-circle" data-cta-up>
                <svg viewBox="0 0 470 470" className="sp-cta-svg" aria-hidden="true">
                  <defs>
                    <radialGradient id="spc" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity=".18" /></radialGradient>
                  </defs>
                  <circle cx="235" cy="235" r="225" fill="url(#spc)" />
                  <circle cx="235" cy="235" r="195" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="26" strokeDasharray={`${2 * Math.PI * 195 * 307 / 360} 9999`} transform="rotate(116.5 235 235)" strokeLinecap="round" />
                  <circle className="sp-cta-arc" cx="235" cy="235" r="195" fill="none" stroke="#fff" strokeWidth="26" strokeLinecap="round" transform="rotate(116.5 235 235)" />
                </svg>
                <span className="sp-cta-val">0%</span>
                <small className="sp-cta-note">Sample score</small>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- footer ---------- */}
      <footer className="sp-foot">
        <div className="sp-news">
          <div className="sp-foot-wordmark" aria-hidden="true">
            <svg viewBox="0 0 1331 265"><text x="50%" y="215" textAnchor="middle" fontFamily="var(--sp-ubuntu), Ubuntu, sans-serif" fontWeight="500" fontSize="268" letterSpacing="-6" fill="#ff5a6b">Sparkplum</text></svg>
          </div>
          <form className="sp-news-in" onSubmit={(e) => e.preventDefault()}>
            <h2 className="sp-news-title" data-fup>{FOOT.news}</h2>
            <div className="sp-news-fields">
              <label className="sp-field" data-fup><span className="sr">Your email address</span><input type="email" placeholder="Your email address" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
              <label className="sp-field" data-fup><span className="sr">Your postcode</span><input type="text" placeholder="Your postcode" /></label>
              <label className={`sp-check${email ? " is-on" : ""}`}><input type="checkbox" /><span>I agree to receive the sample newsletter. Nothing is sent anywhere.</span></label>
            </div>
            <button className="sp-btn sp-btn--foot" aria-disabled={!valid} data-fup><span className="sp-btn-bg" aria-hidden="true" /><RollLabel text="Subscribe" className="sp-roll" /><Icon name="arrow" size={18} /></button>
          </form>
        </div>
        <div className="sp-flinks">
          <div className="sp-fcols">
            <div className="sp-fcol sp-fcol--contact">
              <div className="sp-fcol-top"><span className="sp-fcol-t">Contact</span>{FOOT.contact.map((c) => <a key={c} href="#top" className="sp-flink"><RollLabel text={c} className="sp-roll" /></a>)}</div>
            </div>
            <div className="sp-fcol">
              <span className="sp-fcol-t">Social</span>
              {FOOT.social.map((s, i) => <a key={s} href="#top" className="sp-flink sp-flink--soc"><Icon name={(["insta", "tiktok", "x", "in"] as IconName[])[i]} size={16} /><RollLabel text={s} className="sp-roll" /></a>)}
            </div>
            {FOOT.cols.map((c) => (
              <div className="sp-fcol" key={c.title}>
                <span className="sp-fcol-t">{c.title}</span>
                {c.links.map((l) => <a key={l} href="#top" className="sp-flink"><RollLabel text={l} className="sp-roll" /></a>)}
              </div>
            ))}
            <div className="sp-fcol">
              <span className="sp-fcol-t">Services and partners</span>
              {FOOT.services.map((l) => <a key={l} href="#network" className="sp-flink"><RollLabel text={l} className="sp-roll" /></a>)}
              <span className="sp-fcol-t sp-fcol-t--2">Support</span>
              {FOOT.support.map((l) => <a key={l} href="#top" className="sp-flink"><RollLabel text={l} className="sp-roll" /></a>)}
            </div>
          </div>
          <div className="sp-flegal">
            <span>© 2026 Sparkplum (fictional). All rights reserved.</span>
            {FOOT.legal.map((l) => <a key={l} href="#top">{l}</a>)}
          </div>
          <hr className="sp-fdiv" />
          <div className="sp-fbottom">
            <span className="sp-fnote">{FOOT.note}</span>
            <button className="sp-top" onClick={toTop}><RollLabel text="Back to top" className="sp-roll" /><Icon name="up" size={16} /></button>
          </div>
        </div>
      </footer>
    </div>
  );
}
