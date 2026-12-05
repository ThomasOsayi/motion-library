/* Pattern: gate-ball-bounce (see PATTERNS.md). Needs gsap.
   A playful entry gate: a full-screen colour plate covers the site with a big title ("bounce a ball to get
   to the site"). The plate is an SVG with a mask, so a circular hole can open in it. On fine pointers a ball
   trails the cursor (0.5s) and the hole's centre follows; the first click slides the copy away (xPercent -30,
   0.4s), bounces the ball down to the click point (scale 2 to 1, 1.2s bounce.out), pops it, then opens the hole
   from the click point (r to 1800, 1.3s power2.inOut) to reveal the page. On touch screens a "loading 0%"
   counter runs to 100 over 3s and the hole opens from the centre. Scroll stays locked until it is open.
   Reduced motion: the gate is skipped and onOpen runs at once.

   const kill = ballGate(document.body, { color: "#f4ced3", ink: "#e33529", title: "bounce a ball to get to the site",
     note: "You found a dog walking site.", ball: BALL_SVG, onReveal: () => playIntro(), onOpen: () => unlock() }); */

import gsap from "gsap";

export type BallGateOpts = {
  color?: string;            // plate colour
  ink?: string;              // title colour
  title?: string;            // desktop title
  loading?: string;          // phone label before the % (default "loading")
  note?: string;             // small line at the bottom
  ball?: string;             // SVG markup for the ball
  ballSize?: number;         // px at scale 1 (default 54)
  font?: string;             // CSS font-family for the title
  noteFont?: string;
  className?: string;        // extra class on the overlay
  zIndex?: number;
  mobileQuery?: string;      // default "(max-width: 1024px), (hover: none)"
  duration?: number;         // phone counter seconds (default 3)
  onReveal?: () => void;     // fires 0.4s into the hole opening (start page intro here)
  onOpen?: () => void;       // fires when the plate is gone
};

export function ballGate(host: HTMLElement, o: BallGateOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (RM) { o.onReveal?.(); o.onOpen?.(); return () => {}; }
  const mobile = matchMedia(o.mobileQuery ?? "(max-width: 1024px), (hover: none)").matches;
  const size = o.ballSize ?? 54;
  const id = "bg-mask-" + Math.random().toString(36).slice(2, 8);

  const el = document.createElement("div");
  el.className = "ball-gate " + (o.className ?? "");
  el.setAttribute("role", "button");
  el.setAttribute("aria-label", "Enter the site");
  el.tabIndex = 0;
  Object.assign(el.style, { position: "fixed", inset: "0", height: "100svh", zIndex: String(o.zIndex ?? 1000), cursor: "pointer" });
  el.innerHTML = `
    <svg class="ball-gate__svg" width="100%" height="100%" style="position:absolute;inset:0;display:block" aria-hidden="true">
      <defs><mask id="${id}"><rect width="103%" height="100%" fill="#fff"/><circle class="ball-gate__hole" cx="50%" cy="50%" r="0" fill="#000"/></mask></defs>
      <rect width="103%" height="100%" fill="${o.color ?? "#f4ced3"}" mask="url(#${id})"/>
    </svg>
    <div class="ball-gate__ball" style="position:absolute;left:0;top:0;width:${size}px;height:${size}px;pointer-events:none;z-index:2;display:${mobile ? "none" : "block"}">${o.ball ?? ""}</div>
    <div class="ball-gate__copy" style="position:absolute;inset:0">
      <p class="ball-gate__title" style="position:absolute;left:50%;top:50%;margin:0;text-align:center;text-transform:uppercase;color:${o.ink ?? "#e33529"};font-family:${o.font ?? "inherit"};opacity:0">${mobile ? `${o.loading ?? "loading"} <span>0</span>%` : o.title ?? ""}</p>
      <p class="ball-gate__note" style="position:absolute;left:50%;bottom:1.5rem;margin:0;text-align:center;text-transform:uppercase;color:${o.ink ?? "#e33529"};font-family:${o.noteFont ?? "inherit"};opacity:0">${o.note ?? ""}</p>
    </div>`;
  host.appendChild(el);

  const hole = el.querySelector<SVGCircleElement>(".ball-gate__hole")!;
  const ball = el.querySelector<HTMLElement>(".ball-gate__ball")!;
  const copy = el.querySelector<HTMLElement>(".ball-gate__copy")!;
  const title = el.querySelector<HTMLElement>(".ball-gate__title")!;
  const note = el.querySelector<HTMLElement>(".ball-gate__note")!;
  const num = title.querySelector("span");

  const html = document.documentElement;
  const prevOverflow = html.style.overflow;
  html.style.overflow = "hidden";
  const unlock = () => { html.style.overflow = prevOverflow; };

  gsap.set(ball, { x: innerWidth * 0.694, y: innerHeight * 0.6, scale: 2 });
  gsap.set(title, { xPercent: -50, yPercent: -50 });
  gsap.set(note, { xPercent: -50 });
  const intro = gsap.timeline();
  intro.fromTo(title, { x: -innerWidth * 0.6, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 })
    .fromTo(note, { x: -innerWidth * 0.6, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7 }, "<+=0.25");

  const p = { x: 0, y: 0 };
  let done = false;
  let counter: gsap.core.Tween | null = null;

  const follow = (e: MouseEvent) => {
    p.x = e.clientX; p.y = e.clientY;
    gsap.to(ball, { x: p.x + 20, y: p.y + 20, duration: 0.5, overwrite: "auto" });
    gsap.to(hole, { attr: { cx: p.x - size / 2, cy: p.y }, duration: 0.5, overwrite: "auto" });
  };

  const finish = () => {
    if (!el.isConnected) return;
    unlock(); el.remove(); o.onOpen?.();
  };
  const openHole = (tl: gsap.core.Timeline, pos?: string) => {
    tl.to(hole, { attr: { r: Math.hypot(innerWidth, innerHeight) * 1.05 + 400 }, duration: 1.3, ease: "power2.inOut",
      onStart() { setTimeout(() => o.onReveal?.(), 400); }, onComplete: finish }, pos);
  };

  const enter = (e?: MouseEvent | KeyboardEvent) => {
    if (done) return; done = true;
    removeEventListener("mousemove", follow);
    if (e && "clientX" in e && e.clientX) { p.x = e.clientX; p.y = e.clientY; }
    if (!p.x && !p.y) { p.x = innerWidth / 2; p.y = innerHeight / 2; }
    gsap.set(hole, { attr: { cx: p.x - size / 2, cy: p.y } });
    const tl = gsap.timeline({ defaults: { duration: 0.6 } });
    tl.to(copy, { xPercent: -30, opacity: 0, duration: 0.4 })
      .to(ball, { scale: 1, duration: 1.2, x: p.x - size, y: p.y - size / 2, ease: "bounce.out" }, "<")
      .to(ball, { duration: 0.3, opacity: 0, scale: 0, delay: 0.05 }, "<+=0.9");
    openHole(tl);
  };

  const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enter(e); } };

  if (mobile) {
    const v = { n: 0 };
    counter = gsap.to(v, { n: 100, duration: o.duration ?? 3, ease: "none", delay: 0.4,
      onUpdate() { if (num) num.textContent = String(Math.round(v.n)); },
      onComplete() {
        setTimeout(() => {
          if (done) return; done = true;
          const tl = gsap.timeline();
          tl.to(copy, { xPercent: -30, opacity: 0, duration: 0.4 });
          openHole(tl);
        }, 500);
      } });
  } else {
    addEventListener("mousemove", follow);
    el.addEventListener("click", enter as EventListener, { once: true });
  }
  el.addEventListener("keydown", onKey);
  el.focus({ preventScroll: true });

  return () => {
    removeEventListener("mousemove", follow);
    intro.kill(); counter?.kill();
    gsap.killTweensOf([ball, hole, copy, title, note]);
    unlock(); el.remove();
  };
}
