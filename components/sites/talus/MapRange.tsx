"use client";

import { PLACES, REGIONS } from "./content";

/* An invented range drawn for this replica: a long mountain island running from the north-east down to the
   south-west, cut into six guiding regions, with lakes, an offshore islet and six place pins. */

const LAND =
  "M700 78 L742 86 L781 112 L806 150 L822 172 L812 205 L800 238 L823 268 L842 302 L851 340 L861 381 L846 412 L831 441 L852 474 L869 518 L857 560 L840 601 L812 622 L788 642 L752 668 L719 701 L684 728 L648 760 L604 788 L559 820 L516 848 L470 878 L425 905 L379 930 L330 948 L279 961 L229 955 L181 941 L150 913 L131 879 L139 839 L151 801 L180 772 L211 741 L237 716 L262 690 L294 664 L321 640 L340 611 L362 580 L391 552 L420 521 L452 491 L481 461 L507 425 L531 391 L549 356 L570 321 L584 285 L601 251 L614 211 L631 170 L645 136 L662 108 Z";

const REG: Record<string, string> = {
  hollin: "M640 150 L686 128 L722 130 L758 152 L790 182 L787 222 L779 262 L740 280 L700 292 L658 278 L620 262 L628 210 Z",
  skarn: "M604 300 L654 296 L702 302 L734 318 L762 342 L756 382 L741 420 L696 432 L651 442 L610 424 L570 402 L584 352 Z",
  varden: "M562 424 L606 436 L652 452 L680 474 L702 500 L686 532 L662 562 L620 566 L580 562 L548 530 L520 502 L540 462 Z",
  corrie: "M472 502 L512 506 L540 530 L572 572 L548 598 L522 622 L486 614 L450 602 L438 570 L430 540 L448 520 Z",
  tarn: "M420 622 L470 626 L522 640 L544 668 L562 702 L522 734 L482 762 L430 754 L380 742 L366 706 L360 672 L388 646 Z",
  westwall: "M330 702 L352 728 L372 762 L356 802 L332 842 L292 864 L252 882 L218 868 L190 850 L208 808 L230 770 L280 736 Z",
};

export const REGION_ORDER = ["hollin", "skarn", "varden", "corrie", "tarn", "westwall"];

const A = (28 * Math.PI) / 180;
/* the island is drawn upright and turned 28deg so it runs south-west to north-east across a wide stage */
const rot = (x: number, y: number) => [500 + (x - 500) * Math.cos(A) - (y - 520) * Math.sin(A), 520 + (x - 500) * Math.sin(A) + (y - 520) * Math.cos(A)].map((v) => Math.round(v * 10) / 10);
const pin = (x: number, y: number) => `M${x} ${y} c-6 -8 -13 -14 -13 -23 a13 13 0 1 1 26 0 c0 9 -7 15 -13 23z`;

export default function MapRange({ active, onEnter, onPick }: { active: string | null; onEnter: (id: string) => void; onPick: (id: string) => void }) {
  return (
    <svg className="tl-map__svg" viewBox="-150 90 1420 860" role="img" aria-label="Map of the fictional Varden Range and its six guiding regions">
      <defs>
        <pattern id="tl-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <path d="M0 0v9" stroke="#2f2f34" strokeWidth="1.2" />
        </pattern>
      </defs>
      <g transform="rotate(28 500 520)">
      <path d="M872 52 L912 46 L944 70 L936 108 L904 124 L874 110 L862 80 Z" fill="#2b2b2f" />
      <path d="M884 160 L906 156 L918 176 L900 190 L882 182 Z" fill="#2b2b2f" />
      <path d={LAND} fill="#2b2b2f" />
      <path d={LAND} fill="url(#tl-hatch)" opacity=".5" />
      {REGION_ORDER.map((id) => (
        <g key={id} className={`tl-region${active === id ? " is-active" : ""}`} data-region={id}
          onMouseEnter={() => onEnter(id)} onClick={(e) => { e.stopPropagation(); onPick(id); }}
          tabIndex={0} role="button" aria-label={REGIONS.find((r) => r.id === id)?.title ?? id} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(id); } }}>
          <path d={REG[id]} />
        </g>
      ))}
      <ellipse cx="455" cy="664" rx="16" ry="7" fill="#191919" transform="rotate(-30 455 664)" />
      <ellipse cx="606" cy="512" rx="9" ry="5" fill="#191919" />
      <ellipse cx="262" cy="812" rx="12" ry="6" fill="#191919" transform="rotate(-40 262 812)" />
      <ellipse cx="704" cy="214" rx="10" ry="5" fill="#191919" transform="rotate(20 704 214)" />
      </g>
      {PLACES.map((p) => {
        const [x, y] = rot(p.x, p.y);
        return (
          <g key={p.name} className={`tl-pin${p.home ? " is-home" : ""}`}>
            <path d={pin(x, y)} />
            <circle cx={x} cy={y - 23} r="5" />
            <text x={x} y={y + 17} textAnchor="middle">{p.name.toUpperCase()}</text>
          </g>
        );
      })}
    </svg>
  );
}
