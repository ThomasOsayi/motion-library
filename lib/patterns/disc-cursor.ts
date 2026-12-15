/* Pattern: cursor-label-disc (see PATTERNS.md). Needs gsap.
   A solid disc with a short word ("View", "Play") that follows the pointer with gsap.quickTo (power3) and fades
   in (.2s) only while a [data-cursor] target is hovered, taking that target's label. Its top-left corner sits on
   the pointer; near the right edge it flips to the left of the pointer (xPercent -100) and in the bottom 10% of
   the screen it flips above (yPercent -120), each flip eased over .9s power3. Fine pointers only.

   const kill = discCursor({ size: "92px", bg: "#fff", color: "#5c5448", font: "Inter" }); */
import gsap from "gsap";

export type DiscCursorOpts = {
  targets?: string;      // default [data-cursor]
  size?: string;         // CSS length, default 92px
  bg?: string;
  color?: string;
  font?: string;
  fontSize?: string;
  parent?: HTMLElement;  // where to mount (default body)
  zIndex?: number;
};

export function discCursor(o: DiscCursorOpts = {}) {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const sel = o.targets ?? "[data-cursor]";
  const el = document.createElement("div");
  const p = document.createElement("p");
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, {
    position: "fixed", left: "0", top: "0", zIndex: String(o.zIndex ?? 10000), display: "inline-flex",
    justifyContent: "center", alignItems: "center", width: o.size ?? "92px", height: o.size ?? "92px",
    borderRadius: "50%", background: o.bg ?? "#fff", color: o.color ?? "#333", fontFamily: o.font ?? "inherit",
    fontSize: o.fontSize ?? ".9rem", opacity: "0", pointerEvents: "none", transition: "opacity .2s",
  } as CSSStyleDeclaration);
  p.style.margin = "0";
  el.appendChild(p);
  (o.parent ?? document.body).appendChild(el);
  let label = "";
  gsap.set(el, { xPercent: 0, yPercent: 0 });
  const qx = gsap.quickTo(el, "x", { ease: "power3" });
  const qy = gsap.quickTo(el, "y", { ease: "power3" });
  const setLabel = (t: string) => { if (t !== label) { p.textContent = t; label = t; } };
  const move = (e: MouseEvent) => {
    const t = (e.target as Element | null)?.closest?.(sel) as HTMLElement | null;
    if (t) setLabel(t.getAttribute("data-cursor") || "");
    el.style.opacity = t ? "1" : "0";
    const w = el.offsetWidth + 16;
    const xp = e.clientX > innerWidth - w ? -100 : 0;
    const yp = e.clientY > innerHeight * 0.9 ? -120 : 0;
    gsap.to(el, { xPercent: xp, yPercent: yp, duration: 0.9, ease: "power3", overwrite: "auto" });
    qx(e.clientX); qy(e.clientY);
  };
  const out = () => (el.style.opacity = "0");
  addEventListener("mousemove", move, { passive: true });
  document.addEventListener("mouseleave", out);
  return () => { removeEventListener("mousemove", move); document.removeEventListener("mouseleave", out); el.remove(); };
}
