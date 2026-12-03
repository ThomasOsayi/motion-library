/* Pattern: ui-screen-on-photo (see PATTERNS.md). Self-contained, no deps.
   Maps a live HTML element onto any four-point quad (a phone screen in a photo, a sign, a frame)
   with a projective matrix3d, so real UI sits inside a still photo with correct perspective. */

export type Pt = [number, number];

/** matrix3d that maps the rect (0,0)-(w,h) onto quad [topLeft, topRight, bottomRight, bottomLeft].
 *  Use with transform-origin: 0 0 on an absolutely positioned element at left:0; top:0. */
export function quadMatrix(w: number, h: number, q: [Pt, Pt, Pt, Pt]): string {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let g = 0, k = 0;
  if (Math.abs(dx3) > 1e-9 || Math.abs(dy3) > 1e-9) {
    const den = dx1 * dy2 - dx2 * dy1;
    g = (dx3 * dy2 - dx2 * dy3) / den;
    k = (dx1 * dy3 - dx3 * dy1) / den;
  }
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3, c = x0;
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3, f = y0;
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, c, f, 0, 1];
  return `matrix3d(${m.map((v) => +v.toFixed(9)).join(",")})`;
}

/** Where an image pixel lands inside a box drawn with object-fit: cover and object-position px py (0..1). */
export function coverMap(boxW: number, boxH: number, imgW: number, imgH: number, px = 0.5, py = 0.5) {
  const s = Math.max(boxW / imgW, boxH / imgH);
  const tx = (boxW - imgW * s) * px, ty = (boxH - imgH * s) * py;
  return { s, map: (p: Pt): Pt => [tx + p[0] * s, ty + p[1] * s] };
}

/** Average edge length ratio of a quad against a w x h rect: the scale the element should render at
 *  so its text rasterises close to its on-screen size. */
export function quadScale(w: number, h: number, q: [Pt, Pt, Pt, Pt]) {
  const len = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  return ((len(q[0], q[1]) + len(q[3], q[2])) / 2 / w + (len(q[0], q[3]) + len(q[1], q[2])) / 2 / h) / 2;
}
