/* Pattern: inertia-strip (see PATTERNS.md). Needs gsap Draggable + InertiaPlugin.
   A short row of small photos that can be grabbed and thrown sideways: GSAP Draggable on x with bounds
   from 0 to -(row width - track width), .75 edge resistance and inertia; the root gets .is-dragging while
   held or coasting (style it to shrink the slides, e.g. scale .85 over .6s). A pill progress bar beside
   it is sized to the visible fraction (min 20px), follows the row, and can itself be dragged or clicked to
   scrub the row (.15s). Controls hide when the row fits. Clicks right after a drag are swallowed.

   const s = inertiaStrip(root, { track, list, bar, rail, controls });  s.kill(); */

import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";

gsap.registerPlugin(Draggable, InertiaPlugin);

export type InertiaStripEls = { track: HTMLElement; list: HTMLElement; bar?: HTMLElement; rail?: HTMLElement; controls?: HTMLElement };
export type InertiaStripOpts = { edgeResistance?: number; className?: string; minBar?: number };

export function inertiaStrip(root: HTMLElement, els: InertiaStripEls, o: InertiaStripOpts = {}) {
  const { track, list, bar, rail, controls } = els;
  const cls = o.className ?? "is-dragging";
  let max = 0, moved = false;
  gsap.set(list, { x: 0 });
  const sync = () => {
    if (!bar || !rail || max <= 0) return;
    const p = Math.min(Math.max(-(gsap.getProperty(list, "x") as number) / max, 0), 1);
    gsap.set(bar, { x: p * (rail.clientWidth - bar.offsetWidth) });
  };
  const drag = Draggable.create(list, {
    type: "x", bounds: { minX: 0, maxX: 0 }, edgeResistance: o.edgeResistance ?? 0.75, inertia: true,
    cursor: "grab", activeCursor: "grabbing", minimumMovement: 4,
    onPress() { moved = false; root.classList.add(cls); },
    onDrag() { moved = true; sync(); }, onThrowUpdate: sync,
    onRelease() { if (!this.isThrowing) root.classList.remove(cls); },
    onThrowComplete() { root.classList.remove(cls); },
  })[0];
  const fit = () => {
    max = Math.max(0, list.scrollWidth - track.clientWidth);
    if (max <= 0) { if (controls) controls.style.display = "none"; drag.disable(); gsap.set(list, { x: 0 }); return; }
    if (controls) controls.style.display = "";
    drag.enable(); drag.applyBounds({ minX: -max, maxX: 0 });
    if (bar && rail) bar.style.width = `${Math.max(rail.clientWidth * (track.clientWidth / list.scrollWidth), o.minBar ?? 20)}px`;
    sync();
  };
  const swallow = (e: MouseEvent) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } };
  list.addEventListener("click", swallow, true);
  // the bar: drag or click the rail to scrub
  let barDrag: Draggable | null = null;
  const scrubTo = (p: number) => gsap.to(list, { x: -p * max, duration: 0.15, ease: "none", overwrite: "auto", onUpdate: () => { drag.update(); sync(); } });
  const railClick = (e: MouseEvent) => {
    if (!rail || !bar || e.target === bar) return;
    const r = rail.getBoundingClientRect();
    scrubTo(Math.min(Math.max((e.clientX - r.left - bar.offsetWidth / 2) / (r.width - bar.offsetWidth), 0), 1));
  };
  if (bar && rail) {
    barDrag = Draggable.create(bar, {
      type: "x", bounds: rail, cursor: "grab", activeCursor: "grabbing",
      onDrag() { const span = rail.clientWidth - bar.offsetWidth; if (span > 0) { gsap.set(list, { x: -(this.x / span) * max }); drag.update(); } },
    })[0];
    rail.addEventListener("click", railClick);
  }
  const imgs = list.querySelectorAll("img");
  imgs.forEach((im) => { if (!im.complete) im.addEventListener("load", fit, { once: true }); });
  fit();
  addEventListener("resize", fit);
  return {
    refresh: fit,
    kill() {
      drag.kill(); barDrag?.kill();
      removeEventListener("resize", fit);
      list.removeEventListener("click", swallow, true);
      rail?.removeEventListener("click", railClick);
    },
  };
}
