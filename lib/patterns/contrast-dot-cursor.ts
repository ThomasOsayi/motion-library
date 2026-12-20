/* Pattern: cursor-contrast-dot (see PATTERNS.md). No dependencies.
   An 18px solid dot glued to the pointer (no lag) that replaces the native cursor everywhere inside `scope`
   and takes the inverse of whatever surface it sits on: it reads the paint stack under the pointer
   (document.elementsFromPoint), skips anything smaller than the dot or nearly transparent, and picks charcoal
   on light surfaces and stone on dark ones (relative luminance > .4). Over masked elements it switches to a
   white dot in difference blend. Re-probed on scroll; shrinks to 70% while pressed; fades on leave / blur.
   Only for fine pointers.

   const kill = contrastDotCursor(rootEl, { dark: "#262626", light: "#F0EDEA" });

   Reduced motion: unchanged (the dot does not animate). */

export type DotOpts = { size?: number; dark?: string; light?: string };

export function contrastDotCursor(scope: HTMLElement, o: DotOpts = {}) {
  if (!matchMedia("(pointer: fine)").matches) return () => {};
  const SIZE = o.size ?? 18, DARK = o.dark ?? "#262626", LIGHT = o.light ?? "#F0EDEA";
  const dot = document.createElement("div");
  dot.setAttribute("aria-hidden", "true");
  dot.style.cssText = `position:fixed;left:0;top:0;width:${SIZE}px;height:${SIZE}px;border-radius:999px;background:${DARK};pointer-events:none;z-index:2147483647;transform:translate3d(-100px,-100px,0);opacity:0;transition:opacity 120ms linear,background-color 120ms linear,width 140ms ease,height 140ms ease;`;
  document.body.appendChild(dot);
  const style = document.createElement("style");
  style.textContent = `.${scope.className.split(" ")[0]}, .${scope.className.split(" ")[0]} * { cursor: none !important; }`;
  document.head.appendChild(style);

  const lum = (r: number, g: number, b: number) => {
    const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const pick = (bg: string) => {
    const m = bg.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(",").map(parseFloat);
    if ((p.length > 3 ? p[3] : 1) <= 0.5) return null;
    return lum(p[0], p[1], p[2]) > 0.4 ? DARK : LIGHT;
  };
  let x = 0, y = 0, queued = false, shown = false;
  const frame = () => {
    queued = false;
    dot.style.transform = `translate3d(${x - SIZE / 2}px,${y - SIZE / 2}px,0)`;
    const stack = document.elementsFromPoint(x, y);
    let c: string | null = null, masked = false;
    for (const el of stack) {
      if (el === document.documentElement) break;
      const s = getComputedStyle(el);
      if ((s.maskImage && s.maskImage !== "none") || (s.webkitMaskImage && s.webkitMaskImage !== "none")) { masked = true; break; }
      if (s.visibility === "hidden" || s.opacity === "0") continue;
      const r = el.getBoundingClientRect();
      if (r.width < SIZE || r.height < SIZE) continue;
      c = pick(s.backgroundColor);
      if (c) break;
    }
    if (masked) { dot.style.mixBlendMode = "difference"; dot.style.backgroundColor = "#FFFFFF"; return; }
    dot.style.mixBlendMode = "normal";
    dot.style.backgroundColor = c ?? pick(getComputedStyle(document.body).backgroundColor) ?? DARK;
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; dot.style.opacity = "1"; }
    queue();
  };
  const down = () => { dot.style.width = dot.style.height = `${SIZE * 0.7}px`; };
  const up = () => { dot.style.width = dot.style.height = `${SIZE}px`; };
  const hide = () => { shown = false; dot.style.opacity = "0"; };
  const onScroll = () => { if (shown) queue(); };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerdown", down); document.addEventListener("pointerup", up);
  document.addEventListener("mouseleave", hide); addEventListener("blur", hide);
  addEventListener("scroll", onScroll, { passive: true });
  return () => {
    document.removeEventListener("pointermove", move); document.removeEventListener("pointerdown", down);
    document.removeEventListener("pointerup", up); document.removeEventListener("mouseleave", hide);
    removeEventListener("blur", hide); removeEventListener("scroll", onScroll);
    dot.remove(); style.remove();
  };
}
