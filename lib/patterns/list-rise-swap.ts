/* Pattern: list-rise-swap (see PATTERNS.md). Needs gsap.
   A text list beside one picture frame: the active item gets a dot that pops in (.3s, after .3s) while its
   text slides right .9em, and its picture rises into the frame from below, tilted and oversized
   (yPercent 115, rotate 5, scale 1.1 to 0 / 0 / 1, .667s cubic-bezier(.33,0,0,1)) over the previous one.
   Hover mode queues the latest request while a rise is running. Scroll mode (phones, or a pinned
   section) also plays it backwards: the leaving picture drops out the same way and uncovers the one below.

   const swap = riseSwap(images, { from: 115 });
   swap.hover(i)   // forward only, queued
   swap.scroll(i)  // forward or backward
   CSS: frame overflow hidden, images absolute inset 0. */

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

export function riseSwap(images: HTMLElement[], o: { from?: number; duration?: number; onIndex?: (i: number) => void } = {}) {
  const ease = CustomEase.create("lrs-ease", "0.33,0,0,1"), from = o.from ?? 115, dur = o.duration ?? 0.667;
  let active = 0, z = 1, busy = false, pending: number | null = null, tw: gsap.core.Tween | null = null;
  images.forEach((im, i) => gsap.set(im, i === 0 ? { x: 0, y: 0, yPercent: 0, rotation: 0, scale: 1, opacity: 1, zIndex: 1 } : { x: 0, y: 0, yPercent: from, rotation: 5, scale: 1.1, opacity: 1, zIndex: 0 }));

  const hover = (i: number) => {
    if (busy) { pending = i === active ? null : i; return; }
    if (i === active) return;
    active = i; z += 1; busy = true; pending = null; o.onIndex?.(i);
    tw?.kill();
    gsap.set(images[i], { yPercent: from, rotation: 5, scale: 1.1, opacity: 1, zIndex: z });
    tw = gsap.to(images[i], {
      yPercent: 0, rotation: 0, scale: 1, duration: dur, ease,
      onComplete: () => { busy = false; if (pending !== null && pending !== active) { const p = pending; pending = null; hover(p); } },
    });
  };

  const scroll = (i: number) => {
    if (i === active) return;
    const prev = active, fwd = i > prev;
    active = i; o.onIndex?.(i);
    if (fwd) {
      gsap.set(images[i], { yPercent: from, rotation: 5, scale: 1.1, opacity: 1, zIndex: i + 1 });
      gsap.to(images[i], { yPercent: 0, rotation: 0, scale: 1, duration: dur, ease });
    } else {
      gsap.set(images[i], { yPercent: 0, rotation: 0, scale: 1, opacity: 1, zIndex: i + 1 });
      gsap.set(images[prev], { zIndex: prev + 2 });
      gsap.to(images[prev], { yPercent: from, rotation: 5, scale: 1.1, duration: dur, ease });
    }
  };

  return { hover, scroll, get index() { return active; }, kill() { tw?.kill(); gsap.killTweensOf(images); } };
}

/* stat-char-roll: a big number whose characters fall out upward (.35s power2.in, .03s stagger) and the
   next value's characters roll up from below (.45s power2.out, .035s stagger). A request made while it
   runs speeds the current roll up 3x and plays the newest value next. */
export function charRoll(el: HTMLElement) {
  let busy: gsap.core.Tween | null = null, pending: string | null = null;
  const chars = () => [...el.querySelectorAll<HTMLElement>(".cr-ch")];
  const write = (v: string) => { el.innerHTML = [...v].map((c) => `<span class="cr-ch" style="display:inline-block">${c}</span>`).join(""); };
  write(el.textContent?.trim() ?? "");
  const run = (v: string) => {
    busy = gsap.to(chars(), {
      yPercent: -100, duration: 0.35, stagger: 0.03, ease: "power2.in",
      onComplete: () => {
        write(v); gsap.set(chars(), { yPercent: 100 });
        busy = gsap.to(chars(), {
          yPercent: 0, duration: 0.45, stagger: 0.035, ease: "power2.out",
          onComplete: () => { busy = null; if (pending !== null) { const p = pending; pending = null; run(p); } },
        });
      },
    });
  };
  return {
    set(v: string) { if (busy) { pending = v; busy.timeScale(3); return; } run(v); },
    kill() { busy?.kill(); },
  };
}
