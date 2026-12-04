/* Pattern: chapter-dots (see PATTERNS.md). No dependencies.
   A slim frosted pill fixed to the edge of the screen with one dot per chapter. The current chapter's
   dot stretches into a short track that fills as you read through it; finished chapters stay solid,
   later ones stay faint. Clicking a dot calls back with its index (scroll there yourself).

   const dots = makeChapterDots(pillEl, 3, { long: 24, onPick: (i) => lenis.scrollTo(chapters[i]) });
   dots.set(index, progressInsideChapter); */

export type ChapterDotsOpts = {
  dot?: number;
  long?: number;
  gap?: number;
  color?: string;
  faint?: string;
  labels?: string[];
  onPick?: (i: number) => void;
};

export function makeChapterDots(host: HTMLElement, count: number, o: ChapterDotsOpts = {}) {
  const dot = o.dot ?? 4, long = o.long ?? 24, gap = o.gap ?? 3;
  const color = o.color ?? "currentColor", faint = o.faint ?? "rgba(0,0,0,.18)";
  host.innerHTML = "";
  host.style.display = "flex";
  host.style.flexDirection = "column";
  host.style.alignItems = "center";
  host.style.gap = `${gap}px`;
  const items = Array.from({ length: count }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", o.labels?.[i] ?? `Chapter ${i + 1}`);
    Object.assign(b.style, {
      position: "relative", width: `${dot}px`, height: `${dot}px`, borderRadius: `${dot / 2}px`, padding: "0",
      border: "0", background: faint, overflow: "hidden", cursor: "pointer",
      transition: "height .6s cubic-bezier(.65,0,.35,1), background-color .4s",
    } as CSSStyleDeclaration);
    const fill = document.createElement("span");
    Object.assign(fill.style, { position: "absolute", left: "0", top: "0", width: "100%", height: "0%", background: color, borderRadius: "inherit" } as CSSStyleDeclaration);
    b.appendChild(fill);
    b.addEventListener("click", () => o.onPick?.(i));
    host.appendChild(b);
    return { b, fill };
  });
  let cur = -1;
  return {
    set(index: number, p: number) {
      if (index !== cur) {
        cur = index;
        items.forEach(({ b }, i) => { b.style.height = `${i === index ? long : dot}px`; b.setAttribute("aria-current", i === index ? "step" : "false"); });
      }
      items.forEach(({ fill }, i) => {
        const v = i < index ? 100 : i === index ? Math.max(dot / long, Math.min(1, p)) * 100 : 0;
        fill.style.height = `${v}%`;
      });
    },
  };
}
