"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { helmetStills, type LiverySpec } from "@/lib/patterns/helmet-3d";
import { topoLines } from "@/lib/patterns/topo-lines";
import { Chrome, Main } from "./Sections";
import { HELMETS } from "./content";
import { makeHero } from "./hero";

gsap.registerPlugin(ScrollTrigger, SplitText);

const HERO_LIVERY: LiverySpec = HELMETS[0].spec;

/** portrait cut out with its mask, optionally wearing a helmet still */
async function cutout(helmet?: string) {
  const load = (s: string) => new Promise<HTMLImageElement>((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = j; i.src = s; });
  const [ph, mk] = await Promise.all([load("/castell/portrait.jpg"), load("/castell/portrait-mask.jpg")]);
  const W = 900, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  x.drawImage(mk, 0, 0, W, H);
  const m = x.getImageData(0, 0, W, H);
  x.clearRect(0, 0, W, H); x.drawImage(ph, 0, 0, W, H);
  const p = x.getImageData(0, 0, W, H);
  for (let i = 0; i < p.data.length; i += 4) p.data[i + 3] = m.data[i];
  x.putImageData(p, 0, 0);
  if (helmet) { const h = await load(helmet); const s = W * .76; x.drawImage(h, W * .495 - s / 2, H * .268 - s * .5, s, s); }
  const b: Blob | null = await new Promise((r) => c.toBlob(r, "image/png"));
  return b ? URL.createObjectURL(b) : "";
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const MOB = () => innerWidth < 768;
    const kills: (() => void)[] = [];
    let alive = true;
    const urls: string[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    if (RM) R.classList.add("is-static");

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (!RM && FINE) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    const jump = (y: number | HTMLElement) => { const t = typeof y === "number" ? y : y.getBoundingClientRect().top + scrollY; if (lenis) lenis.scrollTo(t, { immediate: true, force: true }); else scrollTo(0, t); ScrollTrigger.update(); };

    /* ---------- wordmark: stretch each line to the same width ---------- */
    $$<SVGTextElement & HTMLElement>("[data-wm]").forEach((t) => {
      const fit = () => { t.removeAttribute("transform"); const w = t.getComputedTextLength(); if (w > 0) t.setAttribute("transform", `scale(${138 / w} 1)`); };
      fit(); document.fonts?.ready.then(() => { if (alive) fit(); });
    });

    /* ---------- topographic lines behind sections ---------- */
    $$<HTMLCanvasElement>("[data-topo]").forEach((c, i) => kills.push(topoLines(c, { seed: i * 3 + 2, levels: 5, scale: MOB() ? .7 : 1, speed: .035, cell: 9, fps: 16, still: RM })));

    /* ---------- hero GL ---------- */
    const hero = makeHero($<HTMLCanvasElement>("[data-gl]"), { livery: HERO_LIVERY, reduced: RM, mobile: !FINE });
    kills.push(() => hero.kill());
    const card = $("[data-card]"), heroUi = $("[data-hero-ui]"), head = $("[data-head]");
    let shrink = 0;
    const cardRect = () => { const r = card.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
    const syncHero = () => hero.setShrink(shrink, cardRect());
    gsap.ticker.add(syncHero); kills.push(() => gsap.ticker.remove(syncHero));
    const io = new IntersectionObserver(([e]) => hero.setRunning(e.isIntersecting), { rootMargin: "10% 0px" });
    io.observe(head); kills.push(() => io.disconnect());
    // hovering the next-race laurel pulls the whole helmet over the face
    const hv = $("[data-gl-helmet]");
    const hIn = () => gsap.to(hero.hoverState, { hh: 1, duration: 1.5, ease: "expo.inOut", overwrite: true });
    const hOut = () => gsap.to(hero.hoverState, { hh: 0, duration: 1, ease: "expo.inOut", overwrite: true });
    hv.addEventListener("mouseenter", hIn); hv.addEventListener("mouseleave", hOut);
    kills.push(() => { hv.removeEventListener("mouseenter", hIn); hv.removeEventListener("mouseleave", hOut); });
    // phones: tap to lock the page so a finger can paint the reveal
    const lockBtn = $("[data-lock]"), lockLabel = $("[data-lock-label]");
    let locked = false;
    const tapLock = () => {
      locked = !locked; lock(locked); hero.setLocked(locked);
      lockBtn.setAttribute("aria-pressed", String(locked)); lockLabel.textContent = locked ? "Back to scroll" : "Tap to lock";
      document.documentElement.style.touchAction = locked ? "none" : "";
    };
    lockBtn.addEventListener("click", tapLock); kills.push(() => lockBtn.removeEventListener("click", tapLock));
    const onTouch = (e: TouchEvent) => { if (locked) e.preventDefault(); };
    document.addEventListener("touchmove", onTouch, { passive: false }); kills.push(() => document.removeEventListener("touchmove", onTouch));
    // tap anywhere on the hero drops a blob
    const tapBlob = (e: PointerEvent) => { if (e.pointerType === "touch" && scrollY < innerHeight * .3) hero.splat(e.clientX, e.clientY, .09); };
    window.addEventListener("pointerdown", tapBlob); kills.push(() => window.removeEventListener("pointerdown", tapBlob));

    const ctx = gsap.context(() => {
      /* ---------- hero -> message card ---------- */
      ScrollTrigger.create({
        trigger: head, start: "top top", end: () => `+=${innerHeight}`, scrub: true,
        onUpdate: (s) => { shrink = s.progress; heroUi.style.opacity = String(Math.max(0, 1 - s.progress * 4)); heroUi.style.visibility = s.progress > .3 ? "hidden" : "visible"; },
      });
      const sig = $$<SVGPathElement & HTMLElement>(".msg-sig path");
      sig.forEach((p) => p.setAttribute("pathLength", "1"));
      gsap.timeline({ scrollTrigger: { trigger: head, start: () => `top+=${innerHeight * .42} top`, end: () => `top+=${innerHeight * .9} top`, scrub: .4 } })
        .to(sig, { strokeDashoffset: 0, duration: 1, stagger: .5, ease: "none" });
      // eyebrow decodes in
      const eye = $("[data-msg-eye]"), eyeT = eye.textContent || "";
      ScrollTrigger.create({ trigger: head, start: () => `top+=${innerHeight * .55} top`, onEnter: () => scramble(eye, eyeT), onLeaveBack: () => { eye.style.opacity = "0"; } });
      eye.style.opacity = "0";

      // marquee rows drift in opposite directions; speed follows scroll velocity
      const rows = $$("[data-mq-row]");
      const mq = { a: 0, b: 0, v: 0 };
      const mqTick = () => {
        if (RM) return;
        const v = (lenis ? lenis.velocity : 0) * .02;
        mq.v += (v - mq.v) * .1;
        mq.a -= .035 + mq.v * .2; mq.b += .03 + mq.v * .2;
        rows[0].style.transform = `translate3d(${gsap.utils.wrap(-50, 0, mq.a)}%,0,0)`;
        rows[1].style.transform = `translate3d(${gsap.utils.wrap(-50, 0, mq.b - 25)}%,0,0)`;
      };
      gsap.ticker.add(mqTick); kills.push(() => gsap.ticker.remove(mqTick));

      /* ---------- line reveals ---------- */
      $$("[data-lines]").forEach((el) => {
        const sp = SplitText.create(el, { type: "lines", linesClass: "ln", mask: "lines" });
        gsap.from(sp.lines.map((l) => l.firstElementChild ?? l), {
          yPercent: 105, duration: 1.1, stagger: .08, ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none reverse" },
        });
      });

      /* ---------- gallery: horizontal track + colour shift ---------- */
      const gal = $("[data-gal]"), pin = $("[data-gal-pin]"), track = $("[data-gal-track]");
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const dist = () => track.scrollWidth - innerWidth;
        const tl = gsap.timeline({ scrollTrigger: { trigger: gal, start: "top top", end: () => `+=${dist()}`, pin, scrub: .6, invalidateOnRefresh: true } });
        tl.to(track, { x: () => -dist(), ease: "none", duration: 1 }, 0);
        tl.fromTo(pin, { "--gbg": "#282c20", "--gtopo": "rgba(178,199,58,.16)", "--gcap": "#8e9180", "--gq": "rgba(239,239,229,.7)", "--gqb": "#ffffff" },
          { "--gbg": "#7c7e71", "--gtopo": "rgba(239,239,229,.14)", "--gcap": "#c8cbbd", "--gq": "rgba(239,239,229,.75)", "--gqb": "#ffffff", duration: .22, ease: "none" }, .18);
        tl.to(pin, { "--gbg": "#f4f4ed", "--gtopo": "rgba(160,163,145,.55)", "--gcap": "#535450", "--gq": "rgba(40,44,32,.75)", "--gqb": "#282c20", duration: .22, ease: "none" }, .5);
        // photos drift inside their frames while the track moves
        $$<HTMLImageElement>("[data-gal-ph] img", track).forEach((im) => {
          gsap.fromTo(im, { xPercent: -6 }, { xPercent: 6, ease: "none", scrollTrigger: { trigger: im.closest("figure")!, containerAnimation: tl, start: "left right", end: "right left", scrub: true } });
          gsap.set(im, { scale: 1.14 });
        });
        return () => gsap.set(pin, { clearProps: "all" });
      });

      /* ---------- on track / off track ---------- */
      const oo = $("[data-onoff]");
      const scrib = $$<SVGPathElement & HTMLElement>("[data-scrib]");
      scrib.forEach((p) => p.setAttribute("pathLength", "1"));
      const ooTl = gsap.timeline({ scrollTrigger: { trigger: oo, start: "top top", end: "bottom bottom", scrub: .5 } });
      ooTl.fromTo("[data-oo-l]", { xPercent: -55, rotate: -6 }, { xPercent: 0, rotate: 0, duration: .3, ease: "power2.out" }, 0)
        .fromTo("[data-oo-r]", { xPercent: 55 }, { xPercent: 0, duration: .3, ease: "power2.out" }, 0)
        .fromTo("[data-oo-cols]", { yPercent: -40, opacity: 0 }, { yPercent: -50, opacity: 1, duration: .2 }, .02)
        .to(scrib, { strokeDashoffset: 0, duration: .15, ease: "none" }, .12)
        .fromTo("[data-oo-photo]", { height: "0%" }, { height: "100%", duration: .4, ease: "power1.inOut" }, .4)
        .to("[data-oo-cols]", { yPercent: -110, opacity: 0, duration: .2, ease: "power1.in" }, .45)
        .fromTo("[data-oo-photo-in] img", { scale: 1.25 }, { scale: 1, duration: .5, ease: "none" }, .4)
        .to("[data-oo-l]", { xPercent: 12, yPercent: 4, scale: 1.08, duration: .5, ease: "none" }, .45)
        .to("[data-oo-r]", { xPercent: -10, yPercent: -6, scale: 1.06, duration: .5, ease: "none" }, .45);

      /* ---------- helmets ---------- */
      mm.add("(min-width: 768px)", () => {
        $$("[data-helm-col]").forEach((c, i) => {
          gsap.fromTo(c, { y: 0 }, { y: i % 2 ? -110 : 40, ease: "none", scrollTrigger: { trigger: "[data-helm-grid]", start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-helm]").forEach((c) => {
        gsap.from(c, { y: 60, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 92%", toggleActions: "play none none reverse" } });
      });

      /* ---------- store collage parallax ---------- */
      $$("[data-depth]", $(".s-store")).forEach((el) => {
        const d = parseFloat(el.dataset.depth || "0");
        gsap.fromTo(el, { y: -d * 9 }, { y: d * 9, ease: "none", scrollTrigger: { trigger: ".castell .s-store", start: "top bottom", end: "bottom top", scrub: true } });
      });

      /* ---------- partners: the script word writes itself on ---------- */
      const scr = $("[data-script]");
      gsap.fromTo(scr, { "--sw": "0%" }, { "--sw": "100%", ease: "power1.inOut", scrollTrigger: { trigger: scr.parentElement!, start: "top 75%", end: "top 25%", scrub: .6 } });
      const pRow = $(".part-row");
      const pm = { x: 0 };
      const pTick = () => { if (RM) return; pm.x -= .03 + Math.abs(lenis?.velocity ?? 0) * .004; pRow.style.transform = `translate3d(${gsap.utils.wrap(-50, 0, pm.x)}%,0,0)`; };
      gsap.ticker.add(pTick); kills.push(() => gsap.ticker.remove(pTick));

      /* ---------- socials: card ring turns with scroll and time ---------- */
      const ring = $("[data-ring]");
      const rs = { s: 0, t: 0 };
      const cards = $$(".soc-card", ring), STEP = 15, N = cards.length;
      ScrollTrigger.create({ trigger: ring.closest("section")!, start: "top bottom", end: "bottom top", onUpdate: (s) => { rs.s = s.progress * 90; } });
      // cards sit on a cylinder seen from inside the curve: the middle one faces you, the rest fan back
      const rTick = () => {
        if (!RM) rs.t += .03;
        const off = rs.s + rs.t, rad = MOB() ? 30 : 46;
        cards.forEach((c, i) => {
          const a = gsap.utils.wrap(-N * STEP / 2, N * STEP / 2, i * STEP - off), r = a * Math.PI / 180;
          const vis = Math.abs(a) < STEP * 3.7;
          c.style.visibility = vis ? "visible" : "hidden";
          c.style.zIndex = String(100 - Math.round(Math.abs(a)));
          c.style.transform = `translate3d(${Math.sin(r) * rad * 1.25}rem, ${(1 - Math.cos(r)) * rad * .55}rem, ${-(1 - Math.cos(r)) * rad * 1.6}rem) rotateY(${-a * 1.5}deg)`;
        });
      };
      gsap.ticker.add(rTick); kills.push(() => gsap.ticker.remove(rTick));

      /* ---------- footer ---------- */
      const fsig = $$<SVGPathElement & HTMLElement>(".foot-sig path");
      fsig.forEach((p) => { p.setAttribute("pathLength", "1"); p.style.strokeDasharray = "1"; p.style.strokeDashoffset = "1"; });
      gsap.to(fsig, { strokeDashoffset: 0, duration: .9, stagger: .35, ease: "power2.inOut", scrollTrigger: { trigger: ".castell .s-foot", start: "top 40%", toggleActions: "play none none reverse" } });
      gsap.from(".castell .foot-fig", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ".castell .s-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, R);
    kills.push(() => ctx.revert());

    /* ---------- nav: size at top, colour by what sits under it ---------- */
    const nav = $("[data-nav]");
    const zones: [string, string][] = [[".s-state", "light"], [".s-helm", "light"], [".s-foot .foot-card", "light"]];
    const navUpdate = () => {
      const y = scrollY;
      nav.classList.toggle("is-top", y < 20 && !MOB());
      nav.classList.toggle("is-past", y > innerHeight * .2);
      let tone = shrink > .35 ? "light" : "dark";
      if (y > innerHeight * 1.2) {
        tone = "dark";
        for (const [s, t] of zones) { const el = $(s); const r = el.getBoundingClientRect(); if (r.top < 40 && r.bottom > 40) tone = t; }
        const g = $("[data-gal-pin]"), gr = g.getBoundingClientRect();
        if (gr.top < 40 && gr.bottom > 40) { const bg = getComputedStyle(g).backgroundColor; const m = bg.match(/\d+/g); tone = m && +m[0] + +m[1] + +m[2] > 520 ? "dark" : "light"; }
      }
      nav.dataset.tone = tone;
    };
    gsap.ticker.add(navUpdate); kills.push(() => gsap.ticker.remove(navUpdate));

    /* ---------- loader + page transition (lime sheet, monogram draws itself) ---------- */
    const trans = $("[data-trans]"), tbg = $("[data-trans-bg]"), mono = $$<SVGPathElement & HTMLElement>(".cs-trans-mono [data-draw]"), monoSvg = $(".cs-trans-mono");
    mono.forEach((p) => { p.setAttribute("pathLength", "1"); p.style.strokeDasharray = "1"; });
    const drawMono = (d = 0) => gsap.fromTo(mono, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .45, stagger: .14, ease: "power2.inOut", delay: d });
    const exitSheet = () => {
      const tl = gsap.timeline();
      tl.set(tbg, { top: 0, bottom: "auto" })
        .to(monoSvg, { yPercent: -260, opacity: 0, duration: .7, ease: "expo.in" }, 0)
        .to("[data-trans-btn]", { opacity: 0, duration: .3 }, 0)
        .to(tbg, { height: "0%", duration: 1.1, ease: "expo.inOut" }, .25)
        .set(trans, { visibility: "hidden" });
      return tl;
    };
    const enterSheet = () => {
      const tl = gsap.timeline();
      tl.set(trans, { visibility: "visible" }).set(tbg, { top: "auto", bottom: 0, height: "0%" }).set(monoSvg, { yPercent: 0, opacity: 1 })
        .set(mono, { strokeDashoffset: 1 })
        .to(tbg, { height: "100%", duration: .9, ease: "expo.inOut" })
        .add(drawMono(), "-=.15");
      return tl;
    };
    let busy = false;
    const go = (href: string) => {
      if (busy) return; busy = true;
      const t = href === "#top" ? 0 : (R.querySelector<HTMLElement>(href) ?? null);
      enterSheet().add(() => {
        closeMenu(true);
        if (t !== null) jump(t);
        gsap.delayedCall(.25, () => exitSheet().add(() => { busy = false; }));
      });
    };
    const onLink = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      const h = a.getAttribute("href")!;
      if (h.length < 2) return;
      if (RM) { closeMenu(true); const t = h === "#top" ? 0 : R.querySelector<HTMLElement>(h); if (t !== null) jump(t); return; }
      go(h);
    };
    R.addEventListener("click", onLink); kills.push(() => R.removeEventListener("click", onLink));

    /* ---------- menu ---------- */
    const menu = $("[data-menu]"), ham = $("[data-ham]");
    let open = false, mtl: gsap.core.Timeline | null = null;
    function openMenu() {
      open = true; R.classList.add("menu-open"); ham.setAttribute("aria-expanded", "true"); menu.setAttribute("aria-hidden", "false"); lock(true);
      mtl?.kill();
      mtl = gsap.timeline()
        .set(menu, { visibility: "visible" })
        .fromTo(menu, { yPercent: -100 }, { yPercent: 0, duration: RM ? 0 : .9, ease: "expo.inOut" })
        .fromTo($$("[data-menu-ph]"), { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .9, stagger: .06, ease: "expo.out" }, "-=.35")
        .fromTo($$("[data-menu-link] .cs-ml-in"), { yPercent: 105 }, { yPercent: 0, duration: .9, stagger: .06, ease: "expo.out" }, "<")
        .fromTo(".castell .cs-ml-squig path", { strokeDasharray: 300, strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: .6, ease: "power2.out" }, "-=.4");
    }
    function closeMenu(instant = false) {
      if (!open) return;
      open = false; R.classList.remove("menu-open"); ham.setAttribute("aria-expanded", "false"); menu.setAttribute("aria-hidden", "true"); lock(false);
      mtl?.kill();
      if (instant) { gsap.set(menu, { visibility: "hidden" }); return; }
      mtl = gsap.timeline().to(menu, { yPercent: -100, duration: .8, ease: "expo.inOut" }).set(menu, { visibility: "hidden" });
    }
    const hamClick = () => (open ? closeMenu() : openMenu());
    ham.addEventListener("click", hamClick); kills.push(() => ham.removeEventListener("click", hamClick));
    on("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

    /* ---------- intro ---------- */
    const intro = { v: RM ? 1 : 0 };
    if (RM) { gsap.set(trans, { visibility: "hidden" }); hero.setIntro(1); }
    else {
      lock(true);
      trans.classList.add("is-loading");
      drawMono(.3);
      const t0 = performance.now();
      const wait = () => {
        if (!alive) return;
        if (!hero.ready || performance.now() - t0 < 1700) { requestAnimationFrame(wait); return; }
        trans.classList.remove("is-loading");
        exitSheet();
        gsap.to(intro, { v: 1, duration: 2.2, delay: .55, ease: "power2.out", onUpdate: () => hero.setIntro(intro.v), onComplete: () => { lock(false); } });
        gsap.delayedCall(1.2, () => hero.playGhost(2.8));
        // a few drops land as the field opens, like the reference's first fluid splash
        const seeds = MOB() ? [[.3, .3], [.72, .42], [.2, .7], [.8, .78], [.55, .55]] : [[.12, .3], [.86, .22], [.3, .78], [.7, .7], [.46, .36], [.58, .58], [.9, .62], [.18, .55]];
        seeds.forEach(([x, y], i) => gsap.delayedCall(.7 + i * .16, () => hero.splat(x * innerWidth, y * innerHeight, .07 + (i % 3) * .025)));
      };
      requestAnimationFrame(wait);
    }

    /* ---------- generated helmet stills + cut-outs (after the intro has started) ---------- */
    const stills = async () => {
      await new Promise((r) => setTimeout(r, RM ? 0 : 2600));
      if (!alive) return;
      const specs = HELMETS.map((h) => h.spec);
      const poses = specs.map(() => ({ size: MOB() ? 320 : 420 }));
      const extra = [{ ...HELMETS[0].spec }, { ...HELMETS[0].spec }];
      const res = await helmetStills([...specs, ...extra], { rotY: -.65 }, [...poses, { size: 900, rotY: -1.05, rotX: .12 }, { size: 700, rotY: -.08, rotX: .1 }]);
      if (!alive) { res.forEach((u) => URL.revokeObjectURL(u)); return; }
      urls.push(...res);
      $$<HTMLImageElement>("[data-helmet-still]").forEach((im) => {
        const k = im.dataset.helmetStill!;
        im.src = k === "big" ? res[specs.length] : res[+k];
      });
      const [plain, withHelmet] = await Promise.all([cutout(), cutout(res[specs.length + 1])]);
      if (!alive) return;
      urls.push(plain, withHelmet);
      $$<HTMLImageElement>("[data-cutout]").forEach((im) => { im.src = im.dataset.cutout === "helmet" ? withHelmet : plain; });
      ScrollTrigger.refresh();
    };
    stills();

    const onResize = () => ScrollTrigger.refresh();
    let rt = 0;
    on("resize", () => { clearTimeout(rt); rt = window.setTimeout(onResize, 200); });

    return () => { alive = false; kills.forEach((k) => k()); urls.forEach((u) => URL.revokeObjectURL(u)); document.documentElement.style.touchAction = ""; };
  }, []);

  return (
    <div className="castell" ref={root}>
      <Chrome />
      <Main />
    </div>
  );
}

function scramble(el: HTMLElement, text: string) {
  const G = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  el.style.opacity = "1";
  let f = 0;
  const n = text.length;
  const step = () => {
    f++;
    let out = "";
    for (let i = 0; i < n; i++) out += text[i] === " " ? " " : i < f / 2 ? text[i] : i < f / 2 + 6 ? G[(Math.random() * G.length) | 0] : " ";
    el.textContent = out;
    if (f / 2 < n) requestAnimationFrame(step); else el.textContent = text;
  };
  step();
}
