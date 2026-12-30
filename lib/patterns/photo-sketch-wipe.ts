/* Pattern: photo-sketch-wipe (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A full-screen hero photo sits in a sticky frame over a line drawing of the same scene, drawn to the same
   size so every line falls on the photo's edges. As the page scrolls the headline fades and drifts down, then
   the photo's box loses height from the bottom up (its image stays put) and uncovers the drawing; when the
   section's end reaches the frame the frame shortens with it, so the drawing stays fixed and is cut off by the
   next section rising underneath. Progress runs over the section from "top bottom" to "bottom top" with
   Webflow-style smoothing (scrub .8), so the default keyframes are the reference's percentages.

   Markup:
     <section data-psw>                         (height e.g. 150vh, overflow: clip)
       <div data-psw-frame>                     (position: sticky; top: 0; height: 100vh; overflow: hidden)
         <img data-psw-sketch />                (absolute, 100vw x 100vh, object-fit cover)
         <div data-psw-photo><img /></div>      (absolute top 0, overflow hidden; img 100vh tall)
         <div data-psw-text>headline</div>
         <div data-psw-fade>thumb</div>         (optional, fades with the text)
       </div>
     </section>
   const kill = photoSketchWipe(section, { onChrome: (show) => nav.classList.toggle("is-hidden", !show) }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type PhotoSketchWipeOpts = {
  /** progress where the text starts fading and where it is gone */ fade?: [number, number];
  /** progress range over which the text drifts down, and by how many em */ drift?: [number, number, number];
  /** progress range of the photo wipe (box height 100% to 0) */ wipe?: [number, number];
  /** called with false while the hero is being wiped (to hide a nav), true outside that range */
  onChrome?: (show: boolean) => void;
  /** chrome is hidden between these progress values */ chromeHidden?: [number, number];
  scrub?: number;
};

const seg = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

export function photoSketchWipe(section: HTMLElement, o: PhotoSketchWipeOpts = {}) {
  gsap.registerPlugin(ScrollTrigger);
  const frame = section.querySelector<HTMLElement>("[data-psw-frame]")!;
  const photo = section.querySelector<HTMLElement>("[data-psw-photo]")!;
  const text = section.querySelector<HTMLElement>("[data-psw-text]");
  const fades = [...section.querySelectorAll<HTMLElement>("[data-psw-fade]")];
  const [fa, fb] = o.fade ?? [0.405, 0.425];
  const [da, db, dem] = o.drift ?? [0.405, 0.55, 20];
  const [wa, wb] = o.wipe ?? [0.425, 0.6];
  const [ca, cb] = o.chromeHidden ?? [0.406, 0.985];
  const st = { p: 0 };
  let chrome: boolean | null = null;

  const render = () => {
    const p = st.p;
    if (text) {
      const f = 1 - seg(p, fa, fb);
      text.style.opacity = String(f);
      text.style.transform = `translate3d(0, ${seg(p, da, db) * dem}em, 0)`;
    }
    fades.forEach((e) => { e.style.opacity = String(1 - seg(p, fa, fb + 0.01)); e.style.pointerEvents = p > fa ? "none" : ""; });
    photo.style.height = `${(1 - seg(p, wa, wb)) * 100}%`;
    const show = p < ca || p > cb;
    if (show !== chrome) { chrome = show; o.onChrome?.(show); }
  };
  // frame follows the section end exactly (no smoothing), so the drawing never moves
  const clamp = () => {
    const r = section.getBoundingClientRect(), vh = innerHeight;
    frame.style.height = `${Math.max(0, Math.min(vh, r.bottom))}px`;
  };

  const tw = gsap.quickTo(st, "p", { duration: o.scrub ?? 0.8, ease: "power3.out", onUpdate: render });
  const trig = ScrollTrigger.create({
    trigger: section, start: "top bottom", end: "bottom top",
    onUpdate: (s) => { tw(s.progress); clamp(); },
    onRefresh: (s) => { st.p = s.progress; render(); clamp(); },
  });
  const onScroll = () => clamp();
  addEventListener("scroll", onScroll, { passive: true });
  st.p = trig.progress; render(); clamp();

  return () => { trig.kill(); removeEventListener("scroll", onScroll); gsap.killTweensOf(st); };
}
