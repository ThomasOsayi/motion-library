/* Pattern: card-fan-carousel (see PATTERNS.md). No dependencies.
   Full-screen destination carousel: a huge title over a fan of three portrait cards (the first two tilted
   -10deg and 10deg from the bottom centre, by CSS), on top of a sliding panorama layer.
   Foreground slides crossfade; inside them the title rides 80px (incoming from below, outgoing upward) and
   sharpens from a 20px blur, and every card grows in from scale 1.3 and opacity 0 out of the same blur, cards
   1 and 2 delayed .1s and .2s. The background slides sideways (outgoing to -100%, incoming from 100%) while its
   photo lags by 80% of the move (parallax). Autoplay with a 0..1 `--progress` on `progressEl` for a progress
   rule, numbered bullets, prev / next, pause on hover / off screen / hidden tab, keys left and right.

   const fan = cardFanCarousel({ slides, backgrounds, bullets, prev, next, hoverEl: section, progressEl: pagination });
   fan.go(3); fan.kill();

   Markup per slide: [data-fan-title] and [data-fan-card] (cards contain an <img>). Background slides contain
   one <img>. All slides absolutely stacked by your CSS. */

export type CardFanOpts = {
  slides: HTMLElement[];
  backgrounds?: HTMLElement[];
  bullets?: HTMLElement[];
  prev?: HTMLElement | null;
  next?: HTMLElement | null;
  hoverEl?: HTMLElement | null;      // pause while hovered (reference: pauseOnMouseEnter)
  progressEl?: HTMLElement | null;   // receives --progress 0..1 for the active bullet
  delay?: number;                    // ms per slide, default 6000
  speed?: number;                    // ms per transition, default 1500
  titleShift?: number;               // px, default 80
  cardScale?: number;                // default 1.3
  blur?: number;                     // px, default 20
  bgParallax?: number;               // 0..1 of the slide move the photo cancels, default .8
  ease?: string;                     // slide / card curve
  titleEase?: string;
  reduced?: boolean;
  onIndex?: (i: number) => void;
};

export function cardFanCarousel(o: CardFanOpts) {
  const n = o.slides.length;
  const delay = o.delay ?? 6000;
  const sp = o.reduced ? 0 : (o.speed ?? 1500);
  const shift = o.titleShift ?? 80;
  const sc = o.cardScale ?? 1.3;
  const blur = o.blur ?? 20;
  const par = o.bgParallax ?? 0.8;
  const ease = o.ease ?? "cubic-bezier(.77,0,.175,1)";
  const tEase = o.titleEase ?? "cubic-bezier(.645,.045,.355,1)";
  const bgs = o.backgrounds ?? [];
  let index = 0, elapsed = 0, last = 0, raf = 0, visible = true, hovered = false;

  const parts = o.slides.map((s) => ({
    title: s.querySelector<HTMLElement>("[data-fan-title]"),
    cards: [...s.querySelectorAll<HTMLElement>("[data-fan-card] img")],
  }));

  /** p: 0 active, 1 outgoing / passed, -1 incoming / ahead */
  const paintSlide = (i: number, p: number, animate: boolean) => {
    const s = o.slides[i], pt = parts[i];
    const t = animate ? sp : 0;
    const a = Math.abs(p);
    s.style.transition = `opacity ${t}ms ${ease}`;
    s.style.opacity = a ? "0" : "1";
    s.style.zIndex = a ? "1" : "2";
    s.style.pointerEvents = a ? "none" : "";
    s.setAttribute("aria-hidden", a ? "true" : "false");
    if (pt.title) {
      pt.title.style.transition = `transform ${t}ms ${tEase}, filter ${t}ms ${tEase}`;
      pt.title.style.transform = `translate3d(0, ${-p * shift}px, 0)`;
      pt.title.style.filter = a ? `blur(${blur}px)` : "blur(0px)";
    }
    pt.cards.forEach((im, k) => {
      const d = animate && k < 2 ? (k + 1) * 100 : 0;
      im.style.transition = `transform ${t}ms ${ease} ${d}ms, opacity ${t}ms ${ease} ${d}ms, filter ${t}ms ${ease} ${d}ms`;
      im.style.transform = `scale(${1 + (sc - 1) * a})`;
      im.style.opacity = String(1 - a);
      im.style.filter = a ? `blur(${blur}px)` : "blur(0px)";
    });
  };
  const paintBg = (i: number, pos: number, animate: boolean) => {
    const b = bgs[i]; if (!b) return;
    const t = animate ? sp : 0;
    const im = b.querySelector<HTMLElement>("img");
    b.style.transition = `transform ${t}ms ${ease}`;
    b.style.transform = `translate3d(${pos * 100}%, 0, 0)`;
    b.style.zIndex = pos === 0 ? "2" : pos < 0 ? "0" : "1";
    b.style.visibility = "visible";
    if (im) { im.style.transition = `transform ${t}ms ${ease}`; im.style.transform = `translate3d(${-pos * par * 100}%, 0, 0)`; }
  };

  const paintBullets = () => {
    o.bullets?.forEach((b, i) => {
      b.toggleAttribute("data-active", i === index);
      b.setAttribute("aria-current", i === index ? "true" : "false");
    });
    o.progressEl?.style.setProperty("--progress", String(Math.min(1, elapsed / delay)));
  };

  const go = (to: number, dir?: 1 | -1) => {
    const next = ((to % n) + n) % n;
    if (next === index) return;
    const d = dir ?? (next > index ? 1 : -1);
    const prev = index;
    // place the incoming background on the side it comes from, without animating
    bgs.forEach((_, i) => { if (i !== prev && i !== next) paintBg(i, d, false); });
    if (bgs[next]) { paintBg(next, d, false); void bgs[next].offsetWidth; }
    o.slides.forEach((_, i) => { if (i !== prev && i !== next) paintSlide(i, d === 1 ? -1 : 1, false); });
    paintSlide(next, d === 1 ? -1 : 1, false);
    void o.slides[next].offsetWidth;
    index = next; elapsed = 0;
    paintSlide(prev, d === 1 ? 1 : -1, true);
    paintSlide(next, 0, true);
    if (bgs[prev]) paintBg(prev, -d, true);
    if (bgs[next]) paintBg(next, 0, true);
    paintBullets();
    o.onIndex?.(index);
  };

  o.slides.forEach((_, i) => paintSlide(i, i === 0 ? 0 : -1, false));
  bgs.forEach((_, i) => paintBg(i, i === 0 ? 0 : 1, false));
  paintBullets();

  const onPrev = () => go(index - 1, -1);
  const onNext = () => go(index + 1, 1);
  o.prev?.addEventListener("click", onPrev);
  o.next?.addEventListener("click", onNext);
  const bulletFns = (o.bullets ?? []).map((b, i) => { const f = () => go(i); b.addEventListener("click", f); return f; });
  const enter = () => (hovered = true), leave = () => (hovered = false);
  o.hoverEl?.addEventListener("mouseenter", enter);
  o.hoverEl?.addEventListener("mouseleave", leave);
  const onKey = (e: KeyboardEvent) => {
    if (!visible || !o.hoverEl?.contains(document.activeElement)) return;
    if (e.key === "ArrowLeft") onPrev(); else if (e.key === "ArrowRight") onNext();
  };
  addEventListener("keydown", onKey);
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  io.observe(o.hoverEl ?? o.slides[0]);

  const frame = (t: number) => {
    raf = requestAnimationFrame(frame);
    const dt = last ? Math.min(100, t - last) : 0; last = t;
    if (o.reduced || !visible || hovered || document.hidden) return;
    elapsed += dt;
    if (elapsed >= delay) go(index + 1, 1);
    else o.progressEl?.style.setProperty("--progress", String(elapsed / delay));
  };
  raf = requestAnimationFrame(frame);

  return {
    go: (i: number) => go(i),
    get index() { return index; },
    kill() {
      cancelAnimationFrame(raf); io.disconnect();
      o.prev?.removeEventListener("click", onPrev);
      o.next?.removeEventListener("click", onNext);
      o.bullets?.forEach((b, i) => b.removeEventListener("click", bulletFns[i]));
      o.hoverEl?.removeEventListener("mouseenter", enter);
      o.hoverEl?.removeEventListener("mouseleave", leave);
      removeEventListener("keydown", onKey);
    },
  };
}
