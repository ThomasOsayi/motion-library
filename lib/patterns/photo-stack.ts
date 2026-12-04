/* Pattern: photo-stack (see PATTERNS.md). Self-contained, no deps.
   A sticky frame of stacked photos for service / step sections. Driven by a progress value
   0..n-1 (from a scroll scrub): each next photo rises up from the bottom edge by resizing its
   overflow:hidden box (no clip-path tweens), its image settles from a slight zoom, and the photo
   underneath drifts up a little, so it feels like one continuous film strip.
   Markup: frame (position: relative) > n boxes > one image each. The module sets the inline
   styles it needs; give the frame a size in CSS.
   onIndex fires when the nearest photo changes (use it to swap titles, lists, nav states). */

export type PhotoStackOpts = {
  zoom?: number; // starting scale of an entering image (default 1.18)
  drift?: number; // how far the covered image moves up, share of frame height (default .12)
  onIndex?: (i: number) => void;
};

export function makePhotoStack(frame: HTMLElement, o: PhotoStackOpts = {}) {
  const boxes = [...frame.children] as HTMLElement[];
  const zoom = o.zoom ?? 1.18, drift = o.drift ?? 0.12;
  const inners = boxes.map((b) => b.firstElementChild as HTMLElement);
  boxes.forEach((b, i) => {
    Object.assign(b.style, { position: "absolute", left: "0", right: "0", bottom: "0", overflow: "hidden", height: i === 0 ? "100%" : "0%", zIndex: String(i + 1) });
  });
  inners.forEach((im) => Object.assign(im.style, { position: "absolute", left: "0", bottom: "0", width: "100%", objectFit: "cover", transformOrigin: "50% 100%" }));
  let H = 0, cur = -1, last = -1;
  function refresh() {
    H = frame.offsetHeight;
    inners.forEach((im) => (im.style.height = `${H}px`));
    const p = last; last = -1; if (p >= 0) set(p);
  }
  const clamp = (v: number) => Math.max(0, Math.min(1, v));
  function set(p: number) {
    if (p === last) return; last = p;
    boxes.forEach((b, i) => {
      if (i === 0) {
        const cover = clamp(p);
        inners[0].style.transform = `translate3d(0, ${-cover * drift * H}px, 0)`;
        return;
      }
      const k = clamp(p - (i - 1)), next = clamp(p - i);
      b.style.height = `${k * 100}%`;
      const s = zoom + (1 - zoom) * k;
      inners[i].style.transform = `translate3d(0, ${-next * drift * H}px, 0) scale(${s})`;
    });
    const idx = Math.max(0, Math.min(boxes.length - 1, Math.round(p)));
    if (idx !== cur) { cur = idx; o.onIndex?.(idx); }
  }
  refresh();
  set(0);
  return { set, refresh, count: boxes.length };
}
