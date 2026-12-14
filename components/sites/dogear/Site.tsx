"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { jellyButtons } from "@/lib/patterns/jelly-button";
import { portionFan } from "@/lib/patterns/portion-fan";
import { momentumHover } from "@/lib/patterns/momentum-hover";
import { popList } from "@/lib/patterns/pop-list";
import { rail } from "./slider";
import {
  Arrow, Plus, Burger, IcoCamera, IcoNote, IcoPhone, IcoTablet, Logo, Mark, Seal, Cover, Book3D, WavePrint, Box3D, StepArt,
  Heart, Popper, Trophy, Sparkle, Burst, Extra,
} from "./art";
import {
  NAV, LOGIN, REGION, HERO, BOOKS, BOOKS_HEAD, STEPS, FLOW, BOX, GENRES, GENRE_HEAD, GENRE_COVERS, BENEFITS, FAQ, GIFT, BADGE, CHOICE, EXCLUSIVE, FOOTER,
} from "./content";

gsap.registerPlugin(ScrollTrigger);
const ENERGY = "cubic-bezier(.32,.72,0,1)"; // the reference's "energy" CustomEase (M0,0 C0.32,0.72 0,1 1,1)
const energy = (t: number) => { // same curve for gsap, solved numerically
  let lo = 0, hi = 1;
  for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; const x = 3 * (1 - m) * (1 - m) * m * 0.32 + 3 * (1 - m) * m * m * 0 + m * m * m; if (x < t) lo = m; else hi = m; }
  const m = (lo + hi) / 2; return 3 * (1 - m) * (1 - m) * m * 0.72 + 3 * (1 - m) * m * m + m * m * m;
};

/* ---------- buttons ---------- */
function Pill({ children, href = "#", className = "", current }: { children: string; href?: string; className?: string; current?: boolean }) {
  return (
    <a href={href} className={`dg-pill ${className}`} data-jelly aria-current={current ? "page" : undefined} onClick={(e) => href === "#" && e.preventDefault()}>
      <span className="dg-pill-bg" />
      <span className="dg-pill-label" data-jelly-text>{children}</span>
    </a>
  );
}
function BtnAlt({ children, href = "#", className = "", icon, as = "a", onClick, label }: { children: string; href?: string; className?: string; icon?: ReactNode; as?: "a" | "button"; onClick?: () => void; label?: string }) {
  const inner = (
    <>
      <span className="dg-ba-text"><span className="dg-ba-bg" /><span className="dg-ba-label" data-jelly-text>{children}</span></span>
      <span className="dg-ba-icon"><span className="dg-ba-bg" /><span className="dg-ba-ico">{icon ?? <Arrow />}</span></span>
    </>
  );
  if (as === "button") return <button type="button" className={`dg-ba ${className}`} data-jelly onClick={onClick} aria-label={label}>{inner}</button>;
  return <a href={href} className={`dg-ba ${className}`} data-jelly onClick={(e) => { if (href === "#") e.preventDefault(); onClick?.(); }}>{inner}</a>;
}
/* handwritten note, split to letters for the spring-in */
function Hand({ children, className = "", inview = true }: { children: string; className?: string; inview?: boolean }) {
  return (
    <p className={`dg-hand ${className}`} data-hand={inview ? "" : undefined} aria-label={children}>
      {children.split(" ").map((w, i) => (
        <span key={i} className="dg-hw" aria-hidden="true">{[...w].map((c, k) => <span key={k} className="dg-hc">{c}</span>)}{" "}</span>
      ))}
    </p>
  );
}
/* round logo button with a pop-up note (the "easter egg") */
function Egg({ text, className = "", side = "left" }: { text: string; className?: string; side?: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  return (
    <div className={`dg-egg dg-egg-${side} ${className}`} data-open={open || locked} onPointerEnter={() => setOpen(true)} onPointerLeave={() => setOpen(false)}>
      <button type="button" className="dg-egg-btn" aria-expanded={open || locked} aria-label="A note from Dogear" onClick={() => setLocked((v) => !v)}><Seal /></button>
      <div className="dg-egg-card" role="note"><span>{text}</span></div>
    </div>
  );
}
function SliderCtl({ id }: { id: string }) {
  return (
    <div className="dg-ctl">
      <button type="button" className="dg-ctl-b" data-prev={id} aria-label="Previous"><span className="dg-ctl-bg" /><Arrow /></button>
      <button type="button" className="dg-ctl-b" data-next={id} aria-label="Next"><span className="dg-ctl-bg" /><Arrow /></button>
    </div>
  );
}
const Ears = ({ c }: { c: string }) => (
  <>
    <svg className="dg-ear dg-ear-l" viewBox="0 0 44 60" aria-hidden="true"><path d="M40 58C30 44 14 40 6 26 0 14 4 2 14 2c12 0 22 18 28 56Z" fill={c} /></svg>
    <svg className="dg-ear dg-ear-r" viewBox="0 0 44 60" aria-hidden="true"><path d="M4 58C14 44 30 40 38 26 44 14 40 2 30 2 18 2 8 20 4 58Z" fill={c} /></svg>
  </>
);

/* ---------- background colour-field blobs (stroke breathes) ---------- */
const HeroWaves = () => (
  <svg viewBox="0 0 1280 935" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-breathe>
    <path fill="#faed8f" stroke="#faed8f" strokeLinejoin="round" d="M1280 92c-70 4-118 70-140 170-22 104-90 190-190 168-104-22-120-146-196-196-90-60-210-20-260 76-60 116-60 270-160 354-80 66-190 40-260 150H6c44-140 150-190 236-244 110-70 120-226 194-332 90-128 270-140 360-52 66 64 88 170 150 172 64 2 84-108 124-180 40-72 124-120 210-110Z" />
    <path fill="#f9a220" stroke="#f9a220" strokeLinejoin="round" d="M300 935c40-120 120-150 190-170 90-26 120-120 160-196 44-84 140-90 186-20 40 62 50 140 130 156 90 18 150-60 220-60 40 0 70 20 94 40v250Z" />
  </svg>
);
const SoftWave = ({ color }: { color: string }) => (
  <svg viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true" data-breathe data-breathe-small>
    <path fill={color} stroke={color} strokeLinejoin="round" d="M-60 420c120-160 260-60 360-150 110-100 150-230 280-220 140 10 160 170 290 190 130 20 230-110 330-80 100 30 120 160 120 260v380H-60Z" />
  </svg>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState<number | null>(null);

  useEffect(() => {
    const R = root.current!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    R.dataset.rm = String(RM);

    /* smooth scroll */
    let lenis: Lenis | null = null;
    const tick = (t: number) => lenis?.raf(t * 1000);
    if (!RM) {
      lenis = new Lenis({ lerp: 0.2 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    /* header: logo and region pill leave once scrolling starts (plain listener, see README Lessons) */
    const onScroll = () => R.setAttribute("data-started", String(scrollY > 50));
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const ctx = gsap.context(() => {
      const q = <T extends Element = HTMLElement>(s: string) => [...R.querySelectorAll(s)] as T[];
      const header = R.querySelector<HTMLElement>(".dg-header")!;
      const loader = R.querySelector<HTMLElement>(".dg-loader")!;

      /* ---------- loader + hero intro ---------- */
      const words = q<HTMLElement>(".dg-hero-title .dg-w");
      const heroP = R.querySelector(".dg-hero-text");
      const heroB = R.querySelector(".dg-hero .dg-ba");
      const heroNote = q<HTMLElement>(".dg-hero-note .dg-hc");
      const heroSeq = R.querySelector(".dg-hero-seq");
      const heroVis = R.querySelector(".dg-hero-mvis");
      const heroEgg = R.querySelector(".dg-hero .dg-egg");
      const heroBg = R.querySelector<HTMLElement>(".dg-hero-bg")!;
      if (RM) {
        loader.style.display = "none";
      } else {
        const path = loader.querySelector<SVGPathElement>("path")!;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: 0 });
        gsap.set(header, { yPercent: -100 });
        gsap.set(".dg-loader-seal", { scale: 0, rotate: -64, autoAlpha: 0 });
        const clip = { a: 20, b: 0 };
        const setClip = () => { heroBg.style.clipPath = `ellipse(${clip.a}% ${clip.b}% at 100% 100%)`; };
        if (desk) setClip();
        gsap.set(words, { display: "inline-block", transformOrigin: "top left", yPercent: -10, xPercent: 40, scaleY: 0.1, scaleX: 0.85, rotate: 8, opacity: 0 });
        gsap.set([heroP, heroB], { opacity: 0, y: "-0.75em" });
        gsap.set(heroNote, { opacity: 0, rotate: 22, x: "-0.25em", y: "0.5em" });
        gsap.set(heroEgg, { opacity: 0 });
        gsap.set(heroSeq, { opacity: 0, scale: 1.15, rotate: 6 });
        gsap.set(heroVis, { opacity: 0, y: "5em", rotate: -43 });
        const tl = gsap.timeline({ onComplete: () => { loader.style.display = "none"; } });
        tl.addLabel("start", 0);
        tl.to(path, { keyframes: { "95%": { strokeWidth: 320, ease: "circ.out" }, "100%": { strokeDashoffset: -len } }, duration: 1.25, delay: 0.65 }, "start");
        tl.to(".dg-loader-seal", { scale: 1, rotate: 0, autoAlpha: 1, delay: 0.05, duration: 0.65, ease: "elastic.out(1,0.72)" }, "start");
        tl.to(".dg-loader-seal", { scale: 0, rotate: 64, autoAlpha: 0, delay: 0.5, duration: 0.6, ease: "elastic.in(1,0.72)" }, "start+=0.7");
        tl.set(loader, { backgroundColor: "transparent" }, "start+=0.7");
        tl.to(header, { yPercent: 0, duration: 0.5, delay: 0.5, ease: energy }, "start+=1.1");
        if (desk) tl.to(clip, { a: 150, b: 130, duration: 1.1, delay: 0.2, ease: "circ.out", onUpdate: setClip, onComplete: () => { heroBg.style.clipPath = ""; } }, "start+=1.1");
        tl.to(words, {
          keyframes: { "0%": { yPercent: -10, xPercent: 40, scaleY: 0.1, scaleX: 0.85, rotate: 8, opacity: 0 }, "10%": { opacity: 1 }, "100%": { yPercent: 0, xPercent: 0, scaleY: 1, scaleX: 1, rotate: 0, ease: "elastic.out(1,0.72)" } },
          duration: 0.875, stagger: 0.088, delay: 0.25,
        }, "start+=1.1");
        tl.to(heroP, { opacity: 1, y: "0em", duration: 0.35, delay: 0.45, ease: energy }, "start+=1.1");
        tl.to(heroB, { opacity: 1, y: "0em", duration: 0.35, delay: 0.525, ease: energy }, "start+=1.1");
        tl.to(heroNote, { opacity: 1, rotate: 0, x: "0em", y: "0em", ease: "elastic.out(1, 0.75)", duration: 0.75, delay: 0.45, stagger: 0.016 }, "start+=1.1");
        tl.to(heroEgg, { opacity: 1, duration: 0.35, delay: 0.45, ease: energy }, "start+=1.1");
        tl.to(heroSeq, { opacity: 1, scale: 1, rotate: 0, duration: 0.85, delay: 0.5, ease: "expo.out" }, "start+=1.1");
        tl.to(heroVis, { opacity: 1, y: "0em", rotate: -21, duration: 0.75, delay: 0.5, ease: "elastic.out(1, 0.72)" }, "start+=1.1");
      }

      if (!RM) {
        /* ---------- breathing colour fields: stroke 0 -> 60 (35 small) and 2deg, 3s sine, yoyo, only in view ---------- */
        q<SVGSVGElement>("[data-breathe]").forEach((svg) => {
          const paths = svg.querySelectorAll("path");
          const sw = svg.hasAttribute("data-breathe-small") ? 35 : 60;
          gsap.set(paths, { attr: { "stroke-width": 0 }, rotate: 0, transformOrigin: "center center", transformBox: "fill-box" } as gsap.TweenVars);
          const tl = gsap.timeline({ paused: true, repeat: -1 })
            .to(paths, { attr: { "stroke-width": sw }, rotate: 2, duration: 3, ease: "sine.inOut" })
            .to(paths, { attr: { "stroke-width": 0 }, rotate: 0, duration: 3, ease: "sine.inOut" });
          ScrollTrigger.create({ trigger: svg, start: "top bottom", end: "bottom top", onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
        });

        /* ---------- handwritten notes: letters spring in at 95% ---------- */
        q<HTMLElement>("[data-hand]").forEach((el) => {
          if (el.closest(".dg-hero") || el.closest(".dg-boxsec")) return;
          const chars = el.querySelectorAll(".dg-hc");
          gsap.set(chars, { opacity: 0, rotate: 22, x: "-0.25em", y: "0.5em" });
          gsap.to(chars, { opacity: 1, rotate: 0, x: "0em", y: "0em", ease: "elastic.out(1, 0.75)", duration: 0.75, stagger: 0.016, scrollTrigger: { trigger: el, start: "top 95%" } });
        });

        /* ---------- section titles: words spring like the hero ---------- */
        q<HTMLElement>("[data-spring]").forEach((h) => {
          const ws = h.querySelectorAll(".dg-w");
          gsap.set(ws, { display: "inline-block", transformOrigin: "top left", yPercent: -10, xPercent: 40, scaleY: 0.1, scaleX: 0.85, rotate: 8, opacity: 0 });
          gsap.to(ws, {
            keyframes: { "10%": { opacity: 1 }, "100%": { yPercent: 0, xPercent: 0, scaleY: 1, scaleX: 1, rotate: 0, ease: "elastic.out(1,0.72)" } },
            duration: 0.875, stagger: 0.088, scrollTrigger: { trigger: h, start: "top 88%" },
          });
        });
      }

      /* ---------- box: sticky 3-screen scrub; the CSS box opens, turns and the camera pushes into the lid ---------- */
      const boxSec = R.querySelector<HTMLElement>(".dg-boxsec")!;
      const scene = boxSec.querySelector<HTMLElement>(".dg-box-scene")!;
      const boxNote = q<HTMLElement>(".dg-boxsec .dg-box-note .dg-hc");
      const finTitle = boxSec.querySelector(".dg-box-title");
      const finSmall = q<HTMLElement>(".dg-box-small .dg-hc");
      const finBtns = q<HTMLElement>(".dg-box-apps .dg-ba");
      const setBox = (p: number) => {
        const k = (a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));
        const sm = (t: number) => t * t * (3 - 2 * t);
        const open = sm(k(0.02, 0.4));
        const turn = sm(k(0.05, 0.6));
        const push = sm(k(0.5, 0.92));
        scene.style.setProperty("--open", `${(118 * open).toFixed(2)}deg`);
        scene.style.setProperty("--rx", `${(-26 + 14 * turn - 8 * push).toFixed(2)}deg`);
        scene.style.setProperty("--ry", `${(-34 + 34 * turn).toFixed(2)}deg`);
        scene.style.setProperty("--rz", `${(4 - 4 * turn).toFixed(2)}deg`);
        scene.style.setProperty("--zoom", (1 + 1.75 * push).toFixed(3));
        scene.style.setProperty("--lift", `${(14 * (1 - sm(k(0, 0.25))) + 42 * push).toFixed(2)}em`);
      };
      if (RM) {
        setBox(1);
        boxSec.dataset.final = "true";
      } else {
        setBox(0);
        gsap.set(boxNote, { opacity: 0, rotate: 22, x: "-0.25em", y: "0.5em" });
        const noteTl = gsap.timeline({ paused: true }).to(boxNote, { opacity: 1, rotate: 0, x: "0em", y: "0em", ease: "elastic.out(1, 0.75)", duration: 0.625, stagger: 0.011 });
        gsap.set(finSmall, { opacity: 0, rotate: 22, x: "-0.25em", y: "0.5em" });
        gsap.set(finTitle, { opacity: 0, y: "1em" });
        gsap.set(finBtns, { rotate: () => gsap.utils.random(-16, 16), scale: 0 });
        const finTl = gsap.timeline({ paused: true })
          .to(finSmall, { opacity: 1, rotate: 0, x: "0em", y: "0em", ease: "elastic.out(1, 0.75)", duration: 0.625, stagger: 0.011 }, 0)
          .to(finTitle, { opacity: 1, y: "0em", ease: "elastic.out(1, 0.75)", duration: 0.625 }, 0)
          .to(finBtns, { rotate: 0, scale: 1, ease: "elastic.out(1, 0.75)", duration: 0.625, stagger: 0.026 }, 0.15);
        let ns = "before", fs = "before";
        ScrollTrigger.create({
          trigger: boxSec, start: "top top", end: "bottom bottom", scrub: true,
          onUpdate: (s) => {
            setBox(s.progress);
            const p = s.progress;
            const want = p >= 0.6 ? "rev" : p >= 0.3 ? "play" : "before";
            if (want !== ns) { ns = want; if (want === "play") noteTl.timeScale(1.5).play(); else noteTl.timeScale(3.5).reverse(); }
            const f = p >= 0.81 ? "play" : "before";
            if (f !== fs) { fs = f; boxSec.dataset.final = String(f === "play"); if (f === "play") finTl.timeScale(1.25).play(); else finTl.timeScale(3.5).reverse(); }
          },
        });
      }

      if (!RM) {
        /* ---------- gift: curved headline slides along its path; book pops in ---------- */
        const tp = R.querySelector<SVGTextPathElement>(".dg-curve textPath");
        if (tp) gsap.fromTo(tp, { attr: { startOffset: "100%" } }, { attr: { startOffset: "-62%" }, ease: "none", scrollTrigger: { trigger: ".dg-curve", start: "-40% bottom", end: "60% top", scrub: 0.5 } });
        gsap.fromTo(".dg-gift-vis", { rotate: 30, scale: 0 }, { rotate: -21, scale: 1, ease: "elastic.out(1,0.75)", duration: 0.95, scrollTrigger: { trigger: ".dg-gift", start: "top 72%", once: true } });

        /* ---------- benefits: labels pop in from 0 with a random tilt ---------- */
        gsap.fromTo(".dg-ben-lab", { rotate: () => gsap.utils.random(-33, 33), scale: 0 }, { rotate: 0, scale: 1, ease: "elastic.out(1,0.75)", duration: 0.85, stagger: 0.072, scrollTrigger: { trigger: ".dg-ben", start: "top 25%", once: true } });
        gsap.fromTo(".dg-ben-ring", { scale: 0.6, rotate: -20, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, ease: "elastic.out(1,0.75)", duration: 1, scrollTrigger: { trigger: ".dg-ben", start: "top 55%", once: true } });

        /* ---------- badge ribbons drop and settle ---------- */
        const mob = !desk;
        gsap.set(".dg-badge-1", { rotate: -2, y: "-2em" });
        gsap.set(".dg-badge-2", { rotate: 1, y: "-6em" });
        const btl = gsap.timeline({ paused: true })
          .to(".dg-badge-1", { y: "0em", rotate: 0, duration: 1, ease: "elastic.out(1, 0.75)" }, 0)
          .to(".dg-badge-2", { y: mob ? "-0.25em" : "-1em", rotate: -4.7, duration: 1, ease: "elastic.out(1, 0.75)" }, 0.0088);
        ScrollTrigger.create({ trigger: ".dg-badge", start: "top 80%", onEnter: () => btl.play() });

        /* ---------- plop-in stickers ---------- */
        q<HTMLElement>("[data-plop]").forEach((el) => {
          gsap.set(el, { scale: 0, rotate: -20, y: "-4em" });
          ScrollTrigger.create({ trigger: el.parentElement!, start: "top 80%", onEnter: () => gsap.to(el, { scale: 1, y: "0em", rotate: Number(el.dataset.plop || 11), duration: 0.7, ease: "elastic.out(1, 0.72)" }) });
        });

        /* ---------- members' picks: 40 stickers rise through the section once ---------- */
        const rainBox = R.querySelector<HTMLElement>(".dg-rain")!;
        const rainKinds = ["popper", "trophy"];
        let raining = false;
        const rain = () => {
          if (raining) return;
          raining = true;
          const H = rainBox.offsetHeight;
          const made: HTMLElement[] = [];
          for (let i = 0; i < 40; i++) {
            const s = Math.random() * 0.7 + 0.4, rot = gsap.utils.random(-28, 28, 1), d = gsap.utils.random(0, 1.25), sp = gsap.utils.random(0.8, 1.8);
            const el = document.createElement("div");
            el.className = "dg-drop";
            el.style.left = `${gsap.utils.random(0, 10, 1)}0%`;
            const kid = (rainBox.querySelector(`[data-rain-src="${rainKinds[i % 2]}"]`) as HTMLElement).cloneNode(true) as HTMLElement;
            kid.removeAttribute("data-rain-src");
            el.appendChild(kid);
            rainBox.appendChild(el);
            made.push(el);
            gsap.fromTo(el, { y: H, xPercent: -50, scale: s }, { y: "-110%", ease: "power1.in", delay: d, duration: sp });
            gsap.fromTo(kid, { xPercent: -25, rotate: rot }, { xPercent: 25, rotate: -rot, ease: "power1.inOut", delay: d, duration: 0.8, repeat: -1, yoyo: true });
          }
          gsap.delayedCall(3.2, () => { made.forEach((m) => { gsap.killTweensOf(m); gsap.killTweensOf(m.firstChild); m.remove(); }); raining = false; });
        };
        ScrollTrigger.create({ trigger: ".dg-choice", start: "top 80%", onEnter: (s) => { if (s.direction === 1) rain(); } });

        /* ---------- footer parallax (desktop) ---------- */
        if (desk) {
          const ftl = gsap.timeline({ scrollTrigger: { trigger: ".dg-foot", start: "clamp(top bottom)", end: "clamp(top top)", scrub: 0.2 } });
          ftl.fromTo(".dg-foot-top", { y: "-12.5em" }, { y: "0em", ease: "none" })
            .fromTo(".dg-foot-bottom", { y: "-12.5em" }, { y: "0em", ease: "none" }, "<")
            .fromTo(".dg-foot-vis", { scale: 0.9, xPercent: -35, y: "17.5em", rotate: 30 }, { scale: 1, xPercent: 0, y: "0em", rotate: 0, ease: "none" }, "<");
        }
      }
    }, R);
    kills.push(() => ctx.revert());

    /* ---------- patterns ---------- */
    kills.push(jellyButtons(R, { selector: "[data-jelly]", text: "[data-jelly-text]" }));
    const hand = R.querySelector<HTMLElement>(".dg-flow-hand");
    if (hand) kills.push(portionFan(hand, { cards: ".dg-step", content: ".dg-step-in", entrance: !RM && desk }));
    const ben = R.querySelector<HTMLElement>(".dg-ben");
    if (ben) kills.push(momentumHover(ben, { item: ".dg-ben-lab", target: ".dg-ben-pill" }));
    const gl = R.querySelector<HTMLElement>(".dg-genre-wrap");
    if (gl) kills.push(popList(gl, { item: ".dg-genre-list > li", holders: ".dg-holder", layer: ".dg-holding" }));

    /* ---------- rails ---------- */
    R.querySelectorAll<HTMLElement>("[data-rail]").forEach((view) => {
      const id = view.dataset.rail!;
      kills.push(rail(view, view.querySelector<HTMLElement>(".dg-rail-track")!, R.querySelector<HTMLButtonElement>(`[data-prev="${id}"]`), R.querySelector<HTMLButtonElement>(`[data-next="${id}"]`)));
    });

    /* fonts can shift layout: refresh once they are in */
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });

    return () => {
      alive = false;
      kills.forEach((k) => k());
      if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dg-menu-open", menu);
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", k);
    return () => { removeEventListener("keydown", k); document.documentElement.classList.remove("dg-menu-open"); };
  }, [menu]);

  const words = (t: string) => t.split(" ").map((w, i) => <span key={i} className="dg-w">{w}{" "}</span>);

  return (
    <div className="dogear" ref={root} data-menu={menu}>
      {/* loader: one fat stroke is undrawn off the page while the seal pops in and out */}
      <div className="dg-loader" aria-hidden="true">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path d="M-200 80C200 40 700 160 1200 60M1200 60C800 260 200 180-200 330M-200 330C300 300 700 420 1200 360M1200 360C800 560 200 480-200 640M-200 640C300 600 700 720 1200 660M1200 660C800 860 200 800-200 960M-200 960C300 940 700 1060 1200 1000" fill="none" stroke="#3b308f" strokeWidth="300" strokeLinecap="round" /></svg>
        <span className="dg-loader-seal"><Seal /></span>
      </div>

      <header className="dg-header">
        <a href="#" className="dg-header-logo" aria-label="Dogear Book Club home" onClick={(e) => e.preventDefault()}><Logo /></a>
        <nav className="dg-nav" aria-label="Main">
          <ul>
            {NAV.map((n) => <li key={n}><Pill>{n}</Pill></li>)}
            <li><BtnAlt className="dg-ba-orange">{LOGIN}</BtnAlt></li>
          </ul>
        </nav>
        <div className="dg-header-sub">
          <Pill className="dg-pill-region">{REGION}</Pill>
          <a href="#" className="dg-social" aria-label="Photos (sample link)" onClick={(e) => e.preventDefault()}><span className="dg-social-bg" /><IcoCamera /></a>
          <a href="#" className="dg-social" aria-label="Short videos (sample link)" onClick={(e) => e.preventDefault()}><span className="dg-social-bg" /><IcoNote /></a>
        </div>
        <BtnAlt as="button" className="dg-ba-orange dg-menu-btn" icon={<Burger />} onClick={() => setMenu((m) => !m)} label={menu ? "Close menu" : "Open menu"}>Menu</BtnAlt>
      </header>

      <div className="dg-menu" data-open={menu} aria-hidden={!menu}>
        <div className="dg-menu-back" onClick={() => setMenu(false)} />
        <div className="dg-menu-box">
          <svg className="dg-menu-wave" viewBox="0 0 640 400" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 300c90-80 170 10 260-40s110-170 220-170 140 90 200 70v260H-20Z" fill="#feb6fa" /></svg>
          <div className="dg-menu-in">
            <BtnAlt as="button" className="dg-ba-soft dg-menu-close" icon={<Plus />} onClick={() => setMenu(false)} label="Close menu">Close</BtnAlt>
            <ul>{NAV.map((n) => <li key={n}><Pill className="dg-pill-big">{n}</Pill></li>)}</ul>
            <div className="dg-menu-foot"><BtnAlt className="dg-ba-white">{LOGIN}</BtnAlt><span className="dg-menu-region">{REGION}</span></div>
          </div>
        </div>
      </div>

      <main>
        {/* ---------------- hero ---------------- */}
        <section className="dg-hero">
          <div className="dg-hero-bg"><HeroWaves /></div>
          <div className="dg-hero-seq" aria-hidden="true">
            <div className="dg-hero-float dg-hf-main">
              <Book3D className="dg-book-main" front="#123883" spine="#d8679f" edge="#efe7d6"><span className="dg-book-band" /><span className="dg-book-dot"><Mark /></span></Book3D>
            </div>
            <div className="dg-hero-float dg-hf-tl"><Book3D className="dg-book-tl" front="#0d8a8f" spine="#5fb8b8" /></div>
            <div className="dg-hero-float dg-hf-bl"><Book3D className="dg-book-bl" front="#9a0f22" spine="#b54a3c" /></div>
          </div>
          <div className="dg-hero-mvis" aria-hidden="true"><div className="dg-flatbook"><WavePrint id="hm" /><span className="dg-flat-seal"><Seal /></span></div></div>
          <div className="dg-hero-in">
            <h1 className="dg-hero-title">{words(HERO.title)}</h1>
            <p className="dg-hero-text">{HERO.text}</p>
            <BtnAlt className="dg-ba-magenta">{HERO.cta}</BtnAlt>
          </div>
          <Hand className="dg-hero-note" inview={false}>{HERO.note}</Hand>
          <Egg text={HERO.egg} className="dg-hero-egg" />
        </section>

        {/* ---------------- this month's books ---------------- */}
        <section className="dg-books">
          <div className="dg-books-head">
            <Hand className="dg-books-note">{BOOKS_HEAD.note}</Hand>
            <h2 className="dg-h-l" data-spring>{words(BOOKS_HEAD.title)}</h2>
            <p className="dg-p">{BOOKS_HEAD.text[0]}<br />{BOOKS_HEAD.text[1]}</p>
            <span className="dg-sample">{BOOKS_HEAD.sample}</span>
            <SliderCtl id="books" />
          </div>
          <div className="dg-rail" data-rail="books">
            <div className="dg-rail-track">
              {BOOKS.map((b, i) => (
                <article key={i} className="dg-bc" style={{ ["--rot" as string]: `${b.rot}deg`, ["--card" as string]: b.card, ["--ink" as string]: b.ink }}>
                  <div className="dg-bc-in">
                    <Ears c={b.card} />
                    <div className="dg-bc-drop"><BtnAlt className="dg-ba-magenta dg-ba-s">Read more</BtnAlt></div>
                    <div className="dg-bc-bg" />
                    <a href="#" className="dg-bc-link" aria-label={`Read more about ${b.title}`} onClick={(e) => e.preventDefault()} draggable={false} />
                    <Cover c={b.cover} className="dg-bc-img" />
                    <div className="dg-bc-text">
                      <div className="dg-tags">{b.tags.map((t) => <span key={t.t} style={{ background: t.c, color: t.k }}>{t.t}</span>)}</div>
                      <h3 className="dg-h-s">{b.title}</h3>
                      <p>{b.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- how it works ---------------- */}
        <section className="dg-flow">
          <div className="dg-flow-panel">
            <div className="dg-flow-bg"><svg viewBox="0 0 1280 720" preserveAspectRatio="none" aria-hidden="true"><path d="M-260 560c160-200 360-110 480-250S420 150 560 150s200 120 330 120 250-170 430-120v460H-260Z" fill="#ffeefe" /></svg></div>
            <header className="dg-flow-head">
              <h2 className="dg-h-l" data-spring>{words(FLOW.title)}</h2>
              <Hand className="dg-flow-note">{FLOW.note}</Hand>
              <div className="dg-flow-cta"><BtnAlt className="dg-ba-magenta">{FLOW.cta}</BtnAlt></div>
            </header>
            <div className="dg-flow-rail">
              <div className="dg-flow-hand">
                {STEPS.map((s, i) => (
                  <div key={i} className="dg-step" style={{ background: s.bg, zIndex: i + 1 }}>
                    <div className="dg-step-in">
                      <span className="dg-step-n">{s.n}</span>
                      <StepArt i={i} />
                      <h3 className="dg-h-s">{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- the box (sticky scrub) ---------------- */}
        <section className="dg-boxsec">
          <div className="dg-box-sticky">
            <div className="dg-box-panel">
              <div className="dg-box-scene"><Box3D /></div>
              <Hand className="dg-box-note" inview={false}>{BOX.note}</Hand>
              <div className="dg-box-final">
                <h2 className="dg-box-title"><span>{BOX.title[0]} <em>{BOX.title[1]}</em></span><span className="dg-box-mark">{BOX.title[2]}</span></h2>
                <Hand className="dg-box-small" inview={false}>{BOX.small}</Hand>
                <div className="dg-box-apps">
                  <BtnAlt className="dg-ba-black" icon={<IcoPhone />}>{BOX.apps[0]}</BtnAlt>
                  <BtnAlt className="dg-ba-black" icon={<IcoTablet />}>{BOX.apps[1]}</BtnAlt>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- genres ---------------- */}
        <section className="dg-genre">
          <Hand className="dg-genre-note">{GENRE_HEAD.note}</Hand>
          <p className="dg-genre-kicker">{GENRE_HEAD.kicker}</p>
          <div className="dg-genre-wrap">
            <ul className="dg-genre-list">
              {GENRES.map((g) => (
                <li key={g}><span className="dg-g-link"><span className="dg-g-def">{g}</span><span className="dg-g-hov" aria-hidden="true">{g}</span></span></li>
              ))}
            </ul>
            <div className="dg-holding" aria-hidden="true">
              {[0, 1, 2, 3].map((h) => (
                <div key={h} className="dg-holder">
                  {GENRE_COVERS.map((set, i) => <Cover key={i} c={set[h]} className="dg-holder-img" />)}
                </div>
              ))}
            </div>
          </div>
          <p className="dg-genre-more">{GENRE_HEAD.more}</p>
          <Egg text="We read the blurbs so you don't have to." className="dg-genre-egg" side="right" />
        </section>

        {/* ---------------- why dogear ---------------- */}
        <section className="dg-ben">
          <div className="dg-ben-bg"><SoftWave color="#ffd24a" /></div>
          <div className="dg-ben-ring" aria-hidden="true">
            <svg viewBox="0 0 400 400">
              <defs><path id="dg-ring-path" d="M60 200a140 140 0 0 1 280 0" /></defs>
              <circle cx="200" cy="232" r="132" fill="none" stroke="#670a2e" strokeWidth="18" />
              <g transform="translate(140 172) scale(3)" color="#670a2e" style={{ ["--dg-mark-cut" as string]: "#faed8f" }}><Mark className="dg-ben-mark" /></g>
              <text fill="#670a2e" fontSize="50" style={{ fontFamily: "var(--dg-display)", fontWeight: 800, letterSpacing: "-0.01em" }}><textPath href="#dg-ring-path" startOffset="50%" textAnchor="middle">{BENEFITS.title}</textPath></text>
            </svg>
          </div>
          <h2 className="dg-sr">{BENEFITS.title}</h2>
          <ul className="dg-ben-labs">
            {BENEFITS.labels.map((l, i) => (
              <li key={i} className={`dg-ben-lab dg-ben-lab-${i + 1}`}><span className="dg-ben-pill" style={{ background: l.bg, color: l.c }}>{l.t}</span></li>
            ))}
          </ul>
        </section>

        {/* ---------------- faq ---------------- */}
        <section className="dg-faq">
          <div className="dg-faq-bg"><SoftWave color="#ddfcfc" /></div>
          <h2 className="dg-h-l" data-spring>{words(FAQ.title)}</h2>
          <div className="dg-acc">
            {FAQ.items.map((f, i) => (
              <div key={i} className="dg-acc-item" data-open={faq === i}>
                <button type="button" className="dg-acc-q" aria-expanded={faq === i} aria-controls={`dg-a-${i}`} onClick={() => setFaq(faq === i ? null : i)}>
                  <span>{f.q}</span><span className="dg-acc-ico"><Plus /></span>
                </button>
                <div className="dg-acc-a" id={`dg-a-${i}`} role="region"><div><p>{f.a}</p></div></div>
              </div>
            ))}
            <BtnAlt className="dg-ba-magenta">{FAQ.cta}</BtnAlt>
          </div>
          <Egg text="Still stuck? We answer every email." className="dg-faq-egg" side="right" />
        </section>

        {/* ---------------- gift ---------------- */}
        <section className="dg-gift">
          <header className="dg-curve" aria-label={GIFT.curve}>
            <svg viewBox="0 0 1280 220" aria-hidden="true">
              <path id="dg-curve-path" d="M-200 230C200 120 520 70 760 70s700 100 760 160" fill="none" />
              <text fontSize="150" style={{ fontFamily: "var(--dg-display)", fontWeight: 800, letterSpacing: "-0.02em" }}><textPath href="#dg-curve-path" startOffset="20%">{GIFT.curve}</textPath></text>
            </svg>
          </header>
          <div className="dg-gift-grid">
            <div className="dg-gift-copy">
              <p className="dg-p">{GIFT.text}</p>
              <BtnAlt className="dg-ba-magenta">{GIFT.cta}</BtnAlt>
              <Hand className="dg-gift-in">{GIFT.inbox}</Hand>
              <ul className="dg-gift-extras">{GIFT.extras.map((x, i) => <li key={x} title={x}><Extra i={i} /><span>{x}</span></li>)}</ul>
            </div>
            <div className="dg-gift-visw"><div className="dg-gift-vis"><Book3D className="dg-book-gift" front="#3b308f" spine="#ff008c" edge="#f3eee2"><WavePrint id="gift" /><span className="dg-book-seal"><Seal /></span></Book3D></div></div>
          </div>
        </section>

        {/* ---------------- offer ribbons ---------------- */}
        <section className="dg-badge" aria-label="Sample offer">
          <div className="dg-badge-1"><span>{BADGE[0]}</span></div>
          <div className="dg-badge-2"><span>{BADGE[1]}</span></div>
        </section>

        {/* ---------------- members' picks ---------------- */}
        <section className="dg-choice">
          <div className="dg-rain" aria-hidden="true">
            <div data-rain-src="popper"><Popper /></div>
            <div data-rain-src="trophy"><Trophy /></div>
          </div>
          <div className="dg-choice-deco" aria-hidden="true">
            <span className="dg-deco dg-deco-heart" data-plop="-8"><Heart /></span>
            <span className="dg-deco dg-deco-pop1" data-plop="11"><Popper /></span>
            <span className="dg-deco dg-deco-pop2" data-plop="-14"><Popper /></span>
            <span className="dg-deco dg-deco-tro1" data-plop="8"><Trophy /></span>
            <span className="dg-deco dg-deco-tro2" data-plop="-6"><Trophy /></span>
          </div>
          <div className="dg-choice-head">
            <span className="dg-choice-seal"><Seal /></span>
            <h2 className="dg-h-l" data-spring>{words(CHOICE.title[0])}<br />{words(CHOICE.title[1])}</h2>
            <p className="dg-p">{CHOICE.text}</p>
          </div>
          <div className="dg-choice-ctl"><SliderCtl id="choice" /></div>
          <div className="dg-rail dg-choice-rail" data-rail="choice">
            <div className="dg-rail-track">
              {CHOICE.years.map((y, i) => (
                <article key={y.y} className="dg-cc" style={{ ["--rot" as string]: `${[1.5, -1, 1.2, -1.6][i]}deg` }}>
                  <div className="dg-cc-in">
                    <Ears c="#fff3b0" />
                    <div className="dg-cc-card">
                      {y.cover ? <Cover c={y.cover} className="dg-cc-img" /> : <div className="dg-cc-next"><span>{CHOICE.next}</span></div>}
                    </div>
                    <span className="dg-cc-year"><Burst text={y.y} /></span>
                    {y.who && <span className="dg-cc-who" title="Sample author">{y.who}</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <Egg text="Voting is one heart per member. We check." className="dg-choice-egg" />
        </section>

        {/* ---------------- originals ---------------- */}
        <section className="dg-excl">
          <div className="dg-excl-head">
            <h2 className="dg-h-l" data-spring>{words(EXCLUSIVE.title)}</h2>
            <p className="dg-p">{EXCLUSIVE.text[0]}<br />{EXCLUSIVE.text[1]}</p>
          </div>
          <div className="dg-rail dg-excl-rail" data-rail="excl">
            <div className="dg-rail-track">
              {EXCLUSIVE.cards.map((c, i) => (
                <article key={i} className="dg-xc" style={{ ["--frame" as string]: c.frame, ["--bg" as string]: c.bg }}>
                  <p className="dg-xc-note dg-xc-note-l">{c.notes[0]}</p>
                  <div className="dg-xc-book">
                    <span className="dg-xc-star"><Sparkle c="#ffd24a" /><b>Only at<br />Dogear</b></span>
                    <Cover c={c.cover} className="dg-xc-img" />
                    <div className="dg-xc-info">
                      <div className="dg-tags"><span style={{ background: "#000", color: "#fff" }}>Horror</span><span style={{ background: "#a4f6f8", color: "#000" }}>Dogear Original</span></div>
                      <h3 className="dg-h-s">{c.title}</h3>
                      <p>{c.text}</p>
                      <BtnAlt className="dg-ba-magenta dg-ba-s">Add to box</BtnAlt>
                    </div>
                  </div>
                  <div className="dg-xc-authors"><b>Writers</b>{c.authors.map((a) => <span key={a}>{a}</span>)}</div>
                  <p className="dg-xc-note dg-xc-note-r">{c.notes[1]}</p>
                  <span className="dg-xc-spark" aria-hidden="true"><Sparkle /></span>
                </article>
              ))}
            </div>
          </div>
          <div className="dg-excl-ctl"><SliderCtl id="excl" /></div>
        </section>
      </main>

      {/* ---------------- footer ---------------- */}
      <footer className="dg-foot">
        <div className="dg-foot-top">
          <div className="dg-foot-nav">
            <Logo className="dg-logo-white" />
            <div className="dg-foot-apps">
              <BtnAlt className="dg-ba-outline" icon={<IcoPhone />}>iPhone app</BtnAlt>
              <BtnAlt className="dg-ba-outline" icon={<IcoTablet />}>Android app</BtnAlt>
            </div>
            <div className="dg-foot-soc">
              <a href="#" className="dg-social dg-social-pink" aria-label="Photos (sample link)" onClick={(e) => e.preventDefault()}><span className="dg-social-bg" /><IcoCamera /></a>
              <a href="#" className="dg-social dg-social-pink" aria-label="Short videos (sample link)" onClick={(e) => e.preventDefault()}><span className="dg-social-bg" /><IcoNote /></a>
            </div>
            <div className="dg-foot-links">{FOOTER.links.map((l) => <a key={l} href="#" onClick={(e) => e.preventDefault()}>{l}</a>)}</div>
          </div>
          <form className="dg-foot-form" onSubmit={(e) => e.preventDefault()} aria-label="Mailing list (demo, sends nothing)">
            <h3 className="dg-h-s">{FOOTER.mail}</h3>
            <label className="dg-sr" htmlFor="dg-email">{FOOTER.placeholder}</label>
            <input id="dg-email" type="email" placeholder={FOOTER.placeholder} autoComplete="off" />
            <BtnAlt as="button" className="dg-ba-magenta">{FOOTER.submit}</BtnAlt>
          </form>
        </div>
        <div className="dg-foot-vis" aria-hidden="true"><div className="dg-flatbook dg-flatbook-big"><WavePrint id="ft" /><span className="dg-flat-seal"><Seal /></span></div></div>
        <div className="dg-foot-bottom">
          <span>{FOOTER.copy}</span>
          <span className="dg-foot-note">{FOOTER.note}</span>
        </div>
      </footer>
    </div>
  );
}
