/* Groundwork motion: one builder for the whole page (created in DOM order so pins come first),
   rebuilt when the viewport width changes. */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { pathSampler, pathSlot, rideAlong, enterAlong, type Pt } from "@/lib/patterns/path-trail";
import { ringTrail } from "@/lib/patterns/ring-trail";

gsap.registerPlugin(ScrollTrigger, SplitText);

export type MotionApi = { kill(): void; lock(): void; unlock(): void; goChapter(n: number): void };
type Cb = {
  onChapter(n: number): void; onPast(b: boolean): void; onTop(b: boolean): void; onLightHead(b: boolean): void;
  onCine(b: boolean): void; onTheme(t: string): void; onDarkPill(b: boolean): void;
};

const qa = <T extends Element = HTMLElement>(s: string, r: ParentNode) => Array.from(r.querySelectorAll<T & Element>(s)) as unknown as T[];
const q = <T extends Element = HTMLElement>(s: string, r: ParentNode) => r.querySelector(s) as unknown as T;

/* the reference's motion presets */
const HEAD_FROM = { yPercent: 100, opacity: 0, rotation: 5, transformOrigin: "0% 100%" };
const HEAD_TO = { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.025, duration: 0.75, ease: "back.out(1.7)", overwrite: true };
const TEXT_FROM = { yPercent: 50, opacity: 0 };
const TEXT_TO = { yPercent: 0, opacity: 1, stagger: 0.1, duration: 0.75, ease: "back.out(1.7)", overwrite: true };
const EXIT = { opacity: 0, duration: 1, ease: "back.out(1.7)", overwrite: true };

type Rev = { enter(): void; exit(): void };
function reveal(el: HTMLElement, kind: "head" | "lines"): Rev {
  let parts: Element[];
  if (kind === "head") {
    const s = SplitText.create(el, { type: "words", mask: "words" });
    parts = s.words;
    gsap.set(parts, HEAD_FROM);
  } else {
    const s = SplitText.create(el, { type: "lines", mask: "lines" });
    parts = s.lines;
    gsap.set(parts, TEXT_FROM);
  }
  let on = false;
  return {
    enter() {
      if (on) return; on = true;
      if (kind === "head") gsap.fromTo(parts, HEAD_FROM, HEAD_TO);
      else gsap.fromTo(parts, TEXT_FROM, { ...TEXT_TO, delay: 0.25 });
    },
    exit() { if (!on) return; on = false; gsap.to(parts, EXIT); },
  };
}
const both = (rs: Rev[]): Rev => ({ enter: () => rs.forEach((r) => r.enter()), exit: () => rs.forEach((r) => r.exit()) });

export function buildMotion(root: HTMLElement, cb: Cb): MotionApi {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);
  const jump = Number(params.get("chapter") || 0);
  const skipIntro = RM || jump > 0 || params.has("skip");
  if (RM) root.classList.add("is-static");

  let lenis: Lenis | null = null;
  if (!RM) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
  }
  const tick = (t: number) => lenis?.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.config({ ignoreMobileResize: true });

  let ctx: gsap.Context | null = null;
  let introDone = skipIntro;
  let heroBuilt = false;
  const fadeIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); fadeIO.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  qa("[data-fade]", root).forEach((f) => (RM ? f.classList.add("in") : fadeIO.observe(f)));

  /* ---------- hero ---------- */
  const stage = q("[data-stage]", root), hero = q(".gw-hero", root), intro = q("[data-intro]", root);
  const title = q("[data-title]", root);
  const tlines = qa("[data-tline]", root);
  const p1 = qa(".gw-p1:not(.gw-under)", stage), u1 = qa(".gw-p1.gw-under", stage), p2 = qa(".gw-p2", stage);
  const svg1 = q<SVGSVGElement>("[data-path1]", root);
  const stem = q("[data-stem]", root);

  const buildHeroScroll = (c: gsap.Context) => c.add(() => {
    if (RM) return;
    heroBuilt = true;
    const s1 = pathSampler(svg1, svg1.querySelector("path")!);
    ScrollTrigger.create({ trigger: stage, start: "top top", endTrigger: intro, end: "bottom center", pin: stage, pinSpacing: false });
    gsap.fromTo(title, { scale: 1, opacity: 1 }, { scale: 0.75, opacity: 0, ease: "none", force3D: true, scrollTrigger: { trigger: hero, start: "center 90%", end: "center top", scrub: 0.5 } });
    gsap.fromTo(stem, { height: 56 }, { height: 164, ease: "none", immediateRender: false, scrollTrigger: { trigger: stem, start: "top 90%", end: "top 70%", scrub: 0.5 } });
    const mobile = innerWidth < 768;
    const w = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", endTrigger: intro, end: mobile ? "bottom 25%" : "bottom center", scrub: 0.1, invalidateOnRefresh: true } });
    const n = p1.length;
    p1.forEach((el, i) => {
      const { startT, endT } = pathSlot(i, n + 1, 0.6);
      rideAlong(w, el, s1, { at: 0.2 * i, span: endT - startT, extra: [u1[i]], searchTo: 0.6 });
    });
    const b = 0.8 + (n - 1) * 0.2 - 0.3;
    const dirs: { el: HTMLElement; d: Pt; at: number }[] = [];
    p1.forEach((el, i) => { const d = s1.tangent(pathSlot(i, n, 0.6).endT); dirs.push({ el, d, at: 0 }, { el: u1[i], d, at: 0 }); });
    p2.forEach((el, r) => {
      const t = 0.6 + (p2.length > 1 ? r / (p2.length - 1) : 0) * 0.4;
      const d = s1.tangent(t);
      enterAlong(w, el, d, { at: b + 0.5 * r });
      dirs.push({ el, d, at: b });
    });
    const total = w.duration();
    const drift = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", endTrigger: intro, end: "bottom top", scrub: 0.1, invalidateOnRefresh: true } });
    [0, b].forEach((at) => {
      const st = { p: 0 };
      const set = dirs.filter((x) => x.at === at);
      drift.to(st, { p: 1, duration: total, ease: "none", onUpdate: () => { const k = 0.2 * innerWidth * st.p; set.forEach(({ el, d }) => { el.style.translate = `${d.x * k}px ${d.y * k}px`; }); } }, at);
    });
    ScrollTrigger.sort();
  });

  /* ---------- everything else ---------- */
  const build = () => {
    ctx = gsap.context(() => {
      const vh = () => innerHeight;

      // hero entrance states
      if (!RM && !introDone) {
        gsap.set(tlines, { yPercent: 50, opacity: 0, rotation: 5, transformOrigin: "0% 100%" });
        gsap.set([...p1, ...u1], { scale: 0, opacity: 0 });
      }
      if (!RM) gsap.set(p2, { visibility: "hidden", opacity: 0 });

      /* ring */
      const trail = q(".gw-trail", root), trailIn = q("[data-trail-pin]", root);
      const ring = q("[data-ring]", root), ringItems = qa("[data-ring-item]", root);
      ringTrail({ section: trail, pin: trailIn, ring, items: ringItems, length: "+=300%", seed: 4, reduced: RM });

      /* cinematic */
      const cine = q("[data-cine]", root);
      const slides = qa("[data-slide]", cine), ins = qa("[data-slide-in]", cine), imgs = qa("[data-slide-img]", cine), figs = qa("[data-slide-fig]", cine);
      const g = slides.length;
      const range = (a: number, b: number, scrub: boolean | number = true): ScrollTrigger.Vars => ({
        trigger: cine, start: () => `top+=${vh() * a} top`, end: () => `top+=${vh() * b} top`, scrub, invalidateOnRefresh: true,
      });
      if (!RM) {
        gsap.set(slides, { yPercent: 100 }); gsap.set(slides[0], { yPercent: 0 });
        gsap.set(ins, { yPercent: -100 }); gsap.set(ins[0], { yPercent: 0 });
        const tl = gsap.timeline({ scrollTrigger: range(0.5, 0.5 + (g - 1) * 1.5) });
        slides.forEach((s, i) => {
          if (!i) return;
          const at = (i - 1) * 1.5 + 0.5;
          tl.to(s, { yPercent: 0, ease: "none", duration: 1 }, at).to(ins[i], { yPercent: 0, ease: "none", duration: 1 }, at);
        });
        imgs.forEach((im, i) => gsap.fromTo(im, { yPercent: i === 0 ? 4 : 8, scale: 1.2 }, { yPercent: i === g - 1 ? -4 : -8, scale: 1.3, ease: "none", scrollTrigger: range(0.5, 0.5 + (g - 1) * 1.5 + 1) }));
        figs.forEach((f, i) => gsap.fromTo(f, { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: range(1.5 * i, 1.5 * i + 1) }));
        const sc = q("[data-sc]", cine), sci = q("[data-sci]", cine), mask = q("[data-smask]", cine), maskT = q("[data-smask-t]", cine);
        gsap.fromTo(sc, { scale: 0.5 }, { scale: 1, ease: "none", scrollTrigger: { trigger: cine, start: "top bottom", end: "top top", scrub: 0.5 } });
        gsap.fromTo(sci, { scale: 2 }, { scale: 1, ease: "none", immediateRender: false, scrollTrigger: { trigger: cine, start: "top bottom", end: "top top", scrub: 0.5 } });
        const m0 = 0.5 + 1.5 * g;
        gsap.fromTo(mask, { scale: 0 }, { scale: 1.02, ease: "none", scrollTrigger: range(m0, m0 + 0.5, 0.5) });
        gsap.fromTo(sc, { scale: 1 }, { scale: 0.75, ease: "none", immediateRender: false, scrollTrigger: range(m0, m0 + 0.5, 0.5) });
        gsap.fromTo(sci, { scale: 1 }, { scale: 1 / 0.75, ease: "none", immediateRender: false, scrollTrigger: range(m0, m0 + 0.5, 0.5) });
        const mr = reveal(maskT, "head");
        ScrollTrigger.create({ trigger: cine, start: () => `top+=${vh() * (m0 + 0.25)} top`, invalidateOnRefresh: true, onEnter: mr.enter, onEnterBack: mr.enter, onLeaveBack: mr.exit });
        slides.forEach((s, i) => {
          const heads = qa("[data-sh]", s).map((e) => reveal(e, "head"));
          const lines = qa("[data-sl]", s).map((e) => reveal(e, "lines"));
          const r = both([...heads, ...lines]);
          const last = i === g - 1;
          ScrollTrigger.create({ trigger: cine, start: () => `top+=${vh() * 1.5 * i} top`, end: () => `top+=${vh() * (1.5 * i + (last ? 1.5 : 1))} top`, invalidateOnRefresh: true, onEnter: r.enter, onEnterBack: r.enter, onLeave: r.exit, onLeaveBack: r.exit });
        });
      }

      /* data points: the frame widens from .75 as it arrives and narrows as it leaves; the chip draws through the hold */
      const frames = (sel: string, trig: (el: HTMLElement) => HTMLElement, startIn = "top bottom", endIn = "top top") => qa(sel, root).forEach((sec) => {
        const f = q("[data-frame]", sec), fi = q("[data-frame-in]", sec), t = trig(sec);
        gsap.fromTo(f, { scaleX: 0.75 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: t, start: startIn, end: endIn, scrub: 0.5 } });
        gsap.fromTo(fi, { scaleX: 4 / 3 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: t, start: startIn, end: endIn, scrub: 0.5 } });
      });
      if (!RM) {
        frames("[data-point]", (s) => s);
        qa("[data-point]", root).forEach((sec) => {
          const f = q("[data-frame]", sec), fi = q("[data-frame-in]", sec);
          gsap.fromTo(f, { scaleX: 1 }, { scaleX: 0.75, ease: "none", immediateRender: false, scrollTrigger: { trigger: sec, start: "bottom bottom", end: "bottom top", scrub: 0.5 } });
          gsap.fromTo(fi, { scaleX: 1 }, { scaleX: 4 / 3, ease: "none", immediateRender: false, scrollTrigger: { trigger: sec, start: "bottom bottom", end: "bottom top", scrub: 0.5 } });
          gsap.fromTo(q("[data-fig]", sec), { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: true } });
        });
        frames("[data-card]", (s) => s, "top bottom", "center center");
        const CF = [0.35, 0.9, 0.55];
        qa("[data-card]", root).forEach((card, i) => {
          gsap.fromTo(q("[data-fig]", card), { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: { trigger: card, start: "top 75%", end: "center 30%", scrub: true } });
          const s = CF[i % 3];
          gsap.fromTo(card, { y: vh() * 0.12 * s }, { y: -vh() * 0.12 * s, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.6 } });
          gsap.fromTo(q("[data-card-img]", card), { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
        });
        // dark feature lists: the photo column runs past at its own speeds
        qa(".gw-feat", root).forEach((sec) => qa("[data-col]", sec).forEach((ph, i) => {
          const k = (0.3 + 0.18 * (i % 3)) * (innerWidth < 768 ? 0.25 : 1);
          gsap.fromTo(ph, { y: vh() * k }, { y: -vh() * k, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.4 } });
        }));
        // scattered photos and colour blocks: each drifts, leans and swells a little at its own lag
        const F = [0.45, 0.8, 0.3, 1, 0.6, 0.7, 0.4];
        qa("[data-scatter]", root).forEach((scn) => qa(".gw-par", scn).forEach((el, i) => {
          const s = F[i % F.length], dir = i % 2 === 0 ? 1 : -1;
          const o = 250 * s * (el.classList.contains("is-block") ? 1 : 0.35), l = 35 * s * dir, c = 8 * s * dir, d = 0.04 * s;
          gsap.fromTo(el, { xPercent: -l / 2, yPercent: -o / 2, rotation: -c / 2, scale: 1 - d },
            { xPercent: l / 2, yPercent: o / 2, rotation: c / 2, scale: 1 + d, ease: "none", scrollTrigger: { trigger: scn.parentElement!, start: "top bottom", end: "bottom top", scrub: 0.8 + (i % 3) * 0.3, invalidateOnRefresh: true } });
        }));
        // quote lines rise like the hero title
        const quote = q("[data-quote]", root), ql = qa("[data-qline]", root);
        gsap.set(ql, { yPercent: 60, opacity: 0, rotation: 5, transformOrigin: "0% 100%" });
        ScrollTrigger.create({
          trigger: quote, start: "top 80%", end: "bottom 10%",
          onEnter: () => gsap.to(ql, { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.07, duration: 0.7, ease: "power1.out", overwrite: true }),
          onEnterBack: () => gsap.to(ql, { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.07, duration: 0.7, ease: "power1.out", overwrite: true }),
          onLeaveBack: () => gsap.to(ql, { ...EXIT, onComplete: () => { gsap.set(ql, { yPercent: 60, rotation: 5 }); } }),
        });
        // footer rises out from under the page
        gsap.fromTo(q("[data-foot]", root), { yPercent: -25 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".gw-foot", start: "top bottom", end: "bottom bottom", scrub: true } });
        // insight rules draw down
        qa("[data-rule]", root).forEach((li) => gsap.fromTo(li, { "--rule": 0 }, { "--rule": 1, duration: 1.1, ease: "power2.out", scrollTrigger: { trigger: li, start: "top 85%", toggleActions: "play none none reverse" } }));
      } else {
        qa("[data-fig], [data-slide-fig]", root).forEach((f) => f.style.setProperty("--p", "1"));
      }

      /* ring text: the question swaps in once the ring starts turning */
      if (!RM) {
        const tText = reveal(q("[data-trail-text]", root), "lines");
        const tHead = both(qa("[data-trail-head] [data-head]", root).map((e) => reveal(e, "head")));
        ScrollTrigger.create({ trigger: trail, start: "top 65%", end: () => `top+=${vh() * 0.45} top`, invalidateOnRefresh: true, onEnter: tText.enter, onEnterBack: tText.enter, onLeave: tText.exit, onLeaveBack: tText.exit });
        ScrollTrigger.create({ trigger: trail, start: () => `top+=${vh() * 0.6} top`, end: () => `top+=${vh() * 2.6} top`, invalidateOnRefresh: true, onEnter: tHead.enter, onEnterBack: tHead.enter, onLeave: tHead.exit, onLeaveBack: tHead.exit });

        /* every other heading and paragraph: words (heads) or lines rise in, fade out once scrolled past */
        const skip = (e: Element) => e.closest("[data-trail-head], [data-cine]");
        const heads = qa("[data-head]", root).filter((e) => !skip(e));
        const lines = qa("[data-lines]", root).filter((e) => !skip(e));
        [...heads.map((e) => [e, reveal(e, "head")] as const), ...lines.map((e) => [e, reveal(e, "lines")] as const)].forEach(([e, r]) => {
          // text inside a sticky hold follows its section, not its own (static) box
          const hold = e.closest<HTMLElement>("[data-point], .gw-feat");
          const v = hold?.matches("[data-point]") ? { trigger: hold, start: "top 45%", end: "bottom 55%" }
            : hold ? { trigger: hold, start: "top 60%", end: "bottom 25%" } : { trigger: e, start: "top 92%", end: "bottom 6%" };
          ScrollTrigger.create({ ...v, onEnter: r.enter, onEnterBack: r.enter, onLeave: r.exit, onLeaveBack: r.exit });
        });
      }
    }, root);
    if (introDone) buildHeroScroll(ctx);
    ScrollTrigger.refresh();
  };

  /* ---------- intro ---------- */
  const runIntro = () => {
    const loader = q(".gw-loader", root), word = q(".gw-word", root), logo = q(".gw-logo .gw-mark", root);
    if (skipIntro) { loader.style.display = "none"; gsap.set(logo, { opacity: 1 }); return; }
    lenis?.stop();
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(word, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
      .to(word, { opacity: 0, y: -16, duration: 0.5, ease: "power2.in" }, "+=0.45")
      .set(loader, { display: "none" })
      .fromTo(logo, { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.1")
      .to(tlines, { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.15, duration: 0.5, ease: "power1.out" }, "-=0.35")
      .addLabel("ph")
      .call(() => {
        introDone = true;
        lenis?.start();
        if (ctx && !heroBuilt) { buildHeroScroll(ctx); ScrollTrigger.refresh(); }
      }, undefined, `ph+=${1.45}`);
    // photos fly in along the hero curve to their places, growing from nothing
    const s1 = pathSampler(svg1, svg1.querySelector("path")!);
    p1.forEach((el, i) => {
      const { startT, endT } = pathSlot(i, p1.length, 0.5);
      const a = s1.at(startT), b = s1.at(endT);
      gsap.set([el, u1[i]], { x: a.x - b.x, y: a.y - b.y });
      tl.to([el, u1[i]], { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power3.out" }, `ph+=${(0.7 / p1.length) * i}`);
    });
  };

  build();
  runIntro();
  if (jump > 0) requestAnimationFrame(() => setTimeout(() => goChapter(jump, true), 60));

  /* ---------- scroll state (plain listener: Lenis-safe) ---------- */
  const chapters = qa("[data-chapter]", root);
  const themed = qa("[data-theme]", root);
  const lights = qa("[data-head-light]", root);
  const cineEl = q("[data-cine]", root);
  const foot = q(".gw-foot", root);
  const lefty = q(".gw-lefty", root);
  const g = qa("[data-slide]", root).length;
  let raf = 0;
  const state = { ch: 0, past: false, top: true, lh: false, cine: false, th: "", dp: false };
  const set = <K extends keyof typeof state>(k: K, v: (typeof state)[K], f: (v: never) => void) => { if (state[k] !== v) { state[k] = v; f(v as never); } };
  const onScroll = () => {
    raf = 0;
    const y = scrollY, H = innerHeight;
    let ch = 1;
    chapters.forEach((c) => { if (c.getBoundingClientRect().top <= H * 0.5) ch = Number(c.dataset.chapter); });
    set("ch", ch, cb.onChapter);
    set("past", lefty.getBoundingClientRect().top < H * 0.9, cb.onPast);
    set("top", y < 30, cb.onTop);
    let th = "light";
    for (const t of themed) { const r = t.getBoundingClientRect(); if (r.top <= H * 0.5 && r.bottom > H * 0.5) { th = t.dataset.theme!; } }
    set("th", th, cb.onTheme);
    const cr = cineEl.getBoundingClientRect();
    const cp = -cr.top / H;
    const inCine = !RM && cp >= -0.02 && cp < 0.5 + 1.5 * g;
    const covers = (yy: number) => lights.some((l) => { const r = l.getBoundingClientRect(); return r.top <= yy && r.bottom > yy; });
    set("lh", inCine || covers(40), cb.onLightHead);
    set("dp", inCine || covers(H - 40), cb.onDarkPill);
    set("cine", inCine, cb.onCine);
    const ft = foot.getBoundingClientRect().top;
    root.style.setProperty("--cp-bottom", `${27 + Math.max(0, H - ft)}px`);
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(onScroll); };
  addEventListener("scroll", on, { passive: true });
  onScroll();

  /* ---------- rebuild on width change ---------- */
  let lastW = innerWidth, rt = 0;
  const onResize = () => {
    clearTimeout(rt);
    rt = window.setTimeout(() => {
      if (Math.abs(innerWidth - lastW) < 2) { ScrollTrigger.refresh(); return; }
      lastW = innerWidth;
      ctx?.revert(); heroBuilt = false;
      build();
      onScroll();
    }, 250);
  };
  addEventListener("resize", onResize);

  function goChapter(n: number, instant = false) {
    const el = chapters.find((c) => Number(c.dataset.chapter) === n);
    if (!el) return;
    const y = n === 1 ? 0 : el.getBoundingClientRect().top + scrollY - (n === 2 ? -innerHeight * 0.7 : 0);
    if (lenis) lenis.scrollTo(y, instant ? { immediate: true, force: true } : { duration: 1.6, force: true });
    else scrollTo(0, y);
  }

  return {
    kill() {
      removeEventListener("scroll", on); removeEventListener("resize", onResize); cancelAnimationFrame(raf); clearTimeout(rt);
      fadeIO.disconnect(); ctx?.revert(); gsap.ticker.remove(tick); lenis?.destroy();
    },
    lock() { lenis?.stop(); document.documentElement.style.overflow = "hidden"; },
    unlock() { if (introDone) lenis?.start(); document.documentElement.style.overflow = ""; },
    goChapter,
  };
}
