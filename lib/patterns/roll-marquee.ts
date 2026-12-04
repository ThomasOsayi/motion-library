/* Pattern: roll-marquee (see PATTERNS.md). Needs gsap.
   An endless marquee band of huge type. The item is cloned until the track covers the band twice and
   moves at a constant speed; every few seconds a random run of letters "rolls": each letter slides up
   out of its slot while an identical copy rises from below, staggered, so the word glitches in place.

   const m = rollMarquee(trackEl, { speed: 60, direction: -1, every: [1.4, 3.2], run: [3, 6] });
   m.pause(); m.play(); m.kill();
   trackEl should contain one child (the item) holding plain text. The band (its parent) clips it. */

import gsap from "gsap";

export type RollMarqueeOpts = {
  speed?: number; // px per second
  direction?: 1 | -1; // -1 = right to left
  every?: [number, number]; // seconds between rolls (min, max)
  run?: [number, number]; // letters per roll (min, max)
  duration?: number; // roll duration per letter
  stagger?: number;
  ease?: string;
};

function splitRoll(el: HTMLElement) {
  const text = el.dataset.rmText ?? el.textContent ?? "";
  el.dataset.rmText = text;
  el.textContent = "";
  el.style.whiteSpace = "nowrap";
  for (const ch of text) {
    const box = document.createElement("span");
    box.className = "rm-c";
    box.style.cssText = "display:inline-block;position:relative;overflow:hidden;vertical-align:top;line-height:inherit;";
    const a = document.createElement("span");
    a.style.cssText = "display:block;";
    a.textContent = ch === " " ? " " : ch;
    const b = a.cloneNode(true) as HTMLSpanElement;
    b.setAttribute("aria-hidden", "true");
    b.style.cssText = "display:block;position:absolute;left:0;top:100%;";
    box.append(a, b);
    el.append(box);
  }
}

export function rollMarquee(track: HTMLElement, o: RollMarqueeOpts = {}) {
  const speed = o.speed ?? 60, dir = o.direction ?? -1;
  const every = o.every ?? [1.4, 3.2], run = o.run ?? [3, 6];
  const first = track.firstElementChild as HTMLElement;
  [...track.children].slice(1).forEach((c) => c.remove());
  splitRoll(first);
  track.style.display = "flex";
  track.style.width = "max-content";
  track.style.willChange = "transform";
  const band = track.parentElement!;
  const fill = () => {
    const need = Math.max(band.clientWidth, innerWidth) * 2 + first.offsetWidth;
    while (track.scrollWidth < need && track.children.length < 12) {
      const c = first.cloneNode(true) as HTMLElement;
      c.setAttribute("aria-hidden", "true");
      track.append(c);
    }
  };
  fill();
  let w = first.offsetWidth, x = dir < 0 ? 0 : -w, playing = true;
  const tick = (_t: number, dt: number) => {
    if (!playing) return;
    x += (dir * speed * dt) / 1000;
    if (x <= -w) x += w;
    if (x > 0) x -= w;
    track.style.transform = `translate3d(${x}px,0,0)`;
  };
  gsap.ticker.add(tick);

  let timer: gsap.core.Tween | null = null;
  const roll = () => {
    const items = [...track.children] as HTMLElement[];
    const n = gsap.utils.random(run[0], run[1], 1);
    // roll the same letters in every clone so the seam never shows
    const count = first.querySelectorAll(".rm-c").length;
    const start = gsap.utils.random(0, Math.max(0, count - n), 1);
    const sets = items.map((it) => [...it.querySelectorAll<HTMLElement>(".rm-c")].slice(start, start + n).map((c) => [...c.children] as HTMLElement[]));
    sets.forEach((letters) => letters.forEach((pair, i) => {
      gsap.fromTo(pair, { yPercent: 0 }, {
        yPercent: -100, duration: o.duration ?? 0.55, ease: o.ease ?? "power3.inOut", delay: i * (o.stagger ?? 0.05),
        onComplete: () => { gsap.set(pair, { yPercent: 0 }); },
      });
    }));
    timer = gsap.delayedCall(gsap.utils.random(every[0], every[1]), roll);
  };
  timer = gsap.delayedCall(gsap.utils.random(every[0], every[1]), roll);

  const ro = new ResizeObserver(() => { fill(); w = first.offsetWidth; });
  ro.observe(band);

  return {
    pause() { playing = false; timer?.pause(); },
    play() { playing = true; timer?.resume(); },
    roll,
    kill() {
      gsap.ticker.remove(tick); timer?.kill(); ro.disconnect();
      [...track.children].slice(1).forEach((c) => c.remove());
      first.textContent = first.dataset.rmText ?? "";
      track.style.transform = "";
    },
  };
}
