/* Pattern: focus-index (see PATTERNS.md). No dependencies; call update() from your scroll loop.
   An oversized, staggered list (odd rows on columns 1 to 10, even rows on 3 to 12) over a sticky full-screen
   backdrop of photos. The row nearest a focus line at 52% of the viewport (measured at 40% of the row's height)
   becomes current: its outlined title fills in and slides 16px home, its amber rule grows to the row's height,
   and its photo crossfades in (1.1s) under a dark gradient. The backdrop drifts up to 26px with the section's
   phase. onEnter fires with the id of each newly current row (use it for a one-off effect on a given row).

   <section><div class="atmo" style="position:sticky;top:0;height:100svh;margin-bottom:-100svh">
     <img data-topic-image="a" class="is-active">...</div><ol><li class="topic" data-topic="a">...</li></ol></section>
   const f = focusIndex(section, { onEnter: (id) => id === "meter" && glitch() }); f.update(); */

export function focusIndex(section: HTMLElement, o: { focus?: number; drift?: number; onEnter?: (id: string) => void; small?: () => boolean } = {}) {
  const topics = [...section.querySelectorAll<HTMLElement>("[data-topic]")];
  const imgs = [...section.querySelectorAll<HTMLElement>("[data-topic-image]")];
  let active = -1;
  const small = o.small ?? (() => innerWidth <= 760);
  const phase = (r: DOMRect) => Math.min(1, Math.max(-1, (innerHeight / 2 - r.top - r.height / 2) / ((innerHeight + r.height) / 2)));
  const update = () => {
    const b = section.getBoundingClientRect();
    if (b.bottom < 0 || b.top > innerHeight) return;
    const focus = innerHeight * (o.focus ?? 0.52);
    let near = 0, dist = Infinity;
    topics.forEach((t, i) => { const r = t.getBoundingClientRect(); const d = Math.abs(r.top + r.height * 0.4 - focus); if (d < dist) { dist = d; near = i; } });
    if (near !== active) {
      active = near;
      const id = topics[near].dataset.topic!;
      topics.forEach((t, i) => t.classList.toggle("is-current", i === near));
      imgs.forEach((im) => im.classList.toggle("is-active", im.dataset.topicImage === id));
      o.onEnter?.(id);
    }
    const drift = phase(b) * Math.min(small() ? 14 : o.drift ?? 26, innerHeight * 0.035);
    imgs.forEach((im) => { im.style.transform = `translate3d(0,${drift}px,0)`; });
  };
  return { update, reset: () => imgs.forEach((im) => { im.style.transform = ""; }) };
}
