/* Pattern: outline-fill-loader (see PATTERNS.md). Needs gsap.
   Contractor-style preloader on a solid brand colour: an outlined wordmark fills with solid ink from left to
   right (a clip box whose width grows 0 to 100%, .8s after .5s, CSS "ease"), the wordmark fades, and the hero
   photo grows out of a small box near the end of the word until it covers the screen (box left / top / width /
   height tweened 1.2 to 1.5s, the photo inside counter-offset so it never moves). Then the loader hides and
   onReveal runs (slide the nav down, rise the headline). No clip-path tweens (see README lessons).

   Markup (all inside one fixed full-screen root):
     <div data-ofl>
       <div data-ofl-word> outline wordmark <div data-ofl-fill> solid wordmark </div> </div>
       <div data-ofl-photo><img data-ofl-img /></div>
     </div>
   const ld = outlineFillLoader(root, { from: { x: .66, y: .48, w: .04, h: .04 }, onReveal });
   ld.skip(); ld.destroy();  // skip jumps to the end state */

import gsap from "gsap";

export type OutlineFillLoaderOpts = {
  /** start rect of the photo box as fractions of the viewport (default near the end of a centred wordmark) */
  from?: { x: number; y: number; w: number; h: number };
  fillDelay?: number; fillDur?: number;
  /** when the word fades and the photo starts growing (s from start) */
  growAt?: number; growDur?: number;
  ease?: string;
  /** hide the loader this long after the photo is full (s) */
  hold?: number;
  onReveal?: () => void;
};

export function outlineFillLoader(root: HTMLElement, o: OutlineFillLoaderOpts = {}) {
  const fill = root.querySelector<HTMLElement>("[data-ofl-fill]")!;
  const word = root.querySelector<HTMLElement>("[data-ofl-word]")!;
  const box = root.querySelector<HTMLElement>("[data-ofl-photo]")!;
  const img = root.querySelector<HTMLElement>("[data-ofl-img]")!;
  const f = o.from ?? { x: 0.66, y: 0.47, w: 0.035, h: 0.05 };
  const ease = o.ease ?? "cubic-bezier(.25,.1,.25,1)";
  const ez = gsap.parseEase(ease.startsWith("cubic") ? "power1.inOut" : ease);
  const vw = () => root.clientWidth, vh = () => root.clientHeight;
  const st = { k: 0 };
  let done = false;

  const place = () => {
    const W = vw(), H = vh(), k = st.k;
    const x = f.x * W * (1 - k), y = f.y * H * (1 - k);
    const w = f.w * W + (W - f.w * W) * k, h = f.h * H + (H - f.h * H) * k;
    Object.assign(box.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
    Object.assign(img.style, { left: `${-x}px`, top: `${-y}px`, width: `${W}px`, height: `${H}px` });
  };

  gsap.set(fill, { width: "0%" });
  gsap.set(box, { autoAlpha: 0 });
  place();
  const growAt = o.growAt ?? 1.6;
  const tl = gsap.timeline({ onComplete: finish });
  tl.to(fill, { width: "100%", duration: o.fillDur ?? 0.8, ease: ez }, o.fillDelay ?? 0.5)
    .to(word, { autoAlpha: 0, y: "-10%", duration: 0.4, ease: ez }, growAt - 0.05)
    .set(box, { autoAlpha: 1 }, growAt + 0.1)
    .to(st, { k: 1, duration: o.growDur ?? 1.3, ease: "power2.inOut", onUpdate: place }, growAt + 0.08)
    .to({}, { duration: o.hold ?? 0.3 });

  const onResize = () => place();
  addEventListener("resize", onResize);

  function finish() {
    if (done) return;
    done = true;
    root.style.display = "none";
    o.onReveal?.();
  }
  return {
    skip() { tl.progress(1); finish(); },
    destroy() { tl.kill(); removeEventListener("resize", onResize); },
  };
}
