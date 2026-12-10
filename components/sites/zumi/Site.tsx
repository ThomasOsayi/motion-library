"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeFlavorCan, type FlavorCan } from "@/lib/patterns/flavor-can";
import { stickerWheel } from "@/lib/patterns/sticker-wheel";
import { cardWheel } from "@/lib/patterns/card-wheel";
import { morphPill } from "@/lib/patterns/morph-pill";
import { rainbowLetters, split } from "@/lib/patterns/rainbow-letters";
import { jumpGame } from "@/lib/patterns/jump-game";
import { paintLabel } from "./label";
import { StepArt, Rocket, FlowerBadge, LineCloud, Walker, GoodItem, BadItem, Star, BenefitIcon } from "./Stickers";
import {
  U, FLAVORS, START, BANNER, SHOP, LEARN, INTRO, WHAT, BENEFITS, BEST, DUO, FLAV_TITLE, FLAV_SUB, PRODUCTS,
  SUB, INSTA, FOOTER, FOOTNOTE, MOBILE_MENU,
} from "./content";

gsap.registerPlugin(ScrollTrigger);

const RAINBOW = ["#f15b40", "#2b3d73", "#e72f63", "#f6b1cf", "#88c1f8", "#ffd372"];
const ARROW = <svg viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
const CHEV = <svg viewBox="0 0 12 8" aria-hidden className="zm-chev"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;

function Logo({ className = "" }: { className?: string }) {
  return <span className={`zm-logo ${className}`} aria-label="Zumi Mate">zumi</span>;
}
function Icon({ n }: { n: "user" | "cart" | "ig" | "tt" | "fb" | "close" }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (n === "user") return <svg viewBox="0 0 24 24" aria-hidden {...p}><circle cx="12" cy="12" r="9.5" /><circle cx="12" cy="10" r="3.4" /><path d="M5.8 18.6c1.4-2.3 3.6-3.4 6.2-3.4s4.8 1.1 6.2 3.4" /></svg>;
  if (n === "cart") return <svg viewBox="0 0 24 24" aria-hidden {...p}><path d="M2.5 4h2.6l2.3 11h10.4l2-7.6H6.2" /><circle cx="9" cy="19.2" r="1.3" /><circle cx="16.6" cy="19.2" r="1.3" /></svg>;
  if (n === "ig") return <svg viewBox="0 0 24 24" aria-hidden {...p} strokeWidth={2}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".9" fill="currentColor" /></svg>;
  if (n === "tt") return <svg viewBox="0 0 24 24" aria-hidden {...p} strokeWidth={2}><path d="M14 3.5v11a3.6 3.6 0 1 1-3.6-3.6M14 3.5c.4 2.6 2.2 4.3 5 4.5" /></svg>;
  if (n === "fb") return <svg viewBox="0 0 24 24" aria-hidden {...p} strokeWidth={2}><path d="M14.5 21v-8h3l.5-3.4h-3.5V7.6c0-1 .4-1.7 1.8-1.7H18V2.9c-.4 0-1.6-.2-3-.2-3 0-4.5 1.8-4.5 4.6v2.3H7.6V13h2.9v8" /></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden {...p}><path d="M5 5l14 14M19 5L5 19" /></svg>;
}
function LearnArt({ k }: { k: string }) {
  if (k === "pin") return <svg viewBox="0 0 120 100" aria-hidden><circle cx="60" cy="44" r="26" fill="#f15b40" /><circle cx="60" cy="44" r="10" fill="#fff" /><path d="M42 62 L60 90 L78 62" fill="#f15b40" /><ellipse cx="60" cy="92" rx="16" ry="4" fill="#0e0e0e" /><g fill="#fff"><circle cx="24" cy="30" r="8" /><circle cx="96" cy="30" r="8" /></g></svg>;
  if (k === "leaf") return <svg viewBox="0 0 120 100" aria-hidden><path d="M60 92 C 20 70, 24 22, 60 8 C 96 22, 100 70, 60 92 Z" fill="#2f7d32" /><path d="M60 92 V 16 M60 40 l -16 -10 M60 56 l 18 -12 M60 72 l -18 -10" stroke="#cfe8b8" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="92" cy="20" r="6" fill="#ffd372" /></svg>;
  if (k === "chat") return <svg viewBox="0 0 120 100" aria-hidden><rect x="22" y="18" width="76" height="54" rx="18" fill="#f6b1cf" stroke="#0e0e0e" strokeWidth="2" /><path d="M40 72 l -6 16 l 20 -16" fill="#f6b1cf" stroke="#0e0e0e" strokeWidth="2" /><text x="60" y="56" textAnchor="middle" fontSize="34" fill="#0e0e0e">?</text><circle cx="46" cy="36" r="5" fill="#0e0e0e" /><circle cx="74" cy="36" r="5" fill="#0e0e0e" /></svg>;
  return <svg viewBox="0 0 120 100" aria-hidden><rect x="20" y="26" width="80" height="54" rx="6" fill="#fff" stroke="#0e0e0e" strokeWidth="2" /><path d="M20 30 L60 58 L100 30" fill="none" stroke="#0e0e0e" strokeWidth="2" /><path d="M86 18 c -6 -8 -18 -2 -14 6 c 3 6 14 12 14 12 s 11 -6 14 -12 c 4 -8 -8 -14 -14 -6 z" fill="#e72f63" /></svg>;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [flavor, setFlavor] = useState(START);
  const [menu, setMenu] = useState(false);
  const [acc, setAcc] = useState(false);
  const [banner, setBanner] = useState(true);
  const [slide, setSlide] = useState(0);
  const api = useRef<{ go?: (dir: 1 | -1) => void; menu?: (open: boolean) => void; slide?: (dir: 1 | -1) => void }>({});
  const f = FLAVORS[flavor];

  useEffect(() => {
    const R = root.current;
    if (!R) return;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desk = () => innerWidth > 600;
    const isDesk = desk();
    const touch = matchMedia("(hover: none)").matches;
    const kills: (() => void)[] = [];
    let alive = true;
    const $ = <T extends Element = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string) => [...R.querySelectorAll<T>(s)];

    /* smooth scroll: Lenis on the GSAP ticker, stopped until the can lands */
    let lenis: Lenis | null = null;
    if (!RM) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); gsap.ticker.lagSmoothing(500, 33); lenis!.destroy(); });
    }
    history.scrollRestoration = "manual";
    scrollTo(0, 0);

    /* the can: three.js, original label painted per flavour */
    const cssVar = (n: string) => getComputedStyle(R).getPropertyValue(n).trim() || "sans-serif";
    const fonts = { logo: cssVar("--zm-logo-f"), sans: cssVar("--zm-sans-f") };
    let can: FlavorCan | null = null;
    const canvas = $<HTMLCanvasElement>(".zm-canvas canvas");
    const canBox = $(".zm-canvas");
    const sizeCanvas = () => {
      const W = innerWidth;
      const e = W >= 650 ? gsap.utils.clamp(650, 900, W / 2) : 0.9 * W;
      canBox.style.setProperty("--e", e + "px");
      return e;
    };
    let E = sizeCanvas();

    /* sticker wheel + flavour pill */
    const wheel = stickerWheel($(".zm-wheel"), { start: START, reduced: RM });
    const pill = morphPill($(".zm-pills"), { start: START, reduced: RM, face: ".zm-pill-face", label: ".zm-pill-label" });
    kills.push(() => wheel.destroy());

    let busy = false;
    let cur = START;
    const go = (dir: 1 | -1) => {
      if (busy) return;
      busy = true;
      cur = (cur + dir + 4) % 4;
      setFlavor(cur);
      pill.go(cur);
      wheel.turn(dir);
      if (can) { if (RM) can.setLabel(cur); else can.swap(cur, dir); }
      gsap.delayedCall(1, () => { busy = false; });
    };
    api.current.go = go;

    /* swipe on the hero (phones) */
    let sx = 0;
    const hero = $(".zm-hero-part1");
    const ts = (e: TouchEvent) => { sx = e.changedTouches[0].screenX; };
    const te = (e: TouchEvent) => { const x = e.changedTouches[0].screenX; if (x < sx - 100) go(1); else if (x > sx + 100) go(-1); };
    hero.addEventListener("touchstart", ts, { passive: true });
    hero.addEventListener("touchend", te);
    kills.push(() => { hero.removeEventListener("touchstart", ts); hero.removeEventListener("touchend", te); });

    /* header ink: white over the hero and photos, black over cream */
    const head = $(".zm-head");
    const inkFor = () => {
      const y = 70;
      let dark = false;
      for (const s of $$("[data-head]")) {
        const b = s.getBoundingClientRect();
        if (b.top <= y && b.bottom > y) dark = s.dataset.head === "dark";
      }
      head.classList.toggle("is-dark", dark);
    };
    addEventListener("scroll", inkFor, { passive: true });
    kills.push(() => removeEventListener("scroll", inkFor));

    /* load fonts, paint labels, build the can */
    const build = async () => {
      try { await Promise.all([document.fonts.load(`400 100px ${fonts.logo}`), document.fonts.load(`400 30px ${fonts.sans}`), document.fonts.load(`500 30px ${fonts.sans}`)]); } catch {}
      if (!alive) return;
      const labels = FLAVORS.map((fl) => paintLabel(fl, fonts));
      try {
        can = makeFlavorCan(canvas, {
          labels, start: START, height: 3.2, radius: 0.58, worldHeight: 46,
          cameraZ: isDesk ? 84 : 70, cameraY: isDesk ? 0 : 0.6, maxDpr: isDesk ? 2 : 1.5,
        });
      } catch { R.classList.add("no-gl"); can = null; }
      if (can) { can.start(); kills.push(() => can?.destroy()); }
      scrollRig();
      intro();
    };

    /* pointer follow */
    const move = (e: MouseEvent) => can?.pointer(e.clientX / innerWidth, e.clientY / innerHeight);
    if (!touch && !RM) { addEventListener("mousemove", move); kills.push(() => removeEventListener("mousemove", move)); }

    /* scroll choreography (desktop), built once the can exists */
    const scrollRig = () => {
      const c = can;
      if (c && isDesk && !RM) {
        const marge = (innerHeight - E) / 2;
        const tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
        tl.to(c.outer.rotation, { z: -Math.PI, y: -Math.PI, x: 1.12 * Math.PI }, 0)
          .to(canvas, { y: () => 0.58 * E + (innerHeight - E) / 2 + "px" }, 0)
          .to(c.outer.position, { z: 20 }, 0)
          .to(c.camera.position, { y: 8 }, 0);
        void marge;
        kills.push(() => { tl.scrollTrigger?.kill(); tl.kill(); });
        const sides = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "bottom bottom", scrub: true } });
        sides.to($$(".zm-left"), { xPercent: -50, yPercent: -80, rotation: -20, ease: "none", transformOrigin: "0% 100%" }, 0)
          .to($$(".zm-right"), { xPercent: 50, yPercent: -80, rotation: 20, ease: "none", transformOrigin: "100% 100%" }, 0);
        kills.push(() => { sides.scrollTrigger?.kill(); sides.kill(); });
        // the switcher drops away after one screen
        const nav = gsap.to(".zm-switch", { yPercent: 100, ease: "power4.in", duration: 0.4, immediateRender: false, paused: true });
        const navST = ScrollTrigger.create({ trigger: hero, start: () => `top -${innerHeight}px`, onEnter: () => nav.play(), onLeaveBack: () => nav.reverse() });
        kills.push(() => { navST.kill(); nav.kill(); });
      }
      // the cream dome rises as the section arrives
      const arc = gsap.to(".zm-arc", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".zm-cercle", start: () => `top bottom-=${0.06 * innerWidth}`, end: "top top", scrub: true } });
      kills.push(() => { arc.scrollTrigger?.kill(); arc.kill(); });

      if (isDesk && !RM) {
        const cw = cardWheel($(".zm-cercle"), $(".zm-cwheel"), { angles: [0, 25, 50, 75, 100, 130], distance: () => innerWidth * 3 });
        kills.push(() => cw.destroy());
        if (c) {
        const spin = gsap.to(c.can.group.rotation, { y: 2 * Math.PI, ease: "power1.inOut", scrollTrigger: {
          trigger: ".zm-cercle", start: "top top", end: () => "+=" + innerWidth * 3, scrub: true,
          onEnter: () => { gsap.to(c.can.tab.rotation, { x: -1.1, ease: "elastic.out(1, 0.75)", duration: 0.7, delay: 0.1 }); },
          onLeaveBack: () => { gsap.to(c.can.tab.rotation, { x: 0, ease: "power4.in", duration: 0.5, delay: 0.1 }); },
        } });
        kills.push(() => { spin.scrollTrigger?.kill(); spin.kill(); });
        }
        const bub = gsap.fromTo(".zm-bubbles", { xPercent: 20 }, { xPercent: 0, ease: "power1.out", scrollTrigger: { trigger: ".zm-cercle", start: () => `top -${innerWidth * 1.5}`, end: () => `+=${innerWidth * 1.5}`, scrub: true } });
        kills.push(() => { bub.scrollTrigger?.kill(); bub.kill(); });
      } else if (!RM) {
        // phones: cards drift up into place with a little random tilt
        $$(".zm-card").forEach((el) => {
          const t = gsap.fromTo(el, { yPercent: 40, x: Math.random() * 40 - 20, rotation: Math.random() * 10 - 5 }, { yPercent: 0, x: Math.random() * 40 - 20, rotation: Math.random() * 10 - 5, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom 30%", scrub: true } });
          kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
        });
      }
      // hero layers go to sleep once the photos cover them
      const off = ScrollTrigger.create({ trigger: ".zm-duo", start: "top top",
        onEnter: () => { R.classList.add("hero-off"); c?.stop(); },
        onLeaveBack: () => { R.classList.remove("hero-off"); c?.start(); } });
      kills.push(() => off.kill());
      afterHero();
      ScrollTrigger.refresh();
    };

    /* sections below the hero */
    const afterHero = () => {
      // photo pair parallax
      $$(".zm-par").forEach((el) => {
        const t = gsap.to(el, { y: 0, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
      });
      // stars around big titles
      if (isDesk && !RM) $$(".zm-stars").forEach((el) => {
        const t = gsap.fromTo(el, { y: -80 }, { y: 80, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom+=80px", end: "bottom top-=80px", scrub: true } });
        kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
      });
      // rainbow titles
      const big = $(".zm-flav-title");
      split(big);
      const r1 = rainbowLetters(big, { colors: RAINBOW, ink: "#0e0e0e", rest: "#fef7e6", scroll: { start: "top 70%" }, reduced: RM });
      kills.push(() => r1.destroy());
      $$(".zm-sub-svg").forEach((sub) => {
        const r2 = rainbowLetters(sub, { letters: [...sub.querySelectorAll("tspan")], colors: RAINBOW, ink: "#0e0e0e", rest: "#fef7e6", scroll: { start: "top 70%" }, reduced: RM });
        kills.push(() => r2.destroy());
      });
      const best = $(".zm-best-svg");
      const r3 = rainbowLetters(best, { letters: [...best.querySelectorAll("tspan")], colors: RAINBOW, ink: "#0e0e0e", rest: isDesk ? "#0e0e0e" : "#fef7e6", scroll: isDesk ? false : { start: "top 80%" }, reduced: RM });
      kills.push(() => r3.destroy());
      if (isDesk && !RM) {
        const bt = ScrollTrigger.create({ trigger: ".zm-cercle", start: () => `top -${innerWidth * 2.6}`, once: true, onEnter: () => r3.play() });
        kills.push(() => bt.kill());
      }
      // insta photos drift at different rates
      const moves: [string, gsap.TweenVars][] = [
        [".zm-ip0", { yPercent: -80, xPercent: 30, rotation: 0 }], [".zm-ip1", { yPercent: 0, xPercent: -10, rotation: -10 }],
        [".zm-ip2", { yPercent: -80, xPercent: -60, rotation: -10 }], [".zm-ip3", { yPercent: -100, xPercent: 10, rotation: 5 }],
      ];
      if (!RM) moves.forEach(([s, v]) => {
        const t = gsap.to(s, { ...v, ease: "none", scrollTrigger: { trigger: ".zm-insta-in", start: "top bottom", end: "bottom top", scrub: true } });
        kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
      });
      // rounded edges that bulge as they arrive
      $$(".zm-bulge").forEach((el) => {
        const t = gsap.to(el, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top top", scrub: true } });
        kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
      });
    };

    /* intro: rainbow words, stars, then colour blobs wipe into the hero */
    const intro = () => {
      const scr = $(".zm-loader");
      const enterHero = () => {
        if (!alive) return;
        if (RM || !can) {
          gsap.set([canBox, ".zm-switch", head, ".zm-bandeau"], { yPercent: 0, y: 0 });
          gsap.set($$(".zm-intro"), { x: 0, rotation: 0 });
          lenis?.start();
          return;
        }
        gsap.from(can.outer.rotation, { y: 2 * Math.PI, x: 0.3 * Math.PI, z: 0.2 * Math.PI, ease: "power2.out", duration: 1.1, delay: 0.3 });
        gsap.to(canBox, { yPercent: 0, ease: "elastic.out(1, 0.75)", duration: 1.1, delay: 0.3, onComplete: () => lenis?.start() });
        const cur3 = $$(".zm-step")[START];
        gsap.to(cur3.querySelectorAll(".zm-intro"), { x: 0, rotation: 0, ease: "elastic.out(0.8, 0.75)", duration: 1.2, stagger: 0.1, delay: 0.8 });
        gsap.to(".zm-bandeau", { yPercent: 0, ease: "power3.out", duration: 0.4, delay: 1.1 });
        gsap.to([head, ".zm-switch"], { yPercent: 0, ease: "elastic.out(1.1, 0.75)", duration: 0.6, delay: 1.1 });
      };
      if (RM || !scr) { scr?.remove(); enterHero(); return; }
      lenis?.stop();
      // non-current steps show their art in place; the first one swings in
      $$(".zm-step").forEach((s, i) => { if (i !== START) gsap.set(s.querySelectorAll(".zm-intro"), { x: 0, rotation: 0 }); });
      const letters = $$(".zm-loader .rl");
      const r = rainbowLetters(scr, { letters, colors: RAINBOW, ink: "#0e0e0e", rest: "#fef7e6", delay: 0.8, scroll: false });
      r.play();
      kills.push(() => r.destroy());
      gsap.to(".zm-loader-side span", { autoAlpha: 1, y: 0, ease: "elastic.out(0.8, 0.35)", duration: 1, stagger: 0.1, delay: 1.7 });
      const box = $(".zm-loader-stars");
      $$(".zm-loader-stars svg").forEach((s, i) => {
        const x = (0.1 + 0.8 * Math.random()) * box.clientWidth, y = (0.1 + 0.8 * Math.random()) * box.clientHeight;
        gsap.fromTo(s, { xPercent: -50, yPercent: -50, x, y: y + 200, rotation: 360 * Math.random() * (Math.random() < 0.5 ? -1 : 1), scale: 0.5 },
          { y, rotation: 0, scale: 1 - Math.random() * 0.4, opacity: 1, duration: 1.5, delay: 2 + i * 0.1, ease: "elastic.out(0.8, 0.35)" });
      });
      const blobs = $$(".zm-blob");
      const tl = gsap.timeline({ delay: 3.4 });
      tl.fromTo(blobs, { scale: 0 }, { scale: 1, duration: 1, stagger: 0.07, ease: "power3.inOut" })
        .call(() => { scr.classList.add("is-gone"); enterHero(); })
        .to(scr, { autoAlpha: 0, duration: 0.01 });
      const skip = () => { tl.progress(1); };
      scr.addEventListener("click", skip, { once: true });
      kills.push(() => tl.kill());
    };

    // pre-states for the entrance
    if (!RM) {
      gsap.set(canBox, { yPercent: 100 });
      gsap.set(".zm-bandeau", { yPercent: -100 });
      gsap.set(head, { yPercent: -200 });
      gsap.set(".zm-switch", { yPercent: 100 });
    }
    build();

    /* desktop sub menus: hover Shop or Learn */
    const sub = $(".zm-submenu");
    const fondM = $(".zm-submenu-bg");
    const overlay = $(".zm-overlay");
    const tlMenu = gsap.timeline({ paused: true });
    tlMenu.set(sub, { autoAlpha: 1 }, 0)
      .fromTo(fondM, { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "power4.inOut" }, 0.1)
      .fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.8, ease: "power4.inOut" }, 0.1);
    const lists: Record<string, gsap.core.Timeline> = {};
    $$(".zm-items").forEach((ul) => {
      const t = gsap.timeline({ paused: true });
      t.fromTo(ul.querySelectorAll("li"), { autoAlpha: 0, y: "-5%" }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.3, ease: "power4.out" });
      const b = ul.parentElement?.querySelector(".zm-items-btn");
      if (b && ul.dataset.menu === "shop") t.fromTo(b, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.3, ease: "power4.out" }, "-=0.2");
      lists[ul.dataset.menu!] = t;
    });
    const open = (k: string) => {
      R.classList.add("panel-on");
      $$(".zm-items-wrap").forEach((w) => w.classList.toggle("is-on", w.dataset.menu === k));
      overlay.dataset.c = k === "shop" ? "yellow" : "blue";
      Object.entries(lists).forEach(([n, t]) => { if (n === k) t.timeScale(1).play(0); else t.pause(0); });
      tlMenu.timeScale(1).play();
    };
    const close = () => {
      R.classList.remove("panel-on");
      tlMenu.timeScale(1).reverse();
      Object.values(lists).forEach((t) => t.timeScale(2).reverse());
    };
    const hz = $(".zm-hover-zone");
    const onEnter = (e: Event) => open((e.currentTarget as HTMLElement).dataset.menu!);
    $$(".zm-volet").forEach((b) => b.addEventListener("mouseenter", onEnter));
    hz.addEventListener("mouseleave", close);
    kills.push(() => { $$(".zm-volet").forEach((b) => b.removeEventListener("mouseenter", onEnter)); hz.removeEventListener("mouseleave", close); tlMenu.kill(); });

    /* phone menu */
    const tlMob = gsap.timeline({ paused: true, onReverseComplete: () => R.classList.remove("mmenu-on") });
    tlMob.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 0.9, duration: 0.8, ease: "power4.inOut" }, 0)
      .fromTo(".zm-mmenu-bg", { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "power4.inOut" }, 0)
      .fromTo(".zm-mmenu-in", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5, ease: "power4.inOut" }, "-=0.2");
    api.current.menu = (o: boolean) => {
      if (o) { R.classList.add("mmenu-on"); overlay.dataset.c = "yellow"; tlMob.timeScale(1).play(); lenis?.stop(); }
      else { tlMob.timeScale(1.5).reverse(); lenis?.start(); }
    };
    kills.push(() => tlMob.kill());

    /* product slider: loop of tiles, 3 per view on desktop, 2 on phones */
    const track = $(".zm-track");
    const n = PRODUCTS.length;
    let idx = 0, moving = false;
    const per = () => (innerWidth > 767 ? 3 : 2);
    const place = (animate: boolean) => {
      const w = track.parentElement!.clientWidth / per();
      gsap.to(track, { x: -(idx + n) * w, duration: animate ? 0.6 : 0, ease: "power3.inOut", onComplete: () => {
        if (idx >= n || idx < 0) { idx = (idx + n) % n; gsap.set(track, { x: -(idx + n) * w }); }
        moving = false; setSlide(idx);
      } });
    };
    place(false);
    api.current.slide = (dir: 1 | -1) => { if (moving) return; moving = true; idx += dir; place(!RM); };
    const onR = () => { E = sizeCanvas(); place(false); };
    addEventListener("resize", onR);
    kills.push(() => removeEventListener("resize", onR));

    /* footer runner */
    const stage = $(".zm-stage");
    const title = $(".zm-foot-word");
    let wordTimer = 0;
    const flash = (w: string) => {
      title.textContent = w;
      const ls = split(title);
      title.classList.add("is-on");
      const r = rainbowLetters(title, { letters: ls, colors: RAINBOW, ink: "#0e0e0e", rest: "#fef7e6", scroll: false, reduced: RM });
      r.play();
      clearTimeout(wordTimer);
      wordTimer = window.setTimeout(() => title.classList.remove("is-on"), 1300);
    };
    const game = jumpGame(stage, {
      hero: $(".zm-walker-wrap"), speed: isDesk ? 380 : 260, jumpHeight: isDesk ? 200 : 140,
      ground: [{ el: $(".zm-land:not(.zm-land-back)"), tile: isDesk ? 1830 : 915 }, { el: $(".zm-land-back"), tile: isDesk ? 1830 : 915, factor: 0.5 }, { el: $(".zm-clouds"), tile: isDesk ? 1600 : 800, factor: 0.3 }],
      make: (kind) => { const el = R.querySelector(`[data-proto="${kind}"]`)!.cloneNode(true) as HTMLElement; el.removeAttribute("data-proto"); return el; },
      onEvent: (e) => { if (e === "good") flash(FOOTER.yum); if (e === "bad") flash(FOOTER.oops); },
    });
    const key = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const b = stage.getBoundingClientRect();
      if (b.top > innerHeight || b.bottom < 0) return;
      e.preventDefault(); game.jump();
    };
    addEventListener("keydown", key);
    const tap = () => game.jump();
    stage.addEventListener("pointerdown", tap);
    kills.push(() => { game.destroy(); removeEventListener("keydown", key); stage.removeEventListener("pointerdown", tap); clearTimeout(wordTimer); });

    return () => { alive = false; kills.reverse().forEach((k) => k()); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, []);

  const style = { "--zm-bg": f.bg, "--zm-deep": f.deep, "--zm-edge": f.edge } as React.CSSProperties;

  return (
    <div className="zumi" ref={root} style={style} data-flavor={f.key}>
      {/* loader */}
      <div className="zm-loader" aria-hidden>
        <div className="zm-loader-stars">{Array.from({ length: 8 }, (_, i) => <Star key={i} />)}</div>
        <div className="zm-loader-txt">
          <p className="zm-loader-side"><span>{INTRO.side[0]}</span><span>{INTRO.side[1]}</span></p>
          {INTRO.lines.map((l, i) => <p key={i} className="zm-loader-line">{[...l].map((c, k) => <span key={k} className="rl">{c}</span>)}</p>)}
        </div>
        <div className="zm-blobs">
          {[[30, 25], [75, 40], [40, 80], [85, 85], [10, 60]].map(([x, y], i) => <span key={i} className="zm-blob" style={{ left: `${x}%`, top: `${y}%` }} />)}
        </div>
      </div>

      <div className="zm-overlay" />

      {banner && (
        <button className="zm-bandeau" onClick={() => setBanner(false)}>
          <span>{BANNER}</span><i aria-hidden><Icon n="close" /></i>
        </button>
      )}

      <div className="zm-hover-zone">
        <header className={`zm-head ${banner ? "has-banner" : ""}`}>
          <a href="#top" className="zm-brand" aria-label="Zumi Mate home"><Logo /></a>
          <nav className="zm-nav" aria-label="Main">
            <button className="zm-btn zm-volet zm-off-mob" data-menu="shop"><span className="zm-el">Shop {CHEV}</span></button>
            <button className="zm-btn zm-volet zm-off-mob" data-menu="learn"><span className="zm-el">Learn {CHEV}</span></button>
            <a href="#subscribe" className="zm-btn zm-off-mob"><span className="zm-el">Subscription</span></a>
            <a href="#top" className="zm-round zm-off-mob" aria-label="Español"><span className="zm-el">Es</span></a>
            <a href="#top" className="zm-round" aria-label="Account"><span className="zm-el"><Icon n="user" /></span></a>
            <a href="#top" className="zm-round" aria-label="Cart"><span className="zm-el"><Icon n="cart" /></span></a>
            <button className={`zm-round zm-burger ${menu ? "is-open" : ""}`} aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu}
              onClick={() => { const o = !menu; setMenu(o); api.current.menu?.(o); }}>
              <span className="zm-el"><i /><i /></span>
            </button>
          </nav>
        </header>
        <div className="zm-submenu" aria-hidden>
          <div className="zm-submenu-bg" />
          <div className="zm-items-wrap" data-menu="shop">
            <ul className="zm-items" data-menu="shop">
              {SHOP.map((s) => (
                <li key={s.label}><a href="#products" className="zm-tile-link">
                  <span className="zm-tile" style={{ background: s.i >= 0 ? FLAVORS[s.i].bg : "#fef7e6" }}>
                    {s.i >= 0 ? <img src={`/zumi/can-${FLAVORS[s.i].key}.png`} alt="" /> : <span className="zm-mix">{FLAVORS.map((fl) => <img key={fl.key} src={`/zumi/can-${fl.key}.png`} alt="" />)}</span>}
                  </span>
                  <span className="zm-tile-t">{s.label}</span>
                </a></li>
              ))}
            </ul>
            <div className="zm-items-cta"><a href="#products" className="zm-press zm-items-btn" style={{ "--p": "#f15b40", "--e": "#2b3d73" } as React.CSSProperties}><span>All our drinks</span></a></div>
          </div>
          <div className="zm-items-wrap" data-menu="learn">
            <ul className="zm-items zm-items-4" data-menu="learn">
              {LEARN.map((s, i) => (
                <li key={s.label}><a href="#top" className="zm-tile-link">
                  <span className="zm-tile" style={{ background: ["#acd084", "#ffd372", "#88c1f8", "#f6b1cf"][i] }}><LearnArt k={s.art} /></span>
                  <span className="zm-tile-t">{s.label}</span>
                </a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* phone menu */}
      <div className="zm-mmenu" aria-hidden={!menu}>
        <div className="zm-mmenu-bg" />
        <div className="zm-mmenu-in">
          <ul>
            {MOBILE_MENU.map((m) => m === "Flavours" ? (
              <li key={m} className={`zm-acc ${acc ? "is-open" : ""}`}>
                <button onClick={() => setAcc(!acc)}>{m}<b aria-hidden>{acc ? "−" : "+"}</b></button>
                <div className="zm-acc-in"><div>{FLAVORS.map((fl) => <a key={fl.key} href="#products" onClick={() => { setMenu(false); api.current.menu?.(false); }}>{fl.name}</a>)}</div></div>
              </li>
            ) : <li key={m}><a href="#top" onClick={() => { setMenu(false); api.current.menu?.(false); }}>{m}</a></li>)}
          </ul>
          <div className="zm-mmenu-foot">
            <a href="#top">Español</a>
            <div className="zm-socials">{(["fb", "tt", "ig"] as const).map((n) => <a key={n} href="#top" className="zm-press zm-press-round" aria-label={n} style={{ "--p": "#ffd372", "--e": "#2b3d73" } as React.CSSProperties}><span><Icon n={n} /></span></a>)}</div>
          </div>
        </div>
      </div>

      <main id="top">
        <section className="zm-hero" data-head="light">
          <div className="zm-hero-part1">
            <div className="zm-wheel">
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="zm-step" style={{ "--i": i } as React.CSSProperties}>
                  <div className="zm-step-child"><StepArt flavor={i % 4} step={i} /></div>
                </div>
              ))}
            </div>
            <div className="zm-canvas"><canvas aria-label={`A can of Zumi Mate ${f.name}`} role="img" /></div>
            <div className="zm-switch">
              <button className="zm-arrow" aria-label="Previous flavour" onClick={() => api.current.go?.(-1)}><span className="zm-el zm-flip">{ARROW}</span></button>
              <div className="zm-pills" aria-live="polite">
                {FLAVORS.map((fl) => (
                  <span key={fl.key} className="zm-pill" style={{ "--p": fl.deep, "--e": fl.edge } as React.CSSProperties}>
                    <span className="zm-pill-face"><span className="zm-ghost">{fl.name}</span><span className="zm-pill-label">{fl.name}</span></span>
                  </span>
                ))}
              </div>
              <button className="zm-arrow" aria-label="Next flavour" onClick={() => api.current.go?.(1)}><span className="zm-el">{ARROW}</span></button>
            </div>
          </div>

          <div className="zm-marge" data-head="dark">
            <section className="zm-cercle">
              <svg className="zm-arc" viewBox="0 0 1517 93" preserveAspectRatio="none" aria-hidden><path d="M0 93 C 300 10, 1200 -20, 1517 93 Z" fill="#fef7e6" /></svg>
              <div className="zm-cwheel">
                <div className="zm-slot"><div className="zm-face zm-face-text">
                  <div><h2>{WHAT.title[0]}<br />{WHAT.title[1]}</h2><p>{WHAT.sub}</p></div>
                </div></div>
                {BENEFITS.map((b, i) => (
                  <div key={b.t} className="zm-slot"><div className="zm-face">
                    <div className="zm-card">
                      <div className="zm-card-top">{b.t}</div>
                      <div className="zm-card-body"><p>{b.p}</p><BenefitIcon i={i} /></div>
                    </div>
                  </div></div>
                ))}
                <div className="zm-slot"><div className="zm-face zm-face-best">
                  <svg className="zm-best-svg" viewBox="0 0 1200 420" aria-label={BEST}>
                    <defs><path id="zm-best-path" d="M0 380 Q 600 0 1200 380" /></defs>
                    <text><textPath href="#zm-best-path" startOffset="50%" textAnchor="middle">{[...BEST].map((c, i) => <tspan key={i}>{c}</tspan>)}</textPath></text>
                  </svg>
                  <div className="zm-bubbles" aria-hidden>{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%`, width: i % 3 ? 15 : 25, height: i % 3 ? 15 : 25 }} />)}</div>
                </div></div>
              </div>
            </section>
          </div>
        </section>

        <section className="zm-duo" data-head="light">
          <div className="zm-par">
            {DUO.map((d) => <img key={d.id} src={U(d.id, 1200, 1400)} alt={d.alt} loading="lazy" />)}
          </div>
        </section>

        <section className="zm-flav" data-head="dark">
          <div className="zm-flav-in">
            <h2 className="zm-flav-title">{FLAV_TITLE}</h2>
            <div className="zm-stars" aria-hidden>{[[18, 30], [36, 70], [52, 22], [63, 64], [82, 40], [44, 90]].map(([x, y], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%` }}><Star /></span>)}</div>
          </div>
          <p className="zm-small">{FLAV_SUB}</p>
        </section>

        <section className="zm-products" id="products" data-head="dark">
          <div className="zm-prod-top">
            <a href="#products" className="zm-btn zm-btn-dark"><span className="zm-el">See all drinks</span></a>
            <h3>Pick a can</h3>
            <div className="zm-prod-nav zm-mob">
              <button className="zm-arrow" aria-label="Previous" onClick={() => api.current.slide?.(-1)}><span className="zm-el zm-flip">{ARROW}</span></button>
              <button className="zm-arrow" aria-label="Next" onClick={() => api.current.slide?.(1)}><span className="zm-el">{ARROW}</span></button>
            </div>
          </div>
          <div className="zm-slider" data-head="light">
            <div className="zm-track">
              {[...PRODUCTS, ...PRODUCTS, ...PRODUCTS].map((p, i) => (
                <a key={i} href="#products" className="zm-prod" style={{ background: p.bg }} aria-hidden={i < PRODUCTS.length || i >= PRODUCTS.length * 2} tabIndex={i < PRODUCTS.length || i >= PRODUCTS.length * 2 ? -1 : 0}>
                  <span className="zm-prod-name">{p.name}</span>
                  <span className="zm-prod-img">{p.i >= 0 ? <img src={p.img} alt={`${p.name} can`} loading="lazy" /> : <span className="zm-mix">{FLAVORS.map((fl) => <img key={fl.key} src={`/zumi/can-${fl.key}.png`} alt="" loading="lazy" />)}</span>}</span>
                  <span className="zm-prod-price">{p.price}</span>
                  <span className="zm-prod-go">Discover</span>
                </a>
              ))}
            </div>
            <div className="zm-prod-nav zm-desk">
              <button className="zm-arrow" aria-label="Previous" onClick={() => api.current.slide?.(-1)}><span className="zm-el zm-flip">{ARROW}</span></button>
              <button className="zm-arrow" aria-label="Next" onClick={() => api.current.slide?.(1)}><span className="zm-el">{ARROW}</span></button>
            </div>
            <span className="zm-sr" aria-live="polite">{PRODUCTS[slide].name}</span>
          </div>
        </section>

        <section className="zm-subscribe" id="subscribe" data-head="dark">
          {([
            ["zm-sub-d", "0 0 1216 726", ["M60 430 C 220 230, 430 110, 760 120", "M620 330 C 800 250, 990 170, 1190 230", "M330 520 C 620 540, 900 590, 1190 690"]],
            ["zm-sub-m", "0 0 390 330", ["M24 160 C 90 80, 170 50, 280 50", "M150 150 C 230 110, 300 90, 385 100", "M20 250 C 140 230, 260 250, 385 300"]],
          ] as const).map(([id, vb, paths]) => (
            <svg key={id} className={`zm-sub-svg ${id}`} viewBox={vb} aria-label={SUB.lines.join(" ")}>
              <defs>{paths.map((d, k) => <path key={k} id={`${id}${k}`} d={d} />)}</defs>
              {SUB.lines.map((l, k) => (
                <text key={k}><textPath href={`#${id}${k}`}>{[...l].map((c, i) => <tspan key={i}>{c}</tspan>)}</textPath></text>
              ))}
            </svg>
          ))}
          <FlowerBadge text={SUB.badge} />
          <p className="zm-sub-copy">{SUB.copy}</p>
          <div className="zm-sub-cta"><a href="#subscribe" className="zm-press" style={{ "--p": "#f15b40", "--e": "#2b3d73" } as React.CSSProperties}><span>{SUB.cta}</span></a></div>
          <div className="zm-rocket-wrap"><Rocket /></div>
          <small className="zm-sub-note">{SUB.note}</small>
        </section>

        <section className="zm-insta" data-head="dark">
          <div className="zm-insta-in">
            <svg className="zm-bulge zm-bulge-top" viewBox="0 0 1517 93" preserveAspectRatio="none" aria-hidden><path d="M0 93 C 300 10, 1200 -20, 1517 93 Z" fill="#ffd372" /></svg>
            {INSTA.photos.map((p, i) => <img key={p.id} className={`zm-ip zm-ip${i}`} src={U(p.id, 700, 700)} alt={p.alt} loading="lazy" />)}
            <div className="zm-insta-txt">
              <p className="zm-handle">{INSTA.handle}</p>
              <h2>{INSTA.title[0]}<br />{INSTA.title[1]}</h2>
              <a href="#top" className="zm-press zm-press-round" aria-label="Instagram (sample)" style={{ "--p": "#f15b40", "--e": "#2b3d73" } as React.CSSProperties}><span><Icon n="ig" /></span></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="zm-foot" data-head="dark">
        <svg className="zm-bulge zm-bulge-foot" viewBox="0 0 1517 93" preserveAspectRatio="none" aria-hidden><path d="M0 93 C 300 10, 1200 -20, 1517 93 Z" fill="#fef7e6" /></svg>
        <div className="zm-socials zm-foot-soc">{(["fb", "tt", "ig"] as const).map((n) => <a key={n} href="#top" className="zm-press zm-press-round" aria-label={n} style={{ "--p": "#ffd372", "--e": "#2b3d73" } as React.CSSProperties}><span><Icon n={n} /></span></a>)}</div>
        <div className="zm-stage">
          <div className="zm-clouds" aria-hidden>{Array.from({ length: 6 }, (_, i) => <span key={i} style={{ left: `${i * 16.6 + (i % 2) * 4}%`, top: `${(i % 3) * 14 + 4}%` }}><LineCloud /></span>)}</div>
          <p className="zm-foot-word" aria-live="polite" />
          <svg className="zm-land" viewBox="0 0 3660 120" preserveAspectRatio="none" aria-hidden>
            <path d="M0 80 C 200 40, 380 40, 560 70 S 900 110, 1100 60 S 1500 20, 1830 80 C 2030 40, 2210 40, 2390 70 S 2730 110, 2930 60 S 3330 20, 3660 80" fill="none" stroke="#0e0e0e" strokeWidth="2" />
          </svg>
          <svg className="zm-land zm-land-back" viewBox="0 0 3660 120" preserveAspectRatio="none" aria-hidden>
            <path d="M0 60 C 300 10, 600 110, 915 60 S 1500 10, 1830 60 C 2130 10, 2430 110, 2745 60 S 3330 10, 3660 60" fill="none" stroke="#0e0e0e" strokeWidth="1.5" />
          </svg>
          <div className="zm-walker-wrap"><Walker /></div>
          <button className="zm-press zm-play" style={{ "--p": "#ffd372", "--e": "#2b3d73" } as React.CSSProperties} onClick={(e) => { e.stopPropagation(); }}><span><b className="zm-desk-i">{FOOTER.play}</b><b className="zm-mob-i">{FOOTER.playTouch}</b></span></button>
          <div className="zm-protos" hidden>
            <span className="zm-item zm-item-good" data-proto="good"><GoodItem /></span>
            <span className="zm-item zm-item-bad" data-proto="bad"><BadItem /></span>
          </div>
        </div>
        <div className="zm-foot-bot">
          <p>{FOOTER.copy}</p>
          <ul>{FOOTER.links.map((l) => <li key={l}><a href="#top">{l}</a></li>)}<li><a href="#top">{FOOTER.credits}</a></li></ul>
        </div>
        <p className="zm-footnote">{FOOTNOTE}</p>
      </footer>
    </div>
  );
}
