/* Pattern: hero-facade-peel (see PATTERNS.md). Needs gsap.
   Featured-project hero made of two stacked photos in a sticky full-screen layer: an exterior on top and
   an interior underneath (with its own shade). While the hero scrolls, the top layer drifts up (revealing
   the interior along the bottom edge) and a scroll shade darkens; the next section, positioned over the
   hero, covers it. Hovering or focusing a trigger ("View project") peels the exterior away upward by
   collapsing its overflow-hidden box from the bottom (never a clip-path tween) while both photos settle
   from a 1.15 zoom and the interior shade lifts.

   Markup (the sticky layer is plain CSS: position: sticky; top: 0; height: 100svh):
     <section hero>  (tall: sticky layer + a spacer, next section pulled up over it)
       <div sticky>
         <img under/> <div underShade/>
         <div cover>  <div peel (overflow:hidden, top-anchored, height 100%)> <img top (height 100svh)/> </div> </div>
         <div scrollShade/>
     const fx = facadePeel({ hero, cover, peel, top, under, underShade, scrollShade, triggers: [link] });
     fx.kill(); */

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);
const made = new Set<string>();

export type FacadePeelOpts = {
  hero: HTMLElement; // the tall section that drives the scroll effects
  cover: HTMLElement; // layer that drifts up with scroll
  peel: HTMLElement; // overflow-hidden, top-anchored box holding the top photo
  top?: HTMLElement | null; // the top photo (zooms 1.15 -> 1 while peeled)
  under?: HTMLElement | null; // the photo underneath (zooms 1.15 -> 1 while peeled)
  underShade?: HTMLElement | null; // shade over the under photo (underShadeOpacity -> 0 while peeled)
  scrollShade?: HTMLElement | null; // overlay that darkens 0 -> maxShade over the first screen of scroll
  triggers?: HTMLElement[]; // hover / focus targets that peel the facade
  drift?: number; // px the cover rises over the hero's full scroll range (500)
  driftMinWidth?: number; // drift only at or above this viewport width (768)
  maxShade?: number; // (0.6)
  underShadeOpacity?: number; // (0.6)
  zoom?: number; // resting zoom of both photos (1.15)
  peelDuration?: number; // (0.875) top photo collapse
  settleDuration?: number; // (1) under photo zoom and shade
  ease?: string; // CustomEase points or a gsap ease ("0.76,0,0.24,1")
};

export type FacadePeel = { kill: () => void; peel: (open: boolean) => void };

export function facadePeel(o: FacadePeelOpts): FacadePeel {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zoom = o.zoom ?? 1.15;
  const shadeTo = o.underShadeOpacity ?? 0.6;
  const easeName = (() => {
    const e = o.ease ?? "0.76,0,0.24,1";
    if (/^[\d.\s,-]+$/.test(e)) { const n = "peel-" + e.replace(/[^\d]/g, ""); if (!made.has(n)) { CustomEase.create(n, e); made.add(n); } return n; }
    return e;
  })();
  const d1 = RM ? 0 : o.peelDuration ?? 0.875;
  const d2 = RM ? 0 : o.settleDuration ?? 1;

  gsap.set(o.peel, { height: "100%" });
  if (o.top) gsap.set(o.top, { scale: zoom });
  if (o.under) gsap.set(o.under, { scale: zoom });
  if (o.underShade) gsap.set(o.underShade, { opacity: shadeTo });
  if (o.scrollShade) gsap.set(o.scrollShade, { opacity: 0 });

  let isOpen = false;
  const peel = (open: boolean) => {
    if (open === isOpen) return;
    isOpen = open;
    gsap.to(o.peel, { height: open ? "0%" : "100%", duration: d1, ease: easeName, overwrite: true });
    if (o.top) gsap.to(o.top, { scale: open ? 1 : zoom, duration: d1, ease: easeName, overwrite: true });
    if (o.under) gsap.to(o.under, { scale: open ? 1 : zoom, duration: d2, ease: easeName, overwrite: true });
    if (o.underShade) gsap.to(o.underShade, { opacity: open ? 0 : shadeTo, duration: d2, ease: easeName, overwrite: true });
  };

  const offs: (() => void)[] = [];
  (o.triggers ?? []).forEach((t) => {
    const on = () => peel(true), off = () => peel(false);
    const fine = matchMedia("(hover: hover)").matches;
    if (fine) { t.addEventListener("mouseenter", on); t.addEventListener("mouseleave", off); }
    t.addEventListener("focus", on); t.addEventListener("blur", off);
    offs.push(() => { t.removeEventListener("mouseenter", on); t.removeEventListener("mouseleave", off); t.removeEventListener("focus", on); t.removeEventListener("blur", off); });
  });

  // scroll: plain listener + rAF (safe with Lenis on phones)
  const drift = o.drift ?? 500;
  const minW = o.driftMinWidth ?? 768;
  const maxShade = o.maxShade ?? 0.6;
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = o.hero.getBoundingClientRect();
    const h = o.hero.offsetHeight;
    const vh = innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, h))); // top top -> bottom top
    const q = Math.min(1, Math.max(0, -r.top / Math.max(1, h - vh))); // top top -> bottom bottom
    if (!RM && innerWidth >= minW) gsap.set(o.cover, { y: -drift * p, force3D: true });
    else gsap.set(o.cover, { y: 0 });
    if (o.scrollShade) gsap.set(o.scrollShade, { opacity: maxShade * q });
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();

  return {
    peel,
    kill: () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      offs.forEach((f) => f());
      gsap.killTweensOf([o.peel, o.top, o.under, o.underShade, o.cover, o.scrollShade].filter(Boolean) as HTMLElement[]);
    },
  };
}
