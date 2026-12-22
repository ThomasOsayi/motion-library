/* Pattern: snap-marquee (see PATTERNS.md). No dependencies.
   A one-line slot inside a sentence that snaps from word to word ("with a dash of [plant-based / chaos / art]"):
   the track moves up one item every 2s (1s expo.inOut, then a 1s hold), and a clone of the first item at the end
   makes the loop seamless. Markup: <span class="snap"><span class="snap-track"><span>...</span>...</span></span>,
   the slot clips (overflow hidden, height one line). Each item can carry its own colour.

   const stop = snapMarquee(slotEl, { hold: 1000, move: 1000 }); */

export function snapMarquee(slot: HTMLElement, o: { hold?: number; move?: number } = {}) {
  const track = slot.firstElementChild as HTMLElement | null;
  if (!track || !track.children.length) return () => {};
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return () => {};
  const n = track.children.length;
  const clone = track.children[0].cloneNode(true) as HTMLElement;
  clone.setAttribute("aria-hidden", "true");
  track.appendChild(clone);
  const hold = o.hold ?? 1000, move = o.move ?? 1000;
  let i = 0, t = 0;
  // expo.inOut
  track.style.transition = `transform ${move}ms cubic-bezier(.87,0,.13,1)`;
  const next = () => {
    i++;
    const h = (track.children[0] as HTMLElement).offsetHeight;
    track.style.transform = `translateY(${-i * h}px)`;
    if (i === n) {
      t = window.setTimeout(() => {
        track.style.transition = "none"; i = 0; track.style.transform = "translateY(0)";
        void track.offsetHeight;
        track.style.transition = `transform ${move}ms cubic-bezier(.87,0,.13,1)`;
        t = window.setTimeout(next, hold);
      }, move);
      return;
    }
    t = window.setTimeout(next, move + hold);
  };
  t = window.setTimeout(next, hold);
  return () => { clearTimeout(t); clone.remove(); track.style.transform = ""; };
}
