/* Pattern: notice-bar (see PATTERNS.md). No dependencies.
   Dismissible full-width notice above the header ("book online in advance", closures, strikes). The close
   button collapses the bar's height and fades it (.2s cubic-bezier(.4,0,.2,1)) so the page slides up, and
   remembers the dismissal for the session under `remember` (no storage when false). Respects reduced motion.

   const kill = noticeBar(bar, { close: ".x", remember: "museum-notice-2026" }); */

export type NoticeBarOptions = {
  close?: string;              // selector for the close button inside the bar
  remember?: string | false;   // sessionStorage key
  duration?: number;           // ms (200)
  reduced?: boolean;
};

export function noticeBar(bar: HTMLElement, o: NoticeBarOptions = {}) {
  const key = o.remember;
  const dur = o.reduced ? 0 : o.duration ?? 200;
  try {
    if (key && sessionStorage.getItem(key) === "1") { bar.hidden = true; return () => {}; }
  } catch { /* storage blocked */ }
  const btn = bar.querySelector<HTMLElement>(o.close ?? "button");
  const dismiss = () => {
    try { if (key) sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
    const h = bar.offsetHeight;
    bar.style.overflow = "hidden";
    bar.style.height = `${h}px`;
    bar.style.transition = `height ${dur}ms cubic-bezier(.4,0,.2,1), opacity ${dur}ms cubic-bezier(.4,0,.2,1)`;
    requestAnimationFrame(() => { bar.style.height = "0px"; bar.style.opacity = "0"; });
    setTimeout(() => { bar.hidden = true; }, dur + 20);
  };
  btn?.addEventListener("click", dismiss);
  return () => btn?.removeEventListener("click", dismiss);
}
