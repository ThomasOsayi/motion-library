/* Pattern: text-pop-list (see PATTERNS.md). No dependencies.
   A centred stack of big words (genres, services, cities). Hovering one:
   - its word swaps style: the plain version squashes out (scale .75 x 1.25, blur, fade) and a second version in another
     face (a script, an italic) springs in; CSS only, keyed off :hover;
   - the neighbours make room: next +2em, next-but-one +.75em, previous -2em, previous-but-one -.75em (.5s smooth); CSS only;
   - four "holders" (covers, photos, stickers) pop out at the corners of the hovered word, each with a fresh random
     offset and tilt (+-15% / +-12deg) on an elastic curve, showing the image that belongs to that word, and drift
     against the pointer (parallax) while it moves. Moving to another word re-anchors them with a quick .2s slide.
     Leaving the list scales them to 0.
   This module does the holders; the CSS below does the rest.

   const kill = popList(wrap, { item: "li", holders: "[data-pop-holder]" });
   Each holder contains one child per list item (in order); the matching one gets data-on.
   CSS hooks it writes: --pl-x / --pl-y on the holding layer (centre of the hovered word, px), --pl-w (its width, px),
   per holder --x --y --r (jitter) and --px --py (pointer parallax, -1..1), and data-active on the wrap.
     li:hover + li > *            { translate: 0 2em }      li:hover + li + li > *        { translate: 0 .75em }
     li:has(+ li:hover) > *       { translate: 0 -2em }     li:has(+ li + li:hover) > *   { translate: 0 -.75em } */

export type PopListOpts = {
  item?: string;      // list items (default li)
  holders?: string;   // pop-out boxes (default [data-pop-holder])
  layer?: string;     // the absolutely placed layer holding them (default [data-pop-layer])
  jitter?: number;    // percent / degree range (default 15)
};

export function popList(wrap: HTMLElement, o: PopListOpts = {}) {
  const items = [...wrap.querySelectorAll<HTMLElement>(o.item ?? "li")];
  const holders = [...wrap.querySelectorAll<HTMLElement>(o.holders ?? "[data-pop-holder]")];
  const layer = wrap.querySelector<HTMLElement>(o.layer ?? "[data-pop-layer]") ?? wrap;
  const J = o.jitter ?? 15;
  const rnd = (m: number) => (Math.random() * 2 - 1) * m;
  let active = -1;
  const place = (i: number) => {
    // measure the item, never its (translated, squashed) label; items should shrink-wrap their word
    const w = wrap.getBoundingClientRect();
    const ib = items[i].getBoundingClientRect();
    layer.style.setProperty("--pl-x", `${ib.left - w.left + ib.width / 2}px`);
    layer.style.setProperty("--pl-y", `${ib.top - w.top + ib.height / 2}px`);
    layer.style.setProperty("--pl-w", `${ib.width}px`);
    holders.forEach((h) => {
      h.style.setProperty("--x", rnd(J).toFixed(1));
      h.style.setProperty("--y", rnd(J).toFixed(1));
      h.style.setProperty("--r", rnd(J * 0.8).toFixed(1));
      [...h.children].forEach((c, k) => ((c as HTMLElement).dataset.on = String(k === i)));
    });
  };
  const onEnter = (i: number) => () => {
    if (active === -1) wrap.dataset.moving = "false";
    else wrap.dataset.moving = "true";
    active = i;
    place(i);
    wrap.dataset.active = "true";
  };
  const onLeaveList = () => {
    active = -1;
    wrap.dataset.active = "false";
    holders.forEach((h) => { h.style.setProperty("--px", "0"); h.style.setProperty("--py", "0"); });
  };
  const list = items[0]?.parentElement ?? wrap;
  const onMove = (e: PointerEvent) => {
    if (active < 0) return;
    const b = list.getBoundingClientRect();
    const px = ((e.clientX - b.left) / b.width) * 2 - 1, py = ((e.clientY - b.top) / b.height) * 2 - 1;
    holders.forEach((h) => { h.style.setProperty("--px", px.toFixed(3)); h.style.setProperty("--py", py.toFixed(3)); });
  };
  const offs = items.map((el, i) => { const f = onEnter(i); el.addEventListener("pointerenter", f); return () => el.removeEventListener("pointerenter", f); });
  list.addEventListener("pointerleave", onLeaveList);
  list.addEventListener("pointermove", onMove);
  wrap.dataset.active = "false";
  return () => {
    offs.forEach((f) => f());
    list.removeEventListener("pointerleave", onLeaveList);
    list.removeEventListener("pointermove", onMove);
  };
}
