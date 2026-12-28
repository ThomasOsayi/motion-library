/* Pattern: case-file-track (see PATTERNS.md). No dependencies; call update() from your scroll loop.
   A tall section (about 340svh) with a sticky full-screen pin holding a horizontal track of full-width chapters.
   Scroll progress is split into one segment per gap; each segment holds the current chapter for its first 16%
   and last 16% and sweeps to the next in between on a smoothstep, so every chapter gets a reading pause. Each
   chapter's photo counter-travels at 45% of the panel's shift (so it moves at 55% of the text's pace inside its
   clip), and a mist bank's opacity follows sin(PI t)^2 of the sweep so fog gathers only while crossing. Tabs jump
   to a chapter; onChange reports the nearest one. Below `mobile` px the track is a plain vertical stack.

   const t = caseFileTrack({ section, pin, track, panels, media, mist, onChange: (i) => ... });
   t.measure(); t.update(scrollY); t.offsetFor(i)  // scroll position of chapter i */

export type TrackOpts = {
  section: HTMLElement; pin: HTMLElement; track: HTMLElement; panels: HTMLElement[];
  media?: HTMLElement[][]; mist?: HTMLElement | null; hold?: number; counter?: number; mistMax?: number;
  onChange?: (i: number) => void; onProgress?: (p: number, position: number) => void;
};

export function caseFileTrack(o: TrackOpts) {
  const n = o.panels.length, hold = o.hold ?? 0.16, counter = o.counter ?? 0.45, mistMax = o.mistMax ?? 0.58;
  let top = 0, travel = 1, active = -1;
  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const measure = () => {
    top = o.section.getBoundingClientRect().top + scrollY;
    travel = Math.max(1, o.section.offsetHeight - innerHeight);
  };
  const update = (y: number) => {
    const p = clamp((y - top) / travel);
    const stage = p * (n - 1);
    const seg = Math.min(n - 2, Math.floor(stage));
    const frac = stage - seg;
    const t = clamp((frac - hold) / (1 - 2 * hold));
    const eased = t * t * (3 - 2 * t);
    const pos = seg + eased;
    const w = o.pin.clientWidth;
    o.track.style.transform = `translate3d(${-pos * w}px,0,0)`;
    o.media?.forEach((layers, i) => {
      const shift = clamp(pos - i, -1, 1) * w * counter;
      layers.forEach((l) => { l.style.transform = `translate3d(${shift}px,0,0)`; });
    });
    if (o.mist) {
      o.mist.style.opacity = String(Math.sin(Math.PI * t) ** 2 * mistMax);
      o.mist.style.transform = `translate3d(${(1 - t * 2) * 8}%,0,0)`;
    }
    const next = Math.round(pos);
    if (next !== active) { active = next; o.onChange?.(next); }
    o.onProgress?.(p, pos);
  };
  const reset = () => {
    o.track.style.transform = "";
    o.media?.forEach((ls) => ls.forEach((l) => { l.style.transform = ""; }));
    if (o.mist) { o.mist.style.opacity = "0"; o.mist.style.transform = ""; }
    active = -1;
  };
  return { measure, update, reset, offsetFor: (i: number) => top + travel * (i / (n - 1)), get top() { return top; }, get travel() { return travel; } };
}
