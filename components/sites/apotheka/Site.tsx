"use client";
// Apotheka replica: motion and interaction wiring.
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { drawOn, drawn, flicker, poseTo, setPose, wiggle, type HandPose } from "@/lib/patterns/line-hand";
import { markerTitle } from "@/lib/patterns/marker-title";
import { stackFade } from "@/lib/patterns/stack-fade";
import { pointerParallax } from "@/lib/patterns/pointer-parallax";
import { Faq, Family, Filters, Footer, Header, Hero, Listings, Loader, Mission, Popin, Push, Resources, Steps } from "./Sections";
import { LOGO_LETTERS } from "./art";
import { LISTINGS, REGIONS } from "./content";

gsap.registerPlugin(ScrollTrigger);

const F = (a: number, c = 0) => ({ a, c });
const COUNT: HandPose[] = [
  { f: [F(-3), F(2, 1), F(6, 1), F(9, 1)], t: F(30, 0.5) },
  { f: [F(-12), F(8), F(6, 1), F(9, 1)], t: F(30, 0.5) },
  { f: [F(-14), F(-2), F(10), F(9, 1)], t: F(30, 0.5) },
  { f: [F(-16), F(-5), F(6), F(17)], t: F(32, 0.55) },
];

export default function Site() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const R = root.current!;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => r.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = R) => [...r.querySelectorAll<T>(s)];
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const params = new URLSearchParams(location.search);
    const kills: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => { window.addEventListener(e, f, o); kills.push(() => window.removeEventListener(e, f, o)); };
    const onEl = (el: EventTarget, e: string, f: EventListener, o?: AddEventListenerOptions) => { el.addEventListener(e, f, o); kills.push(() => el.removeEventListener(e, f, o)); };
    history.scrollRestoration = "manual";
    if (!location.hash) scrollTo(0, 0);
    const ctx = gsap.context(() => {}, R);

    /* ---------- shared UI (both modes) ---------- */
    let lenis: Lenis | null = null;
    const lock = (v: boolean) => { R.classList.toggle("is-locked", v); if (lenis) (v ? lenis.stop() : lenis.start()); };
    const goTo = (t: HTMLElement | number) => { if (lenis) lenis.scrollTo(t, { duration: 1.4 }); else if (typeof t === "number") scrollTo({ top: t, behavior: RM ? "auto" : "smooth" }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" }); };
    // anchors
    onEl(R, "click", (e) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      e.preventDefault();
      if (R.classList.contains("is-menu")) setMenu(false);
      const id = a.hash.slice(1); if (!id) return;
      const t = id === "top" ? 0 : document.getElementById(id); if (t === null) return;
      goTo(t);
    });
    // mobile menu
    const mbtn = $("[data-menu-btn]"), mlabel = $("[data-menu-label]"), menu = $("[data-menu]");
    function setMenu(v: boolean) {
      R.classList.toggle("is-menu", v); mbtn.setAttribute("aria-expanded", String(v)); menu.setAttribute("aria-hidden", String(!v));
      mlabel.textContent = v ? "Close" : "Menu"; lock(v);
    }
    onEl(mbtn, "click", () => setMenu(!R.classList.contains("is-menu")));
    on("keydown", (e) => { if (e.key === "Escape") { setMenu(false); setPop(false); } });
    // contact pop-in
    const pop = $("[data-popin]"), popBtn = $("[data-popin-btn]"), popScroll = $("[data-popin-scroll]"), popContent = $("[data-popin-content]");
    function setPop(v: boolean) { popScroll.style.setProperty("--h", `${popContent.offsetHeight}px`); pop.classList.toggle("is-active", v); popBtn.setAttribute("aria-expanded", String(v)); }
    onEl(popBtn, "click", () => setPop(!pop.classList.contains("is-active")));
    // profiles: tap to open on touch
    $$("[data-prof]").forEach((p) => onEl(p, "click", () => { const o = !p.classList.contains("is-open"); $$("[data-prof]").forEach((q) => q.classList.remove("is-open")); p.classList.toggle("is-open", o); }));
    // filters + slider
    const slider = makeSlider($("[data-slider]"), RM);
    kills.push(slider.kill);
    kills.push(wireFilters($<HTMLFormElement>("[data-filters]"), slider, () => goTo($<HTMLElement>("#listings"))));

    /* ---------- reduced motion: static page ---------- */
    if (RM) {
      R.classList.add("is-static");
      $("[data-loader]").remove();
      $$("svg.ap-illo").forEach((s) => drawn(s));
      $$("[data-prof]").forEach((p) => p.classList.add("is-in"));
      pop.classList.add("is-visible");
      return () => { kills.forEach((k) => k()); ctx.revert(); };
    }

    /* ---------- smooth scroll (fine pointers) ---------- */
    if (FINE) {
      lenis = new Lenis({ duration: 1.2, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }

    ctx.add(() => {
      /* ---------- hand behaviours ---------- */
      const idle: { kill: () => void }[] = [];
      const life = (svg: SVGSVGElement) => {
        const name = svg.dataset.illo!, g = svg.querySelector("[data-lh]")!, marks = svg.querySelectorAll("[data-marks] > *");
        if (marks.length) flicker(marks, { period: 0.42 });
        switch (name) {
          case "peace": idle.push(wiggle(g, { deg: 4, period: 1.8, alt: { f: [F(-24), F(19), F(4, 1), F(8, 1)], t: F(26, 0.55) }, base: "peace" })); break;
          case "thumb": idle.push(wiggle(g, { deg: 6, period: 1.2 })); break;
          case "heart": idle.push(wiggle(g, { deg: 3, period: 2 })); gsap.to(svg.querySelector("[data-prop]"), { scale: 1.14, transformOrigin: "50% 50%", duration: 0.32, repeat: -1, yoyo: true, ease: "power1.inOut", repeatDelay: 0.25 }); break;
          case "snap": idle.push(wiggle(g, { deg: 2, period: 1.4, alt: { f: [F(-4, 1), F(-26, 0), F(5, 1), F(9, 1)], t: F(14, 0.3) }, base: "snap" })); break;
          case "wave": idle.push(wiggle(g, { deg: 12, period: 0.9 })); break;
          case "point": if (!svg.closest("[data-count]")) idle.push(wiggle(g, { deg: 7, period: 0.8 })); break;
          case "ok": idle.push(wiggle(g, { deg: 4, period: 1.6, alt: "open", base: "ok" })); break;
          case "pill": idle.push(wiggle(g, { deg: 3, period: 1.8 })); gsap.to(svg.querySelector("[data-prop]"), { y: -4, rotation: 8, svgOrigin: "-10 -116", duration: 0.7, repeat: -1, yoyo: true, ease: "sine.inOut" }); break;
          case "question": idle.push(wiggle(g, { deg: 2, period: 2.4 })); break;
          case "mini": idle.push(wiggle(g, { deg: 10, period: 0.7 })); break;
        }
      };
      kills.push(() => idle.forEach((w) => w.kill()));

      // fist bumps close the gap as the card reaches the middle of the screen, sparks fly on contact
      $$<SVGSVGElement>('svg[data-illo="fistbump"]').forEach((svg) => {
        const l = svg.querySelector('[data-side="l"]'), r = svg.querySelector('[data-side="r"]'), m = svg.querySelectorAll("[data-marks] > *");
        gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 95%", end: "center 45%", scrub: 0.6 } })
          .fromTo(l, { x: -46, y: 30 }, { x: 0, y: 0, ease: "power2.in" }, 0)
          .fromTo(r, { x: 46, y: -30 }, { x: 0, y: 0, ease: "power2.in" }, 0)
          .fromTo(m, { scale: 0, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.15, ease: "back.out(3)" }, 0.85);
      });

      /* ---------- draw-on for every illustration outside the hero ---------- */
      $$("[data-draw]").forEach((box) => {
        const svg = box.querySelector<SVGSVGElement>("svg.ap-illo")!;
        const tl = drawOn(svg, { paused: true, duration: 0.8, stagger: 0.02 });
        ScrollTrigger.create({ trigger: box, start: "top 88%", once: true, onEnter: () => { tl.play(); gsap.delayedCall(0.9, () => life(svg)); } });
      });

      /* ---------- titles ---------- */
      $$("[data-mt]").forEach((h) => {
        if (h.closest("[data-hero]")) return;
        const t = markerTitle(h, { start: "top 88%", rotate: innerWidth < 641 ? 5 : 3 });
        kills.push(t.kill);
      });
      gsap.set("[data-rv]", { opacity: 0 });
      ScrollTrigger.batch("[data-rv]", { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, duration: 0.5, delay: 0.5, ease: "power1.inOut" }) });

      /* ---------- card reveals (rise from a tilt) ---------- */
      gsap.set("[data-reveal]", { opacity: 0, y: 100, rotation: innerWidth < 641 ? 5 : 3 });
      ScrollTrigger.batch("[data-reveal]", { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, rotation: 0, duration: 0.5, stagger: 0.08, ease: "power1.out" }) });

      /* ---------- mission: tilted cards that keep leaning as you scroll ---------- */
      const alt = $$(".ap-alt__i");
      const BASE = [[0.3 * 4, 0.3 * 5, 15], [-2, -3, 30], [1.4 * 4, 1.4 * 5, -30]];
      alt.forEach((li, i) => {
        const card = li.firstElementChild as HTMLElement;
        const desk = innerWidth >= 1025;
        gsap.set(card, { rotation: desk ? BASE[i][0] : 0 });
        gsap.fromTo(li, { opacity: 0, y: 100, rotation: 3 }, { opacity: 1, y: 0, rotation: 0, duration: 0.5, ease: "power1.out", scrollTrigger: { trigger: li, start: "top 90%", toggleActions: "play none none reverse" } });
        if (desk) gsap.to(card, { rotation: BASE[i][1], yPercent: BASE[i][2], ease: "none", scrollTrigger: { trigger: li, start: "top 60%", end: "bottom top", scrub: true } });
      });

      /* ---------- steps / FAQ: cards stack, the hand counts the step ---------- */
      $$("[data-stack]").forEach((ul) => {
        const sec = ul.closest(".ap-split")!, counter = sec.querySelector("[data-count] [data-lh]");
        let tw: gsap.core.Tween | null = null;
        kills.push(stackFade($$(":scope > li", ul), {
          start: "top 85%", end: "top 25%",
          onIndex: counter ? (i) => { tw?.kill(); tw = poseTo(counter, COUNT[Math.max(0, i)], { duration: 0.45, ease: "back.out(2.4)" }); gsap.fromTo(counter.querySelector("[data-lh-body]"), { rotation: -8 }, { rotation: 0, svgOrigin: "0 50", duration: 0.6, ease: "elastic.out(1, .4)" }); } : undefined,
        }));
        if (counter) setPose(counter, COUNT[0]);
        const q = sec.querySelector('[data-illo="question"] [data-lh-body]');
        if (q) ScrollTrigger.create({ trigger: sec, start: "top bottom", end: "bottom top", onUpdate: (s) => gsap.set(q, { rotation: Math.sin(s.progress * Math.PI * 10) * 9, svgOrigin: "0 50" }) });
      });

      /* ---------- family map: the coast draws itself, advisors pop in ---------- */
      const coast = $<SVGPathElement>("[data-coast]");
      gsap.fromTo(coast, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: "[data-family]", start: "top 70%", end: "bottom 80%", scrub: 0.8 } });
      ScrollTrigger.create({ trigger: "[data-map]", start: "top 60%", once: true, onEnter: () => $$("[data-prof]").forEach((p, i) => setTimeout(() => p.classList.add("is-in"), i * 160)) });

      /* ---------- footer: big logo letters rise ---------- */
      const big = $("[data-big-logo]");
      const bl = $$(".ap-logo__c b", big), bd = $$(".ap-logo__dots", big);
      gsap.set([...bl, ...bd], { yPercent: 110 });
      ScrollTrigger.create({ trigger: big, start: "top 85%", once: true, onEnter: () => {
        bl.forEach((b, i) => gsap.to(b, { yPercent: 0, duration: 1, delay: Math.random() * 0.9, ease: "back.out(1.5)" }));
        bd.forEach((b) => gsap.to(b, { yPercent: 0, duration: 1, delay: 0.8 + Math.random() * 0.9, ease: "back.out(3)" }));
        void LOGO_LETTERS;
      } });

      /* ---------- header: hides going down, returns as a green bar going up ---------- */
      const header = $("[data-header]"), hl = $$(".ap-header__logo .ap-logo__c b", header);
      let lastY = scrollY, hidden = false, bg = false;
      const hero = $("[data-hero]"), foot = $("[data-big-logo]");
      let popDrawn = false;
      const onScroll = () => {
        const y = scrollY, dn = y > lastY;
        if (Math.abs(y - lastY) > 4 || y < 20) {
          const h = dn && y > 120 && !R.classList.contains("is-menu");
          if (h !== hidden) {
            hidden = h; header.classList.toggle("is-hidden", h);
            if (!h && y > 120) gsap.fromTo(hl, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: "back.out(1.6)", stagger: { each: 0.06, from: "random" }, overwrite: true });
          }
          lastY = y;
        }
        const b = y > 60; if (b !== bg) { bg = b; header.classList.toggle("is-bg", b); }
        // pop-in: after the hero, away from the footer logo
        const fr = foot.getBoundingClientRect();
        const v = y > hero.offsetHeight * 0.8 && fr.top > innerHeight * 0.9;
        if (v !== pop.classList.contains("is-visible")) {
          pop.classList.toggle("is-visible", v); if (!v) setPop(false);
          if (v && !popDrawn) { popDrawn = true; const s = pop.querySelector<SVGSVGElement>("svg.ap-illo")!; drawOn(s, { delay: 0.3 }); gsap.delayedCall(1.2, () => life(s)); }
        }
      };
      on("scroll", onScroll, { passive: true });

      /* ---------- intro: loader letters, frame shrinks into the hero ---------- */
      const loader = $("[data-loader]"), ll = $("[data-loader-l] b", loader);
      const heroSvgs = $$<SVGSVGElement>("[data-pop] svg.ap-illo");
      heroSvgs.forEach((s) => drawOn(s, { paused: true }).progress(0));
      const pops = $$("[data-pop]");
      gsap.set(pops, { scale: 0 });
      gsap.set(header, { opacity: 0 });
      gsap.set("[data-hero-fade]", { opacity: 0 });
      gsap.set("[data-hero-toggle]", { opacity: 0 });
      const heroTitle = markerTitle($("[data-hero] [data-mt]"), { paused: true, rotate: innerWidth < 641 ? 5 : 3 });
      kills.push(heroTitle.kill);
      const quick = params.get("intro") === "0";
      lock(true);
      const tl = gsap.timeline({ onComplete: () => { lock(false); loader.remove(); } });
      if (!quick) LOGO_LETTERS.forEach((c, i) => tl.call(() => { ll.textContent = c; }, [], i * 0.14));
      const W = innerWidth, H = innerHeight;
      tl.to(loader, { scaleX: (W - 30) / W, scaleY: (H - 30) / H, borderRadius: 30, duration: quick ? 0.01 : 1.6, ease: "power4.inOut" }, quick ? 0 : 1.2)
        .to(loader, { opacity: 0, duration: 0.3, ease: "none" })
        .add(() => {
          heroTitle.play();
          gsap.to(header, { opacity: 1, duration: 0.6, ease: "power1.inOut" });
          gsap.to("[data-hero-fade]", { opacity: 1, duration: 0.5, delay: 0.5, ease: "power1.inOut" });
          gsap.to("[data-hero-toggle]", { opacity: 1, duration: 0.5, delay: 1.2, ease: "power1.inOut" });
          pops.forEach((p, i) => {
            const d = 1 + i * 0.2, svg = heroSvgs[i];
            gsap.to(p, { scale: 1, duration: 0.5, delay: d, ease: "back.out(1.4)" });
            gsap.delayedCall(d, () => { drawOn(svg, { duration: 0.6, stagger: 0.015 }); gsap.delayedCall(0.9, () => life(svg)); });
          });
        }, "-=0.3");
      kills.push(() => tl.kill());

      /* ---------- hero hands lean to the cursor ---------- */
      kills.push(pointerParallax($("[data-hero]"), { ease: 0.07, yRatio: 0.5 }));
    });

    // refresh once fonts are in
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => { kills.forEach((k) => k()); ctx.revert(); ScrollTrigger.getAll().forEach((s) => s.kill()); };
  }, []);

  return (
    <div className="apotheka" ref={root}>
      <Loader />
      <Header />
      <main>
        <Hero />
        <div className="ap-blocks">
          <Mission />
          <Steps />
          <Push />
          <Listings />
          <Filters />
          <Faq />
          <Resources />
          <Family />
        </div>
        <Footer />
      </main>
      <Popin />
    </div>
  );
}

/* ---------- endless listing slider: drag, fling, arrows ---------- */
type Slider = { kill: () => void; highlight: (refs: Set<string> | null) => void };
function makeSlider(root: HTMLElement, rm: boolean): Slider {
  const vp = root.querySelector<HTMLElement>("[data-slider-vp]")!, slides = [...vp.querySelectorAll<HTMLElement>("[data-slide]")];
  const n = slides.length;
  let w = 0, off = 0, cur = 0, drag = false, sx = 0, so = 0, moved = 0, vx = 0, lx = 0, lt = 0, running = false;
  slides.forEach((s) => (s.style.position = "absolute"));
  const layout = () => {
    w = slides[0].offsetWidth;
    slides.forEach((s) => (s.style.height = "auto"));
    const h = Math.max(...slides.map((s) => s.offsetHeight));
    vp.style.height = `${h}px`; slides.forEach((s) => (s.style.height = `${h}px`));
    render();
  };
  const render = () => {
    const total = n * w, c = vp.clientWidth / 2 - w / 2;
    slides.forEach((s, i) => {
      let x = (i * w - cur) % total; if (x < -total / 2) x += total; if (x >= total / 2) x -= total;
      s.style.transform = `translate3d(${(c + x).toFixed(1)}px,0,0)`;
    });
  };
  const tick = () => {
    if (!drag) cur += (off - cur) * 0.12; else cur = off;
    render();
    if (!drag && Math.abs(off - cur) < 0.2) { cur = off; render(); gsap.ticker.remove(tick); running = false; }
  };
  const run = () => { if (rm) { cur = off; render(); return; } if (!running) { running = true; gsap.ticker.add(tick); } };
  const go = (d: number) => { off = Math.round(off / w) * w + d * w; run(); };
  const prev = root.querySelector("[data-prev]")!, next = root.querySelector("[data-next]")!;
  const onPrev = () => go(-1), onNext = () => go(1);
  prev.addEventListener("click", onPrev); next.addEventListener("click", onNext);
  const down = (e: PointerEvent) => { if (e.button !== 0) return; drag = true; moved = 0; sx = lx = e.clientX; so = off; vx = 0; lt = performance.now(); vp.classList.add("is-drag"); run(); };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
    if (moved > 6 && !vp.hasPointerCapture(e.pointerId)) vp.setPointerCapture(e.pointerId);
    const now = performance.now(); vx = (e.clientX - lx) / Math.max(1, now - lt); lx = e.clientX; lt = now;
    off = so - dx;
  };
  const up = () => { if (!drag) return; drag = false; vp.classList.remove("is-drag"); off = Math.round((off - vx * 220) / w) * w; run(); };
  const click = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
  vp.addEventListener("pointerdown", down); window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  vp.addEventListener("click", click, true);
  const ro = new ResizeObserver(() => { const k = w ? off / w : 0; layout(); off = cur = k * w; render(); });
  ro.observe(vp);
  layout();
  return {
    highlight(refs) {
      let first = -1;
      slides.forEach((s, i) => { const inn = !refs || refs.has(s.querySelector(".ap-tag.is-line")!.textContent!); s.classList.toggle("is-out", !inn); if (inn && first < 0) first = i; });
      if (first >= 0) { const k = Math.round(off / w), base = k - (((k % n) + n) % n); off = (base + first) * w; run(); }
    },
    kill() {
      gsap.ticker.remove(tick); ro.disconnect(); prev.removeEventListener("click", onPrev); next.removeEventListener("click", onNext);
      vp.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up);
      vp.removeEventListener("click", click, true);
    },
  };
}

/* ---------- search form: dependent selects, live count, highlight matches ---------- */
function wireFilters(form: HTMLFormElement, slider: Slider, show: () => void) {
  const region = form.querySelector<HTMLSelectElement>("[data-region]")!, county = form.querySelector<HTMLSelectElement>("[data-county]")!;
  const count = form.querySelector<HTMLElement>("[data-count-out]")!, out = form.querySelector<HTMLElement>("[data-filter-out]")!;
  const all = REGIONS.flatMap((r) => r.counties);
  const fill = () => {
    const list = region.value ? REGIONS.find((r) => r.id === region.value)!.counties : all, keep = list.includes(county.value) ? county.value : "";
    county.innerHTML = `<option value="">Select</option>` + list.map((c) => `<option value="${c}">${c}</option>`).join("");
    county.value = keep;
  };
  const match = () => {
    const fd = new FormData(form), bands = fd.getAll("band"), tags = fd.getAll("tag"), types = fd.getAll("type");
    return LISTINGS.filter((l) => (!region.value || l.region === region.value) && (!county.value || l.area === county.value)
      && (!bands.length || bands.includes(l.band)) && (!tags.length || tags.some((t) => l.tags.includes(String(t)))) && (!types.length || types.includes(l.type)));
  };
  const update = () => { count.textContent = `(${match().length})`; };
  const onChange = (e: Event) => { if (e.target === region) fill(); update(); };
  const onSubmit = (e: Event) => {
    e.preventDefault();
    const m = match();
    out.textContent = m.length ? `${m.length} sample ${m.length === 1 ? "pharmacy matches" : "pharmacies match"} your search. They are highlighted in the listings above.` : "No sample pharmacy matches yet. Try fewer filters.";
    slider.highlight(m.length ? new Set(m.map((l) => l.ref)) : null);
    if (m.length) setTimeout(show, 500);
  };
  form.addEventListener("change", onChange); form.addEventListener("submit", onSubmit);
  update();
  return () => { form.removeEventListener("change", onChange); form.removeEventListener("submit", onSubmit); };
}
