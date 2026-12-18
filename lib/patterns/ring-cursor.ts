/* Pattern: ring-cursor (see PATTERNS.md). Needs gsap.
   Two-part cursor: a 6px white dot glued to the pointer (quickTo .08s) and a 36px hairline ring that trails it
   (quickTo .45s), both mix-blend-mode difference so they read on light and dark sections. Over links and
   buttons the ring grows to 56px and the dot halves; over [data-cursor-label] targets the ring becomes a 76px
   ink disc (normal blend) showing the target's label ("Drag", "View"), and the dot disappears (.35s / .25s
   power2.out). Hides when the pointer leaves the page. Adds `has-custom-cursor` to <html> to hide the arrow.

   const kill = ringCursor(rootEl);   // rootEl holds .rc-ring > .rc-label and .rc-dot (any class names via opts)

   Fine pointers with no reduced-motion preference only; returns a no-op otherwise. */

import gsap from "gsap";

export type RingCursorOpts = {
  ring?: string; dot?: string; label?: string;
  sizes?: { idle: number; hover: number; label: number };
  disc?: string;
  interactive?: string;
};

export function ringCursor(root: HTMLElement, o: RingCursorOpts = {}) {
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const ring = root.querySelector<HTMLElement>(o.ring ?? ".rc-ring")!;
  const dot = root.querySelector<HTMLElement>(o.dot ?? ".rc-dot")!;
  const label = root.querySelector<HTMLElement>(o.label ?? ".rc-label")!;
  const S = o.sizes ?? { idle: 36, hover: 56, label: 76 };
  const disc = o.disc ?? "rgba(27,28,30,0.92)";
  const sel = o.interactive ?? "a, button, input, textarea, select, [role='button']";
  document.documentElement.classList.add("has-custom-cursor");
  const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" }), dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
  const rx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power2.out" }), ry = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power2.out" });
  let on = false, mode = "";
  const show = (v: boolean) => { if (v === on) return; on = v; gsap.to([dot, ring], { opacity: v ? 1 : 0, duration: 0.25, ease: "power2.out", overwrite: "auto" }); };
  const set = (m: "default" | "interactive" | "labeled", text?: string) => {
    if (text) label.textContent = text;
    if (m === mode) return; mode = m;
    const s = m === "labeled" ? S.label : m === "interactive" ? S.hover : S.idle;
    gsap.set(ring, { mixBlendMode: m === "labeled" ? "normal" : "difference" });
    gsap.to(ring, {
      width: s, height: s, marginLeft: -s / 2, marginTop: -s / 2,
      backgroundColor: m === "labeled" ? disc : "rgba(255,255,255,0)",
      borderColor: m === "labeled" ? "rgba(27,28,30,0)" : "rgba(255,255,255,0.55)",
      duration: 0.35, ease: "power2.out", overwrite: "auto",
    });
    gsap.to(label, { opacity: m === "labeled" ? 1 : 0, duration: 0.25, ease: "power2.out", overwrite: "auto" });
    gsap.to(dot, { scale: m === "labeled" ? 0 : m === "interactive" ? 0.5 : 1, duration: 0.25, ease: "power2.out", overwrite: "auto" });
  };
  const move = (e: PointerEvent) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); show(true); };
  const over = (e: PointerEvent) => {
    const t = e.target as HTMLElement | null; if (!t || !t.closest) return;
    const l = t.closest<HTMLElement>("[data-cursor-label]");
    if (l) set("labeled", l.dataset.cursorLabel); else if (t.closest(sel)) set("interactive"); else set("default");
  };
  const leave = () => show(false);
  addEventListener("pointermove", move, { passive: true });
  addEventListener("pointerover", over, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  set("default");
  return () => {
    document.documentElement.classList.remove("has-custom-cursor");
    removeEventListener("pointermove", move); removeEventListener("pointerover", over);
    document.documentElement.removeEventListener("pointerleave", leave);
    gsap.killTweensOf([dot, ring, label]);
  };
}
