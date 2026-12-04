/* Pattern: curtain-menu (see PATTERNS.md). Needs gsap.
   Two-line burger + full-screen curtain menu, after yogabynina.com:
   - hover: the short top line slides left, the long bottom line halves, a faint ring grows round them
   - open: a dark panel drops from the top (1 s quart in-out), the lines fade into an X that rotates in,
     the big titles rise from below their masks while un-skewing, then the CTA and small links fade in
   - close: titles tip forward and fall, the X unwinds, the panel lifts away

   const menu = makeCurtainMenu({
     panel, rows: [...titleRows], extras: [cta, links],
     burger: { el: btn, top, bottom, ring, crossWrap, crossTop, crossBottom },
     onState: (open) => root.classList.toggle("menu-open", open),
   });
   btn.onclick = menu.toggle;   btn.onmouseenter = menu.hoverIn;   btn.onmouseleave = menu.hoverOut;
   menu.kill();

   Rows use the stepped-title markup (row skews, its first child's child moves). Units given in em are
   resolved against the burger's font size. */

import gsap from "gsap";
import { steppedTitleOut } from "./stepped-title";

export type CurtainMenuOpts = {
  panel: HTMLElement;
  rows: HTMLElement[];
  extras?: HTMLElement[];
  burger: {
    el: HTMLElement;
    top: HTMLElement;
    bottom: HTMLElement;
    ring?: HTMLElement | null;
    crossWrap: HTMLElement;
    crossTop: HTMLElement;
    crossBottom: HTMLElement;
  };
  /** delay before the titles rise (default 0.7) */
  titlesAt?: number;
  /** stagger between titles (default 0.06) */
  stagger?: number;
  onState?: (open: boolean) => void;
  reduced?: boolean;
};

export function makeCurtainMenu(o: CurtainMenuOpts) {
  const b = o.burger;
  const em = () => parseFloat(getComputedStyle(b.el).fontSize) || 16;
  const inner = (r: HTMLElement) => (r.querySelector<HTMLElement>(".st-word") ?? (r.firstElementChild?.firstElementChild as HTMLElement) ?? r);
  let open = false;
  let tl: gsap.core.Timeline | null = null;
  let hov: gsap.core.Timeline | null = null;

  gsap.set(o.panel, { display: "none", yPercent: -100 });
  gsap.set(b.crossWrap, { display: "none", opacity: 0 });
  if (b.ring) gsap.set(b.ring, { scale: 0 });

  const doOpen = () => {
    tl?.kill();
    open = true;
    o.onState?.(true);
    const e = em();
    if (o.reduced) {
      gsap.set(o.panel, { display: "flex", yPercent: 0, opacity: 1 });
      o.rows.forEach((r) => { gsap.set(r, { skewX: 0, skewY: 0 }); gsap.set(inner(r), { yPercent: 0, opacity: 1 }); });
      gsap.set(o.extras ?? [], { opacity: 1 });
      gsap.set([b.top, b.bottom], { opacity: 0 });
      gsap.set(b.crossWrap, { display: "block", opacity: 1 });
      gsap.set(b.crossTop, { rotate: -40, x: -0.2 * e, y: -0.15 * e });
      gsap.set(b.crossBottom, { rotate: 40, x: -0.2 * e, y: 0.3 * e });
      return;
    }
    tl = gsap.timeline();
    tl.set(o.panel, { display: "flex", opacity: 0, yPercent: -100 })
      .set(b.crossWrap, { display: "block", opacity: 0 });
    o.rows.forEach((r) => { tl!.set(r, { skewX: -3, skewY: -12 }, 0).set(inner(r), { yPercent: 130, opacity: 0 }, 0); });
    tl.set(o.extras ?? [], { opacity: 0 }, 0)
      .to(o.panel, { opacity: 1, duration: 0.5, ease: "none" }, 0)
      .to(o.panel, { yPercent: 0, duration: 1, ease: "quart.inOut" }, 0)
      .to(b.crossWrap, { opacity: 1, duration: 0.5 }, 0)
      .to([b.top, b.bottom], { opacity: 0, duration: 0.5 }, 0);
    if (b.ring) tl.to(b.ring, { opacity: 0, duration: 0.5 }, 0);
    tl.to(b.crossBottom, { x: -0.2 * e, y: 0.3 * e, duration: 0.4, ease: "quart.out" }, 0.4)
      .to(b.crossTop, { x: -0.2 * e, y: -0.15 * e, duration: 0.4, ease: "quart.out" }, 0.4)
      .to(b.crossTop, { rotate: -40, duration: 1, ease: "quart.out" }, 0.4)
      .to(b.crossBottom, { rotate: 40, duration: 1, ease: "quart.out" }, 0.4);
    const at = o.titlesAt ?? 0.7, st = o.stagger ?? 0.06;
    o.rows.forEach((r, i) => {
      tl!.to(r, { skewX: 0, skewY: 0, duration: 1, ease: "quart.out" }, at + i * st)
        .to(inner(r), { yPercent: 0, duration: 1, ease: "quart.out" }, at + i * st)
        .to(inner(r), { opacity: 1, duration: 1.5, ease: "quart.out" }, at + i * st);
    });
    (o.extras ?? []).forEach((x, i) => tl!.to(x, { opacity: 1, duration: 0.5 }, 1.4 + i * 0.2));
  };

  const doClose = (): Promise<void> => {
    tl?.kill();
    open = false;
    o.onState?.(false);
    if (o.reduced) {
      gsap.set(o.panel, { display: "none", yPercent: -100 });
      gsap.set([b.top, b.bottom], { opacity: 1 });
      gsap.set(b.crossWrap, { display: "none", opacity: 0 });
      gsap.set([b.crossTop, b.crossBottom], { rotate: 0, x: 0, y: 0 });
      return Promise.resolve();
    }
    tl = gsap.timeline();
    tl.to([b.crossTop, b.crossBottom], { rotate: 0, duration: 0.4, ease: "quart.out" }, 0)
      .to([b.crossTop, b.crossBottom], { x: 0, y: 0, duration: 1, ease: "quart.out" }, 0);
    (o.extras ?? []).forEach((x, i) => tl!.to(x, { opacity: 0, duration: i ? 0.2 : 0.4 }, 0));
    tl.add(steppedTitleOut(o.rows, { skew: [3, -6], y: 130, duration: 1.2 }), 0.2);
    if (b.ring) tl.to(b.ring, { opacity: 0.3, duration: 1 }, 0.2);
    tl.to(b.crossWrap, { opacity: 0, duration: 0.4 }, 0.2)
      .to([b.top, b.bottom], { opacity: 1, duration: 1 }, 0.2)
      .to(o.panel, { yPercent: -100, duration: 0.8, ease: "quart.out" }, 0.4)
      .set(o.panel, { display: "none" })
      .set(b.crossWrap, { display: "none" });
    return new Promise((res) => tl!.eventCallback("onComplete", () => res()));
  };

  const hoverIn = () => {
    if (o.reduced) return;
    const e = em();
    hov?.kill();
    hov = gsap.timeline();
    if (b.ring) hov.set(b.ring, { display: "block" }).to(b.ring, { scale: 0.9, duration: 0.7, ease: "quart.inOut" }, 0);
    hov.to(b.top, { x: -1.25 * e, duration: 0.7, ease: "quart.inOut" }, 0)
      .to(b.bottom, { x: 0.25 * e, scaleX: 0.5, duration: 0.7, ease: "quart.inOut" }, 0.1);
  };
  const hoverOut = () => {
    if (o.reduced) return;
    hov?.kill();
    hov = gsap.timeline();
    if (b.ring) hov.to(b.ring, { scale: 0, duration: 0.7, ease: "quart.inOut" }, 0);
    hov.to(b.top, { x: 0, duration: 0.7, ease: "quart.inOut" }, 0)
      .to(b.bottom, { x: 0, scaleX: 1, duration: 0.7, ease: "quart.inOut" }, 0.1);
  };

  return {
    get isOpen() { return open; },
    open: doOpen,
    close: doClose,
    toggle: () => (open ? doClose() : doOpen()),
    hoverIn,
    hoverOut,
    kill() { tl?.kill(); hov?.kill(); },
  };
}
