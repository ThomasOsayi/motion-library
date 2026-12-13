/* Pattern: tone-switch (see PATTERNS.md). No dependencies.
   Page-to-page change inside one route where the site's tone flips (paper to ink to grey) and a shared wordmark glides to
   its place on the next page instead of the page simply cutting:
     1. content fades and drops 20px (.45s), 2. the root's data-page changes, so CSS tweens the background and ink colours
     (.9s) and the wordmark's translateX between its per-page positions (1.1s cubic-bezier(.77,0,.18,1)),
     3. the window jumps to the top while hidden, 4. new content rises back in (.6s).
   It only sequences classes; colours and positions live in CSS under [data-page="..."].

   const sw = toneSwitch(root, { content: ".page", onSwap: (id) => setPage(id) });
   sw.go("bio"); */

export function toneSwitch(
  root: HTMLElement,
  o: { onSwap: (id: string) => void; out?: number; settle?: number; scrollTop?: () => void },
) {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = 0;
  const go = (id: string) => {
    if (root.dataset.page === id) return;
    clearTimeout(busy);
    if (rm) { root.dataset.page = id; o.onSwap(id); (o.scrollTop ?? (() => scrollTo(0, 0)))(); return; }
    root.dataset.leaving = "true";
    busy = window.setTimeout(() => {
      root.dataset.page = id;
      o.onSwap(id);
      (o.scrollTop ?? (() => scrollTo(0, 0)))();
      busy = window.setTimeout(() => { delete root.dataset.leaving; }, o.settle ?? 380);
    }, o.out ?? 450);
  };
  return { go, kill: () => clearTimeout(busy) };
}
