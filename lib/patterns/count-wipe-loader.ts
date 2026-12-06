import gsap from "gsap";

/**
 * Count + photo-wipe loader (after ottografie.nl).
 *
 * 1. Small labels rise in across the middle while a two-digit counter rolls in from below.
 * 2. Every second the counter rolls to the current load percentage (each digit column holds two rows,
 *    current and next; the column slides up one row, then the rows swap values).
 * 3. When loading is done the digits and labels leave upwards and the wordmark chars rise (stagger .04).
 * 4. The wordmark moves up half a screen and full-bleed photos wipe up one per second: each grows from a
 *    zero-height strip at the bottom (inset by `inset` of the width on both sides) to the full screen,
 *    while the photo inside settles from yPercent 50 and slowly zooms and darkens.
 * 5. `onReveal` hands over to the page (call `skip()` to jump there from a Skip button).
 *
 * The wipe never tweens clip-path: it resizes an overflow-hidden box and counter-offsets the photo inside.
 */

export type StripRevealOptions = {
  /** fraction of the viewport width the strip is inset on each side at the start (ottografie: 375/1440) */
  inset?: number;
  duration?: number;
  ease?: string;
  onComplete?: () => void;
};

/** Grow `box` (position absolute or fixed, overflow hidden) from a bottom strip to the full viewport. `inner` is
 *  counter-offset so its content stays still. Returns the driving tween. */
export function stripReveal(box: HTMLElement, inner: HTMLElement, o: StripRevealOptions = {}) {
  const inset = o.inset ?? 375 / 1440;
  const st = { t: 0 };
  const apply = () => {
    const W = innerWidth;
    const H = innerHeight;
    const l = W * inset * (1 - st.t);
    const top = H * (1 - st.t);
    box.style.left = `${l}px`;
    box.style.right = `${l}px`;
    box.style.top = `${top}px`;
    box.style.bottom = "0px";
    inner.style.width = `${W}px`;
    inner.style.height = `${H}px`;
    inner.style.transform = `translate3d(${-l}px, ${-top}px, 0)`;
  };
  apply();
  return gsap.to(st, {
    t: 1,
    duration: o.duration ?? 1,
    ease: o.ease ?? "power3.inOut",
    onUpdate: apply,
    onComplete: () => {
      box.style.left = box.style.right = box.style.top = box.style.bottom = "";
      inner.style.width = inner.style.height = inner.style.transform = "";
      o.onComplete?.();
    },
  });
}

export type CountWipeLoaderOptions = {
  /** small names that rise in across the middle */
  labels: HTMLElement[];
  /** digit columns; each has two child rows [current, next] inside an overflow-hidden parent */
  digits: HTMLElement[];
  /** the wordmark's split chars (inside an overflow-hidden wordmark) */
  wordChars: HTMLElement[];
  word: HTMLElement;
  /** photo boxes (overflow hidden) and the photo inside each */
  boxes: HTMLElement[];
  imgs: HTMLElement[];
  /** current load progress 0..99 and whether loading has finished */
  progress: () => number;
  done: () => boolean;
  inset?: number;
  /** seconds between counter rolls (1) */
  tick?: number;
  onPhotos?: () => void;
  onReveal: () => void;
};

export function countWipeLoader(o: CountWipeLoaderOptions) {
  const tick = o.tick ?? 1;
  const calls: gsap.core.Tween[] = [];
  const later = (t: number, fn: () => void) => { const c = gsap.delayedCall(t, fn); calls.push(c); return c; };
  let photos: gsap.core.Timeline | null = null;
  let revealed = false;
  let alive = true;
  const rows = (col: HTMLElement) => col.children as HTMLCollectionOf<HTMLElement>;

  gsap.set(o.wordChars, { yPercent: 100 });
  gsap.set(o.boxes, { autoAlpha: 0 });
  o.digits.forEach((d) => { rows(d)[0].textContent = "0"; rows(d)[1].textContent = "0"; });
  gsap.fromTo(o.digits, { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: 1, stagger: 0.1, ease: "power3.inOut" });
  gsap.fromTo(o.labels, { yPercent: 100, autoAlpha: 1 }, { yPercent: 0, duration: 1, stagger: 0.1, ease: "power3.out" });

  const reveal = () => {
    if (revealed || !alive) return;
    revealed = true;
    o.onReveal();
  };

  const startPhotos = () => {
    if (!alive) return;
    o.onPhotos?.();
    gsap.to(o.word, { y: -innerHeight / 2, duration: 1, ease: "power3.inOut" });
    photos = gsap.timeline();
    o.imgs.forEach((img, i) => {
      photos!.fromTo(img, { yPercent: 50 }, { yPercent: 0, duration: 1, ease: "power3.inOut" }, i);
      photos!.fromTo(img, { scale: 1, autoAlpha: 1 }, { scale: 1.2, autoAlpha: 0.5, duration: 3, ease: "none" }, i);
    });
    o.boxes.forEach((box, i) => {
      photos!.call(() => { gsap.set(box, { autoAlpha: 1 }); stripReveal(box, box.firstElementChild as HTMLElement, { inset: o.inset }); }, [], i);
    });
    later(o.boxes.length, reveal);
  };

  const finish = () => {
    gsap.to(o.digits, { yPercent: -200, duration: 1, stagger: 0.1, ease: "power3.inOut" });
    gsap.to(o.labels, { yPercent: -100, duration: 1, ease: "power3.inOut" });
    gsap.set(o.word, { autoAlpha: 1 });
    gsap.to(o.wordChars, { yPercent: 0, duration: 1, stagger: 0.04, ease: "power3.inOut", onComplete: startPhotos });
  };

  const roll = () => {
    if (!alive) return;
    const v = String(Math.min(99, Math.round(o.progress()))).padStart(2, "0");
    o.digits.forEach((d, i) => { rows(d)[1].textContent = v[i] ?? "0"; });
    gsap.fromTo(o.digits, { yPercent: 0 }, {
      yPercent: -100, duration: 0.8, stagger: 0.1, ease: "power3.inOut",
      onComplete: () => o.digits.forEach((d, i) => { rows(d)[0].textContent = v[i] ?? "0"; }),
    });
    const complete = o.done() && v === "99";
    later(tick, complete ? finish : roll);
  };
  later(tick, roll);

  return {
    /** jump straight to the page (Skip button) */
    skip() {
      calls.forEach((c) => c.kill());
      photos?.kill();
      later(0.1, reveal);
    },
    destroy() {
      alive = false;
      calls.forEach((c) => c.kill());
      photos?.kill();
    },
  };
}
