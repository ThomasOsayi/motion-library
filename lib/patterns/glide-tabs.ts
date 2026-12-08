/* Pattern: glide-tabs (see PATTERNS.md). Needs gsap.
   Big headline tabs on an endless strip ("Our prices." ... "Opening times." ... "Our prices." ...): the active
   heading sits at the left at full opacity, the next one waits far to the right at 10% (45% on hover).
   Clicking any heading glides the whole strip slowly until that heading reaches the left (default 1.8s
   expo.out, a lazy flick feel), cross-fades the matching panel underneath (.5s) and eases the panel box to the
   new height (.25s). The strip repeats the tab set `copies` times and quietly re-bases after each glide, so it
   never runs out. Good for prices / opening times, menus / drinks, services / team on one page.

   <div class="strip"><div class="track">                  // track: display:flex; white-space:nowrap
     <button data-tab="prices"><h2>Our prices.</h2></button><button data-tab="times">...</button>
     ...same set repeated `copies` times...
   </div></div>
   <div class="panels"><div data-panel="prices">...</div><div data-panel="times">...</div></div>
   .track > * { margin-right: 30vw; opacity: .1; transition: opacity .5s } .track > .is-active { opacity: 1 }

   const tabs = glideTabs({ track, cells: [...track.children], panels, onChange: (key) => ... });
   tabs.go(1); tabs.kill(); */

import gsap from "gsap";

export type GlideTabsOpts = {
  track: HTMLElement;
  cells: HTMLElement[];
  /** wrapper of the panels; children carry data-panel="<key>" */
  panels?: HTMLElement;
  /** number of distinct tabs; defaults to the count of unique data-tab keys */
  count?: number;
  duration?: number;
  ease?: string;
  /** px to keep between the left edge of the strip and the active heading */
  inset?: number;
  activeClass?: string;
  onChange?: (key: string, index: number) => void;
  reduced?: boolean;
};

export function glideTabs(o: GlideTabsOpts) {
  const cls = o.activeClass ?? "is-active";
  const keys = o.cells.map((c) => c.dataset.tab || "");
  const n = o.count ?? new Set(keys).size;
  let index = 0;
  let tween: gsap.core.Tween | null = null;
  const xFor = (i: number) => -(o.cells[i].offsetLeft - (o.inset ?? 0));

  const panels = o.panels ? Array.from(o.panels.querySelectorAll<HTMLElement>("[data-panel]")) : [];
  const showPanel = (key: string) => {
    if (!o.panels) return;
    panels.forEach((p) => {
      const on = p.dataset.panel === key;
      p.classList.toggle(cls, on);
      Object.assign(p.style, on
        ? { position: "relative", opacity: "1", visibility: "visible", pointerEvents: "" }
        : { position: "absolute", top: "0", left: "0", width: "100%", opacity: "0", pointerEvents: "none" });
    });
    const active = panels.find((p) => p.dataset.panel === key);
    if (active) o.panels.style.height = `${active.offsetHeight}px`;
  };

  const mark = () => o.cells.forEach((c, i) => {
    const on = i === index;
    c.classList.toggle(cls, on);
    c.setAttribute("aria-selected", String(on));
    c.tabIndex = on ? 0 : -1;
  });

  const go = (i: number) => {
    if (i === index) return;
    index = i;
    mark();
    showPanel(keys[i]);
    o.onChange?.(keys[i], i % n);
    tween?.kill();
    const rebase = () => {
      // jump back to the same tab in the first set (identical picture, so the jump is invisible)
      if (index >= n) { index = index % n; gsap.set(o.track, { x: xFor(index) }); mark(); }
    };
    if (o.reduced) { gsap.set(o.track, { x: xFor(i) }); rebase(); return; }
    tween = gsap.to(o.track, { x: xFor(i), duration: o.duration ?? 1.8, ease: o.ease ?? "expo.out", onComplete: rebase });
  };

  const clicks = o.cells.map((c, i) => {
    // copies to the left of the active heading are off screen; only forward glides are needed
    const fn = () => { if (i > index) go(i); };
    c.addEventListener("click", fn);
    return () => c.removeEventListener("click", fn);
  });
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index + n - 1); }
  };
  o.track.addEventListener("keydown", onKey);
  const onResize = () => { gsap.set(o.track, { x: xFor(index) }); showPanel(keys[index]); };
  addEventListener("resize", onResize);

  mark();
  showPanel(keys[0]);
  gsap.set(o.track, { x: xFor(0) });

  return {
    go,
    get index() { return index % n; },
    refresh: onResize,
    kill() {
      tween?.kill();
      clicks.forEach((k) => k());
      o.track.removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    },
  };
}
