/* Pattern: collage-shrink-satellites (see PATTERNS.md). No dependencies.
   A pinned hero whose full-screen frame shrinks into a card while photo "satellites" arrive around it,
   then the card rides up 1:1 with the scroll and each satellite rides out at its own speed.

   Markup (all found inside `root` by data attribute):
     [data-cs="sticky"]  the 100vh stage (position: sticky; top: 0; overflow: hidden)
     [data-cs="frame"]   the window that shrinks (absolute, left/top 50%, overflow hidden)
     [data-cs="lock"]    full-screen content inside the frame, counter-translated so text never reflows
     [data-cs="proxy"]   invisible box with the card's end size and place (CSS sizes it: 55vw x 40vh ...)
     [data-cs="plane"]   backdrop layer that scales from `zoom` to 1 across the shrink (holds the satellites)
     [data-cs="sat"]     satellites, absolutely placed at their rest spot with translate(-50%,-50%); data-depth
     [data-cs="btn"]     optional button that fades in over the last 30% of the shrink and rides with the card

   const kill = collageShrink(section, { shrink: 0.7, arrive: 0.75, hold: 0.02, head: 0.1, release: 0.85, zoom: 1.25 });
   Beats are in screen heights. The root's height is set to delay + shrink + hold + release + one screen.
   The engine writes --cs-p (0..1 eased shrink) on root and toggles .is-shrinking once it moves.
   Scroll is chased through an exponential lag (1 - exp(-dt / tau)), so wheel steps and touch momentum glide.
   Reduced motion: call it anyway; it skips the lag. For a fully static fallback, do not call it. */

export type CollageShrinkOpts = {
  shrink?: number; // screens of scroll for the shrink (0.7)
  delay?: number; // screens the frame rests full before shrinking (0)
  arrive?: number; // screens into the shrink before satellites start arriving (0.75, capped at 90% of shrink)
  hold?: number; // screens the landed card holds (0.02)
  head?: number; // screens the card leaves before satellites follow (0.1)
  release?: number | null; // screens of exit before the pin releases (null: automatic, max one screen)
  zoom?: number; // backdrop plane start scale (1.25)
  satpar?: number; // px of drift across the whole track per unit depth (120)
  fan?: number[]; // per-index speed factors so equal depths still layer
  edge?: number; // px each satellite starts outside its rest spot per unit depth (70)
  radius?: [number, number]; // frame corner radius from / to in px ([0, 32])
  maxW?: number; // clamp the card to this share of the stage (0.88)
  maxH?: number; // (0.85)
  tau?: number; // smoothing time constant in ms (70)
  ease?: (t: number) => number; // shrink ease (cubic out)
  reduced?: boolean;
  onFrame?: (p: number, d: number) => void;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const c01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function collageShrink(root: HTMLElement, o: CollageShrinkOpts = {}): () => void {
  const $ = (k: string) => root.querySelector<HTMLElement>(`[data-cs="${k}"]`);
  const sticky = $("sticky"), frame = $("frame"), lock = $("lock"), proxy = $("proxy"), plane = $("plane"), btn = $("btn");
  if (!sticky || !frame || !proxy) return () => {};
  const sats = Array.from(root.querySelectorAll<HTMLElement>('[data-cs="sat"]'));
  const ease = o.ease || easeOut;
  const zoom = Math.max(1, o.zoom ?? 1.25);
  const satpar = o.satpar ?? 120;
  const FAN = o.fan || [0.7, 1.25, 0.9, 1.4, 1.05];
  const edgePx = o.edge ?? 70;
  const [r0, r1] = o.radius || [0, 32];
  const tau = o.tau ?? 70;
  const depths = sats.map((s) => parseFloat(s.dataset.depth || "1") || 1);
  const rates = depths.map((d, i) => d * FAN[i % FAN.length]);

  let vw = 0, vh = 0, tW = 0, tH = 0, tX = 0, tY = 0, top = 0;
  let shrinkPx = 0, delayPx = 0, arrivePx = 0, holdPx = 0, headPx = 0, trackPx = 0, cardTravel = 0;
  let satOn = true;
  const dirs = sats.map(() => ({ x: 0, y: -1 }));
  const satTravel: number[] = [], satSpeed: number[] = [];

  const measure = () => {
    vw = sticky.clientWidth; vh = sticky.clientHeight;
    const pr = proxy.getBoundingClientRect(), sr = sticky.getBoundingClientRect();
    tW = pr.width || vw * 0.42; tH = pr.height || vh * 0.46;
    const mw = vw * (o.maxW ?? 0.88), mh = vh * (o.maxH ?? 0.85);
    if (tW > mw || tH > mh) { const k = Math.min(mw / tW, mh / tH); tW *= k; tH *= k; }
    tX = pr.left + pr.width / 2 - (sr.left + vw / 2);
    tY = pr.top + pr.height / 2 - (sr.top + vh / 2);
    satOn = sats.length > 0 && !!sats[0].offsetParent;
    satTravel.length = 0; satSpeed.length = 0;
    let maxSat = 0;
    sats.forEach((s, i) => {
      if (!satOn) return;
      const cs = getComputedStyle(s);
      const rx = (parseFloat(cs.left) || vw / 2) - vw / 2;
      const ry = (parseFloat(cs.top) || vh / 2) - vh / 2;
      const len = Math.hypot(rx, ry);
      dirs[i] = len > 1 ? { x: rx / len, y: ry / len } : { x: 0, y: -1 };
      const travel = vh / 2 + ry + s.offsetHeight / 2 + 40;
      const speed = Math.max(0.5, rates[i]);
      satTravel[i] = travel; satSpeed[i] = speed;
      maxSat = Math.max(maxSat, travel / speed);
    });
    shrinkPx = Math.max(0.5, o.shrink ?? 0.7) * vh;
    delayPx = (o.delay ?? 0) * vh;
    arrivePx = Math.min((o.arrive ?? 0.75) * vh, shrinkPx * 0.9);
    holdPx = (o.hold ?? 0.02) * vh;
    headPx = (o.head ?? 0.1) * vh;
    cardTravel = vh / 2 + tY + tH / 2 + 40;
    const exitPx = o.release == null ? Math.min(vh, Math.max(cardTravel, satOn ? headPx + maxSat : 0)) : o.release * vh;
    trackPx = shrinkPx + holdPx + exitPx;
    root.style.height = Math.round(delayPx + trackPx + vh) + "px";
    top = root.getBoundingClientRect().top + window.scrollY;
  };

  const apply = (raw: number) => {
    const d = Math.max(0, raw - delayPx);
    const p = ease(c01(d / shrinkPx));
    const exitD = Math.max(0, d - shrinkPx - holdPx);
    const cardOut = Math.min(cardTravel, exitD);
    const w = vw + (tW - vw) * p, h = vh + (tH - vh) * p;
    const x = tX * p, y = tY * p - cardOut;
    frame.style.width = w.toFixed(1) + "px";
    frame.style.height = h.toFixed(1) + "px";
    frame.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translateZ(0)`;
    frame.style.borderRadius = (r0 + (r1 - r0) * p).toFixed(2) + "px";
    if (lock) {
      // counter only the shrink-phase offset: the content stays screen-fixed while the window crops it,
      // and rides out with the window once the card exits
      lock.style.width = vw + "px"; lock.style.height = vh + "px";
      lock.style.transform = `translate(${(-((vw - w) / 2 + x)).toFixed(1)}px,${(-((vh - h) / 2 + tY * p)).toFixed(1)}px)`;
    }
    root.style.setProperty("--cs-p", p.toFixed(4));
    root.classList.toggle("is-shrinking", p > 0.0005 && window.scrollY > 0);
    if (btn) {
      const b = easeOut(c01((p - 0.7) / 0.3));
      btn.style.opacity = b.toFixed(3);
      btn.style.pointerEvents = b > 0.5 ? "auto" : "none";
    }
    if (plane && zoom !== 1) plane.style.transform = `scale(${(zoom + (1 - zoom) * p).toFixed(4)})`;
    if (satOn) {
      const win = Math.max(1, shrinkPx - arrivePx);
      const satD = Math.max(0, exitD - headPx);
      const pj = trackPx ? c01(d / trackPx) : 0;
      sats.forEach((s, i) => {
        const stagger = sats.length > 1 ? (i / (sats.length - 1)) * 0.3 : 0;
        const a = easeOut(c01((d - arrivePx - stagger * win) / (win * 0.7)));
        const edge = edgePx * depths[i] * (1 - a);
        const drift = pj * satpar * rates[i];
        const ride = Math.min(satTravel[i], satD * satSpeed[i]);
        s.style.opacity = a.toFixed(3);
        s.style.transform = `translate(-50%,-50%) translate(${(dirs[i].x * edge).toFixed(1)}px,${(dirs[i].y * edge - drift - ride).toFixed(1)}px)`;
      });
    }
    o.onFrame?.(p, d);
  };

  const scrolled = () => Math.max(0, window.scrollY - top);
  let smooth = 0, last = 0, raf = 0, alive = true;
  const tick = (t: number) => {
    raf = 0;
    if (!alive) return;
    const target = scrolled();
    if (o.reduced) { smooth = target; apply(target); return; }
    const dt = last ? Math.min(64, t - last) : 16.7;
    last = t;
    smooth += (target - smooth) * (1 - Math.exp(-dt / tau));
    if (Math.abs(target - smooth) < 0.5) { smooth = target; apply(smooth); last = 0; return; }
    apply(smooth);
    raf = requestAnimationFrame(tick);
  };
  const request = () => { if (!raf) raf = requestAnimationFrame(tick); };
  let lastW = innerWidth, lastH = innerHeight;
  const onResize = () => {
    // ignore phone toolbar height wobbles mid-scroll
    if (matchMedia("(pointer: coarse)").matches && innerWidth === lastW && Math.abs(innerHeight - lastH) < 160) { lastH = innerHeight; return; }
    lastW = innerWidth; lastH = innerHeight;
    measure(); request();
  };
  measure();
  smooth = scrolled();
  apply(smooth);
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", onResize, { passive: true });
  document.fonts?.ready.then(() => { if (alive) { measure(); request(); } });
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    removeEventListener("scroll", request);
    removeEventListener("resize", onResize);
    root.style.height = "";
  };
}
