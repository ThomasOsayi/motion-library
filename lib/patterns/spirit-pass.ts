/* Pattern: spirit-pass (see PATTERNS.md). No dependencies (the flight itself is CSS keyframes).
   A pale orb crosses a call-to-action section: in low from one side, a hesitation just past the edge of the main
   button, then away and out (or a dip down into the fog instead, 40% of the time). One crossing at a time; side,
   pace (±15%) and path are drawn fresh each flight. Hovering or focusing the button calls a bright pass (2.8s);
   while the section is on screen a faint pass (4.6s) drifts through on its own every 20 to 45s; on touch the
   first arrival gets the bright pass. Three copies of the orb a few frames apart (--trail / --lag) thicken it
   when it slows and smear it when it moves; a light under the fog and a sheen across the headline follow it.

   JS only sets custom properties on the section: --dir (1 or -1), --spirit-duration, --spirit-peak,
   --spirit-linger (button centre below the section centre, px) and --spirit-side (half the button width + 28px),
   then toggles .is-haunted (and .spirit--dip) for the flight.
   const kill = spiritPass(section, button, { small: () => innerWidth <= 760 }); */

export type SpiritOpts = { brightPeak?: number; faintPeak?: number; brightMs?: number; faintMs?: number; gap?: [number, number]; dipChance?: number; small?: () => boolean };

export function spiritPass(section: HTMLElement, button: HTMLElement, o: SpiritOpts = {}) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const S = { bp: o.brightPeak ?? 0.68, fp: o.faintPeak ?? 0.28, bd: o.brightMs ?? 2800, fd: o.faintMs ?? 4600, gap: o.gap ?? [20000, 45000], dip: o.dipChance ?? 0.4 };
  const small = o.small ?? (() => innerWidth <= 760);
  const touch = matchMedia("(hover: none), (pointer: coarse)").matches;
  let passing: ReturnType<typeof setTimeout> | 0 = 0, ambient: ReturnType<typeof setTimeout> | 0 = 0, inView = false, greeted = false;
  const pass = (bright: boolean) => {
    if (passing || document.hidden) return;
    const d = Math.round((bright ? S.bd : S.fd) * (0.85 + Math.random() * 0.3));
    const s = section.getBoundingClientRect(), b = button.getBoundingClientRect();
    const linger = b.top + b.height * (small() ? 1.9 : 0.5) - s.top - s.height / 2;
    const st = section.style;
    st.setProperty("--spirit-linger", `${Math.round(linger)}px`);
    st.setProperty("--spirit-side", `${small() ? 0 : Math.round(b.width / 2 + 28)}px`);
    st.setProperty("--dir", Math.random() < 0.5 ? "1" : "-1");
    st.setProperty("--spirit-duration", `${d}ms`);
    st.setProperty("--spirit-peak", String(bright ? S.bp : S.fp));
    section.classList.toggle("spirit--dip", Math.random() < S.dip);
    section.classList.add("is-haunted");
    passing = setTimeout(() => { section.classList.remove("is-haunted"); passing = 0; }, d + 200);
  };
  const schedule = () => {
    if (ambient) clearTimeout(ambient);
    if (!inView || document.hidden) return;
    ambient = setTimeout(() => { pass(false); schedule(); }, S.gap[0] + Math.random() * (S.gap[1] - S.gap[0]));
  };
  const enter = (e: PointerEvent) => { if (e.pointerType !== "touch") pass(true); };
  const focus = () => pass(true);
  button.addEventListener("pointerenter", enter);
  button.addEventListener("focus", focus);
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    inView = e.isIntersecting;
    if (inView && !greeted && touch) { greeted = true; setTimeout(() => pass(true), 900); }
    schedule();
  }), { threshold: 0.45 });
  io.observe(section);
  document.addEventListener("visibilitychange", schedule);
  return () => {
    io.disconnect(); if (ambient) clearTimeout(ambient); if (passing) clearTimeout(passing);
    button.removeEventListener("pointerenter", enter); button.removeEventListener("focus", focus);
    document.removeEventListener("visibilitychange", schedule);
    section.classList.remove("is-haunted");
  };
}
