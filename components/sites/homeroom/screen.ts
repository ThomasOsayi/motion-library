import gsap from "gsap";

/* Behaviour for the app screens: hotspots with product callouts, the before/after splitter,
   view tabs, and the catalog phone. Scoped to one root element; all listeners are removed on destroy. */

const $$ = <T extends Element = HTMLElement>(r: ParentNode, s: string) => [...r.querySelectorAll<T>(s)];
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

type HS = HTMLElement & { _peek?: boolean; _closing?: number };
type Card = HTMLElement & { _arrive?: number; _touched?: boolean; _switch?: number; _ba?: BA };

const hots = (c: Element) => $$<HS>(c, ":scope > [data-hotspot]");
const cardOf = (e: Element) => e.closest("[data-screen]") as Card;
const openOf = (c: Element) => c.querySelector<HS>(":scope > [data-hotspot].is--open");

/** place every callout above or below its dot, keep it inside the card, mark which dots it covers */
export function layout(card: Card) {
  const W = card.clientWidth, H = card.clientHeight;
  if (!W) return;
  const u = W / 377, pad = 16 * u;
  const list = hots(card);
  const pts = list.map((h) => ({ x: +h.style.getPropertyValue("--cx") * W, y: +h.style.getPropertyValue("--cy") * H, r: h.offsetHeight / 2 }));
  list.forEach((h, i) => {
    const pop = h.querySelector<HTMLElement>(".hr-callout")!;
    const cw = pop.offsetWidth, ch = pop.offsetHeight;
    const { x, y } = pts[i];
    const gap = 14 * u, maxLine = 41 * u;
    const left = Math.min(Math.max(pad, x - cw / 2), W - pad - cw);
    const aboveLine = Math.min(maxLine, y - gap - ch - pad - 30 * u);
    const belowRoom = H - (y + gap + 8 * u + ch) - pad - 40 * u;
    let place = "above", line = aboveLine;
    if (aboveLine < 8 * u) { place = belowRoom > 0 ? "below" : "above"; line = place === "below" ? Math.min(maxLine, belowRoom + 8 * u) : Math.max(8 * u, aboveLine); }
    const top = place === "above" ? y - gap - line - ch : y + gap + line;
    const covers = pts.map((p, j) => (j !== i && p.x > left - p.r && p.x < left + cw + p.r && p.y > top - p.r && p.y < top + ch + p.r ? j + 1 : 0)).filter(Boolean);
    h.dataset.place = place;
    h.dataset.covers = covers.join(" ");
    h.style.setProperty("--shift", `${left - (x - cw / 2)}px`);
    h.style.setProperty("--line", `${line}px`);
    const rel = x - left;
    if (rel < 12 * u) h.dataset.join = "left"; else if (rel > cw - 12 * u) h.dataset.join = "right"; else delete h.dataset.join;
  });
  const o = openOf(card); if (o) mark(card, o);
}

function mark(card: Element, open: HS) {
  const cov = (open.dataset.covers || "").split(" ");
  hots(card).forEach((h, i) => {
    if (h === open) return;
    const c = cov.includes(String(i + 1));
    h.classList.toggle("is--covered", c);
    h.classList.toggle("is--recede", !c);
  });
}
export function close(card: Card, instant = false) {
  const h = card && openOf(card);
  if (h) {
    h.classList.remove("is--open"); h._peek = false;
    h.querySelector("[data-hotspot-dot]")?.setAttribute("aria-pressed", "false");
    clearTimeout(h._closing);
    if (!instant) { h.classList.add("is--closing"); h._closing = window.setTimeout(() => h.classList.remove("is--closing"), 220); }
  }
  card && hots(card).forEach((x) => x.classList.remove("is--covered", "is--recede", ...(instant ? ["is--closing"] : [])));
}
function ping(h: HS) { h.classList.remove("is--ping"); void h.offsetWidth; h.classList.add("is--ping"); }
export function open(h: HS, { auto = false, peek = false } = {}) {
  const card = cardOf(h);
  if (openOf(card)) { close(card); card.setAttribute("data-switch", ""); clearTimeout(card._switch); card._switch = window.setTimeout(() => card.removeAttribute("data-switch"), 400); }
  clearTimeout(h._closing); h.classList.remove("is--closing"); h.classList.add("is--open"); h._peek = peek;
  h.querySelector("[data-hotspot-dot]")?.setAttribute("aria-pressed", "true");
  mark(card, h);
  if (!auto) { ping(h); card.closest(".hr")?.setAttribute("data-explored", ""); }
}
/** the screen becomes live: after a beat, ping the default hotspot and open it */
export function arrive(card: Card, index?: number) {
  clearTimeout(card._arrive); card.inert = false; card._touched = false;
  const list = hots(card);
  const h = index === undefined ? card.querySelector<HS>(":scope > [data-hotspot][data-default]") : list[index];
  if (!h || h.hasAttribute("data-under")) return;
  const ok = () => !card._touched && !card.inert;
  const r = reduce();
  card._arrive = window.setTimeout(() => {
    if (!ok()) return; if (!r) ping(h);
    card._arrive = window.setTimeout(() => ok() && open(h, { auto: true }), r ? 0 : 120);
  }, r ? 0 : 60 * (list.filter((x) => !x.hasAttribute("data-under")).length - 1) + 200);
}
export function leave(card: Card, instant = false) { clearTimeout(card._arrive); close(card, instant); card.inert = true; }

/* ---------- before / after splitter ---------- */
export type BA = ReturnType<typeof makeBA>;
const ROT = [-14, 9, -6, 12, -9, 6], STAG = [0, 0.09, 0.03, 0.15, 0.07, 0.2];
function makeBA(scope: HTMLElement) {
  const tab = scope.querySelector<HTMLElement>('.hr-tab[data-tab="BEFORE & AFTER"]');
  const s = { v: 39 }; let target = 39, played = false;
  let intro: gsap.core.Timeline | null = null, labels: gsap.core.Timeline | null = null;
  const paint = () => {
    $$(scope, "[data-splitter]").forEach((e) => e.style.setProperty("--pos", String(s.v)));
    $$<HS>(scope, "[data-splitter] > [data-hotspot]").forEach((h) => {
      const under = 100 * +h.style.getPropertyValue("--cx") < s.v;
      if (under !== h.hasAttribute("data-under")) { h.toggleAttribute("data-under", under); if (under && h.classList.contains("is--open")) close(cardOf(h)); }
    });
  };
  const aria = () => { const t = Math.round(s.v); $$(scope, "[data-splitter-handle]").forEach((e) => { e.setAttribute("aria-valuenow", String(t)); e.setAttribute("aria-valuetext", `Before ${t}%, after ${100 - t}%`); }); };
  function to(v: number, dur = 0, min = 6) {
    target = Math.max(min, Math.min(100 - min, v));
    if (!dur || reduce()) { gsap.killTweensOf(s); s.v = target; paint(); if (dur) aria(); return; }
    gsap.to(s, { v: target, duration: dur, ease: "power4.out", overwrite: true, onUpdate: paint, onComplete: aria });
  }
  function look(state?: string) {
    if (state) scope.dataset.ba = state; else delete scope.dataset.ba;
    if (tab) { if (state === "loading") tab.dataset.state = "loading"; else tab.removeAttribute("data-state"); }
  }
  function settle(keep = false) { labels?.progress(1); if (!intro) return; const v = s.v; intro.progress(1); if (keep) to(v); }
  function letters(card: HTMLElement, delay = 0) {
    const [b, a] = [card.querySelector<HTMLElement>(".hr-ba-label:not(.is--after)")!, card.querySelector<HTMLElement>(".hr-ba-label.is--after")!];
    const r = parseFloat(getComputedStyle(b).fontSize), blur = (k: number) => `blur(${k * r}px)`;
    return gsap.timeline({ delay })
      .fromTo(b.children, { opacity: 0, y: (i: number) => (-0.45 - (i % 3) * 0.15) * r, rotation: (i: number) => ROT[i % 6], filter: blur(0.1) },
        { opacity: 1, y: 0, rotation: 0, filter: blur(0), duration: 0.8, ease: "back.out(2.2)", stagger: (i: number) => STAG[i % 6], clearProps: "transform,opacity,filter" }, 0)
      .call(() => { a.style.clipPath = `inset(${-r}px ${-r}px 0px ${-r}px)`; }, [], 0)
      .fromTo(a.children, { opacity: 0, y: 1.25 * r, scale: 0.92, filter: blur(0.2) },
        { opacity: 1, y: 0, scale: 1, filter: blur(0), duration: 0.9, ease: "expo.out", stagger: 0.05, clearProps: "transform,opacity,filter" }, 0.35)
      .call(() => { a.style.removeProperty("clip-path"); });
  }
  /** first visit: blur and "reading your room", then the split sweeps open and the labels drop in */
  function play(card: HTMLElement, lag = 0) {
    if (reduce()) return null;
    labels?.progress(1); labels = letters(card, lag);
    if (played) return null;
    played = true; look("loading"); s.v = 0; paint();
    const txt = $$(card, ".hr-ba-loading-text");
    const fade = { opacity: 1, duration: 0.2, stagger: 0.012, ease: "power1.inOut" };
    intro = gsap.timeline({ onComplete: () => { intro = null; target = 39; aria(); } })
      .to(txt[0].children, fade, 0).to(txt[0], { opacity: 0, duration: 0.12, ease: "power1.in" }, 0.58)
      .to(txt[1].children, fade, 0.7)
      .call(look, ["reveal"], 1.3)
      .to(s, { v: 39, duration: 1.2, ease: "power3.out", onUpdate: paint }, 1.3)
      .add(labels, 1.45)
      .call(look, [], 2.1);
    return intro;
  }
  function drag(e: PointerEvent, handle: HTMLElement) {
    settle(true); gsap.killTweensOf(s);
    const box = handle.closest<HTMLElement>("[data-splitter]")!, w = box.offsetWidth;
    const x0 = e.clientX, v0 = s.v;
    handle.setPointerCapture(e.pointerId); box.classList.add("is--dragging");
    const mv = (ev: PointerEvent) => to(v0 + ((ev.clientX - x0) / w) * 100);
    const up = () => { box.classList.remove("is--dragging"); handle.removeEventListener("pointermove", mv); handle.removeEventListener("lostpointercapture", up); aria(); };
    handle.addEventListener("pointermove", mv); handle.addEventListener("lostpointercapture", up);
  }
  function key(e: KeyboardEvent) {
    const st = e.shiftKey ? 20 : 5;
    const d = ({ ArrowLeft: -st, ArrowDown: -st, ArrowRight: st, ArrowUp: st } as Record<string, number>)[e.key];
    if (d === undefined && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault(); e.stopPropagation(); settle(true);
    to(e.key === "Home" ? 6 : e.key === "End" ? 94 : target + d, 0.35);
  }
  function tap(e: MouseEvent, box: HTMLElement) {
    if (openOf(box)) return close(box as Card);
    const r = box.getBoundingClientRect();
    to(((e.clientX - r.left) / r.width) * 100, 0.5);
  }
  scope.addEventListener("pointerdown", () => settle(), true);
  return { to, play, look, settle, drag, key, tap, cancel() { settle(); look(); played = true; }, get played() { return played; } };
}
export const ba = (scope: HTMLElement & { _ba?: BA }) => (scope._ba ||= makeBA(scope));

/** switch a phone between its screens (Details / Before & After) */
export function setView(phone: HTMLElement, i: number, { index, lag = 0 }: { index?: number; lag?: number } = {}) {
  const cards = $$<Card>(phone, ":scope > [data-screen]"), c = cards[i];
  if (!c || !c.inert) return;
  cards.forEach((x) => x !== c && !x.inert && leave(x));
  arrive(c, index);
  if (c.matches("[data-splitter]") && !reduce()) ba(phone).play(c, lag);
  $$(phone, "[data-view-tab]").forEach((t) => { const on = t.dataset.viewTab === String(i); t.classList.toggle("is--on", on); t.setAttribute("aria-current", String(on)); });
}

/** wire pointer, keyboard and resize behaviour inside root */
export function wireScreens(root: HTMLElement) {
  let hoverT = 0, outT = 0, pending: HS | null = null;
  const onClick = (e: MouseEvent) => {
    const t = e.target as HTMLElement;
    const tabBtn = t.closest<HTMLElement>("[data-view-tab]");
    if (tabBtn) { const ph = tabBtn.closest<HTMLElement>("[data-phone]"); if (ph && !ph.closest("[data-catalog]")) setView(ph, +tabBtn.dataset.viewTab!); return; }
    const eye = t.closest(".hr-ba-eye");
    if (eye) {
      const on = eye.getAttribute("aria-pressed") !== "true";
      const box = eye.closest<HTMLElement>("[data-splitter]")!;
      eye.setAttribute("aria-pressed", String(on));
      if (on) box.removeAttribute("data-hotspots"); else { box.dataset.hotspots = "off"; close(box as Card); }
      return;
    }
    const dot = t.closest<HTMLElement>("[data-hotspot-dot]");
    if (!dot) {
      const split = t.closest<HTMLElement>("[data-splitter]");
      if (split && !t.closest("[data-splitter-handle], [data-hotspot], .hr-card-ui button")) {
        const scope = split.closest<HTMLElement>("[data-ba-scope]");
        if (scope && !(e.detail && split.closest("[data-catalog]")?.classList.contains("is--dragged"))) ba(scope).tap(e, split);
        return;
      }
      const card = t.closest<Card>("[data-screen]");
      if (card && !t.closest("[data-hotspot]") && openOf(card)) { card._touched = true; close(card); }
      return;
    }
    if (dot.closest("[data-catalog]")?.classList.contains("is--dragged")) return;
    const h = dot.closest<HS>("[data-hotspot]")!, card = cardOf(h);
    card._touched = true; clearTimeout(hoverT); pending = null;
    const isOpen = h.classList.contains("is--open");
    if (isOpen && h._peek && e.detail) h._peek = false;
    else if (isOpen) close(card);
    else open(h, { peek: !e.detail });
  };
  const onOver = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.buttons || !fine()) return;
    const t = e.target as HTMLElement, h = t.closest<HS>("[data-hotspot]");
    if (!h) return;
    if (h.classList.contains("is--open")) { clearTimeout(outT); return; }
    if (h === pending || !t.closest("[data-hotspot-dot]")) return;
    const card = cardOf(h); card._touched = true; clearTimeout(hoverT); pending = h;
    hoverT = window.setTimeout(() => { pending = null; if (!card.inert && !h.classList.contains("is--covered")) { clearTimeout(outT); open(h, { peek: true }); } }, 100);
  };
  const onOut = (e: PointerEvent) => {
    const h = (e.target as HTMLElement).closest<HS>("[data-hotspot]");
    if (e.pointerType !== "mouse" || !h || h.contains(e.relatedTarget as Node)) return;
    if (h === pending) { clearTimeout(hoverT); pending = null; }
    if (h._peek) { clearTimeout(outT); outT = window.setTimeout(() => h._peek && close(cardOf(h)), 250); }
  };
  const onDown = (e: PointerEvent) => {
    const hd = (e.target as HTMLElement).closest<HTMLElement>("[data-splitter-handle]");
    const scope = hd?.closest<HTMLElement>("[data-ba-scope]");
    if (hd && scope && e.isPrimary && e.button < 1) { e.stopPropagation(); ba(scope).drag(e, hd); }
  };
  const onKey = (e: KeyboardEvent) => {
    const t = e.target as HTMLElement;
    if (t.matches?.("[data-splitter-handle]")) { const sc = t.closest<HTMLElement>("[data-ba-scope]"); if (sc) ba(sc).key(e); return; }
    if (e.key === "Escape") $$<HS>(root, "[data-hotspot].is--open").forEach((h) => close(cardOf(h)));
  };
  const onAnim = (e: AnimationEvent) => (e.target as HTMLElement).classList?.remove("is--ping");
  root.addEventListener("click", onClick);
  root.addEventListener("pointerover", onOver);
  root.addEventListener("pointerout", onOut);
  root.addEventListener("pointerdown", onDown, true);
  root.addEventListener("keydown", onKey, true);
  root.addEventListener("animationend", onAnim);
  const cards = $$<Card>(root, "[data-screen]").filter((c) => c.querySelector("[data-hotspot]"));
  const relayout = () => cards.forEach(layout);
  const ro = new ResizeObserver(() => requestAnimationFrame(relayout));
  cards.forEach((c) => ro.observe(c));
  document.fonts?.ready.then(relayout);
  relayout();
  return () => {
    root.removeEventListener("click", onClick); root.removeEventListener("pointerover", onOver); root.removeEventListener("pointerout", onOut);
    root.removeEventListener("pointerdown", onDown, true); root.removeEventListener("keydown", onKey, true); root.removeEventListener("animationend", onAnim);
    ro.disconnect();
  };
}
