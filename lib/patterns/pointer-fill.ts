/* Pattern: pointer-fill (see PATTERNS.md). No dependencies.
   Pill and round buttons whose hover colour grows as a circle from the exact point where the pointer
   came in, and shrinks back towards the point where it left (a 200% disc behind the label, scaled with a
   long springy CSS transition). Pair it with a slight label shrink (`scale(.9)`) for a squishy press feel.

   <button data-pfill="#f8f8f2">Add to cart</button>
   const kill = pointerFill(root, { selector: "[data-pfill]", duration: 1.2 });

   The disc sits at z-index -1 inside an isolated stacking context, so the label stays on top with no
   extra markup. Keyboard focus fills from the centre. Touch: fills from the tap point. */

export type PointerFillOpts = {
  selector?: string;
  /** fallback fill colour when the element has no data-pfill value */
  color?: string;
  /** final scale of the 200%-wide disc (1.05 covers any pill) */
  scale?: number;
  /** seconds */
  duration?: number;
  ease?: string;
};

export function pointerFill(root: HTMLElement, o: PointerFillOpts = {}) {
  const els = Array.from(root.querySelectorAll<HTMLElement>(o.selector ?? "[data-pfill]"));
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = RM ? 0.01 : o.duration ?? 1.2, ease = o.ease ?? "cubic-bezier(.28,.71,0,.98)", s = o.scale ?? 1.05;
  const offs: (() => void)[] = [];
  els.forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.position === "static") el.style.position = "relative";
    el.style.overflow = "hidden";
    el.style.isolation = "isolate";
    const disc = document.createElement("span");
    disc.setAttribute("aria-hidden", "true");
    Object.assign(disc.style, {
      position: "absolute", left: "50%", top: "50%", width: "200%", aspectRatio: "1", borderRadius: "50%",
      background: el.dataset.pfill || o.color || "#fff", transform: "translate(-50%,-50%) scale(0)",
      transition: `transform ${dur}s ${ease}`, zIndex: "-1", pointerEvents: "none",
    });
    el.appendChild(disc);
    const at = (e: PointerEvent | null) => {
      const r = el.getBoundingClientRect();
      disc.style.left = e ? `${e.clientX - r.left}px` : "50%";
      disc.style.top = e ? `${e.clientY - r.top}px` : "50%";
    };
    const enter = (e: PointerEvent) => { at(e); disc.style.transform = `translate(-50%,-50%) scale(${s})`; el.classList.add("is-filled"); };
    const leave = (e: PointerEvent) => { at(e); disc.style.transform = "translate(-50%,-50%) scale(0)"; el.classList.remove("is-filled"); };
    const focus = () => { if (!el.matches(":focus-visible")) return; at(null); disc.style.transform = `translate(-50%,-50%) scale(${s})`; el.classList.add("is-filled"); };
    const blur = () => { disc.style.transform = "translate(-50%,-50%) scale(0)"; el.classList.remove("is-filled"); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focus);
    el.addEventListener("focusout", blur);
    offs.push(() => {
      el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focus); el.removeEventListener("focusout", blur);
      disc.remove(); el.classList.remove("is-filled");
    });
  });
  return () => offs.forEach((f) => f());
}
