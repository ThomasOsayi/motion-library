/* Pattern: gift-box-picker (see PATTERNS.md). React only.
   A product-variant chooser for one section: a grid of pressable "pick" tiles (thumb, name, price) drives
   one active key. Everything keyed to it swaps at once, mostly from CSS:
     - the section gets data-active="<key>"
     - layers tagged data-key fade (packshot .5s, giant background words .6s) via [data-on]
     - copy and buy boxes for other keys are display:none
     - anything else on the page can follow with the same key (a "flavours in this box" list)
   The quantity stepper resets to 1 on every switch and the CTA label carries the live total.
   A `?box=<key>` URL parameter preselects a tile. Clicking the active tile does nothing.

   const p = useBoxPicker({ keys: ["s", "m", "l"], initial: "m", param: "box", max: 99 });
   <section data-active={p.active}> ... <button aria-pressed={p.active === k} onClick={() => p.pick(k)}>
   p.qty, p.step(+1), p.setQty(n), p.flash("Added to cart ✓", 1800) / p.label (null when not flashing)

   placeStageWords(section, stage): on phones the giant words sit over the packshot stage rather than the
   whole section; call on resize (ResizeObserver) and it sets --stage-top / --stage-h on the section. */

import { useCallback, useEffect, useRef, useState } from "react";

export function useBoxPicker(o: { keys: string[]; initial: string; param?: string; max?: number; onPick?: (k: string) => void }) {
  const [active, setActive] = useState(o.initial);
  const [qty, setQtyState] = useState(1);
  const [label, setLabel] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const max = o.max ?? 99;
  const keys = o.keys.join("|");

  const pick = useCallback(
    (k: string) => {
      setActive((cur) => {
        if (cur === k || !keys.split("|").includes(k)) return cur;
        setQtyState(1);
        o.onPick?.(k);
        return k;
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [keys]
  );

  useEffect(() => {
    if (!o.param) return;
    const k = new URLSearchParams(location.search).get(o.param);
    if (k) pick(k.toLowerCase());
  }, [o.param, pick]);

  const setQty = useCallback((n: number) => setQtyState(Math.max(1, Math.min(max, Math.round(n) || 1))), [max]);
  const step = useCallback((d: number) => setQtyState((q) => Math.max(1, Math.min(max, q + d))), [max]);
  const flash = useCallback((text: string, ms = 1800) => {
    window.clearTimeout(timer.current);
    setLabel(text);
    timer.current = window.setTimeout(() => setLabel(null), ms);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { active, pick, qty, setQty, step, label, flash };
}

export function placeStageWords(section: HTMLElement, stage: HTMLElement, desktop = "(min-width: 901px)") {
  const mq = matchMedia(desktop);
  const place = () => {
    if (mq.matches) {
      section.style.removeProperty("--stage-top");
      section.style.removeProperty("--stage-h");
      return;
    }
    const top = stage.getBoundingClientRect().top - section.getBoundingClientRect().top;
    section.style.setProperty("--stage-top", Math.round(top) + "px");
    section.style.setProperty("--stage-h", Math.round(stage.offsetHeight) + "px");
  };
  place();
  const ro = new ResizeObserver(place);
  ro.observe(section);
  return () => ro.disconnect();
}
