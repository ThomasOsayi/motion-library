"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { makeCinema } from "@/lib/patterns/cinema-canvas";
import { makeScrollFilm } from "@/lib/patterns/scroll-film";
import { makeRevolver } from "@/lib/patterns/photo-revolver";
import { underlineLines } from "@/lib/patterns/underline-lines";
import { Camp, Duo, Event, Film, Footer, Haul, Header, Hero, Menu, Treadmill, Viewfinder } from "./Sections";
import Reserve from "./Reserve";
import { EVENT, FILM, HERO, TREAD, img } from "./content";

gsap.registerPlugin(ScrollTrigger);

const FILM_DUR = 12.8; // "seconds" of the scroll film, keys are placed on this timeline
const EASE = "cubic-bezier(.38,.005,.215,1)";

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const lock = useCallback((v: boolean) => {
    root.current?.classList.toggle("is-locked", v);
    if (lenisRef.current) (v ? lenisRef.current.stop() : lenisRef.current.start());
  }, []);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll(s)] as T[];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";
    scrollTo(0, 0);
    if (RM) R.classList.add("is-static");
    const setVh = () => R.style.setProperty("--vh", `${innerHeight}px`);
    setVh();
    let lastW = innerWidth;
    on("resize", () => { if (innerWidth !== lastW || FINE) { lastW = innerWidth; setVh(); } });
    const cm = () => parseFloat(getComputedStyle(R).getPropertyValue("--cm")) || 0;

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.1, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); lenisRef.current = null; });
    }
    const goto = (el: Element) => { if (lenis) lenis.scrollTo(el as HTMLElement, { duration: 1.6 }); else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" }); };

    /* ---------- header: hides going down, returns going up ---------- */
    const hd = $("[data-hd]");
    let y0 = scrollY;
    const onScroll = () => {
      const y = scrollY, d = y - y0;
      if (Math.abs(d) > 4) { hd.classList.toggle("is-hidden", d > 0 && y > 120); y0 = y; }
      if (y < 40) hd.classList.remove("is-hidden");
    };
    on("scroll", onScroll, { passive: true });

    /* ---------- menu ---------- */
    const menu = $("[data-menu]");
    const setMenu = (v: boolean) => {
      R.classList.toggle("is-menu", v); menu.setAttribute("aria-hidden", String(!v));
      if (v) { R.classList.remove("is-menu-closing"); lock(true); }
      else { R.classList.add("is-menu-closing"); lock(false); setTimeout(() => R.classList.remove("is-menu-closing"), 600); }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const res = t.closest<HTMLElement>("[data-reserve]");
      if (res) { e.preventDefault(); if (R.classList.contains("is-menu")) setMenu(false); window.dispatchEvent(new CustomEvent("rb:reserve", { detail: res.dataset.reserve ?? "" })); return; }
      if (t.closest("[data-menu-open]")) { setMenu(!R.classList.contains("is-menu")); return; }
      const mc = t.closest<HTMLElement>("[data-menu-close]");
      if (mc) { if (mc.tagName === "A") e.preventDefault(); setMenu(false); if (mc.tagName === "A") goto($("#top")); return; }
      const a = t.closest<HTMLAnchorElement>('a[href^="#"]');
      if (a && a.hash.length > 1) { const el = document.getElementById(a.hash.slice(1)); if (el) { e.preventDefault(); goto(el); } }
    };
    R.addEventListener("click", onClick); kills.push(() => R.removeEventListener("click", onClick));
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && R.classList.contains("is-menu")) setMenu(false); };
    on("keydown", onKey);

    /* ---------- hero: the "video" ---------- */
    const heroCine = makeCinema($<HTMLCanvasElement>("[data-hero-cv]"), {
      still: RM, flicker: 0.8, vignette: 0.55, xfade: 1.1,
      shots: [
        { src: img(HERO.shots[0]), dur: 6.5, from: [1.12, 0.3, 0.55], to: [1.32, 0.22, 0.58], lights: [[0.153, 0.58, 0.04], [0.328, 0.577, 0.04], [0.858, 0.357, 0.09]] },
        { src: img(HERO.shots[1]), dur: 5.5, from: [1.2, 0.3, 0.5], to: [1.05, 0.38, 0.55], lights: [[0.188, 0.372, 0.03], [0.35, 0.4, 0.03]], cut: true },
        { src: img(HERO.shots[2]), dur: 6, from: [1.05, 0.55, 0.45], to: [1.25, 0.62, 0.55], lights: [[0.53, 0.545, 0.03], [0.245, 0.55, 0.025]] },
      ],
      particles: { count: 70, mode: "dust", size: 1.8, color: "rgba(255,226,186,.55)", area: [0, 0.35, 1, 1] },
      grade: "rgba(40,24,40,.12)",
    });
    kills.push(() => heroCine.kill());
    const heroEl = $("[data-hero]");
    Promise.all(HERO.shots.map((s) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = img(s); }))).then(() => heroEl.classList.add("is-loaded"));
    const heroTitle = $("[data-hero-title]");
    const tTitle = setTimeout(() => heroTitle.classList.add("is-active"), RM ? 0 : 1250);
    kills.push(() => clearTimeout(tTitle));
    const heroDim = $("[data-hero-dim]");
    const stHero = ScrollTrigger.create({ trigger: "[data-hero]", start: "top top", end: "bottom top", onUpdate: (s) => { heroDim.style.opacity = String(s.progress * 0.8); } });
    kills.push(() => stHero.kill());

    /* ---------- scroll film (frames + keyed copy) ---------- */
    const film = makeScrollFilm($<HTMLCanvasElement>("[data-film-cv]"), {
      frames: [
        { src: img(FILM.frames[0]), zoom: [1.0, 1.32], focus: [0.62, 0.72] },
        { src: img(FILM.frames[1]), zoom: [1.05, 1.3], focus: [0.42, 0.62] },
        { src: img(FILM.frames[2]), zoom: [1.0, 1.28], focus: [0.5, 0.62] },
      ],
      span: 0.92, xfade: 0.32, dpr: 1.25,
      overlay: (ctx, p, w, h) => {
        const g = Math.max(0, Math.min(1, (p - 0.66) / 0.14));
        if (g > 0) { ctx.globalCompositeOperation = "saturation"; ctx.globalAlpha = g; ctx.fillStyle = "#808080"; ctx.fillRect(0, 0, w, h); ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1; }
        // dust kicked up by the convoy, drifts with scroll so it scrubs back and forth
        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < 46; i++) {
          const sx = ((i * 0.6180339) % 1), sy = ((i * 0.4142135) % 1);
          const x = ((sx + p * (0.15 + sy * 0.25)) % 1) * w, y = (0.45 + sy * 0.55) * h - p * h * 0.08 * sy;
          ctx.globalAlpha = 0.18 + 0.25 * sy;
          ctx.fillStyle = "rgba(255,224,180,1)";
          ctx.beginPath(); ctx.arc(x, y, (1 + sy * 2.2) * (w / 1400), 0, 6.283); ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
      },
    });
    kills.push(() => film.destroy());
    film.ready.then(() => $("[data-film-sticky]")?.classList.add("is-loaded"));
    const keys = $$("[data-key]").map((el) => {
      const [a, b] = el.dataset.key!.split(",").map(Number);
      const h2 = el.querySelector<HTMLElement>("[data-ul]");
      return { el, a: a / FILM_DUR, b: b / FILM_DUR, ul: h2 ? underlineLines(h2) : null, on: false };
    });
    kills.push(() => keys.forEach((k) => k.ul?.kill()));
    const stFilm = ScrollTrigger.create({
      trigger: ".film_inner", start: "top top", end: "bottom bottom",
      onUpdate: (s) => {
        film.set(s.progress);
        keys.forEach((k) => {
          const v = s.progress >= k.a && s.progress < k.b;
          if (v !== k.on) { k.on = v; k.el.classList.toggle("is-active", v); k.ul?.set(v); }
        });
      },
    });
    kills.push(() => stFilm.kill());

    /* ---------- viewfinder: inset frame opens, revolver turns, title rises ---------- */
    const vf = $("[data-vf]"), tw = $("[data-vf-tw]");
    const rev = makeRevolver($("[data-vf-rev]"), { size: 0.3, turn: -180, scale: [0.8, 1.2], tileScale: [1.25, 0.75], spin: RM ? 0 : 3 });
    kills.push(() => rev.kill());
    const svg = $<SVGSVGElement>("[data-vf-bg]"), circ = $<SVGCircleElement>("[data-vf-circle]"), l1 = $<SVGLineElement>("[data-vf-l1]"), l2 = $<SVGLineElement>("[data-vf-l2]");
    const layoutBg = () => {
      const w = innerWidth, h = tw.offsetHeight, lines = $$(".vf_line", tw).filter((l) => l.offsetParent);
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const cx = w / 2, cy = h * 0.6, r = Math.min(w * 0.385, h * 0.75);
      circ.setAttribute("cx", String(cx)); circ.setAttribute("cy", String(cy)); circ.setAttribute("r", String(r));
      const ys = lines.slice(1).map((l) => l.offsetTop);
      [l1, l2].forEach((ln, i) => { const y = ys[i] ?? h; ln.setAttribute("x1", "0"); ln.setAttribute("x2", String(w)); ln.setAttribute("y1", String(y)); ln.setAttribute("y2", String(y)); });
    };
    layoutBg();
    ScrollTrigger.addEventListener("refreshInit", layoutBg);
    kills.push(() => ScrollTrigger.removeEventListener("refreshInit", layoutBg));
    const stVf = ScrollTrigger.create({
      trigger: vf, start: "top bottom", end: "bottom top",
      onUpdate: (s) => {
        const m = (1 - Math.min(1, s.progress / 0.2)) * cm();
        vf.style.clipPath = `inset(0px ${m.toFixed(1)}px round 10px)`;
        rev.set(s.progress);
      },
    });
    kills.push(() => stVf.kill());
    const words = $$("[data-vf-word] > span");
    const twTitle = gsap.fromTo(words, { yPercent: RM ? 0 : 100 }, { yPercent: 0, ease: "power4.out", stagger: 0.2, scrollTrigger: { trigger: tw, start: "top 85%", end: "center 55%", scrub: RM ? false : 0.6 } });
    kills.push(() => { twTitle.scrollTrigger?.kill(); twTitle.kill(); });

    /* ---------- treadmill: frame grows to full bleed, montage of cuts, then the night drive ---------- */
    const tmInner = $("[data-tm-inner]"), tmCv = $<HTMLCanvasElement>("[data-tm-cv]");
    const tctx = tmCv.getContext("2d", { alpha: false })!;
    const tImgs: (HTMLImageElement | null)[] = [];
    const tSrc = [...TREAD.frames, TREAD.night];
    let tp = 0, tw2 = 0, th2 = 0, tRaf = 0;
    let tLoaded = 0;
    tSrc.forEach((s, i) => { tImgs[i] = null; const im = new Image(); im.src = img(s); im.onload = () => { tImgs[i] = im; tDraw(); if (++tLoaded === tSrc.length) tmCv.parentElement?.classList.add("is-loaded"); }; });
    const cover = (im: HTMLImageElement, s: number, fx: number, fy: number, yOff = 0) => {
      const sc = Math.max(tw2 / im.naturalWidth, th2 / im.naturalHeight) * s, dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
      const x = Math.min(0, Math.max(tw2 - dw, tw2 / 2 - fx * dw)), y = Math.min(0, Math.max(th2 - dh, th2 / 2 - fy * dh));
      tctx.drawImage(im, x, y + yOff, dw, dh);
      return { x, y, dw, dh };
    };
    const NIGHT = 0.5, FIRST = 0.12, nF = TREAD.frames.length;
    const tPaint = () => {
      tRaf = 0; if (!tw2) return;
      tctx.fillStyle = "#0b0a0c"; tctx.fillRect(0, 0, tw2, th2);
      if (tp < NIGHT) {
        // montage: the first archive photo holds, the rest cut in quick succession with a short drop-in wipe
        let i = 0, u = 0;
        if (tp < FIRST) { i = 0; u = tp / FIRST; } else { const seg = (NIGHT - FIRST) / (nF - 1), k = (tp - FIRST) / seg; i = Math.min(nF - 1, 1 + Math.floor(k)); u = k - Math.floor(k); }
        const prev = tImgs[i - 1], cur = tImgs[i];
        const wipe = i > 0 ? Math.min(1, u / 0.22) : 1;
        if (prev && wipe < 1) cover(prev, 1.06, 0.5, 0.5);
        if (cur) {
          const e = 1 - Math.pow(1 - wipe, 3);
          tctx.save(); tctx.beginPath(); tctx.rect(0, 0, tw2, th2 * e); tctx.clip();
          cover(cur, 1.02 + u * 0.05, 0.5, 0.5);
          tctx.restore();
        }
      } else {
        const u = (tp - NIGHT) / (1 - NIGHT), im = tImgs[nF];
        if (im) {
          const s = 1 + u * 0.75;
          const r = cover(im, s, 0.72, 0.47);
          // headlights breathe brighter as the truck closes in
          tctx.globalCompositeOperation = "lighter";
          [[0.637, 0.47], [0.8, 0.46]].forEach(([lx, ly], k) => {
            const px = r.x + lx * r.dw, py = r.y + ly * r.dh, rad = tw2 * (0.05 + u * 0.08);
            const g = tctx.createRadialGradient(px, py, 0, px, py, rad);
            const a = 0.35 + 0.35 * u + 0.05 * Math.sin(u * 40 + k);
            g.addColorStop(0, `rgba(255,248,232,${a})`); g.addColorStop(0.3, `rgba(255,240,215,${a * 0.35})`); g.addColorStop(1, "rgba(255,240,215,0)");
            tctx.fillStyle = g; tctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
          });
          // dust in the beams
          for (let i = 0; i < 60; i++) {
            const sx = (i * 0.618034) % 1, sy = (i * 0.754877) % 1;
            const x = (0.45 + sx * 0.55) * tw2 + Math.sin(u * 6 + i) * 20, y = (0.3 + ((sy + u * (0.2 + sx * 0.4)) % 1) * 0.6) * th2;
            tctx.globalAlpha = 0.12 + 0.3 * sx * u;
            tctx.fillStyle = "#fff4e0";
            tctx.beginPath(); tctx.arc(x, y, (0.8 + sx * 2) * (tw2 / 1400), 0, 6.283); tctx.fill();
          }
          tctx.globalAlpha = 1; tctx.globalCompositeOperation = "source-over";
          tctx.fillStyle = `rgba(6,8,14,${0.25 + 0.2 * (1 - u)})`; tctx.fillRect(0, 0, tw2, th2);
        }
      }
    };
    const tDraw = () => { if (!tRaf) tRaf = requestAnimationFrame(tPaint); };
    const tResize = () => { const r = tmCv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.25); tw2 = Math.round(r.width * d); th2 = Math.round(r.height * d); tmCv.width = tw2; tmCv.height = th2; tDraw(); };
    const tro = new ResizeObserver(tResize); tro.observe(tmCv); tResize();
    kills.push(() => { tro.disconnect(); cancelAnimationFrame(tRaf); });
    const stTmIn = ScrollTrigger.create({
      trigger: "[data-tm]", start: "top bottom", end: "top top",
      onUpdate: (s) => {
        const m = (1 - s.progress) * cm();
        tmInner.style.clipPath = `inset(${m.toFixed(1)}px round 10px)`;
        tmCv.style.transform = `scale(${1 + (1 - s.progress) * 0.05})`;
      },
    });
    const stTm = ScrollTrigger.create({ trigger: "[data-tm-seq]", start: "top top", end: "bottom bottom", onUpdate: (s) => { tp = s.progress; tDraw(); } });
    kills.push(() => { stTmIn.kill(); stTm.kill(); });

    /* ---------- camp: night falls, sky title, clouds drift, campfire ---------- */
    const campOv = $("[data-camp-ov]"), campTitle = $("[data-camp-title]");
    const stCampIn = ScrollTrigger.create({ trigger: "[data-camp]", start: "top bottom", end: "top top", onUpdate: (s) => { campOv.style.opacity = String(s.progress); campTitle.style.setProperty("--pr", String(s.progress)); } });
    kills.push(() => stCampIn.kill());
    const campLines = $$(".camp_title > span > span");
    const twCamp = gsap.fromTo(campLines, { yPercent: RM ? 0 : 105 }, { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12, paused: RM, scrollTrigger: RM ? undefined : { trigger: campTitle, start: "top 80%", toggleActions: "play none none reverse" } });
    kills.push(() => { twCamp.scrollTrigger?.kill(); twCamp.kill(); });
    if (!RM) {
      $$("[data-speed]").forEach((el) => {
        const sp = parseFloat(el.dataset.speed!);
        const t = gsap.fromTo(el, { y: () => innerHeight * sp * 2 }, { y: () => -innerHeight * sp * 2, ease: "none", scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
        kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
      });
      const badge = $("[data-camp-badge]");
      const tb = gsap.to(badge, { rotation: 360, ease: "none", scrollTrigger: { trigger: "[data-camp]", start: "top bottom", end: "bottom top", scrub: true } });
      kills.push(() => { tb.scrollTrigger?.kill(); tb.kill(); });
    }
    const campCine = makeCinema($<HTMLCanvasElement>("[data-camp-cv]"), {
      still: RM, flicker: 0.5, vignette: 0.2, xfade: 0,
      shots: [{ src: img("camp-fg.jpg"), dur: 30, from: [1.0, 0.5, 0.62], to: [1.08, 0.48, 0.66], lights: [[0.41, 0.86, 0.06], [0.62, 0.7, 0.05]] }],
      particles: { count: 36, mode: "embers", size: 1.6, color: "rgba(255,150,60,.9)", area: [0.37, 0.55, 0.46, 0.9] },
      lightColor: "255,150,70",
    });
    kills.push(() => campCine.kill());

    /* ---------- reveal event: recap player + photo rail ---------- */
    const player = $("[data-player]");
    const pc = makeCinema($<HTMLCanvasElement>("[data-player-cv]"), {
      paused: true, still: RM, vignette: 0.25, xfade: 0.9,
      shots: EVENT.film.map((s, i) => ({ src: img(s), dur: 4, from: [1.04, 0.5, 0.5] as [number, number, number], to: [1.16, i % 2 ? 0.35 : 0.65, 0.5] as [number, number, number] })),
    });
    kills.push(() => pc.kill());
    const ptime = $("[data-player-time]"), pfill = $("[data-player-fill]");
    let playing = false, pRaf = 0;
    const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    const pTick = () => {
      const t = pc.time % pc.duration, share = t / pc.duration;
      ptime.textContent = `${fmt(share * 115)} / 1:55`; pfill.style.transform = `scaleX(${share})`;
      pRaf = playing ? requestAnimationFrame(pTick) : 0;
    };
    const toggle = () => {
      playing = !playing; player.classList.toggle("is-playing", playing); player.classList.add("is-started");
      if (playing) { pc.play(); pTick(); } else { pc.pause(); }
    };
    $$("[data-player-toggle]").forEach((b) => b.addEventListener("click", toggle));
    const evPlay = $("[data-ev-play]");
    const onEvPlay = () => { goto(player); if (!playing) setTimeout(toggle, 400); };
    evPlay.addEventListener("click", onEvPlay);
    kills.push(() => { $$("[data-player-toggle]").forEach((b) => b.removeEventListener("click", toggle)); evPlay.removeEventListener("click", onEvPlay); cancelAnimationFrame(pRaf); });

    const track = $("[data-car-track]"), vp = $("[data-car-vp]");
    let cx = 0;
    const maxX = () => Math.max(0, track.scrollWidth - vp.clientWidth);
    const setX = (x: number, anim = true) => { cx = Math.max(0, Math.min(maxX(), x)); gsap.to(track, { x: -cx, duration: anim ? 0.8 : 0, ease: "power3.out" }); };
    const stepW = () => (track.firstElementChild as HTMLElement).offsetWidth + 4;
    const prev = () => setX(cx - stepW() * 2), next = () => setX(cx + stepW() * 2);
    $("[data-car-prev]").addEventListener("click", prev); $("[data-car-next]").addEventListener("click", next);
    let dragX = -1, dragC = 0;
    const pd = (e: PointerEvent) => { dragX = e.clientX; dragC = cx; vp.setPointerCapture(e.pointerId); };
    const pm = (e: PointerEvent) => { if (dragX < 0) return; cx = Math.max(0, Math.min(maxX(), dragC - (e.clientX - dragX))); gsap.set(track, { x: -cx }); };
    const pu = () => { dragX = -1; };
    vp.addEventListener("pointerdown", pd); vp.addEventListener("pointermove", pm); vp.addEventListener("pointerup", pu); vp.addEventListener("pointercancel", pu);
    kills.push(() => { vp.removeEventListener("pointerdown", pd); vp.removeEventListener("pointermove", pm); vp.removeEventListener("pointerup", pu); vp.removeEventListener("pointercancel", pu); });

    /* ---------- scroll reveals, product tiles ---------- */
    $$("[data-rv]").forEach((el, i) => {
      if (RM) return;
      const t = gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: (i % 3) * 0.08, scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" } });
      kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
    });
    $$("[data-ptile-img]").forEach((im) => {
      const t = gsap.fromTo(im, { scale: 1.05 }, { scale: 1, ease: "none", scrollTrigger: { trigger: im.closest("[data-ptile]"), start: "top bottom", end: "center center", scrub: true } });
      kills.push(() => { t.scrollTrigger?.kill(); t.kill(); });
    });
    const low = $(".ptile.-low");
    if (!RM && low) {
      const mmTile = gsap.matchMedia();
      mmTile.add("(min-width: 768px)", () => { gsap.fromTo(low, { y: 60 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".duo_grid", start: "top bottom", end: "bottom top", scrub: true } }); });
      kills.push(() => mmTile.revert());
    }

    /* ---------- footer poster: rises out from under the footer, marquee runs ---------- */
    const poster = $("[data-poster]"), pdim = $("[data-poster-dim]"), mq = $("[data-poster-mq]");
    const tPoster = gsap.fromTo(".poster_content", { yPercent: RM ? 0 : -45 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: poster, start: "top bottom", end: "bottom bottom", scrub: true, onUpdate: (s) => { pdim.style.opacity = String(0.75 - s.progress * 0.75); } } });
    kills.push(() => { tPoster.scrollTrigger?.kill(); tPoster.kill(); });
    if (!RM) {
      let mx = 0, vel = 0;
      const mqTick = () => {
        const w = (mq.firstElementChild as HTMLElement).offsetWidth || 1;
        const v = lenis ? lenis.velocity : 0;
        vel += (v - vel) * 0.1;
        mx -= 1.1 + Math.abs(vel) * 0.4;
        if (mx <= -w) mx += w;
        mq.style.transform = `translate3d(${mx}px,0,0)`;
      };
      gsap.ticker.add(mqTick);
      kills.push(() => gsap.ticker.remove(mqTick));
    }

    const onLoad = () => ScrollTrigger.refresh();
    on("load", onLoad);
    const tRef = setTimeout(() => ScrollTrigger.refresh(), 600);
    kills.push(() => clearTimeout(tRef));

    return () => { kills.reverse().forEach((k) => k()); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, [lock]);

  return (
    <div className="ridgeback" ref={root}>
      <Header />
      <Menu />
      <main>
        <Hero />
        <Film />
        <Viewfinder />
        <Treadmill />
        <Camp />
        <Event />
        <Duo />
        <Haul />
      </main>
      <Footer />
      <Reserve onLock={lock} />
    </div>
  );
}
