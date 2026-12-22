/* Pattern: companion-cursor (see PATTERNS.md). No dependencies.
   A small character that trails the pointer (lerp .18 per frame, centred on it) and changes pose: an idle loop,
   a "hover" pose while over links and buttons, and a one-shot "leave" pose that hands back to idle when its
   animation ends. The character itself is any markup you pass (an SVG with CSS animations keyed on
   [data-pose="idle" | "hover" | "leave"]), so it can be a mascot, a firefly or a lantern bearer. Only on fine
   pointers; can be switched on and off (for example only in a "dreaming" world).

   const c = companionCursor(svgMarkup, { size: 92, leaveMs: 700 });
   c.enable(true); c.enable(false); c.destroy(); */

export function companionCursor(markup: string, o: { size?: number; ease?: number; leaveMs?: number; className?: string } = {}) {
  const fine = typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const noop = { enable: (_on: boolean) => {}, destroy: () => {} };
  if (!fine) return noop;

  const ease = reduced ? 1 : o.ease ?? 0.18;
  const root = document.createElement("div");
  root.className = o.className ?? "companion-cursor";
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = markup;
  Object.assign(root.style, {
    position: "fixed", left: "0", top: "0", width: `${o.size ?? 92}px`, pointerEvents: "none", zIndex: "9999",
    opacity: "0", transition: "opacity .25s ease", willChange: "transform",
  } as CSSStyleDeclaration);
  root.dataset.pose = "idle";
  document.body.appendChild(root);

  let on = false, mx = 0, my = 0, cx = 0, cy = 0, raf = 0, leaveT = 0, started = false;
  const loop = () => {
    cx += (mx - cx) * ease; cy += (my - cy) * ease;
    root.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
    raf = requestAnimationFrame(loop);
  };
  const pose = (p: string) => { root.dataset.pose = p; };
  const move = (e: PointerEvent) => {
    if (!on || e.pointerType !== "mouse") return;
    mx = e.clientX; my = e.clientY;
    if (!started) { cx = mx; cy = my; started = true; }
    root.style.opacity = "1";
    if (!raf) raf = requestAnimationFrame(loop);
  };
  const over = (e: Event) => {
    if (!on) return;
    if ((e.target as HTMLElement).closest?.("a, button, [data-companion]")) { clearTimeout(leaveT); pose("hover"); }
  };
  const out = (e: MouseEvent) => {
    if (!on) return;
    const from = (e.target as HTMLElement).closest?.("a, button, [data-companion]");
    if (!from) return;
    const to = (e.relatedTarget as HTMLElement | null)?.closest?.("a, button, [data-companion]");
    if (to) return;
    pose("leave");
    clearTimeout(leaveT);
    leaveT = window.setTimeout(() => pose("idle"), o.leaveMs ?? 700);
  };
  const hide = () => { root.style.opacity = "0"; };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("mouseover", over);
  document.addEventListener("mouseout", out);
  document.documentElement.addEventListener("mouseleave", hide);

  return {
    enable(v: boolean) {
      on = v;
      if (!v) { hide(); pose("idle"); started = false; cancelAnimationFrame(raf); raf = 0; }
    },
    destroy() {
      cancelAnimationFrame(raf); clearTimeout(leaveT);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.documentElement.removeEventListener("mouseleave", hide);
      root.remove();
    },
  };
}
