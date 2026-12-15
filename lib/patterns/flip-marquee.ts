/* Pattern: marquee-scroll-flip (see PATTERNS.md). Needs gsap + ScrollTrigger.
   An endless band of huge type that loops sideways forever and reverses its direction whenever the reader
   changes scroll direction, while the whole band is also scrubbed across the viewport (from +scrollShift vw
   to -scrollShift vw) as it passes, so it surges with the scroll. Loop length scales with the text width
   (duration = speed x collection width / viewport width, x .5 under 991px and x .25 under 479px).

   const kill = flipMarquee(band, { track: ".track", collection: ".set", speed: 15, scrollShift: 10, copies: 2 }); */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type FlipMarqueeOpts = {
  track: string;          // element that holds the collections (gets widened and scrubbed)
  collection: string;     // the repeated set
  speed?: number;         // default 15
  direction?: "left" | "right";
  copies?: number;        // extra copies, default 2
  scrollShift?: number;   // vw, default 10
  reduced?: boolean;
};

export function flipMarquee(root: HTMLElement, o: FlipMarqueeOpts) {
  gsap.registerPlugin(ScrollTrigger);
  const track = root.querySelector<HTMLElement>(o.track)!;
  const col = root.querySelector<HTMLElement>(o.collection)!;
  const dir = o.direction === "right" ? 1 : -1;
  const shift = o.scrollShift ?? 10;
  const mult = innerWidth < 479 ? 0.25 : innerWidth < 991 ? 0.5 : 1;
  const dur = (o.speed ?? 15) * (col.offsetWidth / innerWidth) * mult;
  track.style.marginLeft = `${-shift}%`;
  track.style.width = `${shift * 2 + 100}%`;
  const clones: HTMLElement[] = [];
  for (let i = 0; i < (o.copies ?? 2); i++) { const c = col.cloneNode(true) as HTMLElement; c.setAttribute("aria-hidden", "true"); track.appendChild(c); clones.push(c); }
  const cols = [col, ...clones];
  if (o.reduced) return () => clones.forEach((c) => c.remove());
  const loop = gsap.to(cols, { xPercent: -100, repeat: -1, duration: dur, ease: "linear" }).totalProgress(0.5);
  gsap.set(cols, { xPercent: dir === 1 ? 100 : -100 });
  loop.timeScale(dir);
  const st = ScrollTrigger.create({
    trigger: root, start: "top bottom", end: "bottom top",
    onUpdate: (s) => { const down = s.direction === 1; loop.timeScale(down ? -dir : dir); root.dataset.marquee = down ? "normal" : "inverted"; },
  });
  const from = dir === -1 ? shift : -shift;
  const scrub = gsap.fromTo(track, { x: `${from}vw` }, { x: `${-from}vw`, ease: "none", scrollTrigger: { trigger: root, start: "0% 100%", end: "100% 0%", scrub: 0 } });
  return () => { loop.kill(); st.kill(); scrub.scrollTrigger?.kill(); scrub.kill(); clones.forEach((c) => c.remove()); };
}
