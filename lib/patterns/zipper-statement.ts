/* Pattern: zipper-statement (see PATTERNS.md). Needs gsap + ScrollTrigger (registered by the caller).
   A pinned section whose wide row (a sentence built from words, pill chips and little icons) scrolls
   sideways with vertical scroll. Each part "zips" into place as it crosses into view: even parts drop
   in from above tilted one way, odd parts rise from below tilted the other, with a slight overshoot.
   Parts are tracked inside the horizontal tween with ScrollTrigger's containerAnimation.

   const kill = makeZipperStatement({ section, track, parts, container });
   - section: element to pin (should be 100vh tall)
   - track: the wide row that moves (its scrollWidth sets the scroll distance)
   - container: width reference (defaults to section); offset = where the row starts, e.g. 0.6 = 60% in
   Call inside gsap.matchMedia() for desktop only; on phones lay the parts out vertically instead. */

import gsap from "gsap";

export type ZipperOpts = {
  section: HTMLElement;
  track: HTMLElement;
  parts: HTMLElement[];
  container?: HTMLElement;
  /** start offset of the row as a fraction of the container width (0 = flush left) */
  offset?: number;
  /** ScrollTrigger scrub (true or seconds of smoothing) */
  scrub?: boolean | number;
  /** where in the viewport (percent from left) a part starts and finishes zipping */
  from?: number;
  to?: number;
  lift?: number;
  tilt?: number;
  ease?: string;
  start?: string;
  onUpdate?: (progress: number) => void;
};

export function makeZipperStatement(o: ZipperOpts) {
  const box = o.container ?? o.section;
  const offset = () => box.offsetWidth * (o.offset ?? 0);
  const overflow = () => Math.max(0, o.track.scrollWidth - box.offsetWidth);
  const scrub = o.scrub ?? true;
  const pin = gsap.fromTo(o.track, { x: () => offset() }, {
    x: () => -overflow(), ease: "none",
    scrollTrigger: {
      trigger: o.section, pin: true, scrub, start: o.start ?? "top top",
      end: () => "+=" + (offset() + overflow()), invalidateOnRefresh: true,
      onUpdate: o.onUpdate ? (s) => o.onUpdate!(s.progress) : undefined,
    },
  });
  const lift = o.lift ?? 100, tilt = o.tilt ?? 20;
  const tweens = o.parts.map((part, i) => {
    const top = i % 2 === 0;
    gsap.set(part, { opacity: 0, y: top ? -lift : lift, rotation: top ? -tilt : tilt });
    return gsap.to(part, {
      opacity: 1, y: 0, rotation: 0, ease: o.ease ?? "back.out(1)",
      scrollTrigger: { trigger: part, containerAnimation: pin, start: `left ${o.from ?? 96}%`, end: `left ${o.to ?? 74}%`, scrub },
    });
  });
  return () => {
    tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
    pin.scrollTrigger?.kill(); pin.kill();
    gsap.set([o.track, ...o.parts], { clearProps: "transform,opacity" });
  };
}
