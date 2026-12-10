/* Pattern: jump-game (see PATTERNS.md). Needs gsap (ticker only).
   A tiny footer runner: a character walks on the spot while the ground and props scroll past; Space,
   a click or a tap makes it jump (real gravity, one jump at a time). Items ride in from the right: "good"
   ones float at jump height and score when caught, "bad" ones sit on the ground and end the run when hit.
   The stage gets `is-walk`, `is-jump`, `is-happy`, `is-sad` classes to swap poses, and `onEvent` lets the
   page flash a word. Pauses when off screen; nothing runs until `start()`.

   const g = jumpGame(stage, { hero, make: (kind) => el, speed: 420 });
   g.start(); g.jump(); g.destroy(); */

import gsap from "gsap";

export type JumpKind = "good" | "bad";
export type JumpGameOpts = {
  hero: HTMLElement;
  /** returns a fresh element for an item; it is appended to the stage and removed when it leaves */
  make: (kind: JumpKind) => HTMLElement;
  /** px per second the world scrolls */
  speed?: number;
  /** jump height in px (stage px) */
  jumpHeight?: number;
  /** how high good items float, as a fraction of the jump height */
  floatAt?: number;
  /** seconds between items */
  every?: [number, number];
  /** elements whose x is scrolled endlessly (set their width to 2 tiles and the tile width here) */
  ground?: { el: HTMLElement; tile: number; factor?: number }[];
  onEvent?: (e: "start" | "jump" | "good" | "bad" | "over", score: number) => void;
};

export function jumpGame(stage: HTMLElement, o: JumpGameOpts) {
  const speed = o.speed ?? 420, H = o.jumpHeight ?? 220, g = (8 * H) / (0.9 * 0.9); // airtime ~.9s
  let y = 0, vy = 0, running = false, over = false, score = 0, t = 0, next = 1.2, visible = true;
  const items: { el: HTMLElement; x: number; kind: JumpKind; hit: boolean }[] = [];
  const offsets = (o.ground ?? []).map(() => 0);
  const set = (c: string, on: boolean) => stage.classList.toggle(c, on);
  let poseTimer = 0;
  const pose = (c: "is-happy" | "is-sad") => {
    set("is-happy", c === "is-happy"); set("is-sad", c === "is-sad");
    clearTimeout(poseTimer);
    if (c === "is-happy") poseTimer = window.setTimeout(() => set("is-happy", false), 700);
  };

  const tick = (_time: number, dt: number) => {
    if (!running || !visible) return;
    const s = Math.min(dt, 50) / 1000;
    t += s;
    // hero physics
    if (y > 0 || vy > 0) { vy -= g * s; y = Math.max(0, y + vy * s); if (y === 0) { vy = 0; set("is-jump", false); } }
    o.hero.style.transform = `translate3d(0, ${-y}px, 0)`;
    // ground
    (o.ground ?? []).forEach((gr, i) => { offsets[i] = (offsets[i] - speed * (gr.factor ?? 1) * s) % gr.tile; gr.el.style.transform = `translate3d(${offsets[i]}px,0,0)`; });
    // spawn
    if (t > next) {
      const kind: JumpKind = Math.random() < 0.45 ? "good" : "bad";
      const el = o.make(kind); el.dataset.kind = kind; stage.appendChild(el);
      const it = { el, x: stage.clientWidth + 40, kind, hit: false };
      el.style.bottom = kind === "good" ? `calc(var(--ground, 0px) + ${H * (o.floatAt ?? 0.75)}px)` : "var(--ground, 0px)";
      items.push(it);
      const [a, b] = o.every ?? [1.1, 2.2];
      next = t + a + Math.random() * (b - a);
    }
    // move + hit test against the hero's box
    const hb = o.hero.getBoundingClientRect(), sb = stage.getBoundingClientRect();
    const hx0 = hb.left - sb.left + hb.width * 0.25, hx1 = hb.right - sb.left - hb.width * 0.25;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.x -= speed * s;
      it.el.style.transform = `translate3d(${it.x}px,0,0)`;
      const w = it.el.offsetWidth;
      if (!it.hit && it.x < hx1 && it.x + w > hx0) {
        const ib = it.el.getBoundingClientRect();
        const overlapY = ib.top < hb.bottom - hb.height * 0.15 && ib.bottom > hb.top + hb.height * 0.2;
        if (overlapY) {
          it.hit = true;
          if (it.kind === "good") { score++; pose("is-happy"); it.el.classList.add("is-got"); o.onEvent?.("good", score); }
          else { pose("is-sad"); o.onEvent?.("bad", score); end(); }
        }
      }
      if (it.x < -w - 40) { it.el.remove(); items.splice(i, 1); }
    }
  };
  const end = () => { running = false; over = true; set("is-walk", false); o.onEvent?.("over", score); };
  const start = () => {
    items.forEach((it) => it.el.remove()); items.length = 0;
    y = 0; vy = 0; t = 0; next = 1.2; score = 0; over = false; running = true;
    set("is-walk", true); set("is-sad", false); set("is-happy", false); set("is-playing", true);
    o.onEvent?.("start", 0);
  };
  const jump = () => {
    if (!running) { start(); return; }
    if (y > 0) return;
    vy = Math.sqrt(2 * g * H); set("is-jump", true); o.onEvent?.("jump", score);
  };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.2 });
  io.observe(stage);
  gsap.ticker.add(tick);
  return {
    start, jump,
    get running() { return running; }, get over() { return over; }, get score() { return score; },
    destroy() { gsap.ticker.remove(tick); io.disconnect(); clearTimeout(poseTimer); items.forEach((it) => it.el.remove()); },
  };
}
