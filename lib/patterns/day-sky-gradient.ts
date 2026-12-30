/* Pattern: day-sky-gradient (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A fixed full-screen two-stop linear gradient whose colours walk through a list of "times of day" as chapters
   scroll in: each chapter has a ScrollTrigger at `start` (default "top 80%"); entering it tweens two CSS custom
   properties to that chapter's pair, scrolling back above it restores the previous pair (or the base). The tween is
   linear and long (default 1s, ease "none", overwrite), so fast scrolls blend through the sky instead of snapping.

   Measured on the reference (a Webflow coming-soon page): base #6C8AC7 / #E9E0E5, chapters
   #FFD580 / #E5F6FF, #64A6E9 / #D8F4F9, #FFA070 / #FFE5EE, #DBDFF3 / #E8BEC8, 1s, ease none, start "top 80%".

   CSS: .sky { position: fixed; inset: 0; z-index: -1; background: linear-gradient(180deg, var(--sky1), var(--sky2)); }

   const kill = daySkyGradient(rootEl, {
     base: ["#6C8AC7", "#E9E0E5"],
     chapters: [{ el: morningSection, colors: ["#FFD580", "#E5F6FF"] }, ...],
   });

   The variables are written on `target` (default: the root element passed in). Under reduced motion the swap is
   instant. Returns a cleanup. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type SkyPair = [string, string];
export type DaySkyOpts = {
  base: SkyPair;
  chapters: { el: Element; colors: SkyPair }[];
  start?: string;            // default "top 80%"
  duration?: number;         // default 1
  ease?: string;             // default "none"
  vars?: [string, string];   // default ["--sky1", "--sky2"]
  target?: HTMLElement;
  reduced?: boolean;
  onChange?: (index: number) => void; // -1 = base
};

export function daySkyGradient(root: HTMLElement, o: DaySkyOpts) {
  const [v1, v2] = o.vars ?? ["--sky1", "--sky2"];
  const target = o.target ?? root;
  const dur = o.reduced ? 0 : o.duration ?? 1;
  target.style.setProperty(v1, o.base[0]);
  target.style.setProperty(v2, o.base[1]);
  const swap = (c: SkyPair, i: number) => {
    gsap.to(target, { duration: dur, ease: o.ease ?? "none", overwrite: true, [v1]: c[0], [v2]: c[1] });
    o.onChange?.(i);
  };
  const sts = o.chapters.map((ch, i) =>
    ScrollTrigger.create({
      trigger: ch.el,
      start: o.start ?? "top 80%",
      onEnter: () => swap(ch.colors, i),
      onLeaveBack: () => swap(i ? o.chapters[i - 1].colors : o.base, i - 1),
    })
  );
  // landing mid-page (reload, anchor): jump straight to the right pair
  const at = sts.reduce((k, st, i) => (st.progress > 0 || window.scrollY >= st.start ? i : k), -1);
  if (at >= 0) {
    const c = o.chapters[at].colors;
    target.style.setProperty(v1, c[0]);
    target.style.setProperty(v2, c[1]);
    o.onChange?.(at);
  }
  return () => {
    sts.forEach((s) => s.kill());
    gsap.killTweensOf(target);
  };
}
