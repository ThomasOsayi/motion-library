/* Pattern: cube-flip (see PATTERNS.md). Plain DOM + CSS transitions, no library.
   Splits a line of display type into letters that each sit on the face of a small 3D cube turned 90deg
   away; play() turns the cubes to face the viewer one after another (1.4s cubic-bezier(.425,.005,0,1),
   40ms stagger) while each face fades in. Self-contained: all 3D styles are set inline.

   const flip = cubeFlip(lineEl, { stagger: 40 });  flip.play(); flip.reset(); flip.kill(); */

export type CubeFlipOptions = {
  duration?: number; // ms for the turn (1400)
  fade?: number; // ms for the face fade (1300)
  ease?: string; // CSS easing ("cubic-bezier(.425,.005,0,1)")
  stagger?: number; // ms between letters (40)
  depth?: string; // translateZ of the face, relative to the font size ("0.43em")
  perspective?: string; // perspective of each letter ("2.1em")
  gap?: string; // extra space after each letter ("0.12em")
  start?: number; // index offset, to chain several lines into one stagger (0)
};

export type CubeFlip = { play: (delayMs?: number) => void; reset: () => void; kill: () => void; count: number };

export function cubeFlip(el: HTMLElement, o: CubeFlipOptions = {}): CubeFlip {
  const original = el.innerHTML;
  const text = el.textContent || "";
  const dur = o.duration ?? 1400, fade = o.fade ?? 1300, ease = o.ease || "cubic-bezier(.425,.005,0,1)";
  const stagger = o.stagger ?? 40, start = o.start ?? 0;
  el.textContent = "";
  el.setAttribute("aria-label", text.trim());
  const cubes: HTMLElement[] = [];
  const faces: HTMLElement[] = [];
  text.split(/(\s+)/).forEach((word) => {
    if (!word) return;
    if (/^\s+$/.test(word)) { el.appendChild(document.createTextNode(" ")); return; }
    const w = document.createElement("span");
    w.style.cssText = "display:inline-block;white-space:nowrap";
    w.setAttribute("aria-hidden", "true");
    for (const ch of word) {
      const p = document.createElement("span");
      p.style.cssText = `display:inline-block;perspective:${o.perspective || "2.1em"};margin-right:${o.gap || "0.12em"}`;
      const c = document.createElement("span");
      c.style.cssText = `display:inline-block;transform-style:preserve-3d;transform:rotateY(90deg);transition:transform ${dur}ms ${ease}`;
      const f = document.createElement("span");
      f.style.cssText = `display:inline-block;backface-visibility:hidden;transform:translateZ(${o.depth || "0.43em"});opacity:0;transition:opacity ${fade}ms ${ease}`;
      f.textContent = ch;
      c.appendChild(f); p.appendChild(c); w.appendChild(p);
      cubes.push(c); faces.push(f);
    }
    el.appendChild(w);
  });
  const timers: number[] = [];
  const clear = () => { timers.forEach(clearTimeout); timers.length = 0; };
  const set = (i: number, on: boolean) => {
    cubes[i].style.transform = on ? "rotateY(0.01deg)" : "rotateY(90deg)";
    faces[i].style.opacity = on ? "1" : "0";
  };
  return {
    count: cubes.length,
    play: (delay = 0) => {
      clear();
      cubes.forEach((_, i) => timers.push(window.setTimeout(() => set(i, true), delay + (start + i) * stagger)));
    },
    reset: () => { clear(); cubes.forEach((_, i) => set(i, false)); },
    kill: () => { clear(); el.innerHTML = original; el.removeAttribute("aria-label"); },
  };
}
