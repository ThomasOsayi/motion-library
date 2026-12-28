/* Pattern: flashlight (see PATTERNS.md). No dependencies.
   One fixed, full-viewport layer whose ::before is a 1000px soft radial light (about 10% alpha, no blend mode)
   that sits under the cursor in viewport coordinates, so it stays put over pinned or horizontal scenes. Moves on
   rAF via --mouse-x / --mouse-y, fades out when the pointer leaves the window or the tab blurs. Touch, coarse
   pointers and reduced motion never track or paint it.

   <div class="flashlight"></div>
   .flashlight { position:fixed; inset:0; pointer-events:none; transition:opacity .3s }  .flashlight.is-hidden { opacity:0 }
   .flashlight::before { content:""; position:absolute; width:1000px; height:1000px;
     background:radial-gradient(circle closest-side, rgba(194,210,170,.1), transparent 70%);
     transform:translate3d(calc(var(--mouse-x,75vw) - 50%), calc(var(--mouse-y,45vh) - 50%), 0) }
   const kill = flashlight(el); */

export function flashlight(el: HTMLElement) {
  const ok = () => !matchMedia("(prefers-reduced-motion: reduce)").matches && !matchMedia("(hover: none), (pointer: coarse)").matches;
  let f = 0, x = 0, y = 0;
  const move = (e: PointerEvent) => {
    if (!ok() || e.pointerType === "touch" || !e.isPrimary) return;
    x = e.clientX; y = e.clientY;
    if (f) return;
    f = requestAnimationFrame(() => {
      f = 0;
      el.style.setProperty("--mouse-x", `${Math.max(0, Math.min(innerWidth, x))}px`);
      el.style.setProperty("--mouse-y", `${Math.max(0, Math.min(innerHeight, y))}px`);
      el.classList.add("is-tracking"); el.classList.remove("is-hidden");
    });
  };
  const hide = () => { cancelAnimationFrame(f); f = 0; if (el.classList.contains("is-tracking")) el.classList.add("is-hidden"); };
  const vis = () => { if (document.hidden) hide(); };
  document.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);
  addEventListener("blur", hide);
  document.addEventListener("visibilitychange", vis);
  return () => {
    cancelAnimationFrame(f);
    document.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", hide);
    removeEventListener("blur", hide);
    document.removeEventListener("visibilitychange", vis);
  };
}
