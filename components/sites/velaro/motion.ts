"use client";
// Text and image reveals, sliders, tabs and hover effects for the Velaro replica.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

export const D = { s: 0.4, m: 0.8, l: 1.2 };
export const STG = 0.1;
export const DELAY = 0.3;
export type Mode = "reveal" | "hide" | "initial";
type El = HTMLElement & { _sp?: SplitText; _mv?: { m: HTMLElement; im: HTMLElement } };

let eased = false;
export function makeEases() {
  if (eased) return;
  eased = true;
  CustomEase.create("vlIO", "0.75,0,0.25,1");
  CustomEase.create("vlOut", "0.25,1,0.5,1");
  CustomEase.create("vlIn", "0.5,0,0.75,0");
  CustomEase.create("vlE", "0.25,0.1,0.25,1");
  CustomEase.create("vlDive", "0.6,0,0,1");
  CustomEase.create("vlHor", "0.25,0,0.75,1");
  // progress line: quick start, a long hesitation, then a run to the end
  CustomEase.create("vlLoad", "M0,0 C0.08,0.3 0.2,0.46 0.34,0.5 0.5,0.55 0.56,0.58 0.62,0.66 0.72,0.82 0.84,0.94 1,1");
}

const arr = (e: Element | Element[] | NodeListOf<Element> | null | undefined): El[] =>
  !e ? [] : e instanceof Element ? [e as El] : ([...e] as El[]);
const desk = () => innerWidth >= 992;

function split(el: El, type: "a" | "h" | "p") {
  if (el._sp) return el._sp;
  if (type === "a") el._sp = SplitText.create(el, { type: "chars", charsClass: "split-c" });
  else if (type === "h") el._sp = SplitText.create(el, { type: "words,chars", wordsClass: "split-w", charsClass: "split-c" });
  else el._sp = SplitText.create(el, { type: "lines", linesClass: "split-l", mask: "lines" });
  return el._sp;
}

export function textA(els: Element | Element[] | NodeListOf<Element>, mode: Mode, delay?: number) {
  arr(els).forEach((el, i) => {
    if (!el.textContent?.trim()) return;
    const c = split(el, "a").chars;
    if (mode === "reveal")
      gsap.fromTo(c, { opacity: 0, rotateX: 90, x: innerWidth * 0.1, transformOrigin: "50% 100%" },
        { opacity: 1, rotateX: 0, x: 0, duration: D.l, delay: (delay ?? DELAY) + i * STG, stagger: STG, ease: "vlOut", overwrite: true });
    else if (mode === "hide")
      gsap.to(c, { opacity: 0, rotateX: -90, x: -innerWidth * 0.1, transformOrigin: "50% 0%", duration: D.s, delay: delay ?? 0, stagger: STG / 2, ease: "vlIn", overwrite: true });
    else gsap.set(c, { opacity: 0, rotateX: -90, x: -innerWidth * 0.1 });
  });
}

export function textH(els: Element | Element[] | NodeListOf<Element>, mode: Mode, delay?: number) {
  arr(els).forEach((el, i) => {
    if (!el.textContent?.trim()) return;
    const c = split(el, "h").chars;
    if (mode === "reveal")
      gsap.fromTo(c, { opacity: 0, yPercent: 50, rotateY: 90 },
        { opacity: 1, yPercent: 0, rotateY: 0, duration: D.l, delay: (delay ?? DELAY) + i * STG, stagger: STG / 2, ease: "vlOut", overwrite: true });
    else if (mode === "hide")
      gsap.to(c, { opacity: 0, yPercent: -50, rotateY: -90, duration: D.s, delay: delay ?? 0, stagger: STG / 4, ease: "vlIn", overwrite: true });
    else gsap.set(c, { opacity: 0, yPercent: 50, rotateY: 90 });
  });
}

export function textP(els: Element | Element[] | NodeListOf<Element>, mode: Mode, delay?: number) {
  arr(els).forEach((el, i) => {
    if (!el.textContent?.trim()) return;
    const l = split(el, "p").lines;
    if (mode === "reveal")
      gsap.fromTo(l, { yPercent: 110 }, { yPercent: 0, duration: D.l, delay: (delay ?? DELAY) + i * STG, stagger: STG, ease: "vlOut", overwrite: true });
    else if (mode === "hide") gsap.to(l, { yPercent: -110, duration: D.s, delay: delay ?? 0, stagger: STG / 2, ease: "vlIn", overwrite: true });
    else gsap.set(l, { yPercent: 110 });
  });
}

export function ctn(els: Element | Element[] | NodeListOf<Element>, mode: Mode, delay?: number) {
  const a = arr(els);
  if (!a.length) return;
  const y = desk() ? innerWidth * 0.03333 : innerWidth * 0.1154;
  if (mode === "reveal") gsap.fromTo(a, { opacity: 0, y }, { opacity: 1, y: 0, duration: D.l, delay: delay ?? DELAY, stagger: STG, ease: "vlOut", overwrite: true });
  else if (mode === "hide") gsap.to(a, { opacity: 0, y: 0, duration: D.s, delay: delay ?? 0, stagger: STG / 2, ease: "vlIn", overwrite: true });
  else gsap.set(a, { opacity: 0, y });
}

/* vertical rules draw down from the top (scaleY, never clip-path) */
export function line(els: Element | Element[] | NodeListOf<Element>, mode: Mode, delay?: number) {
  const a = arr(els);
  if (!a.length) return;
  if (mode === "reveal") gsap.fromTo(a, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, duration: D.l, delay: delay ?? DELAY, stagger: STG, ease: "vlOut", overwrite: true });
  else if (mode === "hide") gsap.to(a, { scaleY: 0, transformOrigin: "50% 100%", duration: D.s, delay: delay ?? 0, ease: "vlIn", overwrite: true });
  else gsap.set(a, { scaleY: 0, transformOrigin: "50% 0%" });
}

/* image wipe: an overflow:hidden mover slides across its frame while the image inside is counter-offset
   (plus a 1.5x settle), so the visible edge travels right to left. */
function mover(w: El) {
  if (w._mv) return w._mv;
  let m = w.firstElementChild as HTMLElement;
  if (!m || m.tagName === "IMG") {
    m = document.createElement("div");
    m.className = "slide-m";
    while (w.firstChild) m.appendChild(w.firstChild);
    w.appendChild(m);
  }
  const im = (m.querySelector("img") as HTMLElement) || m;
  w._mv = { m, im };
  return w._mv;
}
export function slide(els: Element | Element[] | NodeListOf<Element>, mode: Mode, delay?: number) {
  arr(els).forEach((w) => {
    const { m, im } = mover(w);
    const d = delay ?? DELAY;
    if (mode === "reveal") {
      gsap.fromTo(m, { xPercent: 100 }, { xPercent: 0, duration: D.l, delay: d, ease: "vlIO", overwrite: true });
      gsap.fromTo(im, { xPercent: -75, scale: 1.5 }, { xPercent: 0, scale: 1, duration: D.l, delay: d, ease: "vlIO", overwrite: true });
    } else if (mode === "hide") {
      gsap.to(m, { xPercent: -100, duration: D.l, delay: delay ?? 0, ease: "vlIO", overwrite: true });
      gsap.to(im, { xPercent: 75, scale: 1.5, duration: D.l, delay: delay ?? 0, ease: "vlIO", overwrite: true });
    } else {
      gsap.set(m, { xPercent: 100 });
      gsap.set(im, { xPercent: -75, scale: 1.5 });
    }
  });
}

export const FX = { a: textA, h: textH, p: textP, ctn, line, slide } as const;
export type FxKey = keyof typeof FX;

/** one-shot scroll reveals for [data-rv]; items are grouped by their closest [data-rv-w] */
export function scrollReveals(root: HTMLElement, horiz: () => gsap.core.Animation | null) {
  const sts: ScrollTrigger[] = [];
  (Object.keys(FX) as FxKey[]).forEach((k) => {
    const groups = new Map<HTMLElement, HTMLElement[]>();
    root.querySelectorAll<HTMLElement>(`[data-rv="${k}"]`).forEach((el) => {
      const g = (el.closest("[data-rv-w]") as HTMLElement) || el;
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g)!.push(el);
    });
    groups.forEach((items, trigger) => {
      gsap.set(items, { visibility: "visible" });
      FX[k](items, "initial");
      const h = trigger.closest("[data-loc-track]") ? horiz() : null;
      sts.push(ScrollTrigger.create({
        trigger, containerAnimation: h ?? undefined, start: h ? "left right" : "top bottom", once: true,
        onEnter: () => FX[k](items, "reveal"),
      }));
    });
  });
  return () => sts.forEach((s) => s.kill());
}

/** slider with autoplay progress bar (benefits, apartment types, gallery) */
export function makeSlider(root: HTMLElement, opts: { auto?: number; keepAbs?: boolean } = {}) {
  const slides = [...root.querySelectorAll<HTMLElement>('[data-s="slide"]')];
  const q = (k: string) => root.querySelector<HTMLElement>(`[data-s="${k}"]`);
  const pag = q("pag"), cur = q("cur"), nxt = q("nxt"), bar = q("bar"), prevB = q("prev"), nextB = q("next");
  const n = slides.length, auto = opts.auto ?? 6;
  if (!n) return () => {};
  const disp = getComputedStyle(slides[0]).display === "none" ? (slides[0].classList.contains("gal-slide") ? "block" : "flex") : getComputedStyle(slides[0]).display;
  let i = 0, busy = false, tw: gsap.core.Tween | null = null, inView = false;
  const parts = (s: HTMLElement, k: string) => [...s.querySelectorAll<HTMLElement>(`[data-s="${k}"]`)];
  slides.forEach((s, k) => {
    s.style.display = k ? "none" : disp;
    if (!opts.keepAbs) s.style.position = k ? "absolute" : "relative";
  });
  const nums = () => { if (cur) cur.textContent = String(i + 1); if (nxt) nxt.textContent = String(i === n - 1 ? 1 : i + 2); };
  nums();
  if (n < 2) { if (pag) pag.style.display = "none"; return () => {}; }
  function go(to: number) {
    if (busy || to === i) return;
    busy = true;
    const a = slides[i], b = slides[to];
    i = to; nums();
    gsap.killTweensOf([a, b]);
    a.style.zIndex = "0"; b.style.zIndex = "1";
    b.style.display = disp;
    if (!opts.keepAbs) { b.style.position = "relative"; Object.assign(a.style, { position: "absolute", top: "0", left: "0", width: "100%" }); }
    b.querySelectorAll<HTMLElement>("[data-rv]").forEach((e) => (e.style.visibility = "visible"));
    textH(parts(b, "h"), "initial"); textP(parts(b, "p"), "initial"); ctn(parts(b, "ctn"), "initial"); slide(parts(b, "img"), "initial");
    ScrollTrigger.refresh();
    textH(parts(a, "h"), "hide", 0); textP(parts(a, "p"), "hide", 0); ctn(parts(a, "ctn"), "hide", 0);
    slide(parts(a, "img"), "hide", 0); slide(parts(b, "img"), "reveal", 0);
    gsap.delayedCall(D.m, () => { textH(parts(b, "h"), "reveal", 0); textP(parts(b, "p"), "reveal", 0); ctn(parts(b, "ctn"), "reveal", D.s); });
    gsap.delayedCall(D.m + D.s, () => { a.style.display = "none"; a.style.zIndex = ""; busy = false; });
  }
  function run() {
    tw?.kill();
    if (!bar) return;
    tw = gsap.fromTo(bar, { width: "0%" }, { width: "100%", duration: auto, ease: "none", onComplete: () => { go((i + 1) % n); run(); } });
  }
  function stop() { tw?.kill(); tw = null; if (bar) gsap.set(bar, { width: "0%" }); }
  const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView && !document.hidden) run(); else stop(); }, { threshold: 0.2 });
  io.observe(root);
  const vis = () => { if (document.hidden) stop(); else if (inView) run(); };
  document.addEventListener("visibilitychange", vis);
  const onPrev = () => { if (busy) return; go(i === 0 ? n - 1 : i - 1); if (inView) run(); };
  const onNext = () => { if (busy) return; go((i + 1) % n); if (inView) run(); };
  prevB?.addEventListener("click", onPrev); nextB?.addEventListener("click", onNext);
  return () => { io.disconnect(); stop(); document.removeEventListener("visibilitychange", vis); prevB?.removeEventListener("click", onPrev); nextB?.removeEventListener("click", onNext); };
}

/* hover: label rolls up char by char, staggered by horizontal position */
export function charRoll(rollEl: HTMLElement, trigger: HTMLElement) {
  const [t1, t2] = [...rollEl.querySelectorAll<HTMLElement>(".roll_t")];
  if (!t1 || !t2) return () => {};
  const s1 = SplitText.create(t1, { type: "words,chars", mask: "words", charsClass: "split-c" });
  const s2 = SplitText.create(t2, { type: "words,chars", mask: "words", charsClass: "split-c" });
  gsap.set(s2.chars, { yPercent: 100, opacity: 0 });
  const st = (chars: Element[]) => {
    const xs = chars.map((c) => c.getBoundingClientRect().left), mn = Math.min(...xs), rg = Math.max(...xs) - mn || 1;
    return (k: number) => ((xs[k] - mn) / rg) * 2 * STG;
  };
  const enter = () => {
    gsap.fromTo(s1.chars, { yPercent: 0, opacity: 1 }, { yPercent: -100, opacity: 0, duration: D.m, ease: "vlE", stagger: st(s1.chars), overwrite: true });
    gsap.fromTo(s2.chars, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: D.m, ease: "vlE", stagger: st(s2.chars), overwrite: true });
  };
  const leave = () => {
    gsap.to(s1.chars, { yPercent: 0, opacity: 1, duration: D.m, ease: "vlE", stagger: st(s1.chars), overwrite: true });
    gsap.to(s2.chars, { yPercent: 100, opacity: 0, duration: D.m, ease: "vlE", stagger: st(s2.chars), overwrite: true });
  };
  trigger.addEventListener("mouseenter", enter); trigger.addEventListener("mouseleave", leave);
  return () => { trigger.removeEventListener("mouseenter", enter); trigger.removeEventListener("mouseleave", leave); s1.revert(); s2.revert(); };
}

/* hover: underlined link, chars turn away and the copy turns in, the rule wipes off and back */
export function linkHover(a: HTMLElement) {
  const [t1, t2] = [...a.querySelectorAll<HTMLElement>(".ulink_t")];
  if (!t1 || !t2) return () => {};
  const s1 = SplitText.create(t1, { type: "lines,words,chars", linesClass: "split-l", charsClass: "split-c" });
  const s2 = SplitText.create(t2, { type: "words,chars", charsClass: "split-c" });
  const rules = s1.lines.map((l) => { const r = document.createElement("span"); r.className = "uline"; l.appendChild(r); return r; });
  gsap.set(s2.chars, { opacity: 0, x: "-0.4em", yPercent: 25, rotateY: 90 });
  const enter = () => {
    gsap.fromTo(s1.chars, { opacity: 1, x: "0em", yPercent: 0, rotateY: 0 }, { opacity: 0, x: "0.4em", yPercent: -25, rotateY: -90, duration: D.m, ease: "vlOut", stagger: STG / 4, overwrite: true });
    gsap.fromTo(s2.chars, { opacity: 0, x: "-0.4em", yPercent: 25, rotateY: 90 }, { opacity: 1, x: "0em", yPercent: 0, rotateY: 0, duration: D.m, delay: 0.2, ease: "vlOut", stagger: STG / 4, overwrite: true });
    gsap.fromTo(rules, { scaleX: 1, transformOrigin: "100% 50%" }, { scaleX: 0, duration: D.m, ease: "vlOut", stagger: STG, overwrite: true });
  };
  const leave = () => {
    gsap.to(s1.chars, { opacity: 1, x: "0em", yPercent: 0, rotateY: 0, duration: D.m, delay: 0.2, ease: "vlOut", stagger: STG / 4, overwrite: true });
    gsap.to(s2.chars, { opacity: 0, x: "-0.4em", yPercent: 25, rotateY: 90, duration: D.m, ease: "vlOut", stagger: STG / 4, overwrite: true });
    gsap.to(rules, { scaleX: 1, transformOrigin: "0% 50%", duration: D.m, ease: "vlOut", stagger: STG, overwrite: true });
  };
  a.addEventListener("mouseenter", enter); a.addEventListener("mouseleave", leave);
  return () => { a.removeEventListener("mouseenter", enter); a.removeEventListener("mouseleave", leave); rules.forEach((r) => r.remove()); s1.revert(); s2.revert(); };
}

/* hover: magnetic circle button, label follows a little further; elastic return */
export function magnetic(el: HTMLElement, strength = 25) {
  const inner = el.querySelector<HTMLElement>("[data-magnetic-inner]");
  const move = (e: MouseEvent) => {
    const r = el.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width - 0.5, fy = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { x: fx * strength, y: fy * strength, duration: 1.6, ease: "power4.out" });
    if (inner) gsap.to(inner, { x: fx * strength, y: fy * strength, duration: 2, ease: "power4.out" });
  };
  const leave = () => {
    gsap.to(el, { x: 0, y: 0, duration: 1.6, ease: "elastic.out(1, 0.3)" });
    if (inner) gsap.to(inner, { x: 0, y: 0, duration: 1.6, ease: "elastic.out(1, 0.3)" });
  };
  el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave);
  return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
}
