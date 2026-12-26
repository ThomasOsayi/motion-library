/* Pattern: wander-blobs (see PATTERNS.md). No dependencies (WAAPI + IntersectionObserver).
   Ambient light for a coloured card: a few soft radial-gradient blobs (transparent edge, no CSS filter)
   drift forever along closed seven-point loops of +-20% of their own size, linear, 9.5 to 13s per loop
   with negative start offsets so they never move in step. A base colour and two inset glows sit under
   them. Animations pause while the card is off screen (15% margin) and never start under reduced motion.

   const kill = wanderBlobs(cardBg, {
     base: "#e36362", color: "245,211,255",
     blobs: [{ size: "clamp(340px,50vw,680px)", left: "12%", top: "13%", dur: 11 }, ...],
   });
   The container should be position:absolute; inset:0; overflow:hidden (it is styled if not). */

export type WanderBlob = { size: string; left: string; top: string; dur?: number; delay?: number; path?: [number, number][] };
export type WanderOpts = {
  blobs?: WanderBlob[];
  /** rgb triplet of the blob colour, e.g. "245,211,255" */ color?: string;
  /** base fill under the blobs (omit to keep the container's own) */ base?: string;
  /** add the soft inset glows */ glow?: boolean;
};

// closed loops in % of the blob size (first point 0,0)
const PATHS: [number, number][][] = [
  [[0, 0], [16, 9], [7, 20], [-9, 13], [-16, -4], [-5, -16], [12, -11]],
  [[0, 0], [-14, 12], [-20, -3], [-8, -17], [10, -13], [19, 5], [9, 18]],
  [[0, 0], [-12, -14], [6, -19], [17, -7], [13, 11], [-4, 18], [-15, 8]],
];

export const WANDER_DEFAULT: WanderBlob[] = [
  { size: "clamp(21.25rem, 50vw, 42.5rem)", left: "12%", top: "13%", dur: 11 },
  { size: "clamp(18.75rem, 44vw, 37.5rem)", left: "40%", top: "60%", dur: 13, delay: -2 },
  { size: "clamp(20rem, 46vw, 40rem)", left: "70%", top: "60%", dur: 9.5, delay: -3 },
];

export function wanderBlobs(box: HTMLElement, o: WanderOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const c = o.color ?? "245,211,255";
  const cs = getComputedStyle(box);
  if (cs.position === "static") box.style.position = "absolute";
  box.style.overflow = "hidden";
  if (o.base) box.style.background = o.base;
  if (o.glow !== false) box.style.boxShadow = `inset 0 0 3.125rem rgba(255,255,255,.5), inset 0 0 3.75rem rgba(${c},.28)`;
  const made: HTMLElement[] = [];
  const anims: Animation[] = [];
  (o.blobs ?? WANDER_DEFAULT).forEach((b, i) => {
    const s = document.createElement("span");
    s.setAttribute("aria-hidden", "true");
    s.style.cssText = `position:absolute;left:${b.left};top:${b.top};width:${b.size};height:${b.size};margin:calc(${b.size} / -2);pointer-events:none;border-radius:50%;background:radial-gradient(circle, rgba(${c},.7), rgba(${c},.5) 25%, rgba(${c},0) 65%);transform:translateZ(0)`;
    box.appendChild(s);
    made.push(s);
    if (RM || !s.animate) return;
    const path = b.path ?? PATHS[i % PATHS.length];
    const frames = [...path, path[0]].map(([x, y], k, arr) => ({ transform: `translate3d(${x}%,${y}%,0)`, offset: k / (arr.length - 1) }));
    const a = s.animate(frames, { duration: (b.dur ?? 11) * 1000, iterations: Infinity, easing: "linear", delay: (b.delay ?? 0) * 1000 });
    a.pause();
    anims.push(a);
  });
  let io: IntersectionObserver | null = null;
  if (anims.length) {
    io = new IntersectionObserver((es) => es.forEach((e) => anims.forEach((a) => (e.isIntersecting ? a.play() : a.pause()))), { rootMargin: "15% 0px 15% 0px" });
    io.observe(box);
  }
  return () => {
    io?.disconnect();
    anims.forEach((a) => a.cancel());
    made.forEach((m) => m.remove());
  };
}
