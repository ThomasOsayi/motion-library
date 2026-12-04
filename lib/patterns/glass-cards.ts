/* Pattern: card-glass-service (see PATTERNS.md). No dependencies.
   A row of frosted service cards over a photo: 2px light border, near-clear tint, strong backdrop blur.
   On hover (fine pointers) a card swells 2.5%, fills with a solid colour (an "alt" card takes a second
   colour) and its round arrow button opens into a pill that reads "Read more". On touch screens the
   card crossing the middle of the viewport takes the same active state as you scroll, so the colour
   travels down the stack. Sizes, type and layout stay in the replica's CSS; this module owns states.

   <div class="gc-row">
     <a class="gc-card" href="#"> <div class="gc-name">Checkups</div>
       <div class="gc-foot"><p class="gc-desc">...</p>
         <span class="gc-arrow"><svg class="gc-ico" .../><span class="gc-label">Read more</span></span></div></a>
     <a class="gc-card gc-alt" href="#">...</a>
   </div>
   const kill = glassCards(row, { fill: "#f04ea6", altFill: "#2c3547", blur: 40, touchMax: 960 }); */

export type GlassCardOpts = {
  fill?: string; altFill?: string; border?: string; tint?: string; blur?: number;
  /** viewport width at or under which the scroll-driven active card is used */ touchMax?: number;
  /** label colour inside the open arrow pill */ labelColor?: string; altLabelColor?: string;
};

const CSS = `
.gc-card{position:relative;z-index:1;text-decoration:none;color:#fff;border:2px solid var(--gc-border);background:var(--gc-tint);
  -webkit-backdrop-filter:blur(var(--gc-blur));backdrop-filter:blur(var(--gc-blur));
  transition:transform .2s ease-in-out,background-color .2s ease-in-out,border-color .2s ease-in-out}
.gc-card .gc-arrow{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;border:1.4px solid #fff;border-radius:99px;
  height:var(--gc-a);min-width:var(--gc-a);max-width:var(--gc-a);overflow:hidden;white-space:nowrap;
  transition:max-width .2s ease-in-out,background-color .2s ease-in-out}
.gc-card .gc-ico{width:39%;height:39%;flex:none;transition:opacity .1s}
.gc-card .gc-label{display:block;max-width:0;opacity:0;font-size:inherit;color:var(--gc-label)}
.gc-card.gc-on{transform:scale(1.025);z-index:2;background-color:var(--gc-fill);border-color:transparent}
.gc-card.gc-alt.gc-on{background-color:var(--gc-alt)}
.gc-card.gc-on .gc-arrow{max-width:16em;padding:0 .9em .1em}
.gc-card.gc-on .gc-ico{display:none}
.gc-card.gc-on .gc-label{max-width:none;opacity:1;color:#fff;transition:opacity .2s ease-in-out .15s}
.gc-card.gc-on .gc-arrow:hover{background:#fff}
.gc-card.gc-on .gc-arrow:hover .gc-label{color:var(--gc-fill)}
.gc-card.gc-alt.gc-on .gc-arrow:hover .gc-label{color:var(--gc-alt)}
@media (prefers-reduced-motion: reduce){.gc-card,.gc-card .gc-arrow{transition:none}.gc-card.gc-on{transform:none}}
`;

export function glassCards(row: HTMLElement, o: GlassCardOpts = {}) {
  let style = document.getElementById("gc-style") as HTMLStyleElement | null;
  let owner = false;
  if (!style) { style = document.createElement("style"); style.id = "gc-style"; style.textContent = CSS; document.head.appendChild(style); owner = true; }
  const vars: Record<string, string> = {
    "--gc-fill": o.fill ?? "#f04ea6", "--gc-alt": o.altFill ?? "#2c3547", "--gc-border": o.border ?? "#fff",
    "--gc-tint": o.tint ?? "rgba(255,255,255,0.05)", "--gc-blur": `${o.blur ?? 40}px`, "--gc-label": o.labelColor ?? "#fff",
  };
  Object.entries(vars).forEach(([k, v]) => row.style.setProperty(k, v));
  if (!row.style.getPropertyValue("--gc-a")) row.style.setProperty("--gc-a", "1.6em");
  const cards = [...row.querySelectorAll<HTMLElement>(".gc-card")];
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const touchMode = () => !fine.matches || innerWidth <= (o.touchMax ?? 960);

  const enter = (e: Event) => { if (!touchMode()) (e.currentTarget as HTMLElement).classList.add("gc-on"); };
  const leave = (e: Event) => { if (!touchMode()) (e.currentTarget as HTMLElement).classList.remove("gc-on"); };
  cards.forEach((c) => { c.addEventListener("pointerenter", enter); c.addEventListener("pointerleave", leave); });

  let raf = 0;
  const pick = () => {
    raf = 0;
    if (!touchMode()) return;
    const mid = innerHeight / 2;
    cards.forEach((c) => { const r = c.getBoundingClientRect(); c.classList.toggle("gc-on", r.top < mid && r.bottom > mid); });
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
  const onResize = () => { if (!touchMode()) cards.forEach((c) => c.classList.remove("gc-on")); onScroll(); };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onResize);
  pick();

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", onScroll); removeEventListener("resize", onResize);
    cards.forEach((c) => { c.removeEventListener("pointerenter", enter); c.removeEventListener("pointerleave", leave); c.classList.remove("gc-on"); });
    Object.keys(vars).forEach((k) => row.style.removeProperty(k));
    if (owner) style!.remove();
  };
}
