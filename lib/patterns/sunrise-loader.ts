/* Pattern: sunrise-loader (see PATTERNS.md). No dependencies.
   A one-time page loader: a black curtain with a small dark disc sitting on the bottom edge (half below it) that rises
   into a sun. Over 1.9s (cubic-bezier(.4,0,.15,1)) the disc goes scale .2 dark grey, .9 dim amber with a faint glow,
   1.05 full gold glowing, 1.2 pale cream with a big bloom, then swells to scale 60 in gold so it floods the screen; the
   curtain fades out (.6s, starting at 1.7s) onto a page of the same gold. Page scroll is locked until it ends (2.35s).
   Plays once per tab (sessionStorage), never with reduced motion; `force` replays it, `skip` never shows it.

   const l = sunriseLoader({ gold: "#f7bc35", key: "jb-preloaded" }); l.done.then(...); // l.destroy() on unmount */

export type SunriseLoaderOptions = {
  key?: string;            // sessionStorage key; played once per tab
  force?: boolean;         // play even if already played
  skip?: boolean;          // never play
  ground?: string;         // curtain colour
  start?: string;          // disc colour at rest
  dim?: string;            // 25% colour
  gold?: string;           // 45% and final colour
  pale?: string;           // 60% bloom colour
  glow?: string;           // rgb triple for the glow, "247,188,53"
  bloom?: string;          // rgb triple for the bloom, "255,231,154"
  size?: number;           // disc size, px
  duration?: number;       // disc, s
  fadeAt?: number;         // curtain fade start, s
  fade?: number;           // curtain fade, s
  lock?: number;           // scroll lock, ms
  zIndex?: number;
};

export function sunriseLoader(o: SunriseLoaderOptions = {}) {
  const {
    key = "sunrise-loaded", force = false, skip = false, ground = "#000", start = "#161616", dim = "#8a6a1c", gold = "#f7bc35", pale = "#fff1bf",
    glow = "247,188,53", bloom = "255,231,154", size = 140, duration = 1.9, fadeAt = 1.7, fade = 0.6, lock = 2350, zIndex = 200,
  } = o;
  const noop = { played: false, done: Promise.resolve(), destroy: () => {} };
  if (typeof window === "undefined" || skip) return noop;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return noop;
  try {
    if (!force && sessionStorage.getItem(key)) return noop;
    sessionStorage.setItem(key, "1");
  } catch { /* storage blocked: play */ }

  const id = "srl" + Math.random().toString(36).slice(2, 7);
  const css = document.createElement("style");
  css.textContent = `@keyframes ${id}-sun{0%{transform:translate(-50%,50%) scale(.2);background:${start};box-shadow:none}25%{transform:translate(-50%,50%) scale(.9);background:${dim};box-shadow:0 0 30px 6px rgba(${glow},.15)}45%{transform:translate(-50%,50%) scale(1.05);background:${gold};box-shadow:0 0 90px 24px rgba(${glow},.5)}60%{transform:translate(-50%,50%) scale(1.2);background:${pale};box-shadow:0 0 200px 90px rgba(${bloom},.85)}100%{transform:translate(-50%,50%) scale(60);background:${gold};box-shadow:none}}@keyframes ${id}-out{0%{opacity:1}100%{opacity:0}}`;
  document.head.appendChild(css);
  const cur = document.createElement("div");
  cur.setAttribute("aria-hidden", "true");
  cur.style.cssText = `position:fixed;inset:0;z-index:${zIndex};background:${ground};overflow:hidden;pointer-events:none;animation:${id}-out ${fade}s ease ${fadeAt}s both`;
  const sun = document.createElement("div");
  sun.style.cssText = `position:absolute;left:50%;bottom:0;width:${size}px;height:${size}px;border-radius:50%;background:${start};animation:${id}-sun ${duration}s cubic-bezier(.4,0,.15,1) both;will-change:transform,background,box-shadow`;
  cur.appendChild(sun);
  document.body.appendChild(cur);
  const html = document.documentElement, prev = html.style.overflow;
  html.style.overflow = "hidden";

  let t = 0, resolve = () => {};
  const done = new Promise<void>((r) => { resolve = r; });
  const end = () => { clearTimeout(t); html.style.overflow = prev; cur.remove(); css.remove(); resolve(); };
  t = window.setTimeout(end, lock);
  return { played: true, done, destroy: end };
}
