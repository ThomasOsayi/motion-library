/* Pattern: crosshair-cursor (see PATTERNS.md). Needs gsap.
   A thin 18px crosshair in white with mix-blend-mode difference that replaces the native pointer, plus a mono
   caption under it that rolls up when the pointer is over a target: each target names its caption with
   data-cursor="Explore" (or any label set in `labels`); captions roll out (105% to 0, .4s power3) and back.
   Fine pointers only; returns a cleanup. Call `set(label | null)` to force a caption (e.g. while a zoom is open).

   const cur = crosshairCursor(document.body, { labels: ["Explore", "Dbl-Click to Expand", "Dbl-Click to Close"] }); */
import gsap from "gsap";

export function crosshairCursor(host: HTMLElement, o: { labels: string[]; size?: number; className?: string }) {
  if (!matchMedia("(pointer: fine)").matches) return { kill: () => {}, set: (_: string | null) => {} };
  const el = document.createElement("div");
  el.className = o.className ?? "xh-cursor";
  el.setAttribute("aria-hidden", "true");
  const sz = o.size ?? 18;
  el.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;mix-blend-mode:difference;opacity:0;";
  el.innerHTML = `<div style="position:relative;width:${sz}px;height:${sz}px;margin:-${sz / 2}px 0 0 -${sz / 2}px">
    <i style="position:absolute;left:calc(50% - .5px);top:0;width:1px;height:100%;background:#fff"></i>
    <i style="position:absolute;top:calc(50% - .5px);left:0;height:1px;width:100%;background:#fff"></i></div>
    <p style="position:absolute;top:${sz / 2 + 4}px;left:0;transform:translateX(-50%);overflow:hidden;display:grid;margin:0">${o.labels
      .map((l) => `<span data-l="${l}" style="grid-area:1/1;white-space:nowrap;color:#fff;display:block;text-align:center">${l}</span>`)
      .join("")}</p>`;
  host.appendChild(el);
  const spans = Array.from(el.querySelectorAll<HTMLElement>("span[data-l]"));
  gsap.set(spans, { yPercent: 105 });
  const xTo = gsap.quickTo(el, "x", { duration: 0.18, ease: "power3" });
  const yTo = gsap.quickTo(el, "y", { duration: 0.18, ease: "power3" });
  let current: string | null = null;
  let forced: string | null = null;
  const show = (label: string | null) => {
    if (label === current) return;
    current = label;
    spans.forEach((s) => gsap.to(s, { yPercent: s.dataset.l === label ? 0 : 105, duration: 0.4, ease: "power3.out", overwrite: true }));
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    el.style.opacity = "1";
    xTo(e.clientX); yTo(e.clientY);
    if (forced !== null) return show(forced);
    const t = (e.target as Element | null)?.closest?.("[data-cursor]") as HTMLElement | null;
    show(t ? t.dataset.cursor || null : null);
  };
  const leave = () => { el.style.opacity = "0"; };
  addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  return {
    set: (l: string | null) => { forced = l; show(l); },
    kill: () => { removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); el.remove(); },
  };
}
