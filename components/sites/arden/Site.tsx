"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { makeFilmStack, type FilmStack, type StackLayout } from "@/lib/patterns/film-stack";
import { makeSliceText, type SliceText } from "@/lib/patterns/slice-text";
import { BRAND, FILMS, img } from "./content";
import { Case, Cursor, Legal, Nav, Preloader, Reel, Tutorial } from "./Sections";
import { makeEases, makeSfx, roll } from "./motion";

/* frame geometry measured on the reference at 1280x800: 1158x584 frames, 96px gaps, 30px corners */
function layout(vw: number, vh: number): StackLayout {
  if (vw < 768) return { w: vw, h: vh, step: vh + 10, radius: 0 };
  const ratio = 584 / 1158;
  let w = vw - 2 * Math.round(vw * (61 / 1280)), h = w * ratio;
  const maxH = vh * 0.73;
  if (h > maxH) { h = maxH; w = h / ratio; }
  // on screen the frames sit 36px apart and the centred one hangs 32px low (clear of the nav)
  return { w: Math.round(w), h: Math.round(h), step: Math.round(h * (612 / 575)), radius: Math.round(w * (30 / 1158)), y: Math.round(h * (32 / 584)) };
}

function webglOK() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const params = new URLSearchParams(location.search);
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    makeEases();
    const ctx = gsap.context(() => {}, R);
    kills.push(() => ctx.revert());
    const sfx = makeSfx();
    kills.push(() => sfx.destroy());
    $$(".tk,.ar-tut,.ar-case,.ar-pre,.ar-legal").forEach((e) => e.setAttribute("data-no-drag", ""));

    const items = $$("[data-item]");
    const frames = items.map((it) => $("[data-frame]", it));
    const contents = items.map((it) => $("[data-content]", it));
    const rvs = items.map((it) => $$("[data-rv]", it));
    const titles: SliceText[] = items.map((it) => makeSliceText($("[data-title]", it), { slices: 6, dur: 1.15, stagger: 0.05, ease: "arOut" }));
    kills.push(() => titles.forEach((t) => t.destroy()));

    /* ---------- ticket: current film ---------- */
    const tkTitle = $("[data-tk-title]"), tkCat = $("[data-tk-cat]"), tkYear = $("[data-tk-year]"), tkMin = $("[data-tk-min]"), tkThumb = $("[data-tk-thumb]");
    const rows = $$("[data-go]");
    let current = 0;
    function setTicket(i: number) {
      const f = FILMS[i];
      roll(tkTitle, f.title); roll(tkCat, f.category, 0.04); roll(tkYear, f.year, 0.08); roll(tkMin, String(f.minutes), 0.12);
      gsap.timeline().to(tkThumb, { yPercent: -110, duration: 0.3, ease: "power2.in" })
        .add(() => { tkThumb.style.backgroundImage = `url(${img(f.photo)})`; })
        .fromTo(tkThumb, { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: "arOut" });
      rows.forEach((r, k) => r.classList.toggle("is-current", k === i));
    }
    rows[0].classList.add("is-current");

    /* ---------- active film: title slices + copy rise ---------- */
    let live = false;
    function reveal(i: number, delay = 0) {
      titles[i].show(delay + 0.05);
      gsap.fromTo(rvs[i], { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.1, ease: "arOut", stagger: 0.05, delay, overwrite: true });
    }
    function conceal(i: number) {
      titles[i].hide();
      gsap.to(rvs[i], { autoAlpha: 0, y: -14, duration: 0.35, ease: "power2.in", stagger: 0.02, overwrite: true });
    }
    function setActive(i: number, prev: number) {
      current = i;
      setTicket(i);
      if (!live) return;
      if (prev !== i) conceal(prev);
      reveal(i, 0.12);
    }

    /* ---------- menus (ticket panels) ---------- */
    let open: null | "small" | "main" = null;
    let stack: FilmStack | null = null;
    const smallBtn = $("[data-small-toggle]"), mainBtn = $("[data-main-toggle]");
    function setMenu(k: null | "small" | "main") {
      if (k === open) k = null;
      open = k;
      R.classList.toggle("is-small", k === "small");
      R.classList.toggle("is-main", k === "main");
      smallBtn.setAttribute("aria-expanded", String(k === "small"));
      mainBtn.setAttribute("aria-expanded", String(k === "main"));
      stack?.setEnabled(!k && !caseOpen);
      if (k) sfx.menu();
    }
    const onSmall = () => setMenu("small"), onMain = () => setMenu("main");
    smallBtn.addEventListener("click", onSmall); mainBtn.addEventListener("click", onMain);
    kills.push(() => { smallBtn.removeEventListener("click", onSmall); mainBtn.removeEventListener("click", onMain); });
    rows.forEach((r) => r.addEventListener("click", () => {
      const i = +r.dataset.go!;
      setMenu(null);
      if (stack) stack.goTo(i);
      else items[i].scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "center" });
    }));
    $$("[data-menu-link], .tk-legal a, .tk-social a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); setMenu(null); }));
    $("[data-home]").addEventListener("click", (e) => { e.preventDefault(); setMenu(null); if (caseOpen) closeCase(); stack?.goTo(0); });
    const sound = document.createElement("button");
    sound.type = "button"; sound.className = "tk-sound"; sound.setAttribute("data-a", "");
    const paintSound = () => { sound.textContent = `Sound ${sfx.muted ? "off" : "on"}`; };
    paintSound();
    sound.addEventListener("click", () => { sfx.unlock(); sfx.setMuted(!sfx.muted); paintSound(); });
    $(".tk-social").appendChild(sound);
    on("keydown", (e) => { if (e.key === "Escape") { if (open) setMenu(null); else if (caseOpen) closeCase(); } });
    const onRootDown = (e: PointerEvent) => { if (open && !(e.target as HTMLElement).closest(".tk")) setMenu(null); };
    R.addEventListener("pointerdown", onRootDown, true);
    kills.push(() => R.removeEventListener("pointerdown", onRootDown, true));

    /* ---------- hover ticks ---------- */
    const onOver = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-sfx]");
      const from = (e.relatedTarget as HTMLElement | null)?.closest?.("[data-sfx]");
      if (t && t !== from && e.pointerType === "mouse") sfx.tick();
    };
    R.addEventListener("pointerover", onOver);
    kills.push(() => R.removeEventListener("pointerover", onOver));

    /* ---------- case study overlay ---------- */
    let caseOpen = false, caseIdx = 0, caseLenis: Lenis | null = null, caseSlices: SliceText | null = null;
    const cs = $("[data-case]"), csWrap = $("[data-case-wrap]"), csContent = $("[data-case-content]");
    const csTitle = $("[data-case-title]"), csImg = $<HTMLImageElement>("[data-case-img]"), veil = $("[data-veil]");
    function fillCase(i: number) {
      const f = FILMS[i];
      caseIdx = i;
      csImg.src = img(f.photo);
      $("[data-case-cat]").textContent = f.category;
      caseSlices?.destroy();
      csTitle.innerHTML = f.lines.map((l) => `<span class="cs-title_l">${l}</span>`).join("");
      caseSlices = RM ? null : makeSliceText(csTitle, { slices: 6, dur: 1.2, ease: "arOut" });
      $("[data-case-syn]").textContent = f.synopsis;
      $("[data-case-facts]").innerHTML = [["Director", f.director], ["Producer", f.producers], ["Year", f.year], ["Running time", `${f.minutes} min`], ["Support", f.award]]
        .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
      $("[data-case-crew]").innerHTML = f.crew.map((c) => `<div class="cs-card"><p>${c.role}</p><h3>${c.name}</h3></div>`).join("");
      csWrap.scrollTop = 0; caseLenis?.scrollTo(0, { immediate: true });
    }
    function openCase(i: number) {
      if (caseOpen) return;
      caseOpen = true;
      setMenu(null);
      stack?.setEnabled(false);
      hideTut();
      gsap.timeline()
        .to(veil, { autoAlpha: 1, duration: RM ? 0.01 : 0.4, ease: "power2.inOut" })
        .add(() => {
          fillCase(i);
          cs.setAttribute("aria-hidden", "false");
          R.classList.add("is-case");
          if (FINE && !RM && !caseLenis) { caseLenis = new Lenis({ wrapper: csWrap, content: csContent, duration: 1.2 }); }
          caseSlices?.show(0.25);
        })
        .to(veil, { autoAlpha: 0, duration: RM ? 0.01 : 0.6, ease: "power2.out" }, "+=0.15");
    }
    function closeCase() {
      if (!caseOpen) return;
      gsap.timeline()
        .to(veil, { autoAlpha: 1, duration: RM ? 0.01 : 0.35, ease: "power2.inOut" })
        .add(() => {
          caseOpen = false;
          R.classList.remove("is-case");
          cs.setAttribute("aria-hidden", "true");
          caseLenis?.destroy(); caseLenis = null;
          if (stack) { stack.goTo(caseIdx, true); stack.setEnabled(!open); }
          else items[caseIdx].scrollIntoView({ block: "center" });
        })
        .to(veil, { autoAlpha: 0, duration: RM ? 0.01 : 0.6, ease: "power2.out" }, "+=0.1");
    }
    kills.push(() => { caseLenis?.destroy(); caseSlices?.destroy(); });
    $$("[data-explore]").forEach((b) => b.addEventListener("click", () => openCase(+b.dataset.explore!)));
    $("[data-case-close]").addEventListener("click", closeCase);
    $("[data-case-next]").addEventListener("click", () => {
      const n = (caseIdx + 1) % FILMS.length;
      gsap.timeline().to(csContent, { autoAlpha: 0, duration: 0.3 }).add(() => { fillCase(n); caseSlices?.show(0.1); }).to(csContent, { autoAlpha: 1, duration: 0.5 });
    });

    /* ---------- tutorial ---------- */
    const tut = $("[data-tut]"), tips = $$("[data-tip]");
    let tipTimer = 0, tipI = 0, tutShown = false;
    function showTut() {
      if (params.get("tut") === "0" || tutShown) return;
      tutShown = true;
      R.classList.add("is-tut");
      gsap.set(tips, { yPercent: 110 }); gsap.set(tips[0], { yPercent: 0 });
      let cycles = 0;
      tipTimer = window.setInterval(() => {
        const a = tips[tipI]; tipI = (tipI + 1) % tips.length; const b = tips[tipI];
        gsap.to(a, { yPercent: -110, duration: 0.5, ease: "power2.in" });
        gsap.fromTo(b, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "arOut", delay: 0.2 });
        if (tipI === 0 && ++cycles >= 2) hideTut();
      }, 2900);
    }
    function hideTut() { R.classList.remove("is-tut"); clearInterval(tipTimer); }
    kills.push(() => clearInterval(tipTimer));
    $("[data-tut-close]").addEventListener("click", hideTut);

    /* ---------- static page: reduced motion, ?static=1 or no WebGL ---------- */
    const STATIC = RM || params.get("static") === "1" || !webglOK();
    if (STATIC) {
      R.classList.add("is-static");
      live = true;
      titles.forEach((t) => t.set(true));
      rvs.flat().forEach((e) => { e.style.opacity = "1"; e.style.visibility = "visible"; });
      // ticket follows the film nearest the middle of the screen
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { const i = +(e.target as HTMLElement).dataset.item!; if (i !== current) { current = i; setTicket(i); } }
      }), { rootMargin: "-45% 0px -45% 0px" });
      items.forEach((it) => io.observe(it));
      kills.push(() => io.disconnect());
      return () => kills.forEach((k) => k());
    }

    /* ---------- the WebGL reel ---------- */
    rvs.flat().forEach((e) => { e.style.visibility = "hidden"; e.style.opacity = "0"; });
    let lastW = 0, lastH = 0;
    const cursorEl = $("[data-cursor-el]"), cursorIn = $("[data-cursor-in]");
    try {
      stack = makeFilmStack($<HTMLCanvasElement>("[data-gl]"), {
        images: FILMS.map((f) => img(f.photo)),
        layout,
        dpr: 1.5,
        bulge: innerWidth < 768 ? 0.02 : 0.035,
        grain: 0.085,
        vignette: 0.6,
        input: R,
        onFrame: ({ offsets, layout: L }) => {
          if (L.w !== lastW || L.h !== lastH) {
            lastW = L.w; lastH = L.h;
            R.style.setProperty("--fw", `${L.w}px`); R.style.setProperty("--fh", `${L.h}px`); R.style.setProperty("--fr", `${L.radius}px`);
            R.style.setProperty("--k", String(L.w / 1158));
          }
          const vh = innerHeight;
          for (let k = 0; k < items.length; k++) {
            const y = offsets[k], vis = Math.abs(y) < vh / 2 + L.h / 2 + 4;
            items[k].style.visibility = vis ? "visible" : "hidden";
            if (!vis) continue;
            items[k].style.transform = `translate3d(0, ${(y + (L.y ?? 0)).toFixed(2)}px, 0)`;
            // copy drifts a little inside its frame, like the reference
            contents[k].style.transform = `translate3d(0, ${(-y / L.step * L.h * 0.14).toFixed(2)}px, 0)`;
          }
        },
        onIndex: (i, prev) => setActive(i, prev),
        onDrag: (d, dir) => {
          cursorEl.classList.toggle("is-drag", d);
          cursorEl.classList.toggle("is-up", dir < 0);
          cursorEl.classList.toggle("is-down", dir > 0);
        },
      });
    } catch {
      R.classList.add("is-static");
      titles.forEach((t) => t.set(true));
      rvs.flat().forEach((e) => { e.style.opacity = "1"; e.style.visibility = "visible"; });
      return () => kills.forEach((k) => k());
    }
    kills.push(() => stack?.destroy());
    stack.setEnabled(false);

    /* ---------- cursor: a ring that trails the pointer ---------- */
    if (FINE) {
      const p = { x: innerWidth / 2, y: innerHeight / 2 }, c = { ...p };
      let hide = true;
      const xTo = gsap.quickSetter(cursorEl, "x", "px"), yTo = gsap.quickSetter(cursorEl, "y", "px");
      on("pointermove", (e) => {
        p.x = e.clientX; p.y = e.clientY;
        const h = !live || !!(e.target as HTMLElement).closest("[data-cursor='hide'],.tk,.ar-case,.ar-tut");
        if (h !== hide) { hide = h; cursorIn.classList.toggle("is-hidden", h); }
      });
      document.documentElement.addEventListener("pointerleave", () => { hide = true; cursorIn.classList.add("is-hidden"); });
      const tick = () => { c.x += (p.x - c.x) * 0.2; c.y += (p.y - c.y) * 0.2; xTo(c.x); yTo(c.y); };
      gsap.ticker.add(tick);
      kills.push(() => gsap.ticker.remove(tick));
    } else cursorEl.style.display = "none";

    /* ---------- intro: wordmark, stripe flash, ENTER, reel whoosh ---------- */
    const pre = $("[data-pre]"), bars = $$("[data-pre-bars] i"), preBtn = $("[data-pre-btn]");
    const markSlices = makeSliceText($(".ar-logo_w", $("[data-pre-mark]")), { slices: 8, dur: 1.4, stagger: 0.05, ease: "arOut" });
    kills.push(() => markSlices.destroy());
    const nav = $$(".ar-nav_logo, .tk, [data-legal]");
    gsap.set(nav, { autoAlpha: 0, y: -16 });
    const flash = (tl: gsap.core.Timeline, at: number | string, hold = 0.25) =>
      tl.fromTo(bars, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: 0.38, ease: "arInOut", stagger: { each: 0.018, from: "center" } }, at)
        .to(bars, { scaleY: 0, transformOrigin: "50% 100%", duration: 0.38, ease: "arInOut", stagger: { each: 0.018, from: "edges" } }, `>+${hold}`);

    function begin() {
      live = true;
      R.classList.add("is-live");
      gsap.to(nav, { autoAlpha: 1, y: 0, duration: 1, ease: "arOut", stagger: 0.08, clearProps: "transform" });
      stack!.setEnabled(!open && !caseOpen);
      reveal(stack!.index, 0);
    }

    if (params.get("skip") === "1") {
      pre.style.display = "none";
      gsap.set(nav, { autoAlpha: 1, y: 0 });
      begin();
      gsap.delayedCall(0.6, showTut);
    } else {
      const intro = gsap.timeline({ delay: 0.3 });
      intro.add(() => { markSlices.show(); })
        .fromTo(".arden .ar-pre .ar-logo_s", { autoAlpha: 0, letterSpacing: "1.5em" }, { autoAlpha: 1, letterSpacing: "0.9em", duration: 1.6, ease: "arOut" }, 0.35)
        .fromTo(preBtn, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, ease: "arOut" }, 0.8);
      flash(intro, 1.7);
      const enter = () => {
        sfx.unlock(); sfx.whoosh(5);
        intro.progress(1).kill();
        preBtn.style.pointerEvents = "none";
        const burn = { v: 0 };
        const tl = gsap.timeline();
        flash(tl, 0, 0.05);
        tl.add(() => {
          stack!.whoosh(1, 5200, 0);
          // light-struck leader: flares that die down as the reel slows
          const set = () => { stack!.burn = burn.v; };
          gsap.timeline({ onUpdate: set })
            .fromTo(burn, { v: 1 }, { v: 0.35, duration: 0.6, ease: "power1.out", onUpdate: set })
            .to(burn, { v: 0.95, duration: 0.35, ease: "power2.in", onUpdate: set })
            .to(burn, { v: 0.2, duration: 1.1, ease: "power1.out", onUpdate: set })
            .to(burn, { v: 0.5, duration: 0.4, ease: "sine.inOut", onUpdate: set })
            .to(burn, { v: 0, duration: 1.8, ease: "power2.out", onUpdate: set });
        }, 0.4)
          .to(pre, { autoAlpha: 0, duration: 0.5, ease: "power1.out" }, 0.45)
          .add(begin, 5.2)
          .add(showTut, 5.9);
      };
      $("[data-enter]").addEventListener("click", enter, { once: true });
    }

    return () => kills.forEach((k) => k());
  }, []);

  return (
    <div className="arden" ref={root}>
      <canvas className="ar-gl" data-gl aria-hidden="true" />
      <Reel />
      <Nav />
      <Cursor />
      <Tutorial />
      <Case />
      <div className="ar-veil" data-veil aria-hidden="true" />
      <Legal />
      <Preloader />
      <span className="ar-sr">{BRAND.name} {BRAND.sub}</span>
    </div>
  );
}
