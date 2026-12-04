/* Pattern: notch-card (see PATTERNS.md). Needs gsap only for revealCircles().
   A rounded card with a square "bite" taken out of one corner and a circle (button, arrow, dot) parked in
   the bite. The bite is painted, not masked: a square in the page colour with one rounded inner corner plus
   two small fillets (radial gradients) that round the card's edges where they meet the bite. So it works on
   photos, videos or flat colour, needs no clip-path or SVG mask and stays crisp at any size.

   <div style={{ position: "relative", borderRadius: 30, overflow: "hidden" }}>
     ...card content...
     <NotchCorner bite={100} radius={30} bg="#fff" circle={90} circleColor="#f7f788">↗</NotchCorner>
   </div>

   revealCircles(els) scales each circle in (circ.inOut, 1s) when its card is mostly in view and out quickly
   when it leaves, the way the circles "arrive" in their notches. */

import gsap from "gsap";
import type { CSSProperties, ReactNode } from "react";

type Corner = "br" | "bl" | "tr" | "tl";
type NotchProps = {
  bite: number | string;          // size of the square bite (px number or any CSS length)
  radius: number | string;        // inner corner radius of the bite and of the two fillets
  bg: string;                     // page colour the bite is painted with
  circle?: number | string;       // circle diameter (defaults to bite - gap)
  circleColor?: string;
  corner?: Corner;
  className?: string;
  children?: ReactNode;           // circle content (arrow, icon)
};

const len = (v: number | string) => (typeof v === "number" ? `${v}px` : v);

export function NotchCorner({ bite, radius, bg, circle, circleColor = "#f7f788", corner = "br", className, children }: NotchProps) {
  const b = len(bite), r = len(radius), c = circle != null ? len(circle) : `calc(${b} - 10px)`;
  const v = corner[0] === "b" ? "bottom" : "top", h = corner[1] === "r" ? "right" : "left";
  const vo = v === "bottom" ? "top" : "bottom", ho = h === "right" ? "left" : "right";
  // the bite's rounded corner faces the card's centre
  const inner = `border${vo === "top" ? "Top" : "Bottom"}${ho === "left" ? "Left" : "Right"}Radius` as const;
  // fillet gradients are centred on the corner that faces away from the bite
  const at = (x: string, y: string) => `radial-gradient(circle at ${x} ${y}, transparent calc(${r} - .5px), ${bg} ${r})`;
  const fx = h === "right" ? "0" : "100%", fy = v === "bottom" ? "0" : "100%";
  const wrap: CSSProperties = { position: "absolute", [v]: 0, [h]: 0, width: b, height: b, zIndex: 3, pointerEvents: "none" };
  const fillet: CSSProperties = { position: "absolute", width: r, height: r };
  return (
    <div className={className} data-notch style={wrap} aria-hidden={children ? undefined : true}>
      <div style={{ position: "absolute", inset: 0, background: bg, [inner]: r }} />
      <div style={{ ...fillet, [v]: 0, [h]: b, background: at(fx, fy) }} />
      <div style={{ ...fillet, [h]: 0, [v]: b, background: at(fx, fy) }} />
      <div data-notch-circle style={{ position: "absolute", [v]: 0, [h]: 0, width: c, height: c, borderRadius: "50%", background: circleColor, display: "grid", placeItems: "center", pointerEvents: "auto" }}>
        {children}
      </div>
    </div>
  );
}

/** Scale notch circles in when their card is in view (threshold of the card), out when it leaves. Returns a cleanup. */
export function revealCircles(cards: Element[], o: { threshold?: number; inDur?: number; outDur?: number; ease?: string } = {}) {
  const th = o.threshold ?? 0.9, ease = o.ease ?? "circ.inOut";
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const c = e.target.querySelector<HTMLElement>("[data-notch-circle]");
    if (!c) return;
    if (e.isIntersecting && e.intersectionRatio >= th - 0.01) gsap.to(c, { scale: 1, duration: o.inDur ?? 1, ease, overwrite: true });
    else if (!e.isIntersecting || e.intersectionRatio < 0.3) gsap.to(c, { scale: 0, duration: o.outDur ?? 0.3, ease, overwrite: true });
  }), { threshold: [0, 0.3, th] });
  cards.forEach((card) => {
    const c = card.querySelector<HTMLElement>("[data-notch-circle]");
    if (c) gsap.set(c, { scale: 0 });
    io.observe(card);
  });
  return () => io.disconnect();
}
