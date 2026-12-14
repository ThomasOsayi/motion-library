/* Pattern: text-word-glint (see PATTERNS.md). Needs gsap + ScrollTrigger.
   A statement whose words light up in reading order as you scroll, with a highlight colour passing through each word
   on the way: dim -> glint (first 30% of a word's own progress) -> full ink. A soft window `spread` words wide moves
   across the text, so two or three words are mid-change at any time. Scrolling back up skips the glint and fades
   straight back to dim. Optionally pins the block while it plays (the length grows with the word count).

   Measured on the reference (a dental lab statement): pin from "center center" (or "top 110px" when taller than the
   screen), length max(900, 70 x words) px, scrub .6, colour window 1.6 words, colour driven from "top 40%" to the
   pin end; a sub-line fades in (.5s power2.out) on enter.

   Without a pin, `peak: true` gives the reference's section-intro variant: the scrub runs "top 85%" to "top 15%" and
   the light value is a triangle (0 -> 1 at the middle -> 0), so words ink in as the heading rises and dim again as it
   leaves; the glint only shows on the way in.

   const kill = wordGlint(el, { dim: "#2a3533", glint: "#c7e738", ink: "#fdfcfa", pin: true, fade: subEl });
   const kill2 = wordGlint(h2, { dim: "#2a3533", glint: "#c7e738", ink: "#fdfcfa", peak: true });

   Words are wrapped in spans (aria-label keeps the sentence for screen readers). Returns a cleanup that restores
   the markup. With reduced motion every word is set to `ink` and nothing pins. */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type WordGlintOpts = {
  dim: string;            // colour before a word is reached
  ink: string;            // colour once read
  glint?: string;         // highlight colour passed through on the way down (omit for a plain dim -> ink fill)
  spread?: number;        // window width in words (default 1.6)
  pin?: boolean;          // pin the block while it plays (default false)
  perWord?: number;       // pin length per word in px (default 70, never under `minLength`)
  minLength?: number;     // default 900
  headerOffset?: number;  // px kept clear above a pinned block taller than the screen (default 110)
  start?: string;         // colour start when not pinned (default "top 70%")
  end?: string;           // colour end when not pinned (default "top 30%")
  scrub?: number;         // default .6
  peak?: boolean;         // not pinned: light up then dim again across the range (default false)
  fade?: HTMLElement | null; // element faded in on enter and out on leave-back (pinned mode)
  reduced?: boolean;
};

export function wordGlint(el: HTMLElement, o: WordGlintOpts) {
  const original = el.innerHTML;
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text.trim().replace(/\s+/g, " "));
  const parts = text.trim().split(/\s+/);
  el.innerHTML = parts.map((w) => `<span data-wg aria-hidden="true" style="display:inline-block">${w.replace(/[&<>]/g, (m) => `&#${m.charCodeAt(0)};`)}</span>`).join(" ");
  const words = [...el.querySelectorAll<HTMLElement>("[data-wg]")];
  const restore = () => { el.innerHTML = original; el.removeAttribute("aria-label"); };

  if (o.reduced) {
    words.forEach((w) => (w.style.color = o.ink));
    if (o.fade) o.fade.style.opacity = "1";
    return restore;
  }

  const lerp = gsap.utils.interpolate;
  const spread = o.spread ?? 1.6;
  const n = words.length || 1;
  const paint = (p: number, down: boolean) => {
    words.forEach((w, i) => {
      const a = i / n, b = Math.min(1, a + spread / n);
      const u = gsap.utils.clamp(0, 1, (p - a) / (b - a || 1));
      w.style.color = o.glint && down
        ? u <= 0.3 ? lerp(o.dim, o.glint, u / 0.3) : lerp(o.glint, o.ink, (u - 0.3) / 0.7)
        : lerp(o.dim, o.ink, u);
    });
  };
  paint(0, true);
  if (o.fade) o.fade.style.opacity = "0";

  const triggers: ScrollTrigger[] = [];
  if (o.pin) {
    const len = Math.max(o.minLength ?? 900, (o.perWord ?? 70) * n);
    const pin = ScrollTrigger.create({
      trigger: el.parentElement ?? el,
      start: () => ((el.parentElement ?? el).offsetHeight + (o.headerOffset ?? 110) * 2 > innerHeight ? `top ${o.headerOffset ?? 110}px` : "center center"),
      end: `+=${len}`,
      pin: true,
      scrub: o.scrub ?? 0.6,
      invalidateOnRefresh: true,
      onEnter: () => o.fade && gsap.to(o.fade, { opacity: 1, duration: 0.5, ease: "power2.out" }),
      onLeaveBack: () => o.fade && gsap.to(o.fade, { opacity: 0, duration: 0.5, ease: "power2.out" }),
    });
    triggers.push(pin, ScrollTrigger.create({
      trigger: el.parentElement ?? el,
      start: "top 40%",
      end: () => pin.end,
      invalidateOnRefresh: true,
      onUpdate: (s) => paint(s.progress, s.direction !== -1),
    }));
  } else {
    triggers.push(ScrollTrigger.create({
      trigger: el, start: o.start ?? (o.peak ? "top 85%" : "top 70%"), end: o.end ?? (o.peak ? "top 15%" : "top 30%"), scrub: o.scrub ?? 0.6,
      onUpdate: (s) => {
        const p = o.peak ? gsap.utils.clamp(0, 1, 1 - Math.abs(s.progress - 0.5) / 0.5) : s.progress;
        paint(p, s.direction !== -1 && (!o.peak || s.progress <= 0.5));
      },
    }));
  }
  return () => { triggers.forEach((t) => t.kill()); restore(); };
}
