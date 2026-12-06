/* Pattern: text-role-rotator + text-letter-lift (see PATTERNS.md). No dependencies (Web Animations API).
   A huge two-line title that cycles through word pairs, and every switch uses a different effect in turn:
   roll (split-flap), bleed (blur out, focus in), split (lines slide off opposite edges) and decode (glyph
   scramble). letterLift makes big letters push away from the cursor as if they float.

   CSS the host needs (class names are fixed):
     .role { display: grid; white-space: nowrap; text-transform: uppercase; }
     .role-layer { grid-area: 1 / 1; display: flex; flex-direction: column; }
     .role-layer .ln { display: flex; padding: .04em 0; }
     .role-layer .ln + .ln { justify-content: flex-end; }   // optional: second line hugs the right edge
     .role-layer.clip .ln { overflow: hidden; }
     .rl { display: inline-block; white-space: pre; transition: translate .5s cubic-bezier(.2,.7,.2,1); }

   const rot = roleRotator(el, { roles: [["Brand", "websites"], ["Online", "stores"]], hold: 2800 });
   rot.intro();            // letters rise out of blur, then the cycle starts
   const off = letterLift(host, ".role .rl");
   rot.kill(); off(); */

export type RoleRotatorOpts = {
  roles: string[][];
  /** ms each word pair holds; one number or one per pair */
  hold?: number | number[];
  /** return false to switch without effects (reduced motion, a Motion toggle) */
  motion?: () => boolean;
  /** called just before each switch with the index of the incoming pair */
  onSwitch?: (i: number) => void;
  glyphs?: string;
};

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function roleRotator(roleEl: HTMLElement, o: RoleRotatorOpts) {
  const ROLES = o.roles, GLYPHS = o.glyphs ?? "<>/{}[]=+*#_01;:";
  const holdOf = (i: number) => (Array.isArray(o.hold) ? o.hold[i % o.hold.length] : o.hold ?? 3200);
  const motion = () => (o.motion ? o.motion() : true);
  let wi = 0, fx = 0, timer = 0, dead = false;
  const timeouts = new Set<number>();
  const later = (fn: () => void, ms: number) => { const t = window.setTimeout(() => { timeouts.delete(t); if (!dead) fn(); }, ms); timeouts.add(t); };

  const layer = (w: string[], cls?: string) => {
    const s = document.createElement("span");
    s.className = "role-layer" + (cls ? " " + cls : "");
    w.forEach((word) => {
      const ln = document.createElement("span");
      ln.className = "ln";
      for (const ch of word) { const l = document.createElement("span"); l.className = "rl"; l.textContent = ch; ln.appendChild(l); }
      s.appendChild(ln);
    });
    return s;
  };
  const letters = (el: Element) => Array.from(el.querySelectorAll<HTMLElement>(".rl"));
  const clean = (w: string[]) => { roleEl.innerHTML = ""; roleEl.appendChild(layer(w)); };

  type FX = (from: Element, to: string[], done: () => void) => void;
  // the letters soak away and the new ones come into focus
  const bleed: FX = (from, to, done) => {
    letters(from).forEach((l) => l.animate(
      [{ filter: "blur(0px)", opacity: 1, transform: "none" }, { filter: "blur(24px)", opacity: 0, transform: `translateY(${rand(-30, 30)}px) scale(1.4)` }],
      { duration: 800, delay: rand(0, 300), easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }));
    const nl = layer(to);
    roleEl.appendChild(nl);
    letters(nl).forEach((l) => l.animate(
      [{ filter: "blur(24px)", opacity: 0, transform: "scale(1.4)" }, { filter: "blur(0px)", opacity: 1, transform: "none" }],
      { duration: 1000, delay: 560 + rand(0, 360), easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
    later(() => { clean(to); done(); }, 2000);
  };
  // it decodes like it's being compiled
  const decode: FX = (_from, to, done) => {
    const nl = layer(to);
    roleEl.innerHTML = ""; roleEl.appendChild(nl);
    const L = letters(nl), word = to.join("");
    const plan = L.map((_, i) => 260 + i * 48 + rand(0, 200));
    const end = Math.max(...plan), t0 = performance.now();
    const tick = () => {
      const t = performance.now() - t0;
      L.forEach((l, i) => { l.textContent = t < plan[i] ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : word[i]; l.style.opacity = t < plan[i] ? "0.55" : "1"; });
      if (t < end + 30) later(tick, 45); else { clean(to); done(); }
    };
    tick();
  };
  // each letter rolls up like a split-flap board
  const roll: FX = (from, to, done) => {
    from.classList.add("clip");
    letters(from).forEach((l, i) => l.animate([{ transform: "none" }, { transform: "translateY(-110%)" }], { duration: 620, delay: i * 30, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" }));
    const nl = layer(to, "clip");
    roleEl.appendChild(nl);
    const L = letters(nl);
    L.forEach((l, i) => l.animate([{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 700, delay: 160 + i * 30, easing: "cubic-bezier(.65,0,.25,1)", fill: "backwards" }));
    later(() => { clean(to); done(); }, 160 + L.length * 30 + 760);
  };
  // the lines slide apart off the edges, the new ones slide in from the other side
  const split: FX = (from, to, done) => {
    from.querySelectorAll<HTMLElement>(".ln").forEach((ln, k) => ln.animate(
      [{ transform: "none", letterSpacing: "-.02em", opacity: 1 }, { transform: `translateX(${k ? 60 : -60}vw)`, letterSpacing: ".3em", opacity: 0 }],
      { duration: 900, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" }));
    const nl = layer(to);
    roleEl.appendChild(nl);
    nl.querySelectorAll<HTMLElement>(".ln").forEach((ln, k) => ln.animate(
      [{ transform: `translateX(${k ? -60 : 60}vw)`, letterSpacing: ".3em", opacity: 0 }, { transform: "none", letterSpacing: "-.02em", opacity: 1 }],
      { duration: 1100, delay: 380, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
    later(() => { clean(to); done(); }, 1550);
  };
  const EFFECTS = [roll, bleed, split, decode];

  const schedule = (ms: number) => { clearTimeout(timer); if (!dead) timer = window.setTimeout(next, ms); };
  function next() {
    const from = roleEl.querySelector(".role-layer")!;
    wi = (wi + 1) % ROLES.length;
    const to = ROLES[wi];
    if (!motion()) { clean(to); schedule(holdOf(wi) + 800); return; }
    o.onSwitch?.(wi);
    const fn = EFFECTS[fx];
    fx = (fx + 1) % EFFECTS.length;
    fn(from, to, () => schedule(holdOf(wi)));
  }
  const onVis = () => (document.hidden ? clearTimeout(timer) : schedule(holdOf(wi)));
  document.addEventListener("visibilitychange", onVis);
  clean(ROLES[0]);

  return {
    /** hide the letters until intro() (while a loader is up) */
    hide() { letters(roleEl).forEach((l) => (l.style.opacity = "0")); },
    intro() {
      letters(roleEl).forEach((l) => (l.style.opacity = ""));
      if (motion()) {
        letters(roleEl).forEach((l, i) => l.animate(
          [{ opacity: 0, transform: "translateY(40%)", filter: "blur(16px)" }, { opacity: 1, transform: "none", filter: "blur(0px)" }],
          { duration: 1200, delay: 300 + i * 50, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
        schedule(holdOf(0) + 1200);
      } else schedule(holdOf(0));
    },
    get index() { return wi; },
    kill() { dead = true; clearTimeout(timer); timeouts.forEach((t) => clearTimeout(t)); document.removeEventListener("visibilitychange", onVis); },
  };
}

/** Big letters push away from the cursor like they float. Fine pointers only. Returns a cleanup. */
export function letterLift(host: HTMLElement, sel: string, motion: () => boolean = () => true) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  let mx = -1e4, my = -1e4, raf = 0;
  const lift = () => {
    raf = 0;
    if (!motion()) return;
    const L = host.querySelectorAll<HTMLElement>(sel);
    if (!L.length) return;
    const fs = parseFloat(getComputedStyle(L[0]).fontSize);
    L.forEach((l) => {
      const b = l.getBoundingClientRect(), dx = b.left + b.width / 2 - mx, dy = b.top + b.height / 2 - my;
      const d = Math.sqrt(dx * dx + dy * dy), k = Math.exp((-d * d) / (fs * fs * 1.6));
      l.style.translate = `${((dx / (d + 1)) * k * fs * 0.08).toFixed(1)}px ${(-k * fs * 0.14).toFixed(1)}px`;
    });
  };
  const move = (e: PointerEvent) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(lift); };
  const leave = () => { mx = my = -1e4; if (!raf) raf = requestAnimationFrame(lift); };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  return () => { host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); };
}
