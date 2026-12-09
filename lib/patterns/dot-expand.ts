/* Pattern: hero-dot-expand (see PATTERNS.md). No dependencies; the motion lives in CSS.
   Intro for a full-bleed hero film or photo: on a white page a small black disc drops from above the
   fold to the centre, then grows into the full hero with rounded corners whose radius then squares off;
   after that the chrome (wordmark, mark, CTA disc, release list, scroll cue) arrives in sequence.
   This helper only adds stage classes on a timer so the CSS transitions run; reduced motion jumps to the end.

   const kill = dotExpand(hero, { stages: [["is-drop", 0], ["is-open", 2800], ["is-square", 3800], ["is-chrome", 4200]] });

   CSS shape (see app/sites/halyard/halyard.css "hero intro"): the frame is an overflow:hidden box
   173px square with border-radius 50%, top -10%; .is-drop animates top to 50% (1.6s ease-in-out, .7s delay);
   .is-open transitions width/height to 100% and radius to 99px over 2.8s cubic-bezier(.22,-.09,.32,1.28);
   .is-square takes the radius to 0. Width, height and radius are tweened, never clip-path strings. */

export type DotExpandOpts = { stages?: [string, number][]; reduced?: boolean };

export const DOT_EXPAND_STAGES: [string, number][] = [
  ["is-drop", 0], ["is-open", 2800], ["is-square", 3800], ["is-logo", 4200], ["is-mark", 4600], ["is-cta", 4800], ["is-list", 5000],
];

export function dotExpand(el: HTMLElement, o: DotExpandOpts = {}) {
  const stages = o.stages ?? DOT_EXPAND_STAGES;
  if (o.reduced) { el.classList.add("is-instant", ...stages.map(([c]) => c)); return () => {}; }
  const ids = stages.map(([c, t]) => window.setTimeout(() => el.classList.add(c), t));
  return () => ids.forEach(clearTimeout);
}
