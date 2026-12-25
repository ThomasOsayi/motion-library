// Original blocky letterforms for the PLINTH wordmark, drawn from rounded rectangles in a 300-unit-tall box.
// Split in two halves (PLI / NTH) so the loader can open a slot between them; 28-unit letter gap.

function rr(x: number, y: number, w: number, h: number, [tl, tr, br, bl]: number[]) {
  return `M${x + tl},${y}H${x + w - tr}${tr ? `A${tr},${tr} 0 0 1 ${x + w},${y + tr}` : ""}V${y + h - br}${br ? `A${br},${br} 0 0 1 ${x + w - br},${y + h}` : ""}H${x + bl}${bl ? `A${bl},${bl} 0 0 1 ${x},${y + h - bl}` : ""}V${y + tl}${tl ? `A${tl},${tl} 0 0 1 ${x + tl},${y}` : ""}Z`;
}

// left half: P (0-200), L (228-413), I (441-531)
const LEFT = [
  rr(0, 0, 200, 196, [0, 98, 98, 0]),
  rr(0, 0, 86, 300, [0, 0, 16, 16]),
  rr(228, 0, 90, 300, [16, 16, 0, 44]),
  rr(228, 204, 185, 96, [0, 26, 44, 44]),
  rr(441, 0, 90, 300, [16, 16, 16, 16]),
].join("");
const LEFT_HOLE = rr(86, 64, 54, 70, [0, 35, 35, 0]);

// right half: N (0-210), T (238-443), H (471-681)
const RIGHT = [
  rr(0, 0, 76, 300, [16, 0, 0, 16]),
  rr(134, 0, 76, 300, [0, 16, 16, 0]),
  "M16,0H84L194,300H126Z",
  rr(238, 0, 205, 96, [48, 48, 0, 0]),
  rr(295.5, 0, 90, 300, [0, 0, 16, 16]),
  rr(471, 0, 82, 300, [16, 16, 16, 16]),
  rr(599, 0, 82, 300, [16, 16, 16, 16]),
  "M540,112H612V188H540Z",
].join("");

export function WordLeft({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 531 300" className="pl-wm-l" aria-hidden="true">
      <defs>
        <mask id={`plm-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="531" height="300">
          <rect width="531" height="300" fill="#fff" />
          <path d={LEFT_HOLE} fill="#000" />
        </mask>
      </defs>
      <path d={LEFT} fill="currentColor" mask={`url(#plm-${id})`} />
    </svg>
  );
}
export function WordRight() {
  return (
    <svg viewBox="0 0 681 300" className="pl-wm-r" aria-hidden="true">
      <path d={RIGHT} fill="currentColor" />
    </svg>
  );
}
