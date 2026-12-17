"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import Lenis from "lenis";
import { crossMaskPaths, crossMaskIntro } from "@/lib/patterns/cross-mask";
import { scatterField } from "@/lib/patterns/scatter-field";
import { rollHover, rollLines, rollOnce } from "@/lib/patterns/shadow-roll";
import { BracketCorners, BracketLabel, Bracketed, bracketPulse } from "@/lib/patterns/bracket-frame";
import { AdminChart, AdminSchedule, Ipad, Laptop, LaptopFlat } from "./Mocks";
import {
  ADMIN, BANNER, ENGINE, FEATURES, FOOTER, HARDWARE, HERO, IMG, INTRO, MENU, PROJECTS, QUOTES, SPLIT, SPOTLIGHT, TICKER,
} from "./content";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, DrawSVGPlugin);

/* ---------- marks drawn for this replica ---------- */
const Symbol = ({ className = "" }: { className?: string }) => (
  // a small checker of rounded cells, the hero mask in miniature
  <svg className={className} viewBox="0 0 22 14" aria-hidden="true">
    {[
      [0, 0], [0, 9.4], [5.6, 4.7], [11.2, 0], [11.2, 9.4], [16.8, 4.7],
    ].map(([x, y], i) => (
      <rect key={i} x={x} y={y} width="5.2" height="4.6" rx="1.1" fill="currentColor" />
    ))}
    <rect x="0" y="4.7" width="2.4" height="4.6" rx="0.9" fill="currentColor" />
    <rect x="19.6" y="0" width="2.4" height="4.6" rx="0.9" fill="currentColor" />
    <rect x="19.6" y="9.4" width="2.4" height="4.6" rx="0.9" fill="currentColor" />
  </svg>
);

const Wordmark = ({ className = "" }: { className?: string }) => (
  <span className={`rh-word ${className}`} aria-label="Reelhouse">
    REEL<span>HOUSE</span>
  </span>
);

const Hook = () => (
  <svg className="rh-hook" viewBox="0 0 12 11" aria-hidden="true">
    <path d="M1 1.6v5h9.6" />
    <path d="M7.6 3.6l3 3-3 3" />
  </svg>
);

const Arrow = ({ flip = false }: { flip?: boolean }) => (
  <svg className={`rh-arrow${flip ? " is-next" : ""}`} viewBox="0 0 20 20" aria-hidden="true">
    <path d="M17 10H3.5" />
    <path d="M8.5 5L3.5 10l5 5" />
  </svg>
);

type BtnProps = { children: string; variant?: "red" | "black" | "outline" | "outline-light"; icon?: boolean; className?: string };
function Btn({ children, variant = "red", icon = true, className = "" }: BtnProps) {
  const outline = variant.startsWith("outline");
  return (
    <a href="#" className={`${outline ? "rh-obtn" : "rh-btn"} is-${variant} ${className}`} data-button onClick={(e) => e.preventDefault()}>
      {outline ? (
        <span className="rh-obtn__bg">
          <svg aria-hidden="true"><rect x="0.5" y="0.5" rx="2" ry="2" /></svg>
        </span>
      ) : (
        <span className="rh-btn__bg" />
      )}
      <span className="rh-btn__in">
        {icon && <Hook />}
        <span className="rh-btn__text" data-button-text>{children}</span>
      </span>
    </a>
  );
}

const Img = ({ src, ratio, credit, className = "", drift, alt = "" }: { src: string; ratio: string; credit?: string; className?: string; drift?: boolean; alt?: string }) => (
  <figure className={`rh-img ${className}`} style={{ aspectRatio: ratio }} {...(drift ? { "data-drift-target": "" } : {})}>
    {credit && (
      <figcaption className="rh-img__credit rh-sup">
        <Bracketed>{credit}</Bracketed>
      </figcaption>
    )}
    <img src={src} alt={alt} loading="lazy" />
  </figure>
);

/** A drifting slot in a scatter field: `drift` is the start yPercent of its picture (reference values). */
const Place = ({ className, drift, children }: { className: string; drift?: number; children: ReactNode }) => (
  <div className={`rh-place ${className}`} {...(drift !== undefined ? { "data-drift": drift } : {})}>
    {children}
  </div>
);

/** Stepped outlines for the decorative line drawings (offsets of the mask cells). */
function StepLines({ n = 4, w = 500, h = 680, step = 26, r = 30, className = "" }: { n?: number; w?: number; h?: number; step?: number; r?: number; className?: string }) {
  const paths: string[] = [];
  for (let i = 0; i < n; i++) {
    const o = i * step;
    const x0 = 40 + o;
    const x1 = w * 0.5 + o;
    const x2 = w - 10;
    const y1 = h * 0.34 + o;
    const y2 = h * 0.62 + o;
    const rr = r + o * 0.4;
    paths.push(
      `M${x2} ${y2 + o}H${x1 + rr}C${x1 + rr * 0.45} ${y2 + o} ${x1} ${y2 + o - rr * 0.55} ${x1} ${y2 + o - rr}` +
        `V${y1 + rr}C${x1} ${y1 + rr * 0.45} ${x1 - rr * 0.45} ${y1} ${x1 - rr} ${y1}H${x0 + rr}` +
        `C${x0 + rr * 0.45} ${y1} ${x0} ${y1 - rr * 0.55} ${x0} ${y1 - rr}V0`,
    );
  }
  return (
    <svg className={`rh-lines__svg ${className}`} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" data-lines-path />
      ))}
    </svg>
  );
}

const MASK = crossMaskPaths({ cols: 6, col: 150, height: 1400, rows: [0.39, 0.61], radius: 37, solidFrom: 5 });

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("rh-menu-open", menu);
    if (menu) lenisRef.current?.stop();
    else lenisRef.current?.start();
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  useEffect(() => {
    const R = root.current;
    if (!R) return;
    let alive = true;
    const kills: (() => void)[] = [];
    const q = <T extends Element = HTMLElement>(s: string) => R.querySelector<T>(s);
    const qa = <T extends Element = HTMLElement>(s: string) => Array.from(R.querySelectorAll<T>(s));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = () => window.innerWidth >= 992;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

    // the reference's eases
    CustomEase.create("rh-energy", "0.42,0.72,0.1,0.9");
    CustomEase.create("rh-inout", "0.7,0,0.3,1");
    CustomEase.create("rh-eout", "0.2,0.9,0.68,1");
    CustomEase.create("rh-pop", "0.32,0.72,0,1");

    // --vw from the real client width (no scrollbar), like the reference
    const setVw = () => R.style.setProperty("--vw", `${document.documentElement.clientWidth / 100}px`);
    setVw();
    window.addEventListener("resize", setVw);
    kills.push(() => window.removeEventListener("resize", setVw));

    // Lenis, lerp .2 as on the reference
    let lenis: Lenis | null = null;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.2 });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        lenisRef.current = null;
      });
    }
    window.scrollTo(0, 0);

    /* ---------- page intro: a seam opens from the bottom centre, then the mask slides in ---------- */
    const page = q(".rh-page")!;
    const dark = q(".rh-curtain")!;
    const header = q(".rh-header")!;
    const svg = q<SVGSVGElement>(".rh-stage__svg")!;
    const content = q(".rh-stage__content")!;
    if (reduce) {
      gsap.set(dark, { autoAlpha: 0 });
    } else {
      const seam = { p: 0 };
      const poly = () => {
        // 0 -> .8: a point at the bottom centre grows into a full-height 4% strip; .8 -> 1: the strip opens
        const p = seam.p;
        let l: number, r: number, top: number;
        if (p < 0.8) {
          const k = gsap.parseEase("rh-eout")(p / 0.8);
          top = 100 - 100 * k;
          l = 50 - 2 * k;
          r = 50 + 2 * k;
        } else {
          const k = gsap.parseEase("rh-inout")((p - 0.8) / 0.2);
          top = 0;
          l = 48 - 48 * k;
          r = 52 + 48 * k;
        }
        page.style.clipPath = `polygon(${l}% ${top}%, ${r}% ${top}%, ${r}% 100%, ${l}% 100%)`;
      };
      poly();
      gsap.set(header, { opacity: 0 });
      gsap.set(content, { opacity: 0 });
      const tl = gsap.timeline();
      tl.to(seam, { p: 1, duration: 1.5, delay: 0.1, ease: "none", onUpdate: poly, onComplete: () => { page.style.clipPath = ""; } }, 0)
        .fromTo(dark, { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, delay: 1.4, ease: "rh-energy" }, 0)
        .to(header, { opacity: 1, duration: 0.3, delay: 0.6, ease: "rh-pop", clearProps: "opacity" }, 0)
        .to(content, { opacity: 1, duration: 0.3, delay: 0.6, ease: "rh-energy" }, 0)
        .add(
          crossMaskIntro({
            svg,
            paths: Array.from(svg.querySelectorAll("path")),
            wipe: q<HTMLElement>(".rh-stage__wipe"),
            wipeInner: q<HTMLElement>(".rh-stage__img"),
          }),
          0,
        );
      kills.push(() => tl.kill());
    }

    /* ---------- marquees: 100 px/s, pause on hover, drag to scrub ---------- */
    const marquee = (wrap: HTMLElement) => {
      const items = Array.from(wrap.children) as HTMLElement[];
      if (!items.length) return;
      while (wrap.scrollWidth < window.innerWidth * 2.2) {
        items.forEach((it) => {
          const c = it.cloneNode(true) as HTMLElement;
          c.setAttribute("aria-hidden", "true");
          wrap.appendChild(c);
        });
      }
      const setW = () => items.reduce((s, it) => s + it.offsetWidth, 0);
      let loopW = setW();
      let x = 0;
      let hold = false;
      let drag: { x: number; at: number } | null = null;
      const tick = (_t: number, dt: number) => {
        if (!hold && !drag && !reduce) x -= (100 * Math.min(dt, 32)) / 1000;
        if (loopW > 0) x = ((x % loopW) - loopW) % loopW;
        wrap.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      };
      gsap.ticker.add(tick);
      const en = () => (hold = true);
      const lv = () => (hold = false);
      const dn = (e: PointerEvent) => (drag = { x: e.clientX, at: x });
      const mv = (e: PointerEvent) => {
        if (drag) x = drag.at + (e.clientX - drag.x);
      };
      const up = () => (drag = null);
      const rs = () => (loopW = setW());
      wrap.addEventListener("pointerenter", en);
      wrap.addEventListener("pointerleave", lv);
      wrap.addEventListener("pointerdown", dn);
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", up);
      window.addEventListener("resize", rs);
      kills.push(() => {
        gsap.ticker.remove(tick);
        wrap.removeEventListener("pointerenter", en);
        wrap.removeEventListener("pointerleave", lv);
        wrap.removeEventListener("pointerdown", dn);
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("resize", rs);
      });
    };
    qa("[data-marquee]").forEach(marquee);

    /* ---------- buttons: chars roll through their text-shadow copies, the hook icon redraws ---------- */
    if (fine && !reduce) {
      qa("[data-button]").forEach((b) => {
        const t = b.querySelector<HTMLElement>("[data-button-text]");
        if (!t) return;
        const ps = Array.from(b.querySelectorAll<SVGPathElement>(".rh-hook path"));
        kills.push(
          rollHover(b, t, {
            extra: (tl) => {
              if (ps.length < 2) return;
              const [a, c] = ps;
              gsap.set([a, c], { drawSVG: "0% 100%" });
              tl.to(a, { drawSVG: "100% 100%", duration: 0.25, ease: "circ.out" }, 0)
                .to(c, { drawSVG: "50% 50%", duration: 0.25, ease: "circ.out" }, 0.125)
                .set(a, { drawSVG: "0% 0%" }, 0.25)
                .to(a, { drawSVG: "0% 100%", duration: 0.3, ease: "circ.inOut" }, 0.25)
                .to(c, { drawSVG: "0% 100%", duration: 0.3, ease: "circ.inOut" }, 0.4);
            },
          }),
        );
      });
      // slider arrows redraw the same way
      qa(".rh-ctrl").forEach((b) => {
        const ps = Array.from(b.querySelectorAll<SVGPathElement>(".rh-arrow path"));
        if (ps.length < 2) return;
        const [a, c] = ps;
        gsap.set([a, c], { drawSVG: "0% 100%" });
        const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
        tl.to(a, { drawSVG: "100% 100%", duration: 0.25, ease: "circ.out" }, 0)
          .to(c, { drawSVG: "50% 50%", duration: 0.25, ease: "circ.out" }, 0.125)
          .set(a, { drawSVG: "0% 0%" }, 0.25)
          .to(a, { drawSVG: "0% 100%", duration: 0.3, ease: "circ.inOut" }, 0.25)
          .to(c, { drawSVG: "0% 100%", duration: 0.3, ease: "circ.inOut" }, 0.4);
        const on = () => tl.timeScale(1).play();
        const off = () => tl.timeScale(2.25).reverse();
        b.addEventListener("pointerenter", on);
        b.addEventListener("pointerleave", off);
        kills.push(() => {
          b.removeEventListener("pointerenter", on);
          b.removeEventListener("pointerleave", off);
          tl.kill();
        });
      });
    }

    /* ---------- scatter fields: slots with their own drift ---------- */
    kills.push(
      scatterField({
        items: qa("[data-drift]").map((el) => ({ el, from: parseFloat(el.dataset.drift!), to: 0 })),
        disableBelow: 991,
      }),
    );

    /* ---------- the rest waits for the fonts so line splits are right ---------- */
    const after = async () => {
      await document.fonts.ready;
      if (!alive) return;
      const mm = gsap.matchMedia();
      kills.push(() => mm.revert());

      // micro-line labels roll once
      if (!reduce) qa("[data-reel]").forEach((el, i) => kills.push(rollOnce(el, { delay: (i % 2) * 0.12 })));

      // titles: lines scale up from .95 while a clip opens from the left (or the centre)
      mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];
        qa("[data-title]").forEach((el) => {
          const s = new SplitText(el, { type: "lines", tag: "span", linesClass: "rh-tl" });
          splits.push(s);
          const lines = s.lines as HTMLElement[];
          const n = lines.length;
          const center = getComputedStyle(el).textAlign === "center";
          const ox = center ? "center" : "left";
          lines.forEach((ln, i) => {
            const oy = n === 1 ? "center" : n === 2 ? (i === 0 ? "bottom" : "top") : i === 0 ? "bottom" : i === n - 1 ? "top" : "center";
            gsap.set(ln, { display: "block", transformOrigin: `${ox} ${oy}`, scale: 0.95 });
            ln.style.clipPath = center ? "inset(0% 50% 0% 50%)" : "inset(0% 100% 0% 0%)";
          });
          const play = () =>
            lines.forEach((ln, i) => {
              const p = { v: 0 };
              gsap.to(ln, { scale: 1, duration: 0.875, delay: i * 0.185, ease: "rh-inout" });
              gsap.to(p, {
                v: 1,
                duration: 0.875,
                delay: i * 0.185,
                ease: "rh-inout",
                onUpdate: () => {
                  const e = -5 * p.v;
                  ln.style.clipPath = center
                    ? `inset(${e}% ${50 - 55 * p.v}% ${e}% ${50 - 55 * p.v}%)`
                    : `inset(${e}% ${100 - 105 * p.v}% ${e}% ${e}%)`;
                },
              });
            });
          ScrollTrigger.create({ trigger: el, start: "top 100%", once: true, onEnter: play });
        });
        ScrollTrigger.refresh();
        return () => splits.forEach((s) => s.revert());
      });

      // features: the centre photo opens to full bleed while the side photos fly out
      mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
        const bg = q("[data-features-clip]")!;
        const main = q("[data-features-main]")!;
        const l = q("[data-features-left]")!;
        const r = q("[data-features-right]")!;
        const p = { v: 0 };
        const paint = () => {
          const k = gsap.parseEase("power1.in")(p.v);
          const s = 32 * (1 - k);
          main.style.clipPath = `inset(0% ${s}% 0% ${s}% round ${(0.25 * (1 - k)).toFixed(3)}em)`;
          gsap.set(l, { xPercent: -140 * k });
          gsap.set(r, { xPercent: 140 * k });
        };
        paint();
        const st = ScrollTrigger.create({
          trigger: bg,
          start: "top 65%",
          end: "90% bottom",
          scrub: 0.2,
          onUpdate: (self) => {
            p.v = self.progress;
            paint();
          },
        });
        return () => {
          st.kill();
          main.style.clipPath = "";
          gsap.set([l, r], { clearProps: "transform" });
        };
      });

      // feature list rolls in like a slot machine, three columns of five
      mm.add({ wide: "(min-width: 480px)", narrow: "(max-width: 479px)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
        if (ctx.conditions?.reduce) return;
        const kill = rollLines(qa("[data-table-text]"), { columns: ctx.conditions?.wide ? 3 : 1, trigger: q("[data-table]")!, start: "top bottom" });
        return kill;
      });

      // bars: the red line grows to its value while the label rides its end and counts up
      qa("[data-diagram-item]").forEach((it) => {
        const ln = it.querySelector<HTMLElement>("[data-diagram-line]")!;
        const outer = it.querySelector<HTMLElement>("[data-diagram-outer]")!;
        const pc = it.querySelector<HTMLElement>("[data-diagram-pc]")!;
        const v = parseFloat(pc.dataset.value!);
        if (reduce) {
          gsap.set(ln, { scaleX: v / 100, transformOrigin: "left center" });
          gsap.set(outer, { xPercent: v });
          gsap.set(pc, { xPercent: -100 });
          pc.textContent = `${v}%`;
          return;
        }
        gsap.set(ln, { scaleX: 0, transformOrigin: "left center" });
        pc.textContent = "0%";
        const c = { v: 0 };
        const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-diagram-trigger]"), start: "top 95%", once: true } });
        tl.to(ln, { scaleX: v / 100, duration: 1.6, ease: "rh-inout" })
          .to(outer, { xPercent: v, duration: 1.6, ease: "rh-inout" }, "<")
          .to(pc, { xPercent: -100, duration: 1.6, ease: "rh-inout" }, "<")
          .to(c, { v, duration: 1.6, ease: "rh-inout", onUpdate: () => { pc.textContent = `${Math.round(c.v)}%`; } }, "<");
      });

      // spotlight: backdrop and screen light up, the laptop turns to face us and opens
      mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
        const stage = q("[data-spotlight]")!;
        const lapWrap = q("[data-spotlight-lap]")!;
        const bgEl = q("[data-spotlight-bg]")!;
        const front = q("[data-spotlight-front]")!;
        const back = q("[data-spotlight-back]")!;
        const tl = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: 0.2 } });
        tl.fromTo(lapWrap, { y: "-5em" }, { y: "2em", ease: "power1.out" }, 0)
          .fromTo(bgEl, { y: "-6em", opacity: 0.7 }, { y: "10em", opacity: 1, ease: "power1.out" }, 0)
          .fromTo(front, { opacity: 0 }, { keyframes: { "0%": { opacity: 0 }, "30%": { opacity: 0 }, "45%": { opacity: 1 }, "100%": { opacity: 1 } }, ease: "none" }, 0)
          .fromTo(back, { opacity: 0.4 }, { keyframes: { "0%": { opacity: 0.4 }, "30%": { opacity: 0.8 }, "45%": { opacity: 0.8 }, "100%": { opacity: 0.5 } }, ease: "none" }, 0);

        const rig = q("[data-lap-rig]")!;
        const lid = q("[data-lap-lid]")!;
        const tiles = qa("[data-lap-tile]");
        const io = gsap.parseEase("power1.inOut");
        const pose = (raw: number) => {
          const p = io(raw);
          // start rotation .5 / .5 / .1 rad, as the reference model, easing to face the camera
          const rx = 0.5 * (1 - p);
          const ry = 0.5 * (1 - p);
          const rz = 0.1 * (1 - p);
          rig.style.transform = `rotateX(${(-8 + (rx * 180) / Math.PI).toFixed(2)}deg) rotateY(${((-ry * 180) / Math.PI).toFixed(2)}deg) rotateZ(${((rz * 180) / Math.PI).toFixed(2)}deg)`;
          const lp = gsap.utils.clamp(0, 1, (raw - 0.1) / 0.9);
          lid.style.transform = `rotateX(${(-88 + 98 * io(lp)).toFixed(2)}deg)`;
          tiles.forEach((t, i) => {
            const s = 0.3 + i * 0.05;
            t.style.opacity = String(gsap.utils.clamp(0, 1, (raw - s) / 0.3));
          });
        };
        pose(0);
        const st = ScrollTrigger.create({
          trigger: lapWrap,
          start: "top bottom-=15%",
          end: "bottom center+=10%",
          scrub: true,
          onUpdate: (s) => pose(s.progress),
          onLeave: () => pose(1),
          onLeaveBack: () => pose(0),
        });
        return () => {
          st.kill();
          rig.style.transform = "";
          lid.style.transform = "";
          tiles.forEach((t) => (t.style.opacity = ""));
        };
      });
      // phones and tablets: the flat laptop's tiles rise in
      mm.add("(max-width: 991px) and (prefers-reduced-motion: no-preference)", () => {
        const stage = q("[data-spotlight]")!;
        const front = q("[data-spotlight-front]")!;
        const back = q("[data-spotlight-back]")!;
        const tiles = qa("[data-lapflat] [data-lap-tile]");
        const tl = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: 0.2 } });
        tl.fromTo(front, { opacity: 0 }, { keyframes: { "0%": { opacity: 0 }, "30%": { opacity: 0 }, "45%": { opacity: 1 }, "100%": { opacity: 1 } }, ease: "none" }, 0)
          .fromTo(back, { opacity: 0.4 }, { keyframes: { "0%": { opacity: 0.4 }, "30%": { opacity: 0.8 }, "45%": { opacity: 0.8 }, "100%": { opacity: 0.5 } }, ease: "none" }, 0)
          .fromTo(
            tiles,
            { opacity: 0.15, yPercent: 35 },
            { keyframes: { "0%": { opacity: 0.15, yPercent: 35 }, "30%": { opacity: 0.15, yPercent: 35 }, "60%": { opacity: 1, yPercent: 0 }, "100%": { opacity: 1, yPercent: 0 } }, ease: "power1.out", stagger: 0.038 },
            0,
          );
        return () => tl.scrollTrigger?.kill();
      });

      // admin cards: schedule blocks slide in, chart lines draw
      if (!reduce) {
        const blocks = qa("[data-adm-block]");
        gsap.set(blocks, { scaleX: 0, transformOrigin: "left center" });
        ScrollTrigger.create({
          trigger: q(".rh-admin__media"),
          start: "top 80%",
          once: true,
          onEnter: () => gsap.to(blocks, { scaleX: 1, duration: 1, ease: "rh-inout", stagger: 0.06 }),
        });
        const lines = qa<SVGPathElement>("[data-adm-line]");
        gsap.set(lines, { drawSVG: "0% 0%" });
        ScrollTrigger.create({
          trigger: q(".rh-adm--chart"),
          start: "top 80%",
          once: true,
          onEnter: () => gsap.to(lines, { drawSVG: "0% 100%", duration: 1.6, ease: "rh-inout", stagger: 0.2 }),
        });
      }

      // line drawings: strokes draw in with the scroll
      if (!reduce) {
        qa("[data-lines]").forEach((el) => {
          const ps = Array.from(el.querySelectorAll<SVGPathElement>("[data-lines-path]"));
          gsap.set(ps, { drawSVG: "100% 100%" });
          gsap.to(ps, {
            drawSVG: "0% 100%",
            duration: 1,
            stagger: 0.2,
            ease: "power1.out",
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom top", scrub: true },
          });
        });
      }

      // stat circle draws to 75% and the number rolls up digit by digit
      const arc = q<SVGCircleElement>("[data-circle-path]");
      if (arc) {
        if (reduce) gsap.set(arc, { drawSVG: "0% 75%" });
        else {
          gsap.set(arc, { drawSVG: "0% 0%" });
          gsap.to(arc, { drawSVG: "0% 75%", duration: 1.5, ease: "rh-inout", scrollTrigger: { trigger: q("[data-circle]"), start: "top 70%", once: true } });
        }
      }
      const rollers = qa("[data-odo-roller]");
      if (rollers.length && !reduce) {
        gsap.set(rollers, { y: 0 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-odo]"), start: "top 80%", once: true } });
        rollers.forEach((r, i) => {
          const target = parseFloat(r.dataset.target!);
          const fromRight = rollers.length - 1 - i;
          tl.to(r, { y: `${-target}em`, duration: 1.2, ease: "rh-inout", force3D: true }, fromRight * 0.04);
        });
      } else rollers.forEach((r) => gsap.set(r, { y: `${-parseFloat(r.dataset.target!)}em` }));

      // banner photo settles as the section passes
      mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
        const img = q("[data-banner-bg] img")!;
        gsap.set(img, { scale: 1.1, yPercent: -10, transformOrigin: "center top" });
        const tw = gsap.to(img, { yPercent: 0, ease: "power1.out", scrollTrigger: { trigger: q("[data-banner]"), start: "top bottom", end: "bottom top", scrub: true } });
        return () => {
          tw.scrollTrigger?.kill();
          tw.kill();
          gsap.set(img, { clearProps: "all" });
        };
      });

      // quotes rotate every 4 s: the title folds into the centre, the next one opens from it
      const quoteRoot = q("[data-quote]");
      if (quoteRoot) {
        const items = Array.from(quoteRoot.querySelectorAll<HTMLElement>("[data-quote-item]"));
        const time = 4;
        let cur = 0;
        let busy = false;
        let call: gsap.core.Tween | null = null;
        const corners = (i: number) => Array.from(items[i].querySelectorAll("[data-corner]"));
        const clip = (el: HTMLElement, open: number) => {
          const s = 50 * (1 - open);
          el.style.clipPath = `inset(0% ${s}% 0% ${s}%)`;
        };
        items.forEach((it, i) => {
          gsap.set(it, { autoAlpha: i === 0 ? 1 : 0 });
          const t = it.querySelector<HTMLElement>("[data-quote-title]")!;
          gsap.set(t, { scale: i === 0 ? 1 : 0.95 });
          clip(t, i === 0 ? 1 : 0);
          gsap.set(it.querySelectorAll("[data-quote-meta]"), { autoAlpha: i === 0 ? 1 : 0 });
        });
        const swap = () => {
          if (busy) return;
          busy = true;
          const a = items[cur];
          const ni = (cur + 1) % items.length;
          const b = items[ni];
          const ta = a.querySelector<HTMLElement>("[data-quote-title]")!;
          const tb = b.querySelector<HTMLElement>("[data-quote-title]")!;
          const ma = a.querySelectorAll("[data-quote-meta]");
          const mb = b.querySelectorAll("[data-quote-meta]");
          gsap.set(b, { autoAlpha: 1 });
          gsap.set(mb, { autoAlpha: 0, filter: "blur(0.3125em)" });
          const pa = { v: 1 };
          const pb = { v: 0 };
          const tl = gsap.timeline({
            defaults: { duration: 0.95, ease: "rh-inout" },
            onComplete: () => {
              gsap.set(a, { autoAlpha: 0 });
              cur = ni;
              busy = false;
              start();
            },
          });
          tl.to(ma, { autoAlpha: 0, filter: "blur(0.3125em)", duration: 0.4, ease: "rh-pop" }, 0.6)
            .to(ta, { scale: 0.95 }, 0)
            .to(pa, { v: 0, onUpdate: () => clip(ta, pa.v) }, 0)
            .fromTo(tb, { scale: 0.95 }, { scale: 1 }, 1.2)
            .to(pb, { v: 1, onUpdate: () => clip(tb, pb.v) }, 1.2)
            .to(mb, { autoAlpha: 1, filter: "blur(0em)", duration: 0.4, ease: "rh-pop", stagger: 0.05 }, 0.75);
        };
        const start = () => {
          call?.kill();
          kills.push(bracketPulse(corners(cur), { hold: time - 0.2, travel: 9 }));
          call = gsap.delayedCall(time, swap);
        };
        const stop = () => {
          call?.kill();
          gsap.killTweensOf(corners(cur));
        };
        if (!reduce) {
          const st = ScrollTrigger.create({ trigger: quoteRoot, start: "top bottom", end: "bottom top", onEnter: start, onEnterBack: start, onLeave: stop, onLeaveBack: stop });
          kills.push(() => {
            st.kill();
            stop();
          });
        }
      }

      ScrollTrigger.refresh();
    };
    after();

    /* ---------- project slider: drag with lerp .2, arrows step a card ---------- */
    const slider = q("[data-slider]");
    if (slider) {
      const list = slider.querySelector<HTMLElement>("[data-slider-list]")!;
      const cards = Array.from(list.children) as HTMLElement[];
      const prev = slider.querySelector<HTMLButtonElement>("[data-prev]")!;
      const next = slider.querySelector<HTMLButtonElement>("[data-next]")!;
      let target = 0;
      let cur = 0;
      let max = 0;
      let drag: { x: number; at: number; moved: boolean } | null = null;
      const measure = () => {
        const cs = getComputedStyle(list);
        const inner = list.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        const total = cards.reduce((s, c) => s + c.offsetWidth, 0);
        max = Math.max(0, total - inner);
        target = gsap.utils.clamp(0, max, target);
      };
      measure();
      const step = () => cards[0]?.offsetWidth ?? 300;
      const state = () => {
        prev.classList.toggle("is-disabled", target <= 1);
        next.classList.toggle("is-disabled", target >= max - 1);
      };
      state();
      const tick = () => {
        if (!drag) target = gsap.utils.clamp(0, max, target);
        cur += (target - cur) * 0.2;
        if (Math.abs(target - cur) < 0.05) cur = target;
        cards.forEach((c) => (c.style.transform = `translate3d(${(-cur).toFixed(2)}px,0,0)`));
      };
      gsap.ticker.add(tick);
      const go = (d: number) => {
        target = gsap.utils.clamp(0, max, Math.round((target + d * step()) / step()) * step());
        state();
      };
      const onPrev = () => go(-1);
      const onNext = () => go(1);
      const dn = (e: PointerEvent) => {
        drag = { x: e.clientX, at: target, moved: false };
      };
      const mv = (e: PointerEvent) => {
        if (!drag) return;
        const dx = e.clientX - drag.x;
        if (Math.abs(dx) > 5) drag.moved = true;
        let t = drag.at - dx * 1.2;
        // rubber band past the ends (bounce limit .5 of the overshoot)
        if (t < 0) t *= 0.5;
        if (t > max) t = max + (t - max) * 0.5;
        target = t;
      };
      const up = () => {
        if (!drag) return;
        drag = null;
        target = gsap.utils.clamp(0, max, target);
        state();
      };
      const wheel = (e: WheelEvent) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        target = gsap.utils.clamp(0, max, target + e.deltaX * 1.2);
        state();
      };
      prev.addEventListener("click", onPrev);
      next.addEventListener("click", onNext);
      list.addEventListener("pointerdown", dn);
      window.addEventListener("pointermove", mv);
      window.addEventListener("pointerup", up);
      list.addEventListener("wheel", wheel, { passive: false });
      window.addEventListener("resize", measure);
      kills.push(() => {
        gsap.ticker.remove(tick);
        prev.removeEventListener("click", onPrev);
        next.removeEventListener("click", onNext);
        list.removeEventListener("pointerdown", dn);
        window.removeEventListener("pointermove", mv);
        window.removeEventListener("pointerup", up);
        list.removeEventListener("wheel", wheel);
        window.removeEventListener("resize", measure);
        cards.forEach((c) => (c.style.transform = ""));
      });
    }

    return () => {
      alive = false;
      kills.forEach((k) => k());
      ScrollTrigger.getAll().forEach((s) => s.kill());
      gsap.killTweensOf("*");
      page.style.clipPath = "";
    };
  }, []);

  const odo = String(ENGINE.stat.value).split("");

  return (
    <div className={`reelhouse${menu ? " is-menu" : ""}`} ref={root}>
      <div className="rh-curtain" aria-hidden="true" />
      <div className="rh-page">
        {/* ticker */}
        <div className="rh-ticker">
          <div className="rh-ticker__track" data-marquee>
            <div className="rh-ticker__item">
              <span className="rh-ticker__label rh-sup"><i />{TICKER.label}</span>
              <span className="rh-ticker__text rh-mono">{TICKER.text}</span>
            </div>
          </div>
        </div>

        {/* header */}
        <header className="rh-header">
          <a href="#" className="rh-header__logo" onClick={(e) => e.preventDefault()} aria-label="Reelhouse home"><Wordmark /></a>
          <div className="rh-header__act">
            <Btn variant="black" icon={false}>Festival Info</Btn>
            <Btn>Contact Us</Btn>
          </div>
          <div className="rh-header__act is-mob">
            <Btn>Contact Us</Btn>
            <button type="button" className="rh-burger" aria-label="Open menu" onClick={() => setMenu(true)}>
              <i /><i />
            </button>
          </div>
        </header>

        <main>
          {/* hero */}
          <section className="rh-stage">
            <div className="rh-stage__inner">
              <div className="rh-stage__content">
                <div className="rh-stage__top"><Symbol className="rh-stage__sym" /></div>
                <div className="rh-stage__center">
                  <h1 className="rh-stage__title">
                    <span className="rh-h6">{HERO.sub}</span>
                    <span className="rh-h1">{HERO.title[0]} {HERO.title[1]}</span>
                  </h1>
                  <p className="rh-bodys rh-stage__para">{HERO.line}</p>
                </div>
                <div className="rh-stage__bottom"><Wordmark className="is-big" /></div>
              </div>
              <div className="rh-stage__bg">
                <div className="rh-stage__wipe">
                  <img className="rh-stage__img" src={IMG.hero} alt="People walking through a hazy, lit hall" />
                </div>
                <div className="rh-stage__overlay">
                  <svg className="rh-stage__svg" viewBox={MASK.viewBox} aria-hidden="true">
                    {MASK.paths.map((d, i) => (
                      <path key={i} d={d} fill="currentColor" fillRule="evenodd" />
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </section>

          {/* intro statement + first photo field */}
          <section className="rh-intro">
            <div className="rh-wrap">
              <div className="rh-intro__inner">
                <div className="rh-intro__content">
                  <h2 className="rh-bodyxl rh-intro__title">
                    {INTRO.title}
                    <br />
                    <span className="rh-grey">{INTRO.grey}</span>
                  </h2>
                  <p className="rh-intro__foot rh-bodys">
                    {INTRO.footer[0]}
                    <span className="rh-intro__star" aria-hidden="true">✳</span>
                    {INTRO.footer[1]}
                  </p>
                </div>
                <div className="rh-micro">
                  <Symbol className="rh-micro__sym" />
                  <BracketLabel className="rh-sup rh-micro__label" items={INTRO.micro.map((m) => <span key={m} data-reel="">{m}</span>)} />
                </div>
              </div>
            </div>
            <div className="rh-grid rh-wrap rh-intro__field">
              <Place className="rh-ip1" drift={10}><Img src={IMG.audience} ratio="2/3" drift /></Place>
              <Place className="rh-ip2"><Img src={IMG.neon} ratio="12/13" /></Place>
              <Place className="rh-ip3" drift={-15}><Img src={IMG.seat} ratio="6/7" drift /></Place>
              <Place className="rh-ip4"><Img src={IMG.popcorn} ratio="6/7" /></Place>
              <Place className="rh-ip5"><Img src={IMG.hall} ratio="6/7" /></Place>
            </div>
          </section>

          {/* features: full-bleed photo, toolkit table, integrations, survey bars */}
          <section className="rh-features">
            <div className="rh-features__header">
              <div className="rh-features__bg" data-features-clip>
                <div className="rh-features__mob"><Img src={IMG.curtainMob} ratio="6/7" className="is-fade" /></div>
                <div className="rh-features__main" data-features-main>
                  <Img src={IMG.curtain} ratio="11/9" credit={FEATURES.credit} className="is-fade" />
                </div>
                <div className="rh-grid rh-wrap rh-features__sides">
                  <div className="rh-place rh-fp1" data-features-left><Img src={IMG.redRows} ratio="6/7" /></div>
                  <div className="rh-place rh-fp2" data-features-right><Img src={IMG.stage} ratio="6/7" /></div>
                </div>
              </div>
              <div className="rh-features__copy">
                <h2 className="rh-h4 rh-features__title" data-title>{FEATURES.title}</h2>
                <p className="rh-mono rh-features__text">{FEATURES.text}</p>
              </div>
            </div>
            <div className="rh-features__dark">
              <div className="rh-wrap rh-features__content">
                <div className="rh-table" data-table>
                  <div className="rh-chiphead">
                    <span className="rh-chip rh-sup">{FEATURES.table}</span>
                    <span className="rh-chiphead__line" />
                  </div>
                  <ul className="rh-table__list">
                    {FEATURES.items.map((it) => (
                      <li key={it}><span className="rh-table__text" data-table-text>{it}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="rh-logos">
                  <div className="rh-logos__head"><span className="rh-chip rh-sup">{FEATURES.integrations}</span></div>
                  <div className="rh-logos__view">
                    <div className="rh-logos__track" data-marquee>
                      {FEATURES.partners.map((p, i) => (
                        <div className="rh-logos__item" key={p}>
                          <span className={`rh-logo is-${i}`}>{p}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="rh-diagram">
                  <div className="rh-diagram__head">
                    <h3 className="rh-diagram__title">{FEATURES.diagram.title}</h3>
                    <p className="rh-bodys rh-diagram__text">{FEATURES.diagram.text}</p>
                  </div>
                  <div className="rh-diagram__content" data-diagram-trigger>
                    {FEATURES.diagram.bars.map((b) => (
                      <div className="rh-diagram__item" key={b.label} data-diagram-item>
                        <div className="rh-diagram__line"><span className="is-back" /><span className="is-front" data-diagram-line /></div>
                        <div className="rh-diagram__act">
                          <span className="rh-diagram__legend rh-sup">{b.label}</span>
                          <span className="rh-diagram__outer" data-diagram-outer>
                            <span className="rh-diagram__pc rh-sup" data-diagram-pc data-value={b.value}>{b.value}%</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="rh-mono rh-diagram__note">{FEATURES.diagram.note}</p>
                </div>
              </div>
              <div className="rh-features__lines" aria-hidden="true">
                <svg viewBox="0 0 1440 600" preserveAspectRatio="none" fill="none">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <path key={i} d={`M${-20 + i * 30} 600V${330 - i * 26}C${-20 + i * 30} ${300 - i * 26} ${10 + i * 30} ${270 - i * 26} ${40 + i * 30} ${270 - i * 26}H${1400 - i * 30}C${1430 - i * 30} ${270 - i * 26} ${1460 - i * 30} ${240 - i * 26} ${1460 - i * 30} ${210 - i * 26}V0`} stroke="currentColor" vectorEffect="non-scaling-stroke" />
                  ))}
                </svg>
              </div>
            </div>
          </section>

          {/* spotlight: bold websites on a laptop in front of a lit screen */}
          <section className="rh-spot">
            <div className="rh-spot__header rh-wrap">
              <h2 className="rh-display rh-spot__title" data-title>{SPOTLIGHT.title.join(" ")}</h2>
              <div className="rh-spot__micro">
                <div className="rh-spot__side rh-sup">
                  <BracketCorners className="rh-spot__corners" />
                  {SPOTLIGHT.left.map((l) => <span key={l}>{l}</span>)}
                </div>
                <div className="rh-spot__mid">
                  <h3 className="rh-subh">{SPOTLIGHT.micro}</h3>
                  <span className="rh-spot__stars" aria-hidden="true">{"✦ ✦ ✦ ✦ ✦"}</span>
                </div>
                <div className="rh-spot__side is-right rh-sup">
                  <BracketCorners className="rh-spot__corners" />
                  {SPOTLIGHT.right.map((l) => <span key={l}>{l}</span>)}
                </div>
              </div>
            </div>
            <div className="rh-spot__stage" data-spotlight>
              <div className="rh-spot__lapwrap" data-spotlight-lap>
                <Laptop />
              </div>
              <div className="rh-spot__flat"><LaptopFlat /></div>
              <div className="rh-spot__bg" data-spotlight-bg>
                <img className="rh-spot__front" src={IMG.still} alt="" data-spotlight-front loading="lazy" />
                <img className="rh-spot__back" src={IMG.seatsDark} alt="" data-spotlight-back loading="lazy" />
              </div>
            </div>
            <div className="rh-spot__footer rh-wrap">
              <p className="rh-bodyl">{SPOTLIGHT.lead}</p>
              <p className="rh-mono rh-grey">{SPOTLIGHT.note}</p>
            </div>
          </section>

          {/* admin */}
          <section className="rh-admin">
            <div className="rh-wrap rh-admin__inner">
              <div className="rh-admin__head">
                <div className="rh-admin__top">
                  <h2 className="rh-h4 rh-admin__title" data-title>{ADMIN.title}</h2>
                  <span className="rh-sup">{ADMIN.sub}</span>
                </div>
                <p className="rh-mono rh-admin__text">{ADMIN.text}</p>
              </div>
              <div className="rh-admin__media"><AdminSchedule /></div>
              <div className="rh-admin__media"><AdminChart /></div>
            </div>
          </section>

          {/* iPad box office */}
          <section className="rh-hard">
            <div className="rh-wrap rh-hard__inner">
              <div className="rh-hard__media">
                <div className="rh-hard__mediain"><Ipad /></div>
              </div>
              <div className="rh-hard__head">
                <h2 className="rh-h2 rh-hard__title" data-title>{HARDWARE.title.join(" ")}</h2>
                <div className="rh-hard__bottom">
                  <p className="rh-bodys rh-hard__lead">{HARDWARE.lead}</p>
                  <p className="rh-mono rh-hard__text">{HARDWARE.text}</p>
                </div>
              </div>
            </div>
            <div className="rh-lines is-hard" data-lines>
              <StepLines n={5} />
              <div className="rh-lines__fade" />
            </div>
          </section>

          {/* showcase: second photo field on black, quotes */}
          <section className="rh-show">
            <div className="rh-wrap">
              <div className="rh-grid rh-show__head">
                <Place className="rh-sp1 is-desk" drift={-20}><Img src={IMG.screening} ratio="11/9" drift /></Place>
                <Place className="rh-sp1 is-mob"><Img src={IMG.screening} ratio="6/7" /></Place>
                <Place className="rh-sp2 is-desk"><Img src={IMG.curtainRed} ratio="6/7" /></Place>
                <Place className="rh-sp2 is-mob"><Img src={IMG.redScreen} ratio="6/7" /></Place>
                <Place className="rh-sp3"><Img src={IMG.redScreen} ratio="11/9" credit="Sample venue" /></Place>
                <Place className="rh-sp4" drift={20}><Img src={IMG.projectionist} ratio="7/9" drift /></Place>
                <Place className="rh-sp5"><Img src={IMG.concert} ratio="6/7" /></Place>
                <Place className="rh-sp6" drift={25}><Img src={IMG.crowd} ratio="6/7" /></Place>
                <div className="rh-lines is-show" data-lines>
                  <StepLines n={5} w={630} h={1150} step={30} />
                  <div className="rh-lines__fade" />
                </div>
              </div>
              <div className="rh-quote" data-quote>
                <div className="rh-quote__list">
                  {QUOTES.map((qq) => (
                    <figure className="rh-quote__item" key={qq.mark} data-quote-item>
                      <blockquote className="rh-h4 rh-quote__title" data-quote-title>&ldquo;{qq.text}&rdquo;</blockquote>
                      <figcaption className="rh-quote__foot">
                        <span className="rh-quote__author">
                          <span className="rh-sup" data-quote-meta>{qq.name}</span>
                          <span className="rh-subh" data-quote-meta>{qq.venue}</span>
                        </span>
                        <span className="rh-quote__logo">
                          <span className="rh-quote__mark" data-quote-meta>{qq.mark}</span>
                          <BracketCorners />
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
              <div className="rh-grid rh-show__foot">
                <Place className="rh-sf1" drift={-10}><Img src={IMG.projectors} ratio="11/9" credit="Sample venue" drift /></Place>
                <Place className="rh-sf2"><Img src={IMG.popcornBowl} ratio="6/7" /></Place>
                <Place className="rh-sf3" drift={20}><Img src={IMG.dancer} ratio="6/7" drift /></Place>
              </div>
            </div>
          </section>

          {/* audience engine on light */}
          <section className="rh-engine">
            <div className="rh-wrap">
              <div className="rh-micro has-sub">
                <Symbol className="rh-micro__sym" />
                <div className="rh-micro__outer">
                  <BracketLabel className="rh-sup rh-micro__label" items={[<span key="a" data-reel="">{ENGINE.micro}</span>]} />
                </div>
                <span className="rh-sup rh-micro__title">{ENGINE.bracket}</span>
              </div>

              <div className="rh-engine__block">
                <div className="rh-engine__header">
                  <div className="rh-engine__sub"><span className="rh-bodyl">{ENGINE.blocks[0].sub}</span><span className="rh-sup">{ENGINE.blocks[0].n}</span></div>
                  <div className="rh-engine__hc">
                    <h2 className="rh-h1 rh-engine__title" data-title>{ENGINE.blocks[0].title.join(" ")}</h2>
                    <p className="rh-bodys rh-engine__para">{ENGINE.blocks[0].text}</p>
                  </div>
                </div>
                <div className="rh-grid rh-engine__foot">
                  <Place className="rh-ep1" drift={20}><Img src={IMG.counter} ratio="6/7" drift /></Place>
                  <Place className="rh-ep2"><Img src={IMG.theatre} ratio="9/6" credit="Sample venue" /></Place>
                </div>
              </div>

              <div className="rh-engine__block is-second">
                <div className="rh-lines is-engine" data-lines>
                  <StepLines n={4} w={493} h={669} />
                  <div className="rh-lines__fade" />
                </div>
                <div className="rh-engine__header is-left">
                  <div className="rh-engine__sub"><span className="rh-bodyl">{ENGINE.blocks[1].sub}</span><span className="rh-sup">{ENGINE.blocks[1].n}</span></div>
                  <div className="rh-engine__hc">
                    <h2 className="rh-h1 rh-engine__title" data-title>{ENGINE.blocks[1].title[0]}<br />{ENGINE.blocks[1].title[1]}</h2>
                    <p className="rh-bodys rh-engine__para">{ENGINE.blocks[1].text}</p>
                  </div>
                </div>
                <div className="rh-grid rh-engine__foot">
                  <Place className="rh-ep3" drift={10}><Img src={IMG.rowsRed} ratio="8/9" credit="Sample venue" drift /></Place>
                  <div className="rh-place rh-ep4">
                    <div className="rh-circle" data-circle>
                      <div className="rh-circle__content">
                        <div className="rh-circle__head">
                          <span className="rh-circle__pc" data-odo aria-label={`${ENGINE.stat.value}%`}>
                            {odo.map((d, i) => (
                              <span className="rh-odo__mask" key={i}>
                                <span className="rh-odo__roller" data-odo-roller data-target={d}>
                                  {"0123456789".split("").map((n) => <span key={n}>{n}</span>)}
                                </span>
                              </span>
                            ))}
                            <span>%</span>
                          </span>
                          <span className="rh-subh rh-circle__sub">{ENGINE.stat.label}</span>
                        </div>
                        <p className="rh-mono rh-circle__text">{ENGINE.stat.text}</p>
                        <div className="rh-circle__act"><Btn variant="outline">{ENGINE.stat.cta}</Btn></div>
                      </div>
                      <svg className="rh-circle__svg" viewBox="0 0 460 460" aria-hidden="true">
                        <circle cx="230" cy="230" r="229" data-circle-path />
                      </svg>
                    </div>
                    <div className="rh-engine__vis">
                      <div className="rh-place rh-ev1"><Img src={IMG.checkout} ratio="6/7" /></div>
                      <Place className="rh-ev2" drift={-20}><Img src={IMG.party} ratio="11/10" drift /></Place>
                    </div>
                  </div>
                  <div className="rh-place rh-ep5"><Img src={IMG.checkout} ratio="6/7" credit="Sample venue" /></div>
                  <div className="rh-place rh-ep6"><Img src={IMG.party} ratio="11/9" /></div>
                </div>
              </div>
            </div>
          </section>

          {/* banner */}
          <section className="rh-banner" data-banner>
            <div className="rh-wrap rh-banner__wrap">
              <div className="rh-banner__inner">
                <div className="rh-banner__head">
                  <h2 className="rh-h1 rh-banner__title" data-title>{BANNER.title}</h2>
                  <span className="rh-h5 rh-banner__sub">{BANNER.sub}</span>
                </div>
                <div className="rh-banner__content">
                  <p className="rh-bodys rh-banner__lead">{BANNER.lead}</p>
                  <p className="rh-mono rh-banner__text">{BANNER.text}</p>
                  <div className="rh-banner__act"><Btn variant="outline-light">{BANNER.cta}</Btn></div>
                </div>
              </div>
            </div>
            <div className="rh-banner__img"><Img src={IMG.banner} ratio="9/8" /></div>
            <div className="rh-banner__bg" data-banner-bg>
              <figure className="rh-img is-free">
                <figcaption className="rh-img__credit rh-sup"><Bracketed>Sample venue</Bracketed></figcaption>
                <img src={IMG.banner} alt="" loading="lazy" />
              </figure>
            </div>
          </section>

          {/* split single */}
          <section className="rh-split">
            <div className="rh-wrap rh-grid">
              <div className="rh-split__content">
                <h2 className="rh-h3 rh-split__title">{SPLIT.title}</h2>
                <p className="rh-bodys rh-split__text">{SPLIT.text}</p>
              </div>
            </div>
          </section>

          {/* projects */}
          <section className="rh-projects">
            <div className="rh-wrap">
              <div className="rh-projects__head">
                <h2 className="rh-h6">{PROJECTS.title}</h2>
              </div>
            </div>
            <div className="rh-slider" data-slider>
              <div className="rh-slider__list" data-slider-list>
                {PROJECTS.cards.map((c, i) => (
                  <div className="rh-slider__item" key={c.title}>
                    <article className="rh-card">
                      <div className="rh-card__content">
                        <h3 className="rh-h5 rh-card__title">{c.title}</h3>
                        <div className="rh-card__top">
                          <span className="rh-sup">[{String(i + 1).padStart(2, "0")}]</span>
                          <span className="rh-card__cat">{c.cat}</span>
                        </div>
                      </div>
                      <div className="rh-card__vis"><img src={c.img} alt="" loading="lazy" draggable={false} /></div>
                    </article>
                  </div>
                ))}
              </div>
              <div className="rh-slider__ctrls">
                <span className="rh-sup rh-slider__note">{PROJECTS.note}</span>
                <button type="button" className="rh-ctrl is-prev" data-prev aria-label="Previous"><span className="rh-ctrl__bg" /><Arrow /></button>
                <button type="button" className="rh-ctrl is-next" data-next aria-label="Next"><span className="rh-ctrl__bg" /><Arrow flip /></button>
              </div>
            </div>
          </section>
        </main>

        {/* footer */}
        <footer className="rh-footer">
          <div className="rh-wrap rh-grid rh-footer__inner">
            <span className="rh-footer__line is-left" />
            <span className="rh-footer__line is-right" />
            <div className="rh-footer__info">
              <Symbol className="rh-footer__sym" />
              <span className="rh-footer__stat">{FOOTER.stat}</span>
              <span className="rh-sup">{FOOTER.statNote}</span>
            </div>
            <div className="rh-footer__act">
              <Btn>{FOOTER.demo}</Btn>
              <Btn variant="outline">{FOOTER.contact}</Btn>
            </div>
            <div className="rh-footer__fest">
              <span className="rh-subh">{FOOTER.festival}</span>
              <a href="#" className="rh-link" data-button onClick={(e) => e.preventDefault()}>
                <span className="rh-btn__in"><Hook /><span className="rh-btn__text" data-button-text>{FOOTER.festivalLink}</span></span>
              </a>
            </div>
            <div className="rh-footer__legal">
              <a href="#" className="rh-mono rh-footer__privacy" onClick={(e) => e.preventDefault()}>{FOOTER.privacy}</a>
              <span className="rh-mono">{FOOTER.copy}</span>
            </div>
            <p className="rh-mono rh-footer__note">{FOOTER.replica}</p>
          </div>
        </footer>
      </div>

      {/* phone menu */}
      <div className={`rh-menu${menu ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-hidden={!menu}>
        <div className="rh-menu__box">
          <div className="rh-menu__head">
            <button type="button" className="rh-menu__close" onClick={() => setMenu(false)}>
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11" /></svg>
              <span>Close</span>
            </button>
          </div>
          <div className="rh-menu__body">
            <Symbol className="rh-menu__sym" />
            <nav className="rh-menu__nav">
              {MENU.map((m) => (
                <a href="#" key={m} onClick={(e) => { e.preventDefault(); setMenu(false); }}>{m}</a>
              ))}
            </nav>
            <div className="rh-menu__foot">
              <Btn className="is-wide">Book a Demo</Btn>
              <Btn variant="outline-light">hello@reelhouse.example</Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
