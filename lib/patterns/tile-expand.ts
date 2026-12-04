/* Pattern: tile-expand (see PATTERNS.md). Needs gsap.
   A bento tile opens into a full detail panel: a panel element is placed exactly over the clicked
   tile (its rect, its radius), then its box grows to the target rect while its photo stays cover-fit
   and its content fades in after. Closing runs it back into the tile it came from. It animates
   left/top/width/height of a fixed box (never clip-path strings), so it stays crisp on Windows.

   const tx = tileExpand(panel, { target: () => ({ left: 24, top: 24, width: innerWidth - 48, height: innerHeight - 120 }) });
   await tx.open(tileEl); ... await tx.close();
   The panel should be position:fixed, hidden by default; children with [data-tx-fade] fade in after. */

import gsap from "gsap";

type Rect = { left: number; top: number; width: number; height: number };
export type TileExpandOpts = { target: () => Rect; duration?: number; ease?: string; radius?: [number, number] };

export function tileExpand(panel: HTMLElement, o: TileExpandOpts) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = RM ? 0 : o.duration ?? 0.85, ease = o.ease ?? "expo.inOut";
  const [r0, r1] = o.radius ?? [14, 18];
  let from: HTMLElement | null = null;
  const fades = () => [...panel.querySelectorAll<HTMLElement>("[data-tx-fade]")];
  const rectOf = (el: HTMLElement): Rect => { const r = el.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; };

  const open = (tile: HTMLElement) => new Promise<void>((res) => {
    from = tile;
    gsap.killTweensOf(panel);
    gsap.set(panel, { ...rectOf(tile), borderRadius: r0, autoAlpha: 1, display: "block" });
    gsap.set(fades(), { autoAlpha: 0, y: 24 });
    gsap.to(panel, { ...o.target(), borderRadius: r1, duration: dur, ease, onComplete: () => res() });
    gsap.to(fades(), { autoAlpha: 1, y: 0, duration: RM ? 0 : 0.6, stagger: 0.06, delay: dur * 0.6, ease: "power3.out" });
  });
  const close = () => new Promise<void>((res) => {
    gsap.to(fades(), { autoAlpha: 0, duration: RM ? 0 : 0.2 });
    const back = from && from.isConnected ? rectOf(from) : { ...o.target(), top: innerHeight };
    gsap.to(panel, { ...back, borderRadius: r0, duration: dur * 0.8, ease, delay: RM ? 0 : 0.1, onComplete: () => { gsap.set(panel, { autoAlpha: 0, display: "none" }); res(); } });
  });
  const fit = () => { if (panel.style.display === "block") gsap.set(panel, o.target()); };
  addEventListener("resize", fit);
  return { open, close, kill: () => removeEventListener("resize", fit) };
}
