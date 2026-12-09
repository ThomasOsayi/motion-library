/* Pattern: hover-timeline (see PATTERNS.md). No dependencies.
   A row of full-width panels (decades, chapters, steps) in an overflow box that stays parked on panel 1
   until a half-disc "starter" tab on the right edge is clicked. Then it glides one panel over (1.2s,
   linear) and, while the pointer is over the box, the mouse wheel moves it sideways with eased smoothing
   (exponential out, like Lenis), holding the page still until either end is reached. Leaving the box
   glides it back to the first panel (1s, linear) and parks it again. Panels after the first reveal their
   heading, tagline and copy once (y 20 to 0, opacity 0 to 1, 1.5 / 1.8 / 2s power2.out) as their left
   edge passes the middle. On touch screens the box swipes natively and the starter taps to the next panel.

   const kill = hoverTimeline(box, starter, { panel: ".block", reveal: ["h2", "h3", "p"] }); */

export type HoverTimelineOpts = { panel?: string; reveal?: string[]; durations?: number[]; reduced?: boolean };

const ease = (t: number) => 1 - Math.pow(2, -10 * t);
const p2out = (t: number) => 1 - (1 - t) * (1 - t);

export function hoverTimeline(box: HTMLElement, starter: HTMLElement, o: HoverTimelineOpts = {}) {
  const panels = [...box.querySelectorAll<HTMLElement>(o.panel ?? ":scope > *")].filter((p) => p !== starter);
  const sels = o.reveal ?? ["h2", "h3", "p"];
  const durs = o.durations ?? [1.5, 1.8, 2];
  const touch = !matchMedia("(hover: hover) and (pointer: fine)").matches;
  const RM = !!o.reduced;
  const shown = new Set<HTMLElement>([panels[0]]);
  // hide reveal targets of every panel after the first
  panels.slice(1).forEach((p) => sels.forEach((s) => p.querySelectorAll<HTMLElement>(s).forEach((el) => {
    if (!RM) { el.style.opacity = "0"; el.style.transform = "translateY(20px)"; }
  })));
  const animateIn = (el: HTMLElement, d: number) => {
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / (d * 1000)), e = p2out(k);
      el.style.opacity = String(e); el.style.transform = `translateY(${20 * (1 - e)}px)`;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const reveal = () => {
    const mid = box.getBoundingClientRect().left + box.clientWidth / 2;
    panels.forEach((p) => {
      if (shown.has(p)) return;
      if (p.getBoundingClientRect().left < mid) {
        shown.add(p);
        if (!RM) sels.forEach((s, i) => p.querySelectorAll<HTMLElement>(s).forEach((el) => animateIn(el, durs[i] ?? 2)));
      }
    });
  };

  let started = false, target = 0, cur = 0, raf = 0, glide: { from: number; to: number; t0: number; d: number; done?: () => void } | null = null;
  const max = () => box.scrollWidth - box.clientWidth;
  const tick = (t: number) => {
    if (glide) {
      const k = Math.min(1, (t - glide.t0) / glide.d);
      cur = target = glide.from + (glide.to - glide.from) * k;
      if (k >= 1) { const d = glide.done; glide = null; d?.(); }
    } else {
      cur += (target - cur) * ease(0.1);
      if (Math.abs(target - cur) < 0.5) cur = target;
    }
    box.scrollLeft = cur;
    reveal();
    raf = requestAnimationFrame(tick);
  };
  const glideTo = (to: number, ms: number, done?: () => void) => { glide = { from: box.scrollLeft, to, t0: performance.now(), d: RM ? 1 : ms, done }; };

  const start = (e: Event) => {
    e.preventDefault();
    starter.classList.add("is-gone");
    if (touch) {
      const w = box.clientWidth;
      box.scrollTo({ left: Math.min(max(), (Math.round(box.scrollLeft / w) + 1) * w), behavior: RM ? "auto" : "smooth" });
      return;
    }
    started = true;
    box.setAttribute("data-lenis-prevent", ""); // Lenis leaves wheel events over the box alone; at the ends the page scrolls natively
    cur = box.scrollLeft;
    glideTo(Math.min(max(), box.clientWidth), 1200);
  };
  const wheel = (e: WheelEvent) => {
    if (!started || glide) return;
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const next = Math.max(0, Math.min(max(), target + d));
    if (next === target && (target <= 0 || target >= max())) return; // at an end: let the page scroll
    e.preventDefault();
    target = next;
  };
  const leave = () => {
    if (!started) return;
    glideTo(0, 1000, () => { started = false; box.removeAttribute("data-lenis-prevent"); starter.classList.remove("is-gone"); });
  };
  const onScroll = () => { if (touch) reveal(); };

  starter.addEventListener("click", start);
  box.addEventListener("wheel", wheel, { passive: false });
  box.addEventListener("pointerleave", leave);
  box.addEventListener("scroll", onScroll, { passive: true });
  if (!touch) raf = requestAnimationFrame(tick);
  return () => {
    cancelAnimationFrame(raf);
    starter.removeEventListener("click", start);
    box.removeEventListener("wheel", wheel);
    box.removeEventListener("pointerleave", leave);
    box.removeEventListener("scroll", onScroll);
  };
}
