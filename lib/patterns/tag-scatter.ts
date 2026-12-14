/* Pattern: scroll-tag-scatter (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A row of big value pills (Accessible, Durable, ...) under a centred statement. Scrubbed by scroll, the pills rise from
   40vw below, fanned out sideways ((i - centre) x 10vw) and flat, and land in a row tilted alternately by a random 4 to 7
   degrees (stagger .05 from the last pill, "center bottom" to "center center" of the section). Once the section passes the
   middle of the screen they float up 10vw and spread again by 3vw each until it leaves. On phones (2-column grid) they rise
   straight up row by row. Statement lines can scrub up out of masks (y 120% to 0, from the section top entering to it
   reaching 45% of the screen, each line 6% of the section later).

   const kill = tagScatter(section, { tags: [...pills], lines: [...lineInners], mobile: innerWidth < 800 }); */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type TagScatterOpts = {
  tags: HTMLElement[];
  lines?: HTMLElement[];
  mobile?: boolean;
  tilt?: [number, number];
  rise?: string; // start offset, default "40vw"
  fan?: number; // vw per pill from the centre on desktop, default 10
};

export function tagScatter(section: HTMLElement, o: TagScatterOpts) {
  const { tags, mobile } = o;
  const c = (tags.length - 1) / 2;
  const [t0, t1] = o.tilt ?? [4, 7];
  const fan = o.fan ?? 10;
  const tws: gsap.core.Tween[] = [];

  (o.lines ?? []).forEach((ln, l) => {
    tws.push(gsap.fromTo(ln, { yPercent: 120 }, {
      yPercent: 0, ease: "none",
      scrollTrigger: { trigger: section, start: mobile ? `top+=${l * 11}% bottom` : `top+=${l * 6}% bottom`, end: mobile ? `top+=${l * 11}% center` : `top+=${l * 6}% 45%`, scrub: true },
    }));
  });

  tws.push(gsap.fromTo(tags, { y: o.rise ?? "40vw", x: mobile ? 0 : (i: number) => `${-(c - i) * fan}vw`, rotate: 0 }, {
    y: "0vw", x: "0vw", rotate: (i: number) => (-1) ** i * gsap.utils.random(t0, t1), ease: "none",
    stagger: mobile ? { grid: [Math.ceil(tags.length / 2), 2], from: "start", each: 0.05, axis: "y" } : { each: 0.05, from: "end" },
    scrollTrigger: { trigger: section, start: "center bottom", end: "center center", scrub: true },
  }));
  if (!mobile) {
    tws.push(gsap.fromTo(tags, { y: 0, x: "0vw" }, {
      immediateRender: false, y: "-10vw", x: (i: number) => `${-(c - i) * 3}vw`, ease: "none", stagger: { each: 0.0012, from: "end" },
      scrollTrigger: { trigger: section, start: "center center-=40%", end: "bottom top", scrub: true },
    }));
  }
  return () => tws.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
}
