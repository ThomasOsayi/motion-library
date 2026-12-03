"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Mark } from "./Mark";
import { TILES } from "./Tiles";
import { mosaicAssemble, mosaicStatic, type MosaicTile } from "@/lib/patterns/mosaic-assemble";

gsap.registerPlugin(ScrollTrigger);

/* throw vectors (in reach units) per tile, same order as TILES */
const DESKTOP: [number, number][] = [[4, 2], [-0.1, 1], [-1, -0.1], [-4, 2], [4, -2], [1, 0.1], [0.1, -1], [-4, -2]];
const MOBILE: [number, number][] = [[2, 3], [-2, 3], [0.25, 1.5], [-1.5, 0.25], [1.5, -0.25], [-0.25, -1.5], [2, -3], [-2, -3]];

const INTRO = "At Kiteframe, our Brand Guidelines help us give everything we make a shape of its own.";
const ABOUT = "From icons to interface, color to copy, this collection is the frame for how Kiteframe looks, moves, and sounds like Kiteframe.";

const Lines = () => (
  <>
    <i className="kf-l l" /><i className="kf-l r" /><i className="kf-l t" /><i className="kf-l b" />
  </>
);

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const ctx = gsap.context(() => {}, R);

    const nav = $("[data-nav]"), ghosts = $("[data-ghosts]"), btn = $<HTMLButtonElement>("[data-btn]"), blines = $("[data-blines]");
    const tileEls = $$("[data-tile]"), ghostEls = $$("[data-ghost]"), links = $$<HTMLAnchorElement>("[data-tile] a");
    const hLines = $$(".kf-ghost .kf-l.t, .kf-ghost .kf-l.b"), vLines = $$(".kf-ghost .kf-l.l, .kf-ghost .kf-l.r");
    const mobile = () => innerWidth <= 991;
    const tiles = (): MosaicTile[] => {
      const dirs = mobile() ? MOBILE : DESKTOP;
      return tileEls.map((el, i) => ({ el, dir: dirs[i], ghost: ghostEls[i] }));
    };
    const setLive = (on: boolean) => {
      links.forEach((a) => { a.style.pointerEvents = on ? "auto" : "none"; a.tabIndex = on ? 0 : -1; });
      if (on) nav.removeAttribute("inert"); else nav.setAttribute("inert", "");
    };

    /* ---------- hover: imagery day/night keeps turning one way ---------- */
    const sky = $("[data-sky]"), imgTile = $("[data-tile='img'] a");
    let turns = 0, dayT = 0;
    const setSky = (night: boolean) => {
      const r = 360 * turns - 25 + (night ? 180 : 0);
      sky.style.transform = `rotate(${r}deg)`;
      sky.style.setProperty("--counter", `${-r}deg`);
      if (night) turns += 1;
    };
    const onImgIn = () => { dayT = window.setTimeout(() => setSky(true), 100); };
    const onImgOut = () => { clearTimeout(dayT); setSky(false); };
    imgTile.addEventListener("mouseenter", onImgIn); imgTile.addEventListener("mouseleave", onImgOut);
    kills.push(() => { imgTile.removeEventListener("mouseenter", onImgIn); imgTile.removeEventListener("mouseleave", onImgOut); });

    /* ---------- hover: motion curve handles slide to the middle ---------- */
    const moTile = $("[data-tile='motion'] a"), curve = $<SVGPathElement & HTMLElement>("[data-curve]");
    const cp = { a: 25, b: 70 };
    const drawCurve = () => curve.setAttribute("d", `M0 100 C${cp.a} 100 ${cp.b} 0 100 0`);
    const moIn = () => gsap.to(cp, { a: 50, b: 50, duration: 0.35, ease: "power2.inOut", onUpdate: drawCurve, overwrite: true });
    const moOut = () => gsap.to(cp, { a: 25, b: 70, duration: 0.35, ease: "power2.inOut", onUpdate: drawCurve, overwrite: true });
    moTile.addEventListener("mouseenter", moIn); moTile.addEventListener("mouseleave", moOut);
    kills.push(() => { moTile.removeEventListener("mouseenter", moIn); moTile.removeEventListener("mouseleave", moOut); });

    links.forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

    /* ---------- reduced motion: static assembled index ---------- */
    if (RM) {
      R.classList.remove("s1"); R.classList.add("is-rm", "kf-final", "s3");
      mosaicStatic(tiles(), hLines, vLines);
      setLive(true);
      const fit = () => { const s = mobile() ? 64 : 90; for (const el of [btn, blines]) { el.style.width = el.style.height = `${s}px`; } };
      fit(); addEventListener("resize", fit); kills.push(() => removeEventListener("resize", fit));
      return () => { kills.forEach((k) => k()); ctx.revert(); };
    }

    /* ---------- smooth scroll (fine pointers only) ---------- */
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo(0, 0);
    let lenis: Lenis | null = null;
    if (FINE) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }

    /* ---------- load-in: lines draw, mark draws then settles, copy fades ---------- */
    const html = document.documentElement;
    html.style.overflow = "hidden"; lenis?.stop();
    R.classList.add("kf-in");
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => R.classList.add("kf-final")));
    const t1 = window.setTimeout(() => { html.style.overflow = ""; lenis?.start(); }, 1800);
    const t2 = window.setTimeout(() => R.classList.remove("kf-in"), 3000);
    kills.push(() => { cancelAnimationFrame(raf); clearTimeout(t1); clearTimeout(t2); html.style.overflow = ""; });

    /* ---------- scroll chevrons ---------- */
    const chev = $("[data-chev]");
    ctx.add(() => {
      gsap.to(chev, { opacity: 1, duration: 1.5, delay: 2.5, ease: "none" });
      const pulse = gsap.timeline({ repeat: -1, delay: 3, repeatDelay: 0.85 });
      $$("[data-chev] svg").forEach((c, i) => {
        pulse.to(c, { y: mobile() ? 14 : 18, color: "#0061fe", duration: 0.65, ease: "power2.inOut" }, i * 0.075)
          .to(c, { y: 0, color: "#5f9dff", duration: 1.6, ease: "power3.out" }, 0.65 + i * 0.075);
      });
    });

    /* ---------- centre card: intro (1) -> about (2) -> shrinks into the mosaic hole (3) ---------- */
    let state = 0, fromOne = true, smoothTo3 = false, smoothT = 0;
    const EASE6 = "0.6s cubic-bezier(.5,0,.2,1)";
    const sizeBox = (px: number, minus = 0) => {
      btn.style.width = btn.style.height = `${px - minus}px`;
      blines.style.width = blines.style.height = `${px}px`;
    };
    const onProgress = (e: number) => {
      const vw = innerWidth, vh = innerHeight, mn = Math.min(vw, vh);
      const bp = 0.05 + Math.max(vw, vh) / 5000;
      const big = Math.min(800, mn - 64), mid = Math.min(500, mn - 64), small = mobile() ? 64 : 90;
      if (e <= 0) {
        btn.style.transition = blines.style.transition = state ? EASE6 : "none";
        if (state !== 1) { state = 1; fromOne = true; R.classList.remove("s2", "s3"); R.classList.add("s1"); }
        btn.style.width = btn.style.height = `${big - 2}px`;
        blines.style.width = blines.style.height = `${big}px`;
        R.style.setProperty("--tscale", "1");
        ghosts.style.opacity = "";
        setLive(false);
      } else if (e < bp) {
        btn.style.transition = blines.style.transition = fromOne && state ? EASE6 : "none";
        if (state !== 2) {
          state = 2; smoothTo3 = true;
          clearTimeout(smoothT); smoothT = window.setTimeout(() => (smoothTo3 = false), 650);
          R.classList.remove("s1", "s3"); R.classList.add("s2");
        }
        sizeBox(mid);
        R.style.setProperty("--tscale", "1");
        ghosts.style.opacity = "";
        setLive(false);
      } else {
        const k = (e - bp) / (1 - bp);
        const tr = smoothTo3 && e < bp + 0.1 ? "0.3s cubic-bezier(0,.8,.4,1)" : "none";
        btn.style.transition = blines.style.transition = tr;
        if (state !== 3) { state = 3; fromOne = false; R.classList.remove("s1", "s2"); R.classList.add("s3"); }
        sizeBox(mid - k * (mid - small));
        R.style.setProperty("--tscale", (1 - k * 0.9).toFixed(4));
        if (e > 0.95) {
          ghosts.style.opacity = String(0.4 - ((e - 0.95) / 0.05) * 0.4);
          setLive(true);
        } else {
          ghosts.style.opacity = "0.4";
          setLive(false);
        }
      }
    };

    const mosaic = mosaicAssemble({
      tiles,
      startScale: 2,
      hLines, vLines,
      onUpdate: onProgress,
      snapEndPx: 200,
      scrollTo: (y) => (lenis ? lenis.scrollTo(y, { duration: 0.8 }) : scrollTo({ top: y, behavior: "smooth" })),
    });
    kills.push(() => { mosaic.kill(); clearTimeout(smoothT); });

    const onBtn = () => {
      const max = ScrollTrigger.maxScroll(window);
      const to = state === 3 ? 0 : max;
      if (lenis) lenis.scrollTo(to, { duration: 1.6 }); else scrollTo({ top: to, behavior: "smooth" });
    };
    btn.addEventListener("click", onBtn); kills.push(() => btn.removeEventListener("click", onBtn));

    return () => { kills.forEach((k) => k()); ctx.revert(); };
  }, []);

  return (
    <div className="kiteframe s1" ref={root}>
      <div className="kf-spacer" aria-hidden="true" />
      <div className="kf-stage">
        <div className="kf-nav" data-nav>
          <nav className="kf-wrap" aria-label="Brand guideline sections">
            {TILES.map(({ key, title, Vis }, i) => (
              <div key={key} className={`kf-tile t${i + 1}`} data-tile={key}>
                <a href={`#${key}`} className={`tile tile--${key}`} aria-label={title}>
                  <div className="kf-title">{title}</div>
                  <Vis />
                </a>
              </div>
            ))}
          </nav>
          <div className="kf-wrap kf-ghosts" data-ghosts aria-hidden="true">
            <div className="kf-menu">
              <div className="kf-blines" data-blines><Lines /></div>
            </div>
            {TILES.map(({ key }, i) => (
              <div key={key} className={`kf-tile t${i + 1} kf-ghost`} data-ghost>
                <div className="kf-lw"><Lines /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="kf-menu kf-menu--btn">
          <button className="kf-btn" data-btn aria-label="Kiteframe brand guidelines">
            <span className="kf-hl" />
            <span className="kf-chev" aria-hidden="true">
              <span className="kf-chev-in" data-chev>
                <svg className="c1" viewBox="0 0 52 22"><path d="M14 5l12 11L38 5" /></svg>
                <svg className="c2" viewBox="0 0 52 22"><path d="M14 5l12 11L38 5" /></svg>
              </span>
            </span>
            <span className="kf-content">
              <span className="kf-titles">
                <span className="kf-h t1">{INTRO}</span>
                <span className="kf-h t2">{ABOUT}</span>
              </span>
            </span>
            <span className="kf-note">Sample brand. Design replica of brand.dropbox.com for study.</span>
            <span className="kf-logo"><Mark pad={50} /></span>
          </button>
        </div>
      </div>
      <p className="kf-rm-note">Sample brand. Design replica of brand.dropbox.com for study.</p>
    </div>
  );
}
