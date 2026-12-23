/* Pattern: frost-window (see PATTERNS.md). No dependencies.
   A frosted glass panel (your CSS: backdrop-filter blur, a pale tint, a hairline border) with a clear
   rounded window cut out of it, so one area of the photo behind shows sharp through the frost.
   The cut is an SVG mask rebuilt to the panel's exact pixel size whenever it or the window
   placeholder resizes, so corner radii never stretch. Place an empty element where the window
   should be (anywhere inside the panel's offset parent) and pass both.
   `minWidth`: below this viewport width the mask is removed (plain frosted panel), like the reference.

   frostWindow(panel, hole, { radius: 10, panelRadius: 12, minWidth: 479 }); */

export type FrostWindowOpts = { radius?: number; panelRadius?: number; minWidth?: number };

export function frostWindow(panel: HTMLElement, hole: HTMLElement, o: FrostWindowOpts = {}) {
  const apply = () => {
    if (o.minWidth && innerWidth < o.minWidth) { panel.style.maskImage = ""; panel.style.webkitMaskImage = ""; return; }
    const pr = panel.getBoundingClientRect(), hr = hole.getBoundingClientRect();
    const W = pr.width, H = pr.height;
    if (!W || !H) return;
    const x = hr.left - pr.left, y = hr.top - pr.top, w = hr.width, h = hr.height;
    const R = o.panelRadius ?? 12, r = Math.min(o.radius ?? 10, w / 2, h / 2);
    const rr = (X: number, Y: number, Wd: number, Hd: number, Rd: number) =>
      `M${X + Rd} ${Y}H${X + Wd - Rd}A${Rd} ${Rd} 0 0 1 ${X + Wd} ${Y + Rd}V${Y + Hd - Rd}A${Rd} ${Rd} 0 0 1 ${X + Wd - Rd} ${Y + Hd}H${X + Rd}A${Rd} ${Rd} 0 0 1 ${X} ${Y + Hd - Rd}V${Y + Rd}A${Rd} ${Rd} 0 0 1 ${X + Rd} ${Y}Z`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path fill="#fff" fill-rule="evenodd" d="${rr(0, 0, W, H, R)}${rr(x, y, w, h, r)}"/></svg>`;
    const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
    panel.style.maskImage = url; panel.style.webkitMaskImage = url;
    panel.style.maskSize = "100% 100%"; panel.style.setProperty("-webkit-mask-size", "100% 100%");
    panel.style.maskRepeat = "no-repeat"; panel.style.setProperty("-webkit-mask-repeat", "no-repeat");
  };
  const ro = new ResizeObserver(apply);
  ro.observe(panel); ro.observe(hole);
  addEventListener("resize", apply);
  apply();
  return () => { ro.disconnect(); removeEventListener("resize", apply); panel.style.maskImage = ""; panel.style.webkitMaskImage = ""; };
}
