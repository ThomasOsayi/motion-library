"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import Lenis from "lenis";
import { makeGlassLab, type GlassLab, type GlassScene } from "@/lib/patterns/glass-lab";
import { diamondGrow } from "@/lib/patterns/diamond-grow";
import { wordInk } from "@/lib/patterns/word-ink";
import { shapeMergeLoader } from "@/lib/patterns/shape-merge-loader";
import {
  BRAND, LOADER, NAV, HERO, TRACK, WEKNOW, PILLARS_HEAD, PILLARS, CONCEPT, LIFECYCLE, PIPELINE, TEAM, INSIGHTS, JOIN, CTA, FOOTER,
} from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/* ---------- atoms ---------- */

/** our mark: two cells mid-division (a disc pinching from a ring) */
function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 52 26" aria-hidden="true">
      <circle cx="13" cy="13" r="11" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="37" cy="13" r="13" fill="currentColor" />
    </svg>
  );
}
const Logo = () => (
  <a href="#top" className="cl-logo" aria-label={`${BRAND.name} ${BRAND.sub}`}>
    <Mark className="cl-logo__mark" />
    <span className="cl-logo__txt"><span>{BRAND.name}</span><span>{BRAND.sub}</span></span>
  </a>
);
const Chevron = () => (
  <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M5.5 7.5 9 11l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
);
const ArrowR = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);
const ArrowD = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v13M5 11l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);
/** small four-dot tick used before "Read more" and in buttons */
const Dots = () => (
  <svg className="cl-dots" viewBox="0 0 10 10" aria-hidden="true"><rect x="0" y="0" width="4" height="4" rx="1" /><rect x="6" y="6" width="4" height="4" rx="1" /><rect x="6" y="0" width="4" height="4" rx="2" /></svg>
);
/** outline diamond icon that quarter-turns on hand-offs */
const DiamondIcon = ({ className = "", data }: { className?: string; data?: string }) => (
  <svg className={`cl-dia ${className}`} viewBox="0 0 56 56" aria-hidden="true" data-wk-diamond={data}>
    <rect x="12" y="12" width="32" height="32" rx="9" transform="rotate(45 28 28)" fill="none" stroke="currentColor" strokeWidth="5" />
  </svg>
);

const Btn = ({ children, tone = "red", href = "#cta" }: { children: string; tone?: "red" | "white" | "glass"; href?: string }) => (
  <a className={`cl-btn is-${tone}`} href={href}>
    {tone === "glass" && <Dots />}
    <span>{children}</span>
  </a>
);

/** ring with a turned rounded square inside: the library's "ellipse CTA" */
const Ellipse = ({ label, className = "" }: { label: string; className?: string }) => (
  <a href="#cta" className={`cl-ell ${className}`}>
    <span className="cl-ell__sq" aria-hidden="true" />
    <span className="cl-ell__t">{label}<ArrowR className="cl-ell__i" /></span>
  </a>
);

/** frosted glass squircle with a clear circular "hole" ring: used for buttons, frames and the footer */
const GlassFrame = ({ className = "", children }: { className?: string; children?: React.ReactNode }) => (
  <span className={`cl-gf ${className}`}><span className="cl-gf__hole" aria-hidden="true" />{children}</span>
);

/** two half-width bracket rules over (or under) a section header */
const Brackets = ({ bottom = false }: { bottom?: boolean }) => (
  <div className={`cl-brk${bottom ? " is-bottom" : ""}`} aria-hidden="true"><i data-hline="left" /><i data-hline="right" /></div>
);

/* stills rendered by our own glass engine (see ?snap= below), kept as files so small spots cost no WebGL */
const VIAL = "/cellara/vial.png";
const PEN = "/cellara/pen.png";
const LINE = "/cellara/line.jpg";

/* ---------- page ---------- */

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [snap, setSnap] = useState<GlassScene | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("snap");
    if (q === "vial" || q === "line" || q === "hero" || q === "helix" || q === "bubbles" || q === "pen") setSnap(q as GlassScene);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || snap) return;
    let alive = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = matchMedia("(min-width: 992px)").matches;
    const phone = matchMedia("(max-width: 767px)").matches;
    const $ = <T extends Element = HTMLElement>(s: string) => el.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string) => Array.from(el.querySelectorAll(s)) as T[];
    const labs: GlassLab[] = [];
    const cleanups: (() => void)[] = [];

    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    /* smooth scroll (the reference runs Lenis 1.0 at its defaults) */
    let lenis: Lenis | null = null;
    if (!reduced) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const ctx = gsap.context(() => {}, el);

    /* ---------- glass scenes ---------- */
    const heroHost = $(".cl-hero__gl");
    const heroLab = makeGlassLab(heroHost, { scene: "hero", bg: ["#00403f", "#0b6362", "#4f9799", "#c9dfe2", "#e8f1f2"] });
    labs.push(heroLab);
    let trackLab: GlassLab | null = null;
    let helixLab: GlassLab | null = null;
    let trackP = 0, helixP = 0;
    const lazy = (host: HTMLElement, make: () => void) => {
      const io = new IntersectionObserver((ents) => {
        if (ents.some((e) => e.isIntersecting)) { io.disconnect(); if (alive) make(); }
      }, { rootMargin: "100% 0px" });
      io.observe(host);
      cleanups.push(() => io.disconnect());
    };
    const trackHost = $(".cl-track__gl");
    lazy(trackHost, () => { trackLab = makeGlassLab(trackHost, { scene: "bubbles" }); trackLab.setProgress(trackP); labs.push(trackLab); });
    const helixHost = $(".cl-kp__gl");
    lazy(helixHost, () => { helixLab = makeGlassLab(helixHost, { scene: "helix" }); helixLab.render(); helixLab.setProgress(helixP); labs.push(helixLab); });

    ctx.add(() => {
      /* ---------- nav: theme from the section under it, hidden once the footer is 85% in ---------- */
      const nav = $(".cl-nav");
      const themed = $$("[data-nav]");
      const footer = $(".cl-foot");
      const onScroll = () => {
        let light = false;
        for (const s of themed) {
          const r = s.getBoundingClientRect();
          if (r.top <= 50 && r.bottom > 50) light = s.dataset.nav === "light";
        }
        nav.classList.toggle("is-light", light);
        const fr = footer.getBoundingClientRect();
        const fp = clamp01((innerHeight - fr.top) / innerHeight);
        nav.classList.toggle("is-hidden", fp >= 0.85);
      };
      addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      cleanups.push(() => removeEventListener("scroll", onScroll));

      /* ---------- loader, then the hero ---------- */
      const heroH = $(".cl-hero__h");
      const heroS = $(".cl-hero__s");
      const heroBg = $(".cl-hero__bg");
      gsap.set([heroH, heroS], { autoAlpha: 1 });
      const sh = SplitText.create(heroH, { type: "lines", mask: "lines" });
      const ss = SplitText.create(heroS, { type: "lines", mask: "lines" });
      gsap.set([sh.lines, ss.lines], { yPercent: 110 });
      const ld = $(".cl-ld");
      const tl = shapeMergeLoader(ld, { left: $(".cl-ld__l"), right: $(".cl-ld__r"), square: $(".cl-ld__sq"), dot: $(".cl-ld__dot") }, { reduced });
      tl.addLabel("heroStart", "-=0.6");
      tl.to(heroBg, { scale: 1, duration: reduced ? 0 : 2.5, ease: "power3.out" }, "heroStart");
      tl.add(() => {
        gsap.to(sh.lines, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "expo.out" });
        gsap.to(ss.lines, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "expo.out", delay: 0.35 });
        gsap.to(".cl-hero__ui", { autoAlpha: 1, duration: 0.8, delay: 0.5 });
      }, "heroStart+=0.2");
      lenis?.stop();
      tl.call(() => lenis?.start(), undefined, "heroStart");

      /* hero darkens as the track takes over */
      gsap.to(".cl-hero__ov", { opacity: 1, ease: "power2.out", scrollTrigger: { trigger: ".cl-hero", start: "bottom 80%", end: "bottom top", scrub: true } });
      /* scroll-down arrow and the corner button leave after 10vh */
      ScrollTrigger.create({ start: 0, end: () => innerHeight * 0.1, onUpdate: (s) => $(".cl-hero__ui").classList.toggle("is-gone", s.progress >= 1) });

      /* ---------- generic line reveals ---------- */
      $$("[data-split]").forEach((h) => {
        gsap.set(h, { autoAlpha: 1 });
        if (reduced) return;
        SplitText.create(h, {
          type: "lines", mask: "lines", autoSplit: true,
          onSplit: (inst) => gsap.from(inst.lines, { yPercent: 110, duration: 0.8, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 80%", once: true } }),
        });
      });
      $$("[data-fade]").forEach((f) => {
        if (reduced) return;
        gsap.fromTo(f, { opacity: 0, y: "2.5rem", filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: f, start: "top 80%" } });
      });
      $$("[data-grid]").forEach((g) => {
        if (reduced || !g.children.length) return;
        gsap.fromTo(g.children, { opacity: 0, y: 40, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.11, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 80%" } });
      });
      /* hairlines draw from one side (scaleX, not clip-path) */
      $$("[data-hline]").forEach((l) => {
        gsap.set(l, { transformOrigin: l.dataset.hline === "right" ? "right center" : "left center" });
        if (reduced) return;
        gsap.fromTo(l, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: l, start: "top 90%", once: true } });
      });

      /* ---------- the track: film inside a growing diamond ---------- */
      const stage = $(".cl-track__stage");
      const dg = diamondGrow(stage.querySelector(".cl-track__mask") as HTMLElement);
      cleanups.push(() => dg.kill());
      const wwd = $$(".cl-track__wwd [data-ts]").flatMap((n) => SplitText.create(n, { type: "lines", mask: "lines" }).lines);
      const st1 = $(".cl-track__stats.is-1"), st2 = $(".cl-track__stats.is-2");
      const l1 = $$(".cl-track__stats.is-1 [data-ts]").flatMap((n) => SplitText.create(n, { type: "lines", mask: "lines" }).lines);
      const l2 = $$(".cl-track__stats.is-2 [data-ts]").flatMap((n) => SplitText.create(n, { type: "lines", mask: "lines" }).lines);
      const sep1 = $$(".cl-track__stats.is-1 .cl-track__sep"), sep2 = $$(".cl-track__stats.is-2 .cl-track__sep");
      gsap.set([...wwd, ...l1, ...l2], { yPercent: 110 });
      gsap.set([...sep1, ...sep2], { scaleX: 0, transformOrigin: "left center" });
      gsap.set(st2, { autoAlpha: 0 });
      gsap.set(".cl-track__badge", { autoAlpha: 0 });
      const lens = $(".cl-track__lens");
      const mask = { p: 0 };
      const ttl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cl-track",
          start: () => "top top-=" + innerHeight * 0.25,
          end: "bottom top",
          scrub: true,
          onUpdate: (s) => {
            // the film runs between 4% and 65% of the track
            trackP = clamp01((s.progress - 0.04) / 0.61);
            trackLab?.setProgress(trackP);
            lens.style.opacity = String(clamp01((trackP - 0.7) / 0.3));
          },
        },
      });
      ttl.to(mask, { p: 1, duration: 12, ease: phone ? "power1.out" : "none", onUpdate: () => dg.set(mask.p) }, 0);
      ttl.to(".cl-track__head", { opacity: 0, duration: phone ? 1.5 : 8, ease: "none" }, 0);
      ttl.to(".cl-track__badge", { autoAlpha: 1, duration: 5, ease: "power1.inOut" }, 6);
      ttl.to(wwd, { yPercent: 0, duration: 6, stagger: 0.6, ease: "expo.out" }, 18)
        .to(sep1, { scaleX: 1, duration: 6, stagger: 0.6, ease: "power2.out" }, 20)
        .to(l1, { yPercent: 0, duration: 6, stagger: 0.6, ease: "expo.out" }, 22)
        .to(st1, { autoAlpha: 0, duration: 3 }, 34)
        .to(st2, { autoAlpha: 1, duration: 3 }, 34)
        .to(sep2, { scaleX: 1, duration: 6, stagger: 0.6, ease: "power2.out" }, 36)
        .to(l2, { yPercent: 0, duration: 6, stagger: 0.6, ease: "expo.out" }, 38)
        .to(st2, { autoAlpha: 0, duration: 4 }, 68)
        .to(wwd, { yPercent: -110, duration: 4 }, 68)
        .to(".cl-track__badge", { autoAlpha: 0, duration: 4, ease: "power1.inOut" }, 68);

      /* ---------- "We know": the white sheet, the shape hand-off and the statement ---------- */
      const wk = $(".cl-wk__track");
      const vec = $(".cl-vec__shape");
      const back = $(".cl-wk__shape.is-main");
      if (desk) {
        gsap.set(back, { autoAlpha: 0 });
        const apply = (p: number) => {
          const sr = $(".cl-wk__stage").getBoundingClientRect();
          const tr = back.getBoundingClientRect();
          const vw = innerWidth, vh = innerHeight;
          const vecW = vec.offsetWidth;
          // the stage is pinned from p = 1, so measure its shape as if the stage sat at the top
          const tx = p * (tr.left - sr.left + tr.width / 2 - vw / 2);
          const ty = p * (tr.top - sr.top + tr.height / 2 - vh / 2);
          const sc = 1 + p * (tr.width / vecW - 1);
          vec.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(${sc})`;
          const landed = p >= 0.999;
          vec.style.visibility = landed ? "hidden" : "visible";
          back.style.visibility = landed ? "visible" : "hidden";
          back.style.opacity = landed ? "1" : "0";
        };
        apply(0);
        ScrollTrigger.create({ trigger: ".cl-wk__apla", start: "top top", endTrigger: wk, end: "top top", scrub: true, onUpdate: (s) => apply(s.progress), onRefresh: () => apply(0) });
      }

      /* We know stage: big heading flips into the column, words ink, then the goal swaps in */
      const big = $(".cl-wk__big"), target = $(".cl-wk__title");
      const goalTitle = $(".cl-wk__goal-title");
      const prep = (n: HTMLElement) => {
        // split each text child on its own (a container split would wrap the icon and stretch the lines)
        const parts = n.matches("p") ? [n] : Array.from(n.querySelectorAll<HTMLElement>(":scope > p"));
        const lines = parts.flatMap((t) => SplitText.create(t, { type: "lines", mask: "lines" }).lines as HTMLElement[]);
        gsap.set(n, { autoAlpha: 0 });
        gsap.set(lines, { yPercent: 115 });
        return { n, lines, shown: false };
      };
      const show = (o: ReturnType<typeof prep>, on: boolean) => {
        if (o.shown === on) return;
        o.shown = on;
        if (on) { gsap.set(o.n, { autoAlpha: 1 }); gsap.to(o.lines, { yPercent: 0, duration: 1, stagger: 0.1, ease: "expo.out", delay: 0.15, overwrite: true }); }
        else gsap.to(o.lines, { yPercent: 115, duration: 0.35, ease: "power2.out", overwrite: true, onComplete: () => { if (!o.shown) gsap.set(o.n, { autoAlpha: 0 }); } });
      };
      const goalA = prep(goalTitle);
      const goalB = prep($(".cl-wk__w2"));
      const w1 = $(".cl-wk__w1");
      const w1p = $(".cl-wk__w1 .cl-wk__p");
      const ink = wordInk(w1p, { muted: "#e6efef", active: "#005453", mask: true });
      const w1Lines = [...(ink.split.lines as HTMLElement[]), ...SplitText.create($(".cl-wk__w1 .cl-wk__note"), { type: "lines", mask: "lines" }).lines];
      const bigLines = SplitText.create(big, { type: "lines", mask: "lines" }).lines;
      gsap.set(big, { autoAlpha: 0 });
      gsap.set(bigLines, { yPercent: 115 });
      gsap.set(w1, { yPercent: desk ? 125 : 25 });
      const dia1 = $(".cl-wk__w1 .cl-dia");
      let headState = -1, w1Out = false, nextOn = false;
      const setHead = (s: number) => {
        if (s === headState) return;
        headState = s;
        gsap.killTweensOf(bigLines);
        if (s === 0) { gsap.set(big, { autoAlpha: 0 }); gsap.set(bigLines, { yPercent: 115 }); }
        else if (s === 1) { gsap.set(big, { autoAlpha: 1 }); gsap.to(bigLines, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "expo.out" }); }
        else gsap.to(bigLines, { yPercent: 115, duration: 0.4, ease: "power2.inOut", onComplete: () => { if (headState === 2) gsap.set(big, { autoAlpha: 0 }); } });
      };
      const FLIP_A = 0.1, FLIP_B = 0.35, SWAP = 0.55;
      const HL_A = desk ? 0.15 : 0, HL_B = desk ? 0.375 : 0.4;
      const paleBox = $(".cl-wk__bg");
      const wtl = gsap.timeline({
        scrollTrigger: {
          trigger: wk,
          start: desk ? "top top" : "top bottom",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (s) => {
            const p = s.progress;
            if (desk) setHead(p < 0.02 ? 0 : p < SWAP ? 1 : 2);
            ink.set((p - HL_A) / (HL_B - HL_A));
            // the pale sheet rises over the stage between .5 and .75 (.4 on phones): a resizing box, no clip-path
            const a = desk ? 0.5 : 0.4;
            paleBox.style.height = clamp01((p - a) / (0.75 - a)) * 100 + "%";
            if (p >= SWAP && !w1Out) {
              w1Out = true;
              gsap.to(w1Lines, { yPercent: -115, duration: 0.4, stagger: 0.05, ease: "power2.inOut", overwrite: true });
              gsap.to(dia1, { rotate: 90, duration: 0.5, ease: "back.out(1.7)", overwrite: "auto" });
            } else if (p < SWAP && w1Out) {
              w1Out = false;
              gsap.to(w1Lines, { yPercent: 0, duration: 0.4, ease: "power2.out", delay: 0.15, overwrite: true });
              gsap.to(dia1, { rotate: 0, duration: 0.4, ease: "power2.out", overwrite: "auto" });
            }
            const on = p >= SWAP;
            if (on !== nextOn) { nextOn = on; show(goalA, on); show(goalB, on); }
          },
        },
      });
      wtl.to({}, { duration: 1 }, 0);
      if (desk) wtl.add(Flip.fit(big, target, { duration: FLIP_B - FLIP_A, ease: "none", scale: true }) as gsap.core.Tween, FLIP_A);
      wtl.to(w1, { yPercent: 0, duration: desk ? FLIP_B - FLIP_A : 0.2, ease: "none" }, desk ? FLIP_A : 0);
      // bottles inside the shape: fade and straighten, then spread into a row
      const rot = $$(".cl-wk__bottles");
      if (desk) wtl.fromTo(rot, { autoAlpha: 0 }, { autoAlpha: 1, rotation: 0, duration: 0.22, ease: "none" }, 0);
      else { gsap.set(rot, { autoAlpha: 1 }); wtl.to(rot, { rotation: 0, duration: 0.22, ease: "none" }, 0); }
      const POS = desk
        ? [{ x: -120, s: 1.4 }, { x: -55, s: 1.15 }, { x: 10, s: 0.9 }, { x: 70, s: 0.7 }]
        : [-2, -1, 0, 1, 2].map((d) => ({ x: d * 48, s: 1 - Math.abs(d) * 0.15, y: -Math.abs(d) * 14 }));
      $$(".cl-wk__bottles").forEach((wrap) => {
        Array.from(wrap.children).forEach((b, i) => {
          const P = POS[i];
          if (!P) return;
          gsap.set(b, { zIndex: Math.round(100 - Math.abs(i - (POS.length - 1) / 2) * (desk ? -1 : 1) * 10) });
          wtl.to(b, { xPercent: P.x, yPercent: (P as { y?: number }).y ?? 0, scale: P.s, duration: 0.3, ease: "power2.out" }, 0.55);
        });
      });
      wtl.to(".cl-wk__ov", { opacity: 1, duration: 0.1, ease: "power2.out" }, 0.7);

      /* ---------- key pillars: diamond stage turns in, ring fills, copy swaps per quarter ---------- */
      const kp = $(".cl-kp__track");
      const items = $$(".cl-kp__copy-item");
      const itemLines = items.map((it) => SplitText.create(it.querySelectorAll(".cl-kp__h, .cl-kp__b"), { type: "lines", mask: "lines" }).lines);
      gsap.set(items, { autoAlpha: 0 });
      const steps = $$(".cl-kp__step"), dots = $$(".cl-kp__dot");
      const ring = $<SVGCircleElement>(".cl-kp__ring-p");
      const len = 2 * Math.PI * 49;
      ring.style.strokeDasharray = String(len);
      ring.style.strokeDashoffset = String(len);
      let active = -1;
      const setActive = (i: number) => {
        if (i === active) return;
        active = i;
        items.forEach((it, n) => gsap.set(it, { zIndex: n === i ? 2 : 1, autoAlpha: n === i ? 1 : 0 }));
        gsap.fromTo(itemLines[i], { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: "expo.out", overwrite: true });
        steps.forEach((s, n) => s.classList.toggle("is-active", n === i));
        dots.forEach((d, n) => d.classList.toggle("is-active", n === i));
      };
      const itl = gsap.timeline({ scrollTrigger: { trigger: kp, start: "top 85%", once: true }, defaults: { ease: "power2.out" } });
      itl.from(".cl-kp__label", { autoAlpha: 0, y: 20, duration: 0.6 }, 0)
        .fromTo(".cl-kp__stage", { rotation: -45, scale: 0.8, autoAlpha: 0 }, { rotation: 0, scale: 1, autoAlpha: 1, duration: 0.9 }, 0.35)
        .fromTo(".cl-kp__right", { rotation: -45, scale: 0.8, autoAlpha: 0 }, { rotation: 0, scale: 1, autoAlpha: 1, duration: 0.9 }, 0.6)
        .call(() => { if (active < 0) setActive(0); }, undefined, 0.4)
        .from(".cl-kp__cta", { autoAlpha: 0, y: 20, duration: 0.6 }, 1.1);
      ScrollTrigger.create({
        trigger: kp, start: "top top", end: "bottom bottom", scrub: true,
        onUpdate: (s) => {
          helixP = s.progress;
          helixLab?.setProgress(helixP);
          ring.style.strokeDashoffset = String(len * (1 - s.progress));
          if (s.progress > 0) setActive(Math.min(Math.floor(s.progress * 4), 3));
        },
      });
      steps.forEach((s, i) => s.addEventListener("click", (e) => {
        e.preventDefault();
        const st = ScrollTrigger.getAll().find((t) => t.trigger === kp && t.vars.scrub);
        if (!st) return;
        const y = st.start + (st.end - st.start) * ((i + 0.5) / 4);
        lenis ? lenis.scrollTo(y, { duration: 1.2 }) : scrollTo(0, y);
      }));

      /* ---------- concept: the circle and the squircle part once the section is fully on screen ---------- */
      const cs = $(".cl-concept");
      const circ = $(".cl-concept__circle"), sq = $(".cl-concept__sq");
      const gap = () => 2.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const ctl = gsap.timeline({ scrollTrigger: { trigger: cs, start: "top top", toggleActions: "play none none reverse", invalidateOnRefresh: true } });
      if (!phone) ctl.to(circ, { x: () => -(sq.offsetWidth + gap()) / 2, duration: 1.5, ease: "expo.out" }, 0).to(sq, { x: () => (circ.offsetWidth + gap()) / 2, duration: 1.5, ease: "expo.out" }, 0);
      else ctl.to(circ, { y: "12.9rem", duration: 1.5, ease: "expo.out" }, 0);

      /* ---------- the lifecycle visual lifts in ---------- */
      if (!reduced) gsap.fromTo(".cl-how__pen", { scale: 1.5 }, { scale: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".cl-how__visual", start: "top 80%" } });

      /* ---------- bottle rises out of the line ---------- */
      const bottle = $(".cl-bottle__vial");
      gsap.fromTo(bottle, { yPercent: 62, scale: 0.86 }, {
        yPercent: 0, scale: 1, ease: "none",
        scrollTrigger: phone
          ? { trigger: bottle, start: "top 30%", end: "+=700", scrub: 1 }
          : { trigger: ".cl-bottle", start: "top 85%", end: "bottom 50%", scrub: 1 },
      });

      /* ---------- footer: uncovered under the page ---------- */
      const ftl = gsap.timeline({ scrollTrigger: { trigger: ".cl-foot", start: "clamp(top bottom)", end: "clamp(top top)", scrub: true, invalidateOnRefresh: true } });
      ftl.from(".cl-foot__inner", { yPercent: -25, ease: "none" }, 0)
        .from(".cl-foot__dark", { opacity: 0.5, ease: "none" }, 0)
        .fromTo(".cl-foot__circle", { xPercent: 100 }, { xPercent: 0, duration: 0.15, ease: "none" }, 0.85);
    });

    /* ---------- insights: a drag rail with a soft settle ---------- */
    const rail = $(".cl-ins__rail");
    const list = $(".cl-ins__list");
    let x = 0, start = 0, sx = 0, dragging = false, moved = 0;
    const maxX = () => Math.max(0, list.scrollWidth - rail.clientWidth);
    const card = () => (list.children[0] as HTMLElement).offsetWidth + parseFloat(getComputedStyle(list).columnGap || "0");
    const setX = (v: number, anim: boolean) => {
      x = Math.min(0, Math.max(-maxX(), v));
      list.style.transition = anim ? "transform .8s cubic-bezier(.22,1,.36,1)" : "none";
      list.style.transform = `translate3d(${x}px,0,0)`;
      $$(".cl-ins__dot").forEach((d, i) => d.classList.toggle("is-active", i === Math.round(-x / card())));
    };
    const down = (e: PointerEvent) => { dragging = true; moved = 0; start = e.clientX; sx = x; rail.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!dragging) return; moved = e.clientX - start; setX(sx + moved, false); };
    const up = () => { if (!dragging) return; dragging = false; const c = card(); setX(Math.round((sx + moved * 1.4) / c) * c, true); };
    rail.addEventListener("pointerdown", down);
    rail.addEventListener("pointermove", move);
    rail.addEventListener("pointerup", up);
    rail.addEventListener("pointercancel", up);
    $$(".cl-ins__dot").forEach((d, i) => d.addEventListener("click", () => setX(-i * card(), true)));
    cleanups.push(() => { rail.removeEventListener("pointerdown", down); rail.removeEventListener("pointermove", move); rail.removeEventListener("pointerup", up); rail.removeEventListener("pointercancel", up); });

    const onRes = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());
    addEventListener("load", onRes);
    cleanups.push(() => removeEventListener("load", onRes));

    return () => {
      alive = false;
      cleanups.forEach((c) => c());
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      labs.forEach((l) => l.kill());
    };
  }, [snap]);

  /* stills mode: renders one glass scene full screen (used to make the files in /public/cellara) */
  useEffect(() => {
    if (!snap) return;
    const host = root.current?.querySelector(".cl-snap") as HTMLElement | null;
    if (!host) return;
    const scene: GlassScene = snap === ("pen" as GlassScene) ? "vial" : snap;
    const lab = makeGlassLab(host, { scene, preserve: true, dpr: 2, lite: false, ...(snap === ("pen" as GlassScene) ? { liquid: "#e9eeee", capTop: "#16aba9" } : {}) });
    lab.setProgress(new URLSearchParams(location.search).has("p") ? Number(new URLSearchParams(location.search).get("p")) : 0.5);
    lab.render();
    (window as unknown as { __snap: () => string }).__snap = () => lab.canvas.toDataURL("image/png");
    return () => lab.kill();
  }, [snap]);

  if (snap) return <div className="cellara" ref={root}><div className="cl-snap" /></div>;

  const Stat = ({ k, v }: { k: string; v: string }) => (
    <div className="cl-track__stat">
      <i className="cl-track__sep" />
      <p className="cl-track__k" data-ts>{k}</p>
      <p className="cl-track__v" data-ts>{v}</p>
    </div>
  );
  const bottles = (n: number) => Array.from({ length: n }, (_, i) => <img key={i} className="cl-wk__bottle" src={VIAL} alt="" />);

  return (
    <div className="cellara" ref={root} id="top">
      {/* loader */}
      <div className="cl-ld" aria-hidden="true">
        <p className="cl-ld__l">{LOADER.left}</p>
        <p className="cl-ld__r">{LOADER.right}</p>
        <div className="cl-ld__shapes"><i className="cl-ld__sq"><b /></i><i className="cl-ld__dot" /></div>
      </div>

      {/* nav */}
      <header className={`cl-nav${menu ? " is-menu" : ""}`}>
        <Logo />
        <nav className="cl-nav__menu" aria-label="Main">
          <div className="cl-nav__drop">
            <a href="#what" className="cl-nav__link" aria-haspopup="true">{NAV.drop.label}<Chevron /></a>
            <div className="cl-nav__dd">{NAV.drop.items.map((t) => <a key={t} href="#what" className="cl-nav__ddl">{t}</a>)}</div>
          </div>
          {NAV.links.map((t) => <a key={t} href={`#${t.toLowerCase()}`} className="cl-nav__link" onClick={() => setMenu(false)}>{t}</a>)}
          <a href="#cta" className="cl-nav__cta" onClick={() => setMenu(false)}>{NAV.cta}</a>
        </nav>
        <button className="cl-nav__burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}><i /><i /></button>
      </header>

      <main>
        {/* hero */}
        <section className="cl-hero" data-nav="dark">
          <div className="cl-hero__bg"><div className="cl-hero__gl" /></div>
          <div className="cl-hero__copy">
            <h1 className="cl-hero__h">{HERO.title}</h1>
            <p className="cl-hero__s">{HERO.sub}</p>
            <span className="cl-hero__btn-m"><Btn tone="glass">{HERO.cta}</Btn></span>
          </div>
          <div className="cl-hero__ui">
            <a className="cl-hero__arrow" href="#what" aria-label="Scroll down"><ArrowD /></a>
            <span className="cl-hero__btn"><Btn tone="glass">{HERO.cta}</Btn></span>
          </div>
          <div className="cl-hero__ov" />
        </section>

        <div className="cl-scrub">
          {/* track: the film in a growing diamond */}
          <section className="cl-track" id="what" data-nav="dark">
            <div className="cl-track__stage">
              <div className="cl-track__head">
                <h2 className="cl-track__h">{TRACK.title}</h2>
                <p className="cl-track__s">{TRACK.sub}</p>
              </div>
              <div className="cl-track__mask"><div className="cl-track__gl" /><div className="cl-track__shade" /></div>
              <div className="cl-track__lens" aria-hidden="true"><GlassFrame className="is-lens" /></div>
              <div className="cl-track__ui">
                <div className="cl-track__stats is-1">{TRACK.stats1.map((s) => <Stat key={s.k} {...s} />)}</div>
                <div className="cl-track__stats is-2">{TRACK.stats2.map((s) => <Stat key={s.k} {...s} />)}</div>
                <div className="cl-track__wwd">
                  <p className="cl-cap cl-track__label" data-ts><i className="cl-reddot" />{TRACK.label}</p>
                  <h3 className="cl-track__wh" data-ts>{TRACK.heading}</h3>
                </div>
                <span className="cl-track__badge">{TRACK.badge}</span>
              </div>
            </div>
          </section>

          {/* the shape that rides up with the white sheet and lands as the stage's big shape */}
          <div className="cl-vec" aria-hidden="true">
            <div className="cl-vec__pin"><div className="cl-vec__shape"><span className="cl-shape" /></div></div>
          </div>

          {/* we know */}
          <section className="cl-wk" data-nav="light">
            <div className="cl-wk__apla" />
            <div className="cl-wk__track">
              <div className="cl-wk__stage">
                <div className="cl-wk__shape is-main" aria-hidden="true">
                  <span className="cl-shape" />
                  <div className="cl-wk__bottles is-blur">{bottles(5)}</div>
                </div>
                <div className="cl-wk__bg">
                  <div className="cl-wk__bg-in">
                    <div className="cl-wk__shape is-apla" aria-hidden="true">
                      <span className="cl-shape is-inv" />
                      <div className="cl-wk__bottles">{bottles(5)}</div>
                    </div>
                  </div>
                </div>
                <div className="cl-wk__bigwrap"><p className="cl-wk__big">{WEKNOW.big}</p></div>
                <div className="cl-wk__txt">
                  <div className="cl-wk__tw">
                    <p className="cl-wk__title">{WEKNOW.big}</p>
                    <p className="cl-wk__goal-title">{WEKNOW.goalTitle}</p>
                  </div>
                  <div className="cl-wk__col">
                    <div className="cl-wk__w1">
                      <p className="cl-wk__p"><span className="cl-wk__mob">{WEKNOW.big} </span>{WEKNOW.w1}</p>
                      <DiamondIcon data="1" />
                      <p className="cl-wk__note">{WEKNOW.note[0]}<br />{WEKNOW.note[1]}</p>
                    </div>
                    <div className="cl-wk__w2">
                      <p className="cl-wk__p"><span className="cl-wk__mob">{WEKNOW.goalTitle}: </span>{WEKNOW.goal}</p>
                      <p className="cl-wk__note">{WEKNOW.goalNote[0]}<br />{WEKNOW.goalNote[1]}</p>
                    </div>
                  </div>
                </div>
                <div className="cl-wk__ov" />
              </div>
            </div>
          </section>
        </div>

        {/* key pillars */}
        <section className="cl-kp" data-nav="light">
          <div className="cl-head">
            <Brackets />
            <div className="cl-head__c">
              <h2 className="cl-hl" data-split>{PILLARS_HEAD.title}</h2>
              <p className="cl-ts cl-o50" data-fade>{PILLARS_HEAD.sub}</p>
            </div>
            <Brackets bottom />
          </div>
          <div className="cl-kp__track">
            <div className="cl-kp__pin">
              <div className="cl-kp__left">
                <div className="cl-kp__intro">
                  <p className="cl-cap cl-kp__label"><i className="cl-reddot" />Key pillars</p>
                  <div className="cl-kp__copy">
                    {PILLARS.map((p, i) => (
                      <div className="cl-kp__copy-item" key={p.step} data-i={i}>
                        <h3 className="cl-kp__h">{p.title}</h3>
                        <p className="cl-kp__b">{p.body}</p>
                      </div>
                    ))}
                  </div>
                  <div className="cl-kp__cta"><Btn>Work with us</Btn></div>
                </div>
                <div className="cl-kp__steps">
                  {PILLARS.map((p) => (
                    <a href="#" className="cl-kp__step" key={p.step}>
                      <i className="cl-kp__line" data-hline="left" />
                      <span className="cl-kp__row"><ArrowR className="cl-kp__arrow" /><span className="cl-cap">{p.step}</span></span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="cl-kp__stage">
                <svg className="cl-kp__ring" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="49" className="cl-kp__ring-t" />
                  <circle cx="50" cy="50" r="49" className="cl-kp__ring-p" />
                </svg>
                <div className="cl-kp__dmask"><span className="cl-kp__pale" /><div className="cl-kp__gl" /></div>
              </div>
              <div className="cl-kp__right" aria-hidden="true">
                <span className="cl-kp__dia" />
                <span className="cl-kp__dots">{PILLARS.map((p) => <i className="cl-kp__dot" key={p.step} />)}</span>
              </div>
            </div>
          </div>
        </section>

        {/* concept */}
        <div className="cl-concept-wrap">
          <section className="cl-concept" data-nav="dark">
            <div className="cl-concept__bg" />
            <div className="cl-concept__shapes" aria-hidden="true">
              <span className="cl-concept__sq cl-glass-sq" />
              <span className="cl-concept__circle cl-glass-circle" />
            </div>
            <div className="cl-concept__copy">
              <h2 className="cl-hl" data-split>{CONCEPT.title}</h2>
              <p className="cl-ts cl-mist" data-fade>{CONCEPT.sub}</p>
            </div>
          </section>

          {/* lifecycle */}
          <section className="cl-how" data-nav="dark">
            <div className="cl-how__grid">
              <div className="cl-how__c1">
                <div className="cl-how__sticky">
                  <p className="cl-cap cl-eyebrow"><i />{LIFECYCLE.eyebrow}</p>
                  <h2 className="cl-hs" data-split>{LIFECYCLE.title}</h2>
                  <p className="cl-bm cl-o50" data-fade>{LIFECYCLE.body}</p>
                  <div data-fade><Btn>{LIFECYCLE.cta}</Btn></div>
                  <div className="cl-how__visual">
                    <span className="cl-how__penwrap"><img className="cl-how__pen" src={PEN} alt="" /></span>
                    <GlassFrame className="is-how" />
                  </div>
                </div>
              </div>
              <div className="cl-how__c2">
                {LIFECYCLE.groups.map((g) => (
                  <div className="cl-how__cat" key={g.n}>
                    <div className="cl-how__cat-h"><span className="cl-how__num"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg><b>{g.n}</b></span><h3 className="cl-tm">{g.title}</h3></div>
                    <div className="cl-how__rows">
                      {g.rows.map((r, i) => (
                        <div className="cl-how__row" key={r} data-fade>
                          <i className="cl-how__div" data-hline="left" />
                          <span className="cl-bm cl-o50">{g.n}.{i + 1}</span>
                          <span className="cl-bm cl-o50">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* pipeline */}
        <section className="cl-pipe" id="pipeline" data-nav="light">
          <div className="cl-pipe__head">
            <h2 className="cl-hl" data-split>{PIPELINE.title}</h2>
            <p className="cl-ts cl-o50" data-fade>{PIPELINE.sub}</p>
          </div>
          <div className="cl-pipe__table" role="table">
            <div className="cl-pipe__th" role="row">{PIPELINE.cols.map((c) => <span className="cl-cap" role="columnheader" key={c}>{c}</span>)}<span /></div>
            {PIPELINE.rows.map((r, i) => (
              <div className="cl-pipe__tr" role="row" key={r.name} data-fade>
                <i className={`cl-pipe__border${i === 0 ? " is-first" : ""}`} data-hline="left" />
                <span className="cl-pipe__name" role="cell"><i />{r.name}</span>
                <span role="cell"><em className="cl-cap cl-pipe__ml">{PIPELINE.cols[1]}</em>{r.ref}</span>
                <span role="cell"><em className="cl-cap cl-pipe__ml">{PIPELINE.cols[2]}</em>{r.area}</span>
                <span role="cell"><em className="cl-cap cl-pipe__ml">{PIPELINE.cols[3]}</em>{r.status}</span>
                <span role="cell"><em className="cl-cap cl-pipe__ml">{PIPELINE.cols[4]}</em>{r.partner}</span>
                <a href="#" className="cl-pipe__rm" role="cell"><Dots /><span>Read more</span></a>
              </div>
            ))}
            <i className="cl-pipe__end" />
            <div className="cl-pipe__legend">{PIPELINE.legend.map((l) => <p key={l}>{l}</p>)}</div>
          </div>
          <div className="cl-pipe__logos">
            <p className="cl-cap cl-o40">{PIPELINE.trusted}</p>
            <div className="cl-pipe__logo-row" data-grid>{PIPELINE.logos.map((l) => <span key={l} className="cl-pipe__logo">{l}</span>)}</div>
          </div>
          <div className="cl-pipe__more"><Ellipse label={PIPELINE.more} className="is-small" /></div>
        </section>

        {/* team */}
        <section className="cl-meet" data-nav="light">
          <div className="cl-meet__head">
            <h2 className="cl-hm" data-split>{TEAM.title}</h2>
            <p className="cl-ts cl-o50" data-fade>{TEAM.sub}</p>
          </div>
          <div className="cl-meet__grid" data-grid>
            {TEAM.people.map((p) => (
              <article className="cl-meet__card" key={p.name}>
                <span className="cl-meet__ph"><img src={p.img} alt={`${p.name}, sample portrait`} /></span>
                <h3 className="cl-meet__n">{p.name}</h3>
                <p className="cl-meet__r">{p.role}</p>
                <a href="#" className="cl-meet__li">{TEAM.link}</a>
              </article>
            ))}
          </div>
        </section>

        {/* insights */}
        <section className="cl-ins" id="insights" data-nav="light">
          <h2 className="cl-hl cl-ins__h" data-split>{INSIGHTS.title}</h2>
          <div className="cl-ins__rail">
            <div className="cl-ins__list">
              {INSIGHTS.cards.map((c, i) => (
                <article className={`cl-ins__card is-${c.tone}`} key={c.title}>
                  <div className="cl-ins__top">
                    <p className="cl-cap cl-ins__date">{c.d[0]}<i />{c.d[1]} {c.d[2]}</p>
                    <h3 className="cl-ins__t">{c.title}</h3>
                  </div>
                  <div className="cl-ins__bottom">
                    {i % 2 === 0 ? (
                      <span className="cl-ins__read"><span className="cl-ins__read-sq" /><span>{INSIGHTS.read}</span></span>
                    ) : (
                      <span className="cl-ins__img"><img src="/cellara/glass.jpg" alt="" /></span>
                    )}
                    <GlassFrame className="is-ins"><span className="cl-ins__more">{INSIGHTS.more}<ArrowR /></span></GlassFrame>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="cl-ins__dots">{INSIGHTS.cards.map((c, i) => <button key={c.title} className={`cl-ins__dot${i === 0 ? " is-active" : ""}`} aria-label={`Card ${i + 1}`} />)}</div>
        </section>

        {/* join */}
        <section className="cl-join" id="careers" data-nav="light">
          <div className="cl-join__c1">
            <div>
              <h2 className="cl-hm" data-split>{JOIN.title}</h2>
              <p className="cl-bm" data-fade>{JOIN.body}</p>
              <div className="cl-join__btn" data-fade><Btn tone="white">{JOIN.cta}</Btn></div>
            </div>
            <Ellipse label={JOIN.ellipse} className="cl-join__ell" />
          </div>
          <div className="cl-join__c2">
            <span className="cl-join__img"><img src="/cellara/join.jpg" alt="" /></span>
            <div className="cl-join__side" data-fade><p>{JOIN.side[0]}</p><p>{JOIN.side[1]}</p></div>
          </div>
        </section>

        {/* cta */}
        <section className="cl-cta" id="cta" data-nav="dark">
          <div className="cl-cta__bg" />
          <i className="cl-cta__circle is-top" />
          <i className="cl-cta__circle is-bottom" />
          <div className="cl-cta__copy">
            <h2 className="cl-hl" data-split>{CTA.title}</h2>
            <p className="cl-bl cl-mist" data-fade>{CTA.sub}</p>
            <a href="#top" className="cl-cta__btn" data-fade>{CTA.btn}</a>
          </div>
        </section>

        {/* bottle out of the line */}
        <section className="cl-bottle" data-nav="dark" aria-hidden="true">
          <img className="cl-bottle__line" src={LINE} alt="" />
          <img className="cl-bottle__vial" src={VIAL} alt="" />
        </section>
      </main>

      {/* footer */}
      <footer className="cl-foot" data-nav="dark">
        <div className="cl-foot__inner">
          <div className="cl-foot__c1">
            <div className="cl-foot__shapes" aria-hidden="true">
              <span className="cl-foot__sq cl-glass-sq" />
              <span className="cl-foot__circle cl-glass-circle" />
            </div>
          </div>
          <div className="cl-foot__c2">
            <div className="cl-foot__top">
              <div className="cl-foot__office">
                <p className="cl-ts">{FOOTER.officeTitle}</p>
                <p className="cl-bm cl-o50">{FOOTER.office[0]}<br />{FOOTER.office[1]}</p>
                <a className="cl-bm cl-foot__mail" href={`mailto:${FOOTER.email}`}>{FOOTER.email}</a>
              </div>
              <div className="cl-foot__links">
                <i className="cl-foot__div" />
                <ul>{FOOTER.links.map((l) => <li key={l}><a href="#top" className="cl-foot__l">{l}</a></li>)}</ul>
                <ul>{FOOTER.small.map((l) => <li key={l}><a href="#top" className="cl-foot__s">{l}</a></li>)}</ul>
              </div>
            </div>
            <div className="cl-foot__bottom">
              <i className="cl-foot__div is-b" />
              <p className="cl-foot__note">{FOOTER.note}</p>
              <div className="cl-foot__legal"><span className="cl-bm cl-o50">{FOOTER.legal}</span><span className="cl-bm cl-o50">{FOOTER.corner}</span></div>
            </div>
          </div>
        </div>
        <div className="cl-foot__dark" />
      </footer>
    </div>
  );
}
