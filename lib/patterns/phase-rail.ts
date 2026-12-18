/* Pattern: phase-rail-ghost-numerals (see PATTERNS.md). Needs gsap + ScrollTrigger + SplitText.
   A pinned full-screen rail (pin for `length`, scrub 1.5) that first shows a centred intro (fades and grows
   .95 to 1 while the rail scrolls in, holds, then fades out growing to 1.05) and then slides a track of
   70vw slides from +1 screen to -2.65 screens across the last 80% of the pin. Each slide owns a giant
   ghost numeral, a name split into letters, a tagline and bullets: when progress passes the slide's
   threshold its letters rise 24px (0.8 s expo.out, 0.06 s stagger), the tagline follows at +0.15 s and the
   bullets at +0.3 s (0.08 s stagger); scrolling back drops them (0.3 s power3.in). Over the second half
   the background darkens from `light` to `dark` on power2.in while the ink colour crosses the other way,
   then the background fades to transparent over the last 5% so the page colour shows through.

   const kill = phaseRail(rail, { onProgress: (p, phase) => ... });
   Markup: rail (100vh x 100vw, overflow hidden) with [data-pr="intro"], [data-pr="track"] holding
   [data-pr="slide"] items, each with [data-pr="name"], [data-pr="tagline"], [data-pr="bullet"].
   Writes --pr-bg, --pr-fg, --pr-line on `colorHost` (default: the rail's parent). */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

export type PhaseRailOpts = {
  length?: string; // pin length ("+=500%")
  thresholds?: number[]; // progress at which each slide counts as active ([.25, .43, .59, .76, .92])
  light?: [number, number, number]; // background at rest (255,255,255)
  dark?: [number, number, number]; // background at the end (6,8,16)
  fgLight?: string; // ink on the light background (#171717)
  fgDark?: string; // ink on the dark background (#F0F0F8)
  lineLight?: string; lineDark?: string; // hairlines
  colorHost?: HTMLElement;
  onProgress?: (p: number, phase: number) => void;
};

export function phaseRail(rail: HTMLElement, o: PhaseRailOpts = {}) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const intro = rail.querySelector<HTMLElement>('[data-pr="intro"]');
  const track = rail.querySelector<HTMLElement>('[data-pr="track"]');
  const host = o.colorHost ?? (rail.parentElement as HTMLElement);
  const th = o.thresholds ?? [0.25, 0.43, 0.59, 0.76, 0.92];
  const [lr, lg, lb] = o.light ?? [255, 255, 255], [dr, dg, db] = o.dark ?? [6, 8, 16];
  const fg = gsap.utils.interpolate(o.fgLight ?? "#171717", o.fgDark ?? "#F0F0F8");
  const line = gsap.utils.interpolate(o.lineLight ?? "rgba(0,0,0,0.1)", o.lineDark ?? "rgba(255,255,255,0.1)");
  const easeIn = gsap.parseEase("power2.in");
  if (!track) return () => {};

  const splits: SplitText[] = [];
  const parts = Array.from(track.querySelectorAll<HTMLElement>('[data-pr="slide"]')).map((s, i) => {
    const name = s.querySelector<HTMLElement>('[data-pr="name"]');
    const tag = s.querySelector<HTMLElement>('[data-pr="tagline"]');
    const bullets = Array.from(s.querySelectorAll<HTMLElement>('[data-pr="bullet"]'));
    const sp = name ? SplitText.create(name, { type: "chars" }) : null;
    if (sp) splits.push(sp);
    const chars = sp ? sp.chars : [];
    const off = i > 0;
    gsap.set(chars, { display: "inline-block", y: off ? 24 : 0, opacity: off ? 0 : 1 });
    gsap.set([tag, ...bullets].filter(Boolean), { y: off ? 12 : 0, opacity: off ? 0 : 1 });
    return { chars, tag, bullets };
  });
  const on = parts.map((_, i) => i === 0);
  const show = (i: number) => {
    const p = parts[i];
    gsap.to(p.chars, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "expo.out", overwrite: "auto" });
    if (p.tag) gsap.to(p.tag, { y: 0, opacity: 1, duration: 0.8, delay: 0.15, ease: "expo.out", overwrite: "auto" });
    gsap.to(p.bullets, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, delay: 0.3, ease: "expo.out", overwrite: "auto" });
  };
  const hide = (i: number) => {
    const p = parts[i];
    gsap.to(p.chars, { y: 24, opacity: 0, duration: 0.3, ease: "power3.in", overwrite: "auto" });
    gsap.to([p.tag, ...p.bullets].filter(Boolean), { y: 12, opacity: 0, duration: 0.3, ease: "power3.in", overwrite: "auto" });
  };

  let introTl: gsap.core.Timeline | null = null;
  if (intro) {
    gsap.set(intro, { opacity: 0, scale: 0.95 });
    introTl = gsap.timeline({ scrollTrigger: { trigger: rail, start: "top bottom", end: "+=200%", scrub: 1.5 } });
    introTl.to(intro, { opacity: 1, scale: 1, ease: "none", duration: 50 })
      .to(intro, { opacity: 1, scale: 1, duration: 35 })
      .to(intro, { opacity: 0, scale: 1.05, ease: "none", duration: 15 });
  }

  const paint = (p: number) => {
    const k = easeIn(Math.max(0, Math.min(1, (p - 0.5) / 0.5)));
    const fade = Math.max(0, Math.min(1, (p - 0.95) / 0.05));
    const r = Math.round(lr + (dr - lr) * k), g = Math.round(lg + (dg - lg) * k), b = Math.round(lb + (db - lb) * k);
    host.style.setProperty("--pr-bg", `rgba(${r}, ${g}, ${b}, ${1 - fade})`);
    host.style.setProperty("--pr-fg", fg(k));
    host.style.setProperty("--pr-line", line(k));
  };
  paint(0);
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: rail, start: "top top", end: o.length ?? "+=500%", pin: true, scrub: 1.5,
      onUpdate: (st) => {
        const p = st.progress;
        let phase = -1;
        th.forEach((t, i) => { if (p >= t) phase = i; });
        for (let i = 1; i < th.length; i++) {
          const past = p >= th[i];
          if (past && !on[i]) { on[i] = true; show(i); } else if (!past && on[i]) { on[i] = false; hide(i); }
        }
        paint(p);
        o.onProgress?.(p, phase);
      },
    },
  });
  tl.fromTo(track, { x: () => innerWidth }, { x: () => -2.65 * innerWidth, duration: 0.8 }, 0.2);
  return () => {
    introTl?.scrollTrigger?.kill(); introTl?.kill(); tl.scrollTrigger?.kill(); tl.kill();
    splits.forEach((s) => s.revert());
  };
}
