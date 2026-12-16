"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { foldScene, foldVertices, sceneSnap, type SnapZone } from "@/lib/patterns/fold-wipe";
import { rosterPlace } from "@/lib/patterns/roster-place";
import { chevronGrid } from "@/lib/patterns/chevron-grid";
import { bandStack } from "@/lib/patterns/band-stack";
import { about, bands, clients, clock, footer, hero, nav, social, stories, team } from "./content";
import { Arrow, Burger, Eye, NetMark, SmallArrow, Stamp, Wordmark } from "./icons";

gsap.registerPlugin(ScrollTrigger);

const Clock = () => (
  <div className="ml-clock" aria-hidden="true">
    <div className="ml-clock__time"><span className="ml-clock__hour">--:--</span><span>{clock.zone}</span></div>
    <div className="ml-clock__place"><span>{clock.place[0]}</span><span>{clock.place[1]}</span></div>
  </div>
);

const RectBt = ({ label, onClick, className }: { label: string; onClick?: () => void; className?: string }) => (
  <button type="button" className={`ml-bt ${className ?? ""}`} onClick={onClick}>
    <span className="ml-bt__in">
      <span className="ml-bt__label">{label}</span>
      <SmallArrow className="ml-bt__ic" />
    </span>
  </button>
);

/** Wrap each rendered line of a block in .ml-ln > span so lines can be moved one by one. */
function splitLines(el: HTMLElement) {
  if (el.dataset.split) return Array.from(el.querySelectorAll<HTMLElement>(":scope > .ml-ln > span"));
  const words = (el.textContent ?? "").trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="ml-w">${w}</span>`).join(" ");
  const lines: string[][] = [];
  let top = -1;
  el.querySelectorAll<HTMLElement>(".ml-w").forEach((w) => {
    if (Math.abs(w.offsetTop - top) > 2) { lines.push([]); top = w.offsetTop; }
    lines[lines.length - 1].push(w.textContent ?? "");
  });
  el.innerHTML = lines.map((l) => `<span class="ml-ln"><span>${l.join(" ")}</span></span>`).join("");
  el.dataset.split = "1";
  return Array.from(el.querySelectorAll<HTMLElement>(":scope > .ml-ln > span"));
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const [playing, setPlaying] = useState(false);
  const api = useRef<{ openMenu?: (o: boolean) => void; play?: () => void; lenis?: Lenis | null }>({});

  // menu open / close (folding boxes)
  useEffect(() => { api.current.openMenu?.(menu); }, [menu]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setForm(null); setMenu(false); } };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  useEffect(() => {
    const l = api.current.lenis;
    if (form !== null) l?.stop(); else if (!menu) l?.start();
    if (form === null) setSent(false);
  }, [form, menu]);

  useEffect(() => {
    const R = root.current!;
    const q = <T extends HTMLElement = HTMLElement>(s: string) => R.querySelector<T>(s)!;
    const qa = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(R.querySelectorAll<T>(s));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = matchMedia("(min-width: 1025px)").matches;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let alive = true;

    // clocks (Mountain Time)
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Denver" });
    const tickClock = () => qa(".ml-clock__hour").forEach((e) => (e.textContent = fmt.format(new Date())));
    tickClock();
    const ci = setInterval(tickClock, 15000);
    kills.push(() => clearInterval(ci));

    // hero stills stand in for the muted sizzle loop
    const stills = qa(".ml-hero__still");
    let si = 0;
    const stepStill = () => {
      stills.forEach((s, i) => s.classList.toggle("is-on", i === si));
      si = (si + 1) % stills.length;
    };
    stepStill();
    let sTimer = window.setInterval(stepStill, 5200);
    api.current.play = () => {
      clearInterval(sTimer);
      sTimer = window.setInterval(stepStill, R.classList.contains("is-playing") ? 5200 : 2400);
    };
    kills.push(() => clearInterval(sTimer));

    // chevron line grids (menu box, hero orange panel, footer)
    qa<HTMLCanvasElement>("canvas[data-grid]").forEach((c) => kills.push(chevronGrid(c, { color: c.dataset.grid })));

    // colour bands
    kills.push(bandStack(q(".ml-contact__stack"), { item: ".ml-band", content: ".ml-band__more" }));

    // Lenis
    let lenis: Lenis | null = null;
    let raf = 0;
    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1 });
      lenis.on("scroll", ScrollTrigger.update);
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }
    api.current.lenis = lenis;
    (R as HTMLDivElement & { lenis?: Lenis | null }).lenis = lenis;
    kills.push(() => { cancelAnimationFrame(raf); lenis?.destroy(); api.current.lenis = null; });

    // ---------- menu ----------
    const menuEl = q(".ml-menu");
    const boxes = qa(".ml-menu__box-in");
    const boxTl = gsap.timeline({ paused: true });
    foldVertices(boxTl, boxes[0], [
      { v: "--x1", from: "0%", to: "100%", duration: 2, ease: "quart.inOut" },
      { v: "--x2", from: "0%", to: "100%", duration: 1.8, delay: 0.2, ease: "quart.inOut" },
      { v: "--x3", from: "0%", to: "100%", duration: 1.6, delay: 0.4, ease: "quad.inOut" },
      { v: "--x4", from: "0%", to: "100%", duration: 1.4, delay: 0.6, ease: "quad.inOut" },
    ]);
    foldVertices(boxTl, boxes[1], [
      { v: "--x1", from: "0%", to: "100%", duration: 2, ease: "quart.inOut" },
      { v: "--x2", from: "0%", to: "100%", duration: 1.8, delay: 0.2, ease: "quart.inOut" },
      { v: "--x3", from: "0%", to: "100%", duration: 1.6, delay: 0.4, ease: "quad.inOut" },
      { v: "--x4", from: "0%", to: "100%", duration: 1.4, delay: 0.6, ease: "quad.inOut" },
    ]);
    const openTl = gsap.timeline({
      paused: true,
      onStart: () => { menuEl.classList.add("is-open"); lenis?.stop(); },
      onReverseComplete: () => { menuEl.classList.remove("is-open"); lenis?.start(); },
    })
      .fromTo(".ml-menu__bg", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "quad.inOut" }, 0)
      .fromTo(boxTl, { progress: 0 }, { progress: 1, duration: 1, ease: "none" }, 0)
      .fromTo(qa(".ml-menu__main .ml-menu__lk-in"), { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: "quart.out", delay: 0.65, stagger: 0.075 }, 0)
      .fromTo(qa(".ml-menu__social .ml-menu__lk-in"), { yPercent: 100 }, { yPercent: 0, duration: 0.6, ease: "quart.out", delay: 0.8, stagger: -0.075 }, 0)
      .fromTo(".ml-menu__img img", { scale: 1.1 }, { scale: 1, duration: 1, ease: "quad.inOut" }, 0);
    let menuOpen = false;
    api.current.openMenu = (o) => {
      if (o === menuOpen) return;
      menuOpen = o;
      if (o) openTl.timeScale(reduce ? 20 : 1.25).play(); else openTl.timeScale(reduce ? 20 : 1).reverse();
    };
    kills.push(() => { openTl.kill(); boxTl.kill(); });

    // togglebar "scroll" readout
    const bar = q(".ml-bar");
    gsap.fromTo(bar, { "--show-p": 1 }, { "--show-p": 0, duration: 0.75, ease: "quart.out", delay: 0.5 });

    // ---------- custom cursor (play / drag / close) ----------
    const cur = q(".ml-cursor");
    if (fine) {
      const qx = gsap.quickTo(cur, "x", { duration: 0.5, ease: "power3" });
      const qy = gsap.quickTo(cur, "y", { duration: 0.5, ease: "power3" });
      const mv = (e: MouseEvent) => {
        const t = (e.target as Element)?.closest?.("[data-cursor]") as HTMLElement | null;
        cur.dataset.state = t ? t.dataset.cursor! : "";
        qx(e.clientX); qy(e.clientY);
      };
      addEventListener("mousemove", mv, { passive: true });
      kills.push(() => removeEventListener("mousemove", mv));
    }

    // ---------- press rail drag ----------
    const rail = q(".ml-stories__rail");
    const track = q(".ml-stories__track");
    {
      let x = 0, sx = 0, ox = 0, down = false;
      const max = () => Math.min(0, rail.clientWidth - track.scrollWidth);
      const set = (v: number) => { x = Math.max(max(), Math.min(0, v)); gsap.to(track, { x, duration: 0.6, ease: "power3.out", overwrite: true }); };
      const pd = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; sx = e.clientX; ox = x; rail.setPointerCapture(e.pointerId); rail.classList.add("is-drag"); };
      const pm = (e: PointerEvent) => { if (down) set(ox + (e.clientX - sx) * 1.2); };
      const pu = () => { down = false; rail.classList.remove("is-drag"); };
      rail.addEventListener("pointerdown", pd); rail.addEventListener("pointermove", pm);
      rail.addEventListener("pointerup", pu); rail.addEventListener("pointercancel", pu);
      kills.push(() => { rail.removeEventListener("pointerdown", pd); rail.removeEventListener("pointermove", pm); rail.removeEventListener("pointerup", pu); rail.removeEventListener("pointercancel", pu); });
    }

    // ---------- intro ----------
    const heroSec = q(".ml-hero");
    const titles = qa(".ml-hero__title");
    const chars = qa(".ml-hero__title .ml-ch");
    const heroArrows = qa(".ml-hero__arrow .ml-hero__arrow-in");
    const heroTexts = qa(".ml-hero__texts .ml-split").flatMap((e) => splitLines(e));
    if (reduce) {
      gsap.set(".ml-hero__c--red", { "--start-p": 0 });
      gsap.set(".ml-hero__c--orange", { "--start-p": 1 });
      R.classList.add("is-static");
    } else {
      gsap.timeline({ delay: 0.15 })
        .fromTo(".ml-hero__c--red", { "--start-p": 1 }, { "--start-p": 0, duration: 1.5, ease: "quart.inOut" }, 0)
        .fromTo(".ml-hero__c--orange", { "--start-p": 0 }, { "--start-p": 1, duration: 1.5, ease: "quart.inOut" }, 0)
        .fromTo(chars, { yPercent: 100 }, { yPercent: 0, duration: 0.85, delay: 1.05, ease: "quart.out" }, 0)
        .fromTo(heroArrows, { xPercent: -100 }, { xPercent: 0, duration: 0.75, delay: 1.15, ease: "quart.out" }, 0)
        .fromTo(heroTexts, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.65, delay: 1.2, ease: "quart.out", stagger: 0.035 }, 0)
        .fromTo(".ml-hero .ml-clock", { "--cx": "40vw", opacity: 0 }, { "--cx": "0vw", opacity: 1, duration: 0.75, delay: 0.85, ease: "quart.out" }, 0)
        .fromTo(".ml-play", { scale: 0 }, { scale: 1, duration: 0.5, delay: 0.9, ease: "quart.out" }, 0);
    }

    if (reduce) {
      return () => { alive = false; kills.forEach((k) => k()); };
    }

    // ---------- hero (pinned on every width) ----------
    const heroWrap = q(".ml-hero__wrap");
    const hs = foldScene(heroSec, { spacing: 2.25, pin: 2.25 });
    hs.enter
      .fromTo(heroSec, { "--red-mask-progress": 1 }, { "--red-mask-progress": 0, duration: 2, ease: "quad.out" }, 0)
      .fromTo(heroSec, { "--orange-mask-progress": 0, "--p": 1 }, { "--orange-mask-progress": 1, "--p": 0, duration: 2, ease: "quad.out" }, 0)
      .fromTo(titles, { "--y": 0, "--r": "0deg" }, { "--y": () => -(titles[0].offsetTop + titles[0].offsetHeight) * (desktop ? 1.1 : 1.25), "--r": "-2deg", duration: 1.75, ease: "quad.inOut" }, 0)
      .fromTo(qa(".ml-hero__arrow"), { "--x": 0 }, { "--x": () => (desktop ? innerWidth : 1.5 * innerWidth) - (qa(".ml-hero__arrow")[0].getBoundingClientRect().left), duration: 1.75, ease: "quad.inOut" }, 0)
      .fromTo(".ml-hero__texts", { "--xy": "0%" }, { "--xy": desktop ? "-50%" : "50%", duration: 2, ease: "quad.inOut" }, 0);
    hs.exit.fromTo(".ml-hero__bg", { xPercent: 0 }, { xPercent: desktop ? -10 : 0, duration: 2, delay: 0.1, ease: "quad.in" }, 0);
    kills.push(hs.kill);
    // pointer parallax on the panel edges
    if (desktop && fine) {
      let px = 0, py = 0, tx = 0, ty = 0, pr = 0;
      const mv = (e: MouseEvent) => { tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1; };
      const loop = () => {
        px += (tx - px) * 0.05; py += (ty - py) * 0.05;
        heroSec.style.setProperty("--parallax-x", px.toFixed(4));
        heroSec.style.setProperty("--parallax-y", py.toFixed(4));
        pr = requestAnimationFrame(loop);
      };
      heroWrap.addEventListener("mousemove", mv);
      pr = requestAnimationFrame(loop);
      const play = q(".ml-play");
      const px2 = gsap.quickTo(play, "x", { duration: 0.6, ease: "power3" });
      const py2 = gsap.quickTo(play, "y", { duration: 0.6, ease: "power3" });
      const mv2 = (e: MouseEvent) => { px2(e.clientX - innerWidth / 2); py2(e.clientY - innerHeight / 2); };
      heroWrap.addEventListener("mousemove", mv2);
      kills.push(() => heroWrap.removeEventListener("mousemove", mv2));
      kills.push(() => { cancelAnimationFrame(pr); heroWrap.removeEventListener("mousemove", mv); });
    }
    api.current.play = (() => {
      const base = api.current.play!;
      return () => {
        base();
        const st = hs.enter.scrollTrigger;
        if (st && lenis && lenis.scroll < st.end - 4) lenis.scrollTo(st.end, { duration: 1, lock: true, force: true });
      };
    })();

    const zones: SnapZone[] = [{ tl: hs.enter, threshold: 0.2, forwardOnly: true }];

    if (desktop) {
      // ---------- clients ----------
      const cl = q(".ml-clients");
      const cs = foldScene(cl, { spacing: 4.5, pin: 2 });
      const clTitle = q(".ml-clients__tw");
      const clTexts = q(".ml-clients__texts");
      const clLines = qa(".ml-clients__texts .ml-split").flatMap((e) => splitLines(e));
      const railEl = q(".ml-clients__logos");
      const rowEl = q(".ml-clients__row");
      foldVertices(cs.enter, cl, [
        { v: "--x1", from: "100%", to: "0%", duration: 1, ease: "quad.inOut" },
        { v: "--x2", from: "100%", to: "0%", duration: 1.2, ease: "quart.inOut" },
      ]);
      cs.enter
        .fromTo(qa(".ml-clients__title .ml-ln > span"), { x: () => innerWidth - clTitle.getBoundingClientRect().left }, { x: 0, duration: 1.15, ease: "quad.inOut", stagger: 0.05 }, 0)
        .fromTo(rowEl, { x: () => railEl.clientWidth + cl.clientWidth - (railEl.offsetLeft + railEl.clientWidth) }, { x: () => -(rowEl.scrollWidth) + railEl.clientWidth, duration: 2, delay: 0.5, ease: "quad.out" }, 0)
        .fromTo(".ml-clients__bt", { "--x": () => innerWidth - clTexts.getBoundingClientRect().left + 0.25 * railEl.clientWidth }, { "--x": 0, duration: 1.25, delay: 1.25, ease: "quad.inOut" }, 0)
        .fromTo(clLines, { x: () => innerWidth - clTitle.getBoundingClientRect().right }, { x: 0, duration: 1, delay: 1.25, ease: "quad.inOut", stagger: 0.01 }, 0);
      cs.exit.fromTo(".ml-clients__content", { scale: 1, yPercent: 0 }, { scale: 0.85, yPercent: -40, duration: 2, ease: "quad.in" }, 0);
      kills.push(cs.kill);

      // ---------- about ----------
      const ab = q(".ml-about");
      const as = foldScene(ab, { spacing: 4.1, pin: 2 });
      const abContent = q(".ml-about__content");
      const abTitle = q(".ml-about__title");
      const abSub = q(".ml-about__sub");
      const abText = q(".ml-about__text");
      const tl1 = qa(".ml-about__title .ml-ln > span"), tl2 = splitLines(abSub), tl3 = splitLines(abText);
      const layers = qa(".ml-about__bg img");
      as.enter.fromTo(ab, { backgroundColor: "rgba(2,2,2,0)" }, { backgroundColor: "rgba(2,2,2,.75)", duration: 2, ease: "quart.inOut" }, 0);
      foldVertices(as.enter, ab, [
        { v: "--y1", from: "100%", to: "0%", duration: 1.1, delay: 0.9, ease: "quart.inOut" },
        { v: "--x2", from: "27.7%", to: "10%", duration: 2, ease: "quad.inOut" },
        { v: "--y2", from: "100%", to: "0%", duration: 1.35, delay: 0.65, ease: "quart.inOut" },
        { v: "--x3", from: "92.7%", to: "75%", duration: 2, ease: "quart.inOut" },
        { v: "--y3", from: "100%", to: "0%", duration: 2, ease: "quad.inOut" },
        { v: "--y4", from: "100%", to: "0%", duration: 1.75, delay: 0.25, ease: "quad.inOut" },
      ]);
      as.enter
        .fromTo(".ml-about__bg", { yPercent: 0 }, { yPercent: -6.5, duration: 2, delay: 1.65, ease: "quad.inOut" }, 0)
        .fromTo(qa(".ml-about__left, .ml-about__wrap"), { "--p": 0 }, { "--p": 1, duration: 1.75, delay: 1.75, ease: "quad.inOut" }, 0)
        .fromTo(abTitle, { "--r": "-3deg" }, { "--r": "0deg", duration: 1.15, delay: 2.35, ease: "quad.out" }, 0)
        .fromTo(abSub, { "--r": "3deg" }, { "--r": "0deg", duration: 1.15, delay: 2.35, ease: "quad.out" }, 0)
        .fromTo(".ml-about__bt", { "--y": () => innerHeight - (q(".ml-about__bt").getBoundingClientRect().top - abContent.getBoundingClientRect().top) }, { "--y": 0, duration: 0.9, delay: 2.75, ease: "quad.out" }, 0)
        .fromTo(".ml-about__stamp", { "--y": () => innerHeight - (q(".ml-about__stamp").getBoundingClientRect().top - abContent.getBoundingClientRect().top) }, { "--y": 0, duration: 1.15, delay: 2.05, ease: "quad.out" }, 0)
        .fromTo(tl1, { "--x": () => abTitle.getBoundingClientRect().right - abContent.getBoundingClientRect().left }, { "--x": 0, duration: 1.15, delay: 2.35, ease: "quad.out", stagger: -0.1 }, 0)
        .fromTo(tl2, { "--y": () => -(abSub.offsetTop + abSub.offsetHeight) * 1.6 }, { "--y": 0, duration: 1.15, delay: 2.25, ease: "quad.out", stagger: -0.025 }, 0)
        .fromTo(tl3, { "--y": () => innerHeight * 0.7 }, { "--y": 0, duration: 1.15, delay: 2.15, ease: "quad.out", stagger: 0.025 }, 0);
      layers.forEach((e, i) => {
        as.enter.fromTo(e, { yPercent: 10 + Math.pow(2.5, layers.length - i) }, { yPercent: 0, duration: 2.7, ease: "quart.inOut" }, 0);
        as.exit.fromTo(e, { yPercent: 0 }, { yPercent: 7 + Math.pow(2, layers.length - i), duration: 2.5, ease: "quart.inOut" }, 0);
      });
      as.exit.fromTo(".ml-about__box", { yPercent: 0 }, { yPercent: 30, duration: 2, delay: 0.5, ease: "quad.inOut" }, 0);
      kills.push(as.kill);

      // ---------- team ----------
      const tm = q(".ml-team");
      const vh = () => innerHeight;
      const ts = foldScene(tm, {
        spacing: 2.625, pin: 1.75,
        exitStart: () => `bottom-=${vh() * 1.75} bottom`, exitEnd: () => "bottom bottom",
      });
      ts.enter.fromTo(tm, { backgroundColor: "rgba(2,2,2,0)" }, { backgroundColor: "rgba(2,2,2,.75)", duration: 2, ease: "quart.inOut" }, 0);
      foldVertices(ts.enter, tm, [
        { v: "--t1", from: 1, to: 0, duration: 1.5, ease: "quad.inOut" },
        { v: "--t2", from: 1, to: 0, duration: 1.75, delay: 0.15, ease: "quart.inOut" },
        { v: "--t3", from: 1, to: 0, duration: 2, delay: 0.3, ease: "quad.inOut" },
        { v: "--b3", from: 0, to: 1, duration: 1.5, ease: "quad.inOut" },
        { v: "--b2", from: 0, to: 1, duration: 1.75, delay: 0.15, ease: "quart.inOut" },
        { v: "--b1", from: 0, to: 1, duration: 2, delay: 0.3, ease: "quad.inOut" },
      ]);
      ts.enter
        .fromTo(qa(".ml-team__title .ml-ln > span"), { yPercent: 60, rotate: -4 }, { yPercent: 0, rotate: 0, duration: 1.4, delay: 0.3, ease: "quad.out", stagger: 0.06 }, 0)
        .fromTo(".ml-team__list", { y: () => vh() * 0.9 }, { y: 0, duration: 1.2, delay: 1.2, ease: "quad.out" }, 0)
        .fromTo(".ml-team__btw", { "--y": () => vh() * 0.4 }, { "--y": 0, duration: 1, delay: 1.4, ease: "quad.out" }, 0);
      kills.push(ts.kill);
      const rows = qa(".ml-team__row");
      const place = q(".ml-team__place");
      // the list holds still beside the place; the scroll picks the row, rosterPlace wipes its portrait in
      const roster = rosterPlace({
        rows, place, host: q(".ml-team__images"),
        portrait: (i) => rows[i].querySelector<HTMLElement>(".ml-team__img")!,
        onChange: (i) => tm.classList.toggle("has-active", i !== null),
      });
      const listSt = ScrollTrigger.create({
        trigger: tm, start: () => `top+=${vh() * 2.05} top`, end: () => `top+=${vh() * 2.95} top`,
        onUpdate: (s) => roster.set(Math.min(rows.length - 1, Math.floor(s.progress * rows.length))),
        onLeave: () => roster.set(null), onLeaveBack: () => roster.set(null),
      });
      kills.push(() => { listSt.kill(); roster.kill(); });
      ts.exit.fromTo(".ml-team__content", { yPercent: 0 }, { yPercent: -12, duration: 2, ease: "quad.in" }, 0);

      // ---------- stories ----------
      const sr = q(".ml-stories");
      const ss = foldScene(sr, { spacing: 2.87, pin: 2.25 });
      const srWrap = q(".ml-stories__wrap");
      const srLeft = q(".ml-stories__left");
      const srArt = q(".ml-stories__art");
      const srTw = q(".ml-stories__tw");
      ss.enter.fromTo(sr, { backgroundColor: "rgba(2,2,2,0)" }, { backgroundColor: "rgba(2,2,2,.75)", duration: 2, ease: "quart.inOut" }, 0);
      foldVertices(ss.enter, sr, [
        { v: "--y1", from: "100%", to: "0%", duration: 2, ease: "quad.inOut" },
        { v: "--y2", from: "100%", to: "0%", duration: 2, ease: "quart.inOut" },
        { v: "--y3", from: "100%", to: "0%", duration: 1.6, delay: 0.4, ease: "quart.inOut" },
        { v: "--y4", from: "100%", to: "0%", duration: 1.4, delay: 0.6, ease: "quart.inOut" },
        { v: "--y5", from: "100%", to: "0%", duration: 1.1, delay: 0.9, ease: "quad.inOut" },
      ]);
      ss.enter
        .fromTo(srLeft, { "--p": 0 }, { "--p": 1, duration: 1.75, delay: 0.2, ease: "quart.inOut" }, 0)
        .fromTo(".ml-stories__top", { "--p": 0 }, { "--p": 1, duration: 1.7, delay: 0.65, ease: "quad.inOut" }, 0)
        .fromTo(srArt, { y: () => srWrap.clientHeight - srLeft.offsetTop }, { y: 0, duration: 1.5, delay: 0.65, ease: "quad.out" }, 0)
        .fromTo(".ml-stories__bt", { "--y": () => srWrap.clientHeight * 0.5 }, { "--y": 0, duration: 1, delay: 1.15, ease: "quad.out" }, 0)
        .fromTo(qa(".ml-stories__title > span, .ml-stories__eye"), { y: () => -0.65 * srTw.offsetHeight, rotate: -5 }, { y: 0, rotate: 0, duration: 1.25, delay: 0.6, ease: "quad.out", stagger: -0.15 }, 0);
      qa(".ml-card").forEach((c, i) => ss.enter.fromTo(c, { xPercent: 150 }, { xPercent: 0, duration: 1.5, delay: 0.65 + Math.min(i / 5, 0.4), ease: "quad.out" }, 0));
      ss.exit.fromTo(".ml-stories__content", { yPercent: 0, scale: 1 }, { yPercent: -40, scale: 0.85, duration: 2, ease: "quad.in" }, 0);
      kills.push(ss.kill);

      // ---------- contact ----------
      const ct = q(".ml-contact");
      const cts = foldScene(ct, { spacing: 2.25, pin: 1.75 });
      cts.enter.fromTo(ct, { backgroundColor: "rgba(2,2,2,0)" }, { backgroundColor: "rgba(2,2,2,.75)", duration: 2, ease: "quart.inOut" }, 0);
      foldVertices(cts.enter, ct, [
        { v: "--y1", from: "100%", to: "0%", duration: 1.6, ease: "quad.inOut" },
        { v: "--y2", from: "100%", to: "0%", duration: 2, delay: 0.1, ease: "quart.inOut" },
      ]);
      qa(".ml-band").forEach((b, i) => cts.enter.fromTo(b, { yPercent: 60 + i * 40 }, { yPercent: 0, duration: 1.4, delay: 0.3 + i * 0.12, ease: "quad.out" }, 0));
      cts.exit.fromTo(".ml-contact__stack", { yPercent: 0, scale: 1 }, { yPercent: -30, scale: 0.9, duration: 2, ease: "quad.in" }, 0);
      kills.push(cts.kill);

      // ---------- footer ----------
      const ft = q(".ml-footer");
      const fts = foldScene(ft, { spacing: 2.25, pin: 0.6, enterEnd: () => `top+=${innerHeight * 2.1} bottom` });
      const fwrap = q(".ml-footer__wrap");
      const ftop = q(".ml-footer__top");
      fts.enter.fromTo(ft, { backgroundColor: "rgba(2,2,2,0)" }, { backgroundColor: "rgba(2,2,2,.85)", duration: 2, ease: "quart.inOut" }, 0);
      foldVertices(fts.enter, ft, ["--y1", "--y2", "--y3", "--y4"].map((v, i) => ({ v, from: "100%", to: "0%", duration: 2 - i * 0.15, delay: i * 0.15, ease: "quad.inOut" })));
      fts.enter
        .fromTo(".ml-footer__logo", { y: () => fwrap.clientHeight - ftop.offsetTop }, { y: 0, duration: 1.5, delay: 0.5, ease: "quad.inOut" }, 0)
        .fromTo(".ml-footer__cols", { y: () => 1.1 * fwrap.clientHeight }, { y: 0, duration: 1.5, delay: 0.5, ease: "quad.inOut" }, 0)
        .fromTo(".ml-footer__mail", { y: () => 0.5 * fwrap.clientHeight }, { y: 0, duration: 1.5, delay: 0.5, ease: "quad.inOut" }, 0)
        .fromTo(".ml-footer__copy", { y: () => fwrap.clientHeight * 0.4 }, { y: 0, duration: 1.5, delay: 0.5, ease: "quad.inOut" }, 0);
      kills.push(fts.kill);
    }

    // snap: only the hero finishes its split when the wheel stops (the other scenes scrub freely, as measured on the reference)
    if (desktop) kills.push(sceneSnap(lenis as unknown as Parameters<typeof sceneSnap>[0], zones, { enabled: () => !R.querySelector(".ml-menu.is-open") }));

    // header show/hide on phones is static; refresh after fonts and images settle
    const refresh = () => alive && ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);
    kills.push(() => removeEventListener("load", refresh));

    return () => {
      alive = false;
      kills.forEach((k) => k());
      ScrollTrigger.getAll().forEach((s) => s.kill());
    };
  }, []);

  const playToggle = () => {
    const R = root.current!;
    R.classList.toggle("is-playing");
    setPlaying(R.classList.contains("is-playing"));
    api.current.play?.();
  };

  const heroTitle = (k: string) => (
    <h1 className="ml-hero__title" aria-hidden={k !== "white"}>
      {hero.title.map((l, i) => (
        <span className="ml-ln" key={i}>
          {Array.from(l).map((c, j) => <span className="ml-ch" key={j}>{c === " " ? "\u00a0" : c}</span>)}
        </span>
      ))}
    </h1>
  );

  return (
    <div className="mesaline" ref={root}>
      {/* togglebar */}
      <header className="ml-bar">
        <a href="#top" className="ml-bar__logo" aria-label="Mesaline home" onClick={(e) => { e.preventDefault(); api.current.lenis?.scrollTo(0); }}>
          <Wordmark />
        </a>
        <button className="ml-bar__toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
          <Burger open={menu} />
        </button>
        <span className="ml-bar__tip">scroll for more</span>
      </header>

      {/* menu */}
      <div className="ml-menu" aria-hidden={!menu}>
        <div className="ml-menu__bg" onClick={() => setMenu(false)} />
        <div className="ml-menu__boxes">
          <div className="ml-menu__box">
            <div className="ml-menu__box-in">
              <canvas data-grid="rgba(206,31,26,.7)" />
              <nav className="ml-menu__main">
                {nav.map((n) => (
                  <a key={n} href="#top" className="ml-menu__lk" onClick={(e) => { e.preventDefault(); setMenu(false); }} tabIndex={menu ? 0 : -1}>
                    <span className="ml-menu__lk-in"><Arrow className="ml-menu__ic" /><span>{n}</span></span>
                  </a>
                ))}
              </nav>
              <nav className="ml-menu__social">
                {social.map((n) => (
                  <a key={n} href="#top" className="ml-menu__lk" onClick={(e) => e.preventDefault()} tabIndex={menu ? 0 : -1}>
                    <span className="ml-menu__lk-in">{n}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>
          <figure className="ml-menu__box ml-menu__img">
            <div className="ml-menu__box-in">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mesaline/menu.jpg" alt="" />
            </div>
          </figure>
        </div>
      </div>

      <div className="ml-cursor" aria-hidden="true">
        <span className="ml-cursor__drag">drag</span>
        <span className="ml-cursor__close">close</span>
      </div>

      <main id="top">
        {/* HERO */}
        <section className="ml-hero ml-scene">
          <div className="ml-hero__wrap ml-sticky">
            <div className="ml-hero__bg">
              {hero.stills.map((s) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={s} className="ml-hero__still" src={s} alt="" />
              ))}
              <button className="ml-hero__player" data-cursor="play" aria-label={playing ? "Pause the reel" : "Play the reel"} onClick={playToggle}>
                <span className="ml-play"><span className="ml-play__t">{playing ? "pause" : "play"}</span></span>
              </button>
            </div>
            <div className="ml-hero__box">
              <div className="ml-hero__c ml-hero__c--white">
                <div className="ml-hero__tw">{heroTitle("white")}<span className="ml-hero__arrow"><span className="ml-hero__arrow-in"><Arrow /></span></span></div>
                <Clock />
              </div>
              <div className="ml-hero__c ml-hero__c--red">
                <div className="ml-hero__tw">{heroTitle("red")}</div>
                <article className="ml-hero__texts">
                  <h2 className="ml-hero__lead ml-split">{hero.lead}</h2>
                  <p className="ml-hero__text ml-split">{hero.text}</p>
                </article>
              </div>
              <div className="ml-hero__c ml-hero__c--orange">
                <div className="ml-hero__tw">
                  <canvas data-grid="rgba(206,31,26,.55)" />
                  {heroTitle("orange")}
                  <span className="ml-hero__arrow"><span className="ml-hero__arrow-in"><Arrow /></span></span>
                </div>
                <Clock />
              </div>
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="ml-clients ml-scene">
          <div className="ml-clients__wrap ml-sticky">
            <div className="ml-clients__content ml-content">
              <div className="ml-clients__head">
                <div className="ml-clients__tw">
                  <h2 className="ml-clients__title">{clients.title.map((l, i) => <span className="ml-ln" key={i}><span>{l}{i === 0 && <Stamp className="ml-clients__stamp" />}</span></span>)}</h2>
                </div>
                <article className="ml-clients__texts">
                  <h3 className="ml-clients__lead ml-split">{clients.lead}</h3>
                  <p className="ml-clients__text ml-split">{clients.text}</p>
                  <RectBt label={clients.cta} className="ml-clients__bt" />
                </article>
              </div>
              <div className="ml-clients__logos" aria-label="Sample partner networks">
                <div className="ml-clients__row">
                  {clients.logos.map((l) => (
                    <figure className="ml-clients__logo" key={l.name}><NetMark {...l} /></figure>
                  ))}
                </div>
              </div>
            </div>
            <Clock />
          </div>
        </section>

        {/* ABOUT */}
        <section className="ml-about ml-scene">
          <div className="ml-about__wrap ml-sticky">
            <div className="ml-about__content">
              <figure className="ml-about__bg">
                {about.layers.map((s) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s} src={s} alt="" />
                ))}
              </figure>
              <div className="ml-about__box ml-content">
                <div className="ml-about__left">
                  <h2 className="ml-about__title">{about.title.map((l, i) => <span className="ml-ln" key={i}><span>{l}</span></span>)}</h2>
                </div>
                <div className="ml-about__right">
                  <div className="ml-about__top"><h3 className="ml-about__sub">{about.lead}</h3></div>
                  <div className="ml-about__bottom">
                    <RectBt label={about.cta} className="ml-about__bt" />
                    <article className="ml-about__art">
                      <Stamp className="ml-about__stamp" />
                      <p className="ml-about__text">{about.text}</p>
                    </article>
                  </div>
                </div>
              </div>
            </div>
            <Clock />
          </div>
        </section>

        {/* TEAM */}
        <section className="ml-team ml-scene">
          <div className="ml-team__wrap ml-sticky">
            <div className="ml-team__content ml-content">
              <h2 className="ml-team__title">{team.title.map((l, i) => <span className="ml-ln" key={i}><span>{l}</span></span>)}</h2>
              <div className="ml-team__place"><div className="ml-team__images" /></div>
              <ul className="ml-team__list">
                {team.people.map((p, i) => (
                  <li className="ml-team__row" key={p.name}>
                    <figure className="ml-team__img">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.img} alt={`${p.name}, sample portrait`} loading="lazy" />
                    </figure>
                    <span className="ml-team__num">{i + 1}</span>
                    <span className="ml-team__name">{p.name}</span>
                    <span className="ml-team__role">{p.role}</span>
                  </li>
                ))}
              </ul>
              <p className="ml-team__pager">01 &mdash; 0{team.people.length}</p>
              <div className="ml-team__btw"><RectBt label={team.cta} /></div>
            </div>
            <Clock />
          </div>
        </section>

        {/* STORIES */}
        <section className="ml-stories ml-scene">
          <div className="ml-stories__wrap ml-sticky">
            <div className="ml-stories__content ml-content">
              <div className="ml-stories__top">
                <div className="ml-stories__tw">
                  <h2 className="ml-stories__title"><span>{stories.title[0]}</span><span>{stories.title[1]}</span></h2>
                  <Eye className="ml-stories__eye" />
                </div>
              </div>
              <div className="ml-stories__bottom">
                <div className="ml-stories__left">
                  <article className="ml-stories__art">
                    <h3 className="ml-stories__lead">{stories.lead}</h3>
                    <p className="ml-stories__text">{stories.text}</p>
                  </article>
                  <RectBt label={stories.cta} className="ml-stories__bt" />
                </div>
                <div className="ml-stories__rail" data-cursor="drag">
                  <div className="ml-stories__track">
                    {stories.cards.map((c) => (
                      <a className="ml-card" key={c.title} href="#top" onClick={(e) => e.preventDefault()} draggable={false}>
                        <figure className="ml-card__fig">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={c.img} alt="" loading="lazy" draggable={false} />
                        </figure>
                        <h4 className="ml-card__title"><span>{c.title}</span></h4>
                        <p className="ml-card__date">{c.date} <em>sample</em></p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <Clock />
          </div>
        </section>

        {/* CONTACT */}
        <section className="ml-contact ml-scene">
          <div className="ml-contact__wrap ml-sticky">
            <div className="ml-contact__stack">
              {bands.map((b, i) => (
                <div className={`ml-band ml-band--${b.tone} ml-band--${b.arrow}`} key={b.key} role="button" tabIndex={0} aria-label={b.word}>
                  <div className="ml-band__in">
                    <Arrow className="ml-band__ic ml-band__ic--a" />
                    <div className="ml-band__body">
                      <h2 className="ml-band__word"><span>{b.word}</span></h2>
                      <div className="ml-band__more">
                        <h3 className="ml-band__line">{b.line[0]}<br />{b.line[1]}</h3>
                        <RectBt label={b.cta} onClick={() => setForm(i)} />
                      </div>
                    </div>
                    <Arrow className="ml-band__ic ml-band__ic--b" />
                  </div>
                </div>
              ))}
            </div>
            <Clock />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="ml-footer ml-scene">
        <div className="ml-footer__wrap ml-sticky">
          <canvas data-grid="rgba(238,227,209,.3)" />
          <div className="ml-footer__top">
            <Wordmark className="ml-footer__logo" />
            <div className="ml-footer__cols">
              <div className="ml-footer__col ml-footer__addr">
                <h3 className="ml-footer__sub">Address</h3>
                <p className="ml-footer__big">{footer.address}</p>
              </div>
              <div className="ml-footer__navs">
                <div className="ml-footer__col">
                  <h3 className="ml-footer__sub">Explore</h3>
                  <nav className="ml-footer__nav">{nav.map((n) => <a key={n} href="#top" onClick={(e) => e.preventDefault()}><span>{n}</span></a>)}</nav>
                </div>
                <div className="ml-footer__col">
                  <h3 className="ml-footer__sub">Follow us</h3>
                  <nav className="ml-footer__nav">{social.map((n) => <a key={n} href="#top" onClick={(e) => e.preventDefault()}><span>{n}</span></a>)}</nav>
                </div>
              </div>
            </div>
          </div>
          <div className="ml-footer__bottom">
            <div className="ml-footer__copy">
              <p>Copyright &copy; Mesaline Television 2026. Sample brand.</p>
              <p className="ml-footer__note">{footer.note}</p>
            </div>
            <div className="ml-footer__mail">
              <h3 className="ml-footer__sub">Say hello</h3>
              <a href={`mailto:${footer.mail}`} onClick={(e) => e.preventDefault()}>{footer.mail}</a>
            </div>
          </div>
        </div>
      </footer>

      {/* contact form sheet */}
      <div className={`ml-form ${form !== null ? "is-open" : ""} ${form !== null ? `ml-form--${bands[form].tone}` : ""}`} aria-hidden={form === null}>
        <div className="ml-form__bg" data-cursor="close" onClick={() => setForm(null)} />
        <div className="ml-form__panel" role="dialog" aria-modal="true" aria-label="Contact form">
          <button className="ml-form__close" aria-label="Close" onClick={() => setForm(null)}>&times;</button>
          <h3 className="ml-form__title">{form !== null ? bands[form].form : ""}</h3>
          <form className="ml-form__fields" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label><span>Your name</span><input name="name" placeholder="Your name" required tabIndex={form !== null ? 0 : -1} /></label>
            <label><span>Your email</span><input name="email" type="email" placeholder="Email" required tabIndex={form !== null ? 0 : -1} /></label>
            <label><span>Message</span><textarea name="message" placeholder="Type here" required tabIndex={form !== null ? 0 : -1} /></label>
            <button type="submit" className="ml-bt ml-form__send" tabIndex={form !== null ? 0 : -1}><span className="ml-bt__in"><span className="ml-bt__label">send</span><SmallArrow className="ml-bt__ic" /></span></button>
            <p className="ml-form__msg" aria-live="polite">{sent ? "Sample form: nothing was sent." : ""}</p>
          </form>
        </div>
      </div>
    </div>
  );
}
