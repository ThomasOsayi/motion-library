"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { chapterRail, chromeZones } from "@/lib/patterns/chapter-rail";
import { wordOrbit } from "@/lib/patterns/word-orbit";
import { makeTyper } from "@/lib/patterns/typer";
import { layerDissolve, type DissolveLayer } from "@/lib/patterns/layer-dissolve";
import { pointerParallax, pointerState } from "@/lib/patterns/pointer-parallax";
import { Chrome, Footer, Main } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** rasterise an inline SVG prop so the WebGL stage can burn it with the rest of the collage */
function svgCanvas(svg: SVGSVGElement | null, w: number) {
  const c = document.createElement("canvas");
  if (!svg) return c;
  const vb = svg.viewBox.baseVal; const h = Math.round((w * vb.height) / vb.width);
  c.width = w; c.height = h;
  const xml = new XMLSerializer().serializeToString(svg).replace("<svg", `<svg width="${w}" height="${h}"`);
  const im = new Image();
  im.onload = () => { c.getContext("2d")!.drawImage(im, 0, 0, w, h); c.dataset.ready = "1"; c.dispatchEvent(new Event("ready")); };
  im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(xml);
  return c;
}

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const desk = () => innerWidth >= 1024;
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";
    if (RM) R.classList.add("is-static");

    /* ---------- smooth scroll ---------- */
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    const go = (el: HTMLElement | number) => {
      if (lenis) lenis.scrollTo(el, { duration: 1.6 });
      else if (typeof el === "number") scrollTo({ top: el, behavior: RM ? "auto" : "smooth" });
      else el.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    const lock = (v: boolean) => { document.documentElement.classList.toggle("relay-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };

    /* ---------- anchors ---------- */
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a || a.hasAttribute("data-rail-link")) return;
      e.preventDefault(); closeAll();
      const id = a.hash.slice(1);
      if (a.hasAttribute("data-backnav")) { const ch = a.closest<HTMLElement>("[data-ch]"); const link = R.querySelector<HTMLElement>(`[data-target="${ch?.id}"]`); if (desk() && link) link.focus(); else go(0); return; }
      if (!id || id === "top") { go(0); return; }
      const t = document.getElementById(id); if (t) go(t);
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));

    /* ---------- menus: editions dropdown, search, phone menu ---------- */
    const dd = $("[data-dd]"), ddBtn = $("[data-dd-btn]");
    const search = $("[data-search]"), sInput = $<HTMLInputElement>("[data-search-input]");
    const menu = $("[data-menu]"), menuBtn = $("[data-menu-btn]");
    const setDD = (v: boolean) => { dd.classList.toggle("is-open", v); ddBtn.setAttribute("aria-expanded", String(v)); };
    const setMenu = (v: boolean) => {
      R.classList.toggle("menu-open", v); menu.setAttribute("aria-hidden", String(!v)); menuBtn.setAttribute("aria-expanded", String(v)); lock(v);
      if (v && !RM) gsap.fromTo($$(".menu__list > li, .menu__ch li", menu), { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.025 });
    };
    const setSearch = (v: boolean) => {
      search.classList.toggle("is-open", v); search.setAttribute("aria-hidden", String(!v));
      if (v) { setMenu(false); setDD(false); setTimeout(() => sInput.focus(), 60); lock(true); } else lock(false);
    };
    function closeAll() { setDD(false); if (search.classList.contains("is-open")) setSearch(false); if (R.classList.contains("menu-open")) setMenu(false); }
    ddBtn.addEventListener("click", (e) => { e.stopPropagation(); setDD(!dd.classList.contains("is-open")); });
    if (FINE) { dd.addEventListener("mouseenter", () => setDD(true)); dd.addEventListener("mouseleave", () => setDD(false)); }
    const docClick = (e: MouseEvent) => { if (!dd.contains(e.target as Node)) setDD(false); };
    document.addEventListener("click", docClick); kills.push(() => document.removeEventListener("click", docClick));
    $$("[data-search-open]").forEach((b) => b.addEventListener("click", () => setSearch(true)));
    $("[data-search-close]").addEventListener("click", () => setSearch(false));
    search.addEventListener("click", (e) => { if (e.target === search) setSearch(false); });
    menuBtn.addEventListener("click", () => setMenu(!R.classList.contains("menu-open")));
    $("[data-menu-dd]").addEventListener("click", (e) => (e.currentTarget as HTMLElement).parentElement!.classList.toggle("is-open"));
    $$(".menu__ch a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    const items = $$("[data-search-res] li"), empty = $("[data-search-empty]");
    const filter = () => {
      const q = sInput.value.trim().toLowerCase(); let n = 0;
      items.forEach((li) => { const hit = !q || li.dataset.text!.includes(q); li.hidden = !hit; if (hit) n++; });
      empty.style.display = n ? "none" : "block";
    };
    sInput.addEventListener("input", filter); filter();
    $$("[data-search-res] a").forEach((a) => a.addEventListener("click", () => setSearch(false)));
    on("keydown", (e) => {
      if (e.key === "Escape") closeAll();
      if ((e.key === "/" || (e.key === "k" && (e.metaKey || e.ctrlKey))) && document.activeElement !== sInput) { e.preventDefault(); setSearch(true); }
    });

    /* ---------- fixed chrome follows the colour zone under it ---------- */
    const hdr = $("[data-hdr]"), rail = $("[data-rail]");
    const railTitle = $("[data-rail-title]"), railList = $("[data-rail-list]"), railFoot = $("[data-rail-foot]");
    const zones = chromeZones([
      { el: hdr, y: () => 25, x: () => innerWidth / 2 },
      { el: railTitle, y: () => 90, x: () => 40 },
      { el: railList, y: () => innerHeight - 180, x: () => 40 },
      { el: railFoot, y: () => innerHeight - 30, x: () => 40 },
    ], R);
    kills.push(zones.kill);
    kills.push(chapterRail({ links: $$("[data-rail-link]"), sections: $$("[data-ch]"), probe: 0.5, scrollTo: (el) => go(el) }));

    /* ---------- dashboards: run only while visible; typers ---------- */
    const typers = new Map<HTMLElement, ReturnType<typeof makeTyper>>();
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const el = e.target as HTMLElement;
      el.classList.toggle("is-on", e.isIntersecting);
      $$<HTMLElement>("[data-typer],[data-typer-list]", el).forEach((t) => {
        if (e.isIntersecting && !typers.has(t)) {
          const list = t.dataset.typerList ? t.dataset.typerList.split("|") : [t.dataset.typer!];
          typers.set(t, makeTyper(t, list.length > 1 ? list : [list[0], list[0]], { type: RM ? 0 : 34, back: 14, hold: 2600, start: 700 }));
        }
        typers.get(t)?.pause(!e.isIntersecting);
      });
    }), { rootMargin: "0px 0px -8% 0px" });
    $$("[data-dash]").forEach((d) => io.observe(d));
    kills.push(() => { io.disconnect(); typers.forEach((t) => t.destroy()); });
    if (!RM) $$("[data-orbit]").forEach((o) => kills.push(wordOrbit(o, { radius: 0.46, aspect: desk() ? 2.0 : 1.05, speed: 0.1, links: 2, minScale: 0.36 })));

    // film thumbnails: a fake play bar
    $$("[data-film]").forEach((f) => {
      let tw: gsap.core.Tween | null = null; const bar = $("[data-film-bar]", f);
      f.addEventListener("click", () => {
        const p = f.classList.toggle("is-playing");
        if (p) tw = gsap.to(bar, { scaleX: 1, duration: 18, ease: "none", onComplete: () => { f.classList.remove("is-playing"); gsap.set(bar, { scaleX: 0 }); } });
        else tw?.pause();
      });
    });

    /* ---------- collages lean with the cursor ---------- */
    $$("[data-parallax]").forEach((p) => kills.push(pointerParallax(p, { ease: 0.055, yRatio: 0.55 })));

    /* ---------- hero: WebGL collage that burns open into the first chapter ---------- */
    const hs = $("[data-hs]"), cv = $<HTMLCanvasElement>("[data-hs-cv]"), stat = $("[data-hs-static]");
    const firstOp = $(".ch--first [data-op]");
    const HW = { l: [641, 634], r: [1200, 460] };
    const layout = (W: number, H: number, p: number, t: number) => {
      const d = W >= 1024;
      const close = smooth(0, 0.72, p);
      const gap = d ? lerp(64, 3, close) : lerp(40, 2, close);
      const tipY = d ? H * 0.4 : H * 0.47;
      const tipX = d ? W * 0.47 : W * 0.5;
      const lh = d ? Math.min(H * 0.56, W * 0.37) : Math.min(H * 0.3, W * 0.62);
      const lw = lh * HW.l[0] / HW.l[1];
      const rw = d ? Math.min(W * 0.52, H * 0.9) : W * 0.92, rh = rw * HW.r[1] / HW.r[0];
      const bob = Math.sin(t * 0.8) * 4 * (1 - smooth(0.45, 0.68, p));
      const L = { x: tipX - gap / 2 - 0.997 * lw, y: tipY - 0.524 * lh + bob, w: lw, h: lh };
      const Rr = { x: tipX + gap / 2 - 0.0025 * rw, y: tipY - 0.633 * rh - bob * 0.6, w: rw, h: rh };
      return { L, R: Rr, tip: { x: tipX, y: tipY } };
    };
    const cover = (W: number, H: number, k: number, ar = 1.6) => { const w = Math.max(W * k, H * k * ar); const h = w / ar; return { x: (W - w) / 2, y: (H - h) / 2, w, h }; };
    let P = 0; // hero progress in viewport heights
    const deckSvg = $<SVGSVGElement>(".hs__deck"), cupSvg = $<SVGSVGElement>(".hs__cup"), bagSvg = $<SVGSVGElement>(".hs__bag");
    const deckC = svgCanvas(deckSvg, 512), cupC = svgCanvas(cupSvg, 160), bagC = svgCanvas(bagSvg, 300);
    let fx: ReturnType<typeof layerDissolve> = null;
    const useGL = !RM && (() => { try { return !!document.createElement("canvas").getContext("webgl"); } catch { return false; } })();
    if (useGL) {
      const layers: DissolveLayer[] = [
        { src: "/relay/hero-sky.jpg", depth: 8, get: (W, H) => cover(W, H, 1.06) },
        { src: "/relay/hero-land.webp", depth: 16, get: (W, H) => cover(W, H, 1.09) },
        { src: "/relay/hero-fig-l.webp", depth: 28, get: (W, H, t) => layout(W, H, P, t).L },
        { src: cupC, depth: 30, get: (W, H, t) => { const L = layout(W, H, P, t).L; const s = L.w * 0.1; return { x: L.x + L.w * 0.08, y: L.y + L.h * 0.36, w: s, h: s * 1.375, rot: -0.18 }; } },
        { src: deckC, depth: 36, get: (W, H, t) => {
          const L = layout(W, H, P, t).L; const f = smooth(0.08, 0.62, P); const pop = Math.sin(f * Math.PI);
          const w = L.w * 0.62, h = w * 0.3;
          return { x: L.x + L.w * 0.0 + f * L.w * 0.06, y: L.y + L.h * 0.9 - pop * L.h * 0.12, w, h, rot: lerp(-0.42, -0.08, f) + pop * 0.5, sy: Math.cos(f * Math.PI * 2) * (1 - pop * 0.1) || 0.02 };
        } },
        { src: "/relay/hero-fig-r.webp", depth: 32, get: (W, H, t) => layout(W, H, P, t).R },
        { src: bagC, depth: 38, get: (W, H, t) => { const Rr = layout(W, H, P, t).R; const s = Rr.w * 0.12; return { x: Rr.x + Rr.w * 0.58, y: Rr.y + Rr.h * 0.56, w: s, h: s * 170 / 150, rot: 0.12 + Math.sin(t * 1.3) * 0.06 }; } },
      ];
      let ready = 0;
      const tryStart = () => { if (++ready < 3) return; fx = layerDissolve(cv, layers, { dpr: 1.5, onReady: () => { hs.classList.add("gl-ready"); } }); if (!fx) hs.classList.add("no-gl"); else fx.start(); };
      [deckC, cupC, bagC].forEach((c) => (c.dataset.ready ? tryStart() : c.addEventListener("ready", tryStart, { once: true })));
      kills.push(() => fx?.kill());
    } else {
      hs.classList.add("no-gl");
      if (!RM) kills.push(pointerParallax(stat, { ease: 0.05, yRatio: 0.55 }));
    }

    /* the hero frame on desktop: title + list fly into the rail */
    const frame = $("[data-frame]"), sub = $("[data-rail-sub]");
    const dock = (p: number) => {
      const d = desk();
      R.classList.toggle("in-hero", p < 0.98);
      if (!d) return;
      const W = innerWidth, H = innerHeight;
      const fw = 340, fh = 465, fx0 = W / 2 - fw / 2, fy0 = H / 2 - fh / 2 + 0;
      const k = RM ? (p > 0.15 ? 1 : 0) : smooth(0.04, 0.2, p);
      const tr = railTitle.getBoundingClientRect(); const tl0 = railTitle.offsetLeft, tt0 = railTitle.offsetTop;
      void tr;
      const lt0 = railList.offsetTop, ll0 = railList.offsetLeft;
      railTitle.style.transform = `translate(${(fx0 + 20 - tl0) * (1 - k)}px, ${(fy0 + 21 - tt0) * (1 - k)}px)`;
      railList.style.transform = `translate(${(fx0 + 20 - ll0) * (1 - k)}px, ${(fy0 + 243 - lt0) * (1 - k)}px)`;
      railList.style.width = `${lerp(300, 146, k)}px`;
      sub.style.transform = `translate(${fx0 + 20 - sub.offsetLeft}px, ${fy0 + 194 - sub.offsetTop - k * 30}px)`;
      sub.style.opacity = String(1 - smooth(0.02, 0.1, p));
      frame.style.transform = `translate(${fx0}px, ${fy0}px) scale(${lerp(1, 0.94, k)})`;
      frame.style.width = `${fw}px`; frame.style.height = `${fh}px`;
      frame.style.opacity = String(1 - smooth(0.02, 0.12, p));
      railFoot.style.opacity = String(smooth(0.1, 0.2, p));
      R.classList.toggle("rail-docked", k > 0.98);
    };

    const pState = pointerState();
    let lastP = -1;
    const frameTick = () => {
      const y = lenis ? lenis.scroll : scrollY;
      P = y / innerHeight;
      if (Math.abs(P - lastP) > 0.0005) { dock(P); lastP = P; }
      if (fx) {
        fx.pointer(pState.x, pState.y);
        const W = innerWidth, H = innerHeight;
        const tip = layout(W, H, P, 0).tip;
        const maxR = Math.hypot(W, H) * 1.15;
        const flash = smooth(0.64, 0.76, P) * (1 - smooth(0.8, 1.0, P));
        const rad = P < 0.76 ? 0 : Math.pow(clamp((P - 0.78) / 0.6), 2.3) * maxR + 2;
        fx.set({ cx: tip.x, cy: tip.y, flash: flash * 1.2, radius: rad, sketch: smooth(0.84, 1.06, P), dark: smooth(0.84, 1.16, P) * 0.45, glitter: 1 - smooth(1.16, 1.32, P) });
        const live = P < 1.32;
        cv.style.opacity = String(1 - smooth(1.12, 1.3, P));
        if (live && !fx.running) fx.start(); else if (!live && fx.running) fx.stop();
        hs.style.visibility = live ? "visible" : "hidden";
      } else {
        stat.style.opacity = RM ? (P < 1 ? "1" : "0") : String(1 - smooth(0.7, 1.15, P));
        hs.style.visibility = P < 1.2 ? "visible" : "hidden";
      }
      // first chapter wakes from a sketch into colour
      firstOp.style.setProperty("--sk", String(RM ? 0 : 1 - smooth(1.05, 1.42, P)));
    };
    gsap.ticker.add(frameTick); kills.push(() => gsap.ticker.remove(frameTick));
    on("resize", () => { lastP = -1; });

    /* ---------- chapter stages: hide when covered, sketch overlay on arrival ---------- */
    const chs = $$("[data-ch]");
    const stageTick = () => {
      const H = innerHeight;
      chs.forEach((ch, i) => {
        const r = ch.getBoundingClientRect();
        if (r.bottom < -50 || r.top > H + 50) return;
        const paper = $(".paper", ch).getBoundingClientRect();
        const stage = $("[data-stage]", ch);
        const covered = paper.top <= 0;
        if (stage.dataset.cov !== String(covered)) { stage.dataset.cov = String(covered); stage.style.visibility = covered ? "hidden" : "visible"; }
        if (i > 0 && !RM) $("[data-op]", ch).style.setProperty("--sk", String(clamp((r.top - H * 0.12) / (H * 0.7))));
      });
    };
    gsap.ticker.add(stageTick); kills.push(() => gsap.ticker.remove(stageTick));

    if (RM) { return () => { kills.forEach((k) => k()); lock(false); }; }

    const ctx = gsap.context(() => {
      /* intro */
      gsap.timeline({ delay: 0.1 })
        .from(".hdr > *", { y: -12, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.06 }, 0.3)
        .fromTo(frame, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.out" }, 0.2)
        .from([railTitle, railList], { opacity: 0, duration: 1.2, ease: "power2.out", stagger: 0.12, clearProps: "opacity" }, 0.4);

      /* chapter titles: letters rise, taglines and films lift in */
      $$("[data-ch-title]").forEach((t) => {
        const txt = t.textContent || ""; t.setAttribute("aria-label", txt);
        t.innerHTML = txt.split("").map((c) => `<span class="chr" aria-hidden="true">${c === " " ? "&nbsp;" : c}</span>`).join("");
        gsap.from($$(".chr", t), { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.035, scrollTrigger: { trigger: t, start: "top 92%", once: true } });
      });
      $$(".ch__tag, .film, .ft__txt, .ft__cap, .grp__title, .list, .darkband__txt").forEach((el) => {
        gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      $$(".ft__media").forEach((el) => {
        gsap.from(el, { y: 70, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
      });
    }, R);
    kills.push(() => ctx.revert());

    const ro = new ResizeObserver(() => ScrollTrigger.refresh());
    ro.observe($("#main")); kills.push(() => ro.disconnect());
    requestAnimationFrame(() => { ScrollTrigger.refresh(); dock(0); });

    return () => { kills.forEach((k) => k()); lock(false); };
  }, []);

  return (
    <div className="relay" ref={root} id="top">
      <Chrome />
      <Main />
      <Footer />
    </div>
  );
}
