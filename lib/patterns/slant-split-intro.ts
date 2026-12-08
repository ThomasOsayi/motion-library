/* Pattern: slant-split-intro (see PATTERNS.md). No dependencies.
   Brand entrance for a wordmark made of two words around a mark. The page is covered by two paper panels
   cut along a slanted line (static clip-path polygons, never tweened). The two words slide out from the
   mark (4% and .8s), the mark fills from the bottom, a hairline grows through it across the whole screen
   (.45s), and the panels part perpendicular to that line, one up-left and one down-right (1.05s
   cubic-bezier(.75,0,.2,1)), uncovering the page. Wheel, touch and paging keys are blocked until it ends;
   a click or key press skips the hold. Plays once per session (sessionStorage), `?intro` forces it,
   reduced motion skips it.

   const kill = slantSplitIntro({ mount: rootEl, left: "<b>NORTH</b>", right: "<span>HALE</span>",
     mark: "<i class='mark'></i>", bg: "#e5e1de", ink: "#221f20", onOpen: () => root.classList.add("is-ready") });

   Timeline (ms): words out at 0, hold until `hold` (1300), line at +250, open at +550, done at +1650. */

export type SlantSplitOpts = {
  mount: HTMLElement;
  /** HTML for the word left of the mark (gets right-aligned to the centre) */
  left: string;
  right: string;
  /** HTML for the mark sitting on the line; it fills from the bottom */
  mark?: string;
  bg: string;
  ink: string;
  /** line angle from vertical, degrees */
  angle?: number;
  hold?: number;
  /** gap between each word and the centre line (px number or any CSS length) */
  gap?: number | string;
  /** font settings for the words */
  font?: string;
  storageKey?: string;
  zIndex?: number;
  onOpen?: () => void;
  onDone?: () => void;
};

export function slantSplitIntro(o: SlantSplitOpts) {
  const q = location.search;
  const key = o.storageKey ?? "slant-split-intro";
  let seen = false;
  try { seen = sessionStorage.getItem(key) === "1"; } catch {}
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || (seen && !/[?&]intro\b/.test(q))) { o.onOpen?.(); o.onDone?.(); return () => {}; }
  try { sessionStorage.setItem(key, "1"); } catch {}

  const angle = o.angle ?? 18.2;
  const pente = `${(50 * Math.tan((angle * Math.PI) / 180)).toFixed(2)}vh`; // half the horizontal run of the line
  const gap = typeof o.gap === "string" ? o.gap : `${o.gap ?? 14}px`;
  const ease = "cubic-bezier(.75,0,.2,1)";
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  Object.assign(el.style, { position: "fixed", inset: "0", zIndex: String(o.zIndex ?? 300), cursor: "pointer" });

  const panel = (side: "l" | "r") => {
    const p = document.createElement("div");
    const poly = side === "l"
      ? `polygon(0 0, calc(50% + ${pente}) 0, calc(50% - ${pente}) 100%, 0 100%)`
      : `polygon(calc(50% + ${pente}) 0, 100% 0, 100% 100%, calc(50% - ${pente}) 100%)`;
    Object.assign(p.style, { position: "absolute", inset: "0", background: o.bg, clipPath: poly, transition: `transform 1.05s ${ease}` });
    const w = document.createElement("div");
    Object.assign(w.style, {
      position: "absolute", top: "50%", whiteSpace: "nowrap", color: o.ink, font: o.font ?? "",
      opacity: "0", transition: "transform .8s cubic-bezier(.2,.7,.2,1), opacity .55s ease", lineHeight: "1",
    });
    if (side === "l") Object.assign(w.style, { right: `calc(50% + ${gap})`, transform: "translate(4%,-50%)" });
    else Object.assign(w.style, { left: `calc(50% + ${gap})`, transform: "translate(-4%,-50%)" });
    w.innerHTML = side === "l" ? o.left : o.right;
    p.appendChild(w);
    el.appendChild(p);
    return { p, w };
  };
  const L = panel("l");
  const R = panel("r");

  let markFill: HTMLElement | null = null, markWrap: HTMLElement | null = null;
  if (o.mark) {
    markWrap = document.createElement("div");
    Object.assign(markWrap.style, { position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", color: o.ink, transition: "opacity .4s ease", lineHeight: "0" });
    const ghost = document.createElement("div");
    ghost.innerHTML = o.mark;
    ghost.style.opacity = ".14";
    markFill = document.createElement("div");
    markFill.innerHTML = o.mark;
    Object.assign(markFill.style, { position: "absolute", inset: "0", clipPath: "inset(92% 0 0 0)", transition: "clip-path .6s ease-out" });
    markWrap.append(ghost, markFill);
    el.appendChild(markWrap);
  }
  const line = document.createElement("span");
  Object.assign(line.style, {
    position: "absolute", left: "50%", top: "50%", width: "1px", height: "130vh", background: o.ink,
    transform: `translate(-50%,-50%) rotate(${angle}deg) scaleY(0)`,
    transition: "transform .45s cubic-bezier(.6,0,.2,1), opacity .6s ease .35s",
  });
  el.appendChild(line);
  o.mount.appendChild(el);

  const block = (e: Event) => e.preventDefault();
  const blockKey = (e: KeyboardEvent) => { if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(e.key)) e.preventDefault(); };
  addEventListener("wheel", block, { passive: false });
  addEventListener("touchmove", block, { passive: false });
  document.addEventListener("keydown", blockKey);

  const timers: number[] = [];
  let finished = false, started = false, opened = false;
  const open = () => { if (opened) return; opened = true; o.onOpen?.(); };
  const finish = () => {
    if (finished) return;
    finished = true;
    open();
    removeEventListener("wheel", block);
    removeEventListener("touchmove", block);
    document.removeEventListener("keydown", blockKey);
    el.remove();
    o.onDone?.();
  };
  const panicT = window.setTimeout(finish, 4500);
  const sequence = () => {
    if (started || finished) return;
    started = true;
    if (markFill) markFill.style.clipPath = "inset(0 0 0 0)";
    timers.push(window.setTimeout(() => {
      line.style.transform = `translate(-50%,-50%) rotate(${angle}deg) scaleY(1)`;
      if (markWrap) markWrap.style.opacity = "0";
    }, 250));
    timers.push(window.setTimeout(() => {
      el.style.pointerEvents = "none";
      line.style.opacity = "0";
      const dx = 60, dy = (60 * Math.tan((angle * Math.PI) / 180)).toFixed(2);
      L.p.style.transform = `translate(-${dx}vw,-${dy}vw)`;
      R.p.style.transform = `translate(${dx}vw,${dy}vw)`;
      open();
    }, 550));
    timers.push(window.setTimeout(() => { clearTimeout(panicT); finish(); }, 1650));
  };
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (markFill) markFill.style.clipPath = "inset(50% 0 0 0)";
    [L.w, R.w].forEach((w) => { w.style.opacity = "1"; w.style.transform = "translate(0,-50%)"; });
  }));
  const skip = () => sequence();
  el.addEventListener("click", skip);
  document.addEventListener("keydown", skip, { once: true });
  timers.push(window.setTimeout(sequence, o.hold ?? 1300));

  return () => {
    timers.forEach(clearTimeout);
    clearTimeout(panicT);
    document.removeEventListener("keydown", skip);
    finished = true;
    removeEventListener("wheel", block);
    removeEventListener("touchmove", block);
    document.removeEventListener("keydown", blockKey);
    el.remove();
  };
}
