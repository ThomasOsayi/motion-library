/* Pattern: announcement-rotator (see PATTERNS.md). No dependencies.
   Thin top bar that cycles short messages in place: the current one fades out while the next fades in
   (opacity, .28s ease, both at once, stacked in one grid cell), every `interval` ms; small square index
   marks show which message is on (50% opacity for the rest). A close button removes the bar.

   Markup: <div class="bar"><span class="marks"><i/>...</span><div class="msgs"><p data-msg>..</p>...</div><button>x</button></div>
   CSS: .msgs { display: grid } .msgs > p { grid-area: 1 / 1; opacity: 0; transition: opacity .28s ease } .msgs > p.is-on { opacity: 1 }

   const kill = announcementRotator(barEl, { interval: 5000, onChange: (i) => setIndex(i) }); */

export type RotatorOpts = { interval?: number; item?: string; onClass?: string; reduced?: boolean; onChange?: (i: number) => void };

export function announcementRotator(el: HTMLElement, o: RotatorOpts = {}) {
  const items = Array.from(el.querySelectorAll<HTMLElement>(o.item ?? "[data-msg]"));
  const on = o.onClass ?? "is-on";
  let i = 0;
  const show = (n: number) => {
    items.forEach((m, k) => { m.classList.toggle(on, k === n); m.setAttribute("aria-hidden", String(k !== n)); });
    o.onChange?.(n);
  };
  show(0);
  if (items.length < 2) return () => {};
  const t = setInterval(() => { i = (i + 1) % items.length; show(i); }, o.reduced ? (o.interval ?? 5000) * 2 : o.interval ?? 5000);
  return () => clearInterval(t);
}
