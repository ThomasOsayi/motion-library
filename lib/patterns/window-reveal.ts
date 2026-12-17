/* Pattern: window-reveal-zoom (see PATTERNS.md). No dependencies.
   A full-screen film sits behind a page-coloured SVG sheet with one rounded hole (the window). Driven by a
   progress value 0..1: the overlaid content fades over the first 15%, the hole grows past the screen corners
   from 15% to 75% (cubic in-out) while the sheet defocuses on a bell curve (sharp at rest, softest mid-pass),
   the film zooms out across the whole span, and once the hole has cleared the screen an end frame is revealed.

   const wr = windowReveal(stage, { blur: 24, radius: 16, zoom: [1.45, 1] });
   ratchetSlides(..., { finale: { span: 300, setProgress: wr.setProgress } });  // or drive it from any scroll
   Markup inside stage (position: relative; 100vw x 100vh; overflow hidden):
     [data-wr="film"]    full-stage picture (img / canvas / video poster) that zooms out
     svg[data-wr="mask"] position absolute; inset -200px; fill = page colour; with path[data-wr="hole"]
     [data-wr="window"]  invisible box that sets the hole's resting size and place (CSS sizes it)
   Writes --wr-content (1..0) on stage for the content fade, toggles .is-departing, .is-full, .is-end-revealed
   and .is-end-unrevealing (style the end frame's entrance from those). Never tweens clip-path strings: the
   hole is a path rebuilt from numbers. */

export type WindowRevealOpts = {
  blur?: number; // peak blur in px at 1440px wide, scaled down on narrower screens (24)
  radius?: number; // hole corner radius at rest (16)
  cover?: number; // how far past cover the hole grows (2.6)
  zoom?: [number, number]; // film scale from / to ([1.45, 1])
  filmLag?: number; // share of the gap the film closes per frame (0.18)
  reduced?: boolean;
};

const c01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function windowReveal(stage: HTMLElement, o: WindowRevealOpts = {}) {
  const film = stage.querySelector<HTMLElement>('[data-wr="film"]');
  const mask = stage.querySelector<SVGSVGElement>('[data-wr="mask"]');
  const hole = stage.querySelector<SVGPathElement>('[data-wr="hole"]');
  const win = stage.querySelector<HTMLElement>('[data-wr="window"]');
  const maxBlur = o.blur ?? 24, radius = o.radius ?? 16, cover = o.cover ?? 2.6;
  const [z0, z1] = o.zoom || [1.45, 1];
  const lag = o.filmLag ?? 0.18;
  let vw = 0, vh = 0, ww = 1, wh = 1, wx = 0, wy = 0, coverScale = 1;
  let p = 0, lastScale = -1, lastBlur = -1, filmS = z0, revealed = false;

  const measure = () => {
    vw = stage.clientWidth; vh = stage.clientHeight;
    if (win) {
      ww = win.offsetWidth || 1; wh = win.offsetHeight || 1;
      // the hole grows from the window's own centre
      wx = win.offsetLeft + ww / 2; wy = win.offsetTop + wh / 2;
    } else { ww = vw * 0.6; wh = vh * 0.8; wx = vw / 2; wy = vh / 2; }
    coverScale = Math.max(vw / ww, vh / wh) * cover;
    mask?.setAttribute("viewBox", `-200 -200 ${vw + 400} ${vh + 400}`);
    lastScale = -1;
  };

  const drawHole = (s: number) => {
    if (!hole) return;
    const w = ww * s, h = wh * s, r = Math.min(radius * s, w / 2, h / 2);
    // the centre drifts to the screen centre as it grows so the hole clears every corner evenly
    const k = c01((s - 1) / Math.max(0.001, coverScale - 1));
    const cx = wx + (vw / 2 - wx) * k, cy = wy + (vh / 2 - wy) * k;
    const x = cx - w / 2, y = cy - h / 2, m = 200, f = (n: number) => n.toFixed(2);
    hole.setAttribute("d",
      `M${-m} ${-m}H${vw + m}V${vh + m}H${-m}Z` +
      `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}` +
      `A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}` +
      `V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`);
  };

  const apply = () => {
    stage.style.setProperty("--wr-content", (1 - c01(p / 0.15)).toFixed(3));
    stage.classList.toggle("is-departing", p > 0.02);
    const t = c01((p - 0.15) / 0.6);
    const e = inOut(t);
    const scale = 1 + (coverScale - 1) * e;
    const full = e >= 0.97;
    stage.classList.toggle("is-full", full);
    if (!full && Math.abs(scale - lastScale) > 0.0008) { drawHole(scale); lastScale = scale; }
    if (mask) {
      const eff = o.reduced ? 0 : maxBlur * Math.min(1, vw / 1440);
      let b = eff * 4 * t * (1 - t);
      if (b < 0.1) b = 0;
      if (Math.abs(b - lastBlur) > 0.3 || (b === 0 && lastBlur !== 0)) { mask.style.filter = b > 0 ? `blur(${b.toFixed(1)}px)` : "none"; lastBlur = b; }
    }
    if (full !== revealed) {
      revealed = full;
      stage.classList.toggle("is-end-revealed", full);
      stage.classList.toggle("is-end-unrevealing", !full);
    }
    if (film) {
      const goal = z0 + (z1 - z0) * p;
      filmS = o.reduced ? goal : filmS + (goal - filmS) * lag;
      if (Math.abs(goal - filmS) < 0.0005) filmS = goal;
      film.style.transform = `scale(${filmS.toFixed(4)})`;
    }
  };

  const onResize = () => { measure(); apply(); };
  addEventListener("resize", onResize, { passive: true });
  measure(); apply();
  return {
    setProgress(v: number) { p = c01(v); apply(); },
    measure: onResize,
    kill() { removeEventListener("resize", onResize); },
  };
}
