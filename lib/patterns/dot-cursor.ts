/* Pattern: dot-cursor (see PATTERNS.md). No dependencies.
   Quiet luxury cursor: a 7px dot that eases after the pointer and carries a small uppercase label to
   its right. Over `[data-cursor="ring"]` it opens into a 42px hairline ring, over
   `[data-cursor="rotate"]` the ring shows left / right arrows (drag to turn), pressing shrinks the ring.
   `data-cursor-label="Drag"` on any element (or setLabel) changes the label; `setTheme("dark")` flips
   the colour for light backgrounds. Fine pointers only: on touch it builds nothing.

   const cur = makeDotCursor(rootEl, { color: "#fff", dark: "#0d0d0d" });
   cur.setLabel("Scroll"); cur.setTheme("dark"); cur.kill(); */

export type DotCursorOpts = { color?: string; dark?: string; ease?: number; font?: string; zIndex?: number };

export function makeDotCursor(root: HTMLElement, o: DotCursorOpts = {}) {
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const noop = { setLabel: (_: string) => {}, setTheme: (_: "light" | "dark") => {}, kill: () => {}, el: null as HTMLElement | null };
  if (!fine) return noop;
  const light = o.color ?? "#fff", dark = o.dark ?? "#0d0d0d", k = o.ease ?? 0.22;

  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.className = "dc";
  el.innerHTML = `<i class="dc-round"></i><i class="dc-l"></i><i class="dc-r"></i><span class="dc-t"></span>`;
  const st = document.createElement("style");
  st.textContent = `
  .dc{--c:${light};position:fixed;left:-21px;top:-21px;width:42px;height:42px;pointer-events:none;z-index:${o.zIndex ?? 60};color:var(--c);opacity:0;transition:opacity .5s linear}
  .dc.on{opacity:1}.dc[data-theme=dark]{--c:${dark}}
  .dc-round{position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 5px currentColor;transform:scale(.16);transition:transform .8s ease-in-out,opacity .8s ease-in-out,box-shadow .8s ease-in-out}
  .dc.ring .dc-round,.dc.rotate .dc-round{transform:scale(1);box-shadow:0 0 0 1px currentColor;opacity:.3}
  .dc.rotate .dc-round{opacity:.15}
  .dc.down .dc-round{transform:scale(.6);opacity:1}
  .dc.rotate.down .dc-round{transform:scale(.75)}
  .dc-l,.dc-r{position:absolute;top:0;bottom:0;margin:auto 0;width:0;height:0;border:5px solid transparent;opacity:0;transition:opacity .5s ease-in-out,transform .5s ease-in-out}
  .dc-l{border-right-color:currentColor;left:-26px;transform:translate3d(10px,0,0)}
  .dc-r{border-left-color:currentColor;right:-26px;transform:translate3d(-10px,0,0)}
  .dc.rotate .dc-l,.dc.rotate .dc-r{opacity:1;transform:none}
  .dc.rotate.down .dc-l{transform:translate3d(-8px,0,0)}.dc.rotate.down .dc-r{transform:translate3d(8px,0,0)}
  .dc-t{position:absolute;left:34px;top:50%;transform:translateY(-50%);font:600 8px/1 ${o.font ?? "inherit"};letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;opacity:0;transition:opacity .5s linear,left .5s ease-in-out}
  .dc-t.on{opacity:1}.dc.ring .dc-t{left:56px}.dc.rotate .dc-t{left:66px}`;
  root.appendChild(st); root.appendChild(el);
  const text = el.querySelector<HTMLElement>(".dc-t")!;

  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0, base = "", hoverLabel = "";
  const paint = () => { text.textContent = hoverLabel || base; text.classList.toggle("on", !!(hoverLabel || base)); };
  const loop = () => { x += (tx - x) * k; y += (ty - y) * k; el.style.transform = `translate3d(${x}px,${y}px,0)`; raf = requestAnimationFrame(loop); };
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX; ty = e.clientY; el.classList.add("on");
    const t = (e.target as HTMLElement)?.closest?.<HTMLElement>("[data-cursor],[data-cursor-label],a,button");
    const mode = t?.dataset.cursor ?? (t ? "ring" : "");
    el.classList.toggle("ring", mode === "ring");
    el.classList.toggle("rotate", mode === "rotate");
    const lab = t?.dataset.cursorLabel ?? "";
    if (lab !== hoverLabel) { hoverLabel = lab; paint(); }
  };
  const down = () => el.classList.add("down");
  const up = () => el.classList.remove("down");
  const leave = () => el.classList.remove("on");
  addEventListener("pointermove", move);
  addEventListener("pointerdown", down);
  addEventListener("pointerup", up);
  document.documentElement.addEventListener("mouseleave", leave);
  raf = requestAnimationFrame(loop);

  return {
    el,
    setLabel: (s: string) => { base = s; paint(); },
    setTheme: (t: "light" | "dark") => { el.dataset.theme = t; },
    kill: () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move); removeEventListener("pointerdown", down); removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("mouseleave", leave);
      el.remove(); st.remove();
    },
  };
}
