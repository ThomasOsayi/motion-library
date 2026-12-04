/* Pattern: hero-defocus-backdrop (see PATTERNS.md). Needs gsap.
   A full-screen photo backdrop that stays put (CSS sticky) behind a tall hero while glass cards and
   copy scroll over it, and goes out of focus as the hero is read: each slide carries a sharp, a soft
   and a heavy pre-blurred copy (no CSS filter on the full-viewport layer), and scroll progress through
   the hero crossfades sharp -> soft -> heavy via two CSS variables on the backdrop. Slides crossfade
   on a timer with a slow Ken Burns push, standing in for a hero video. Reduced motion: first slide, no
   drift, blur still follows scroll.

   Markup (build it with `defocusSlides` or by hand):
   <section class="hero">                                     position: relative
     <div class="bd" style="position:sticky;top:0;height:100vh;margin-bottom:-100vh;overflow:hidden">
       <div class="bd-slide"> <img sharp> <img soft data-l="soft"> <img heavy data-l="heavy"> </div> ...
     </div>
     ...content...
   </section>
   const kill = defocusBackdrop(hero, hero.querySelector(".bd")!, { hold: 6, fade: 1.6, push: 1.1, maxSoft: 1, maxHeavy: 1 });

   Unsplash makes the blurred copies for free: `&blur=40` and `&blur=250` on a small `w`. */

import gsap from "gsap";

export type DefocusOpts = {
  /** seconds each slide holds before the crossfade */ hold?: number;
  /** crossfade duration */ fade?: number;
  /** Ken Burns scale reached over one slide */ push?: number;
  /** where in the hero (0..1 of its scroll length) the heavy blur is full */ end?: number;
  slideSelector?: string;
};

export function defocusBackdrop(hero: HTMLElement, backdrop: HTMLElement, o: DefocusOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slides = [...backdrop.querySelectorAll<HTMLElement>(o.slideSelector ?? ":scope > *")];
  const layer = (s: HTMLElement, l: string) => s.querySelector<HTMLElement>(`[data-l="${l}"]`);
  slides.forEach((s, i) => {
    Object.assign(s.style, { position: "absolute", inset: "0", opacity: i === 0 ? "1" : "0" });
    ["soft", "heavy"].forEach((l) => { const el = layer(s, l); if (el) el.style.opacity = `var(--df-${l}, 0)`; });
  });

  // scroll -> blur
  let raf = 0;
  const update = () => {
    raf = 0;
    const r = hero.getBoundingClientRect();
    const total = Math.max(1, hero.offsetHeight - innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / (total * (o.end ?? 1))));
    const soft = Math.min(1, p * 2), heavy = Math.max(0, p * 2 - 1);
    backdrop.style.setProperty("--df-soft", soft.toFixed(3));
    backdrop.style.setProperty("--df-heavy", heavy.toFixed(3));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();

  // slideshow
  const tl = gsap.timeline({ repeat: -1 });
  if (!RM && slides.length) {
    const hold = o.hold ?? 6, fade = o.fade ?? 1.6, push = o.push ?? 1.1;
    const n = slides.length;
    slides.forEach((s, i) => {
      const t = i * (hold + fade);
      tl.fromTo(s, { scale: 1 }, { scale: push, duration: hold + fade * 2, ease: "none" }, t);
      if (n > 1) {
        const next = slides[(i + 1) % n];
        tl.set(next, { scale: 1 }, t + hold);
        tl.to(next, { opacity: 1, duration: fade, ease: "sine.inOut" }, t + hold);
        tl.set(next, { zIndex: 2 }, t + hold);
        tl.set(s, { zIndex: 1 }, t + hold);
        tl.set(s, { opacity: 0 }, t + hold + fade);
      }
    });
    if (n === 1) tl.to(slides[0], { scale: 1, duration: hold, ease: "none" });
  }

  return () => {
    cancelAnimationFrame(raf); tl.kill();
    removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll);
    gsap.set(slides, { clearProps: "transform,opacity,zIndex" });
  };
}
