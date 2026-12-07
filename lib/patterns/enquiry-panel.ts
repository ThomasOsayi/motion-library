/* Pattern: ui-enquiry-panel (see PATTERNS.md). Needs gsap.
   Project enquiry drawer: a dark panel wipes in from the right edge over a dimmed page (its box widens
   from 0 while the content inside stays pinned to the right, so nothing is squashed and no clip-path is
   tweened), then its header lines rise out of masks and a small photo settles from 1.1 as its black
   cover fades. Inside, a multi-step form with a progress bar, Next / Back, per-step validation (required
   text fields, required choice groups) and a cross-fade between steps. Escape, the backdrop or a close
   button closes it (the box narrows back to the right edge).

   const panel = enquiryPanel({
     root, box, overlay, lines: [...masked line inners], image, imageCover,
     openers: [...buttons], closers: [closeBtn],
     steps: [...stepEls], progress: barEl, onState: (open) => lenis[open ? "stop" : "start"](),
     onSubmit: (data) => showThanks(),
   });
   panel.open(); panel.close(); panel.go(2); panel.kill();

   Inside a step: [data-step-next], [data-step-back]; required inputs carry `required`; a required
   choice group is any element with [data-required-group] around radios / checkboxes. Errors: an element
   [data-error] inside the field's wrapper ([data-field]) gets the class `is-shown`. */

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);
const made = new Set<string>();
const ce = (pts: string) => {
  if (!/^[\d.\s,-]+$/.test(pts)) return pts;
  const n = "eq-" + pts.replace(/[^\d]/g, "");
  if (!made.has(n)) { CustomEase.create(n, pts); made.add(n); }
  return n;
};

export type EnquiryPanelOpts = {
  root: HTMLElement; // fixed full-screen wrapper (pointer-events none while closed)
  box: HTMLElement; // right-anchored overflow-hidden box that widens 0 -> width
  overlay?: HTMLElement | null; // dim backdrop (fades in, closes on click)
  width?: () => number; // open width in px (min(800, innerWidth))
  lines?: HTMLElement[]; // masked line inners that rise from 102%
  image?: HTMLElement | null; // photo that settles from 1.1
  imageCover?: HTMLElement | null; // black cover that fades off the photo
  openers?: HTMLElement[];
  closers?: HTMLElement[];
  steps?: HTMLElement[]; // form steps, one visible at a time
  progress?: HTMLElement | null; // bar whose width follows the step (CSS transition recommended)
  duration?: number; // wipe (1)
  ease?: string; // wipe ease, CustomEase points or gsap ease (".7,0,.22,1")
  linesDuration?: number; // (1.15)
  linesStagger?: number; // (0.0425)
  linesEase?: string; // ("0.16,1,0.35,1")
  stepDuration?: number; // cross-fade between steps (0.3)
  onState?: (open: boolean) => void;
  onStep?: (i: number) => void;
  onSubmit?: (data: FormData | null) => void;
};

export type EnquiryPanel = { open: () => void; close: () => void; toggle: () => void; go: (i: number) => void; kill: () => void; isOpen: () => boolean };

export function enquiryPanel(o: EnquiryPanelOpts): EnquiryPanel {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const width = o.width ?? (() => Math.min(800, innerWidth));
  const dur = RM ? 0 : o.duration ?? 1;
  const ease = ce(o.ease ?? ".7,0,.22,1");
  const lEase = ce(o.linesEase ?? "0.16,1,0.35,1");
  const lines = o.lines ?? [];
  let isOpen = false;
  let tl: gsap.core.Timeline | null = null;

  gsap.set(o.box, { width: 0 });
  if (o.overlay) gsap.set(o.overlay, { autoAlpha: 0 });
  if (lines.length) gsap.set(lines, { yPercent: 102 });
  if (o.image) gsap.set(o.image, { scale: 1.1 });
  if (o.imageCover) gsap.set(o.imageCover, { autoAlpha: 1 });
  o.root.setAttribute("aria-hidden", "true");

  const open = () => {
    if (isOpen) return;
    isOpen = true;
    o.root.setAttribute("aria-hidden", "false");
    o.root.classList.add("is-open");
    o.onState?.(true);
    tl?.kill();
    tl = gsap.timeline()
      .to(o.box, { width: width(), duration: dur, ease })
      .to(o.overlay ?? {}, { autoAlpha: 1, duration: dur, ease }, 0);
    if (lines.length) tl.to(lines, { yPercent: 0, duration: RM ? 0 : o.linesDuration ?? 1.15, stagger: RM ? 0 : o.linesStagger ?? 0.0425, ease: lEase }, RM ? 0 : dur - 0.45);
    if (o.image) tl.to(o.image, { scale: 1, duration: RM ? 0 : 1.2, ease: lEase }, "<");
    if (o.imageCover) tl.to(o.imageCover, { autoAlpha: 0, duration: RM ? 0 : 0.6 }, "<");
    // focus the first field once it is visible
    tl.call(() => { o.steps?.[cur]?.querySelector<HTMLElement>("input,textarea,button")?.focus({ preventScroll: true }); }, [], RM ? 0 : dur * 0.6);
  };
  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    o.root.setAttribute("aria-hidden", "true");
    o.onState?.(false);
    tl?.kill();
    tl = gsap.timeline({ onComplete: () => o.root.classList.remove("is-open") })
      .to(o.box, { width: 0, duration: dur, ease })
      .to(o.overlay ?? {}, { autoAlpha: 0, duration: dur, ease }, 0)
      .set(lines, { yPercent: 102 })
      .set(o.imageCover ?? {}, { autoAlpha: 1 })
      .set(o.image ?? {}, { scale: 1.1 });
  };
  const toggle = () => (isOpen ? close() : open());

  /* ---------- steps ---------- */
  const steps = o.steps ?? [];
  let cur = 0;
  const setProgress = () => { if (o.progress && steps.length) o.progress.style.width = `${((cur + 1) / steps.length) * 100}%`; };
  steps.forEach((s, i) => { s.hidden = i !== 0; });
  setProgress();
  const go = (i: number) => {
    if (!steps.length) return;
    const n = Math.max(0, Math.min(steps.length - 1, i));
    if (n === cur) return;
    const from = steps[cur], to = steps[n], dir = n > cur ? 1 : -1;
    const sd = RM ? 0 : o.stepDuration ?? 0.3;
    cur = n;
    setProgress();
    o.onStep?.(n);
    gsap.to(from, {
      autoAlpha: 0, x: -16 * dir, duration: sd, ease: ce("0.42,0,0.58,1"),
      onComplete: () => {
        from.hidden = true; gsap.set(from, { clearProps: "opacity,visibility,transform" });
        to.hidden = false;
        gsap.fromTo(to, { autoAlpha: 0, x: 16 * dir }, { autoAlpha: 1, x: 0, duration: sd, ease: ce("0.42,0,0.58,1"), clearProps: "opacity,visibility,transform" });
        to.querySelector<HTMLElement>("input,textarea")?.focus({ preventScroll: true });
      },
    });
  };
  const valid = (s: HTMLElement) => {
    let ok = true;
    s.querySelectorAll<HTMLElement>("[data-field]").forEach((f) => {
      let bad = false;
      f.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input[required],textarea[required]").forEach((inp) => {
        if (!inp.value.trim() || !inp.checkValidity()) bad = true;
      });
      const grp = f.querySelector<HTMLElement>("[data-required-group]");
      if (grp && !grp.querySelector("input:checked")) bad = true;
      f.querySelector("[data-error]")?.classList.toggle("is-shown", bad);
      if (bad) ok = false;
    });
    return ok;
  };
  const offs: (() => void)[] = [];
  const on = (el: EventTarget, ev: string, fn: EventListener) => { el.addEventListener(ev, fn); offs.push(() => el.removeEventListener(ev, fn)); };
  steps.forEach((s, i) => {
    s.querySelectorAll<HTMLElement>("[data-step-next]").forEach((b) => on(b, "click", (e) => {
      e.preventDefault();
      if (!valid(s)) return;
      if (i === steps.length - 1) {
        const form = s.closest("form");
        o.onSubmit?.(form ? new FormData(form) : null);
      } else go(i + 1);
    }));
    s.querySelectorAll<HTMLElement>("[data-step-back]").forEach((b) => on(b, "click", (e) => { e.preventDefault(); go(i - 1); }));
  });

  (o.openers ?? []).forEach((b) => on(b, "click", (e) => { e.preventDefault(); toggle(); }));
  (o.closers ?? []).forEach((b) => on(b, "click", (e) => { e.preventDefault(); close(); }));
  if (o.overlay) on(o.overlay, "click", close);
  on(document, "keydown", (e) => { if ((e as KeyboardEvent).key === "Escape") close(); });
  const onResize = () => { if (isOpen) gsap.set(o.box, { width: width() }); };
  on(window, "resize", onResize);

  return {
    open, close, toggle, go,
    isOpen: () => isOpen,
    kill: () => { tl?.kill(); offs.forEach((f) => f()); gsap.killTweensOf(steps); },
  };
}
