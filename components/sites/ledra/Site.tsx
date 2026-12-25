"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { aspectFit, alphaShadow, depthRowCarousel, depthRowGeo, type DepthRowGeo } from "@/lib/patterns/depth-row-carousel";
import { hardwareWebGL, skyThread } from "@/lib/patterns/sky-thread";
import { GROUPS, ITEMS, MENU, MONOGRAM, MONO_VIEWBOX, PHASES, type Group, type Item } from "./content";

const INK = "#1c1a17";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const query = (k: string) => (typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get(k));
const fmt = (n: number) => `EUR ${n.toFixed(2)}`;

/* the film's clock: 540vh draws the line, 220vh hands over to the shop (the reference's own split) */
const FILM_VH = PHASES.reduce((a, p) => a + p.vh, 0); // 600
const DRAW_VH = FILM_VH - 0.75 * PHASES[PHASES.length - 1].vh; // 540
const XFER_VH = 220;
const MONO_START = (FILM_VH - PHASES[5].vh - PHASES[4].vh) / FILM_VH;
const LOGO_DONE = (FILM_VH - PHASES[5].vh) / FILM_VH;
const P_END = DRAW_VH / FILM_VH;
const OV: Record<string, [number, number, (x: number) => number]> = {
  bg: [0.3, 0.5, (x) => x * x * (3 - 2 * x)],
  name: [0.42, 0.68, (x) => 1 - (1 - x) ** 3],
  row: [0.46, 0.76, (x) => 1 - (1 - x) ** 3],
  top: [0.6, 0.82, (x) => x * x * (3 - 2 * x)],
  hud: [0.64, 0.88, (x) => 1 - (1 - x) ** 3],
};
const PLAY_FIRST = { draw: 3.3, hold: 0.15, transfer: 3.2 };
const PLAY_AGAIN = { draw: 2.1, hold: 0.1, transfer: 2.3 };
const easeGlide = (e: number) => 0.35 * e + (-(Math.cos(Math.PI * e) - 1) / 2) * 0.65;
const easeInOut3 = (e: number) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2);
function filmClock(raw: number) {
  const t = raw * (DRAW_VH + XFER_VH);
  const u = Math.min(1, t / DRAW_VH);
  const r = [0, 0.4, 0.9, 1];
  const s = [0, MONO_START, LOGO_DONE, P_END].map((x) => x / P_END);
  let m = 1;
  for (let i = 1; i < r.length; i++) if (u <= r[i]) { m = s[i - 1] + ((u - r[i - 1]) / (r[i] - r[i - 1])) * (s[i] - s[i - 1]); break; }
  return { progress: m * P_END, transfer: Math.min(1, Math.max(0, (t - DRAW_VH) / XFER_VH)) };
}

/* ---------- small marks and icons (original) ---------- */
function Mono({ stroke = 26, outline = false }: { stroke?: number; outline?: boolean }) {
  const vb = MONO_VIEWBOX.join(" ");
  return (
    <svg viewBox={vb} aria-hidden="true">
      {outline ? (
        <>
          <path d={MONOGRAM} fill="none" stroke="#fff" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
          <path d={MONOGRAM} fill="none" stroke="#06143a" strokeWidth={stroke - 7} strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <path d={MONOGRAM} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
const Chev = ({ left }: { left?: boolean }) => (
  <svg viewBox="0 0 20 20" fill="none" style={left ? { transform: "rotate(180deg)" } : undefined} aria-hidden="true">
    <path d="M7.5 4.5 13 10l-5.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Dots = () => (
  <svg viewBox="0 0 18 18" aria-hidden="true">{[3, 9, 15].flatMap((y) => [3, 9, 15].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.5" fill="currentColor" />))}</svg>
);
const Bag = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 7h10l-.8 9.2a1 1 0 0 1-1 .8H6.8a1 1 0 0 1-1-.8L5 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="M7.5 7V5.8a2.5 2.5 0 0 1 5 0V7" stroke="currentColor" strokeWidth="1.4" /></svg>
);
const Lock = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.8" /><path d="M8 11V7.5a4 4 0 0 1 8 0V11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><circle cx="12" cy="16" r="1.4" fill="currentColor" /></svg>
);
const icons: Record<string, React.ReactNode> = {
  Bestsellers: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.2l1.4 2.9 3.2.4-2.3 2.2.6 3.2L6 8.4 3.1 9.9l.6-3.2L1.4 4.5l3.2-.4Z" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" /></svg>,
  "The Bench": <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="3" width="9" height="6.5" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.1" /><circle cx="6" cy="6.2" r="1.7" fill="none" stroke="currentColor" strokeWidth="1.1" /></svg>,
  "About us": <svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.1" /><path d="M6 5.4v3M6 3.6v.1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>,
  Contact: <svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1.5" y="2.8" width="9" height="6.4" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.1" /><path d="M2 3.4l4 3 4-3" fill="none" stroke="currentColor" strokeWidth="1.1" /></svg>,
  arrow: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  back: <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>,
};

function bgFor(e: Item) {
  return e.theme === "light"
    ? `radial-gradient(120% 100% at 50% 42%, #ffffff 0%, ${e.bgTo} 60%, ${e.bgTo} 100%)`
    : `radial-gradient(120% 110% at 50% 42%, ${e.bgTo} 0%, ${e.bgFrom} 65%, #0b0908 100%)`;
}

/* ---------- product tile with its silhouette shadow ---------- */
function Tile({ item, index, size, top, register, onTap, onHover, eager }: {
  item: Item; index: number; size: number; top: number; register: (i: number, el: HTMLAnchorElement | null) => void;
  onTap: (e: React.MouseEvent, i: number) => void; onHover: (i: number, on: boolean) => void; eager: boolean;
}) {
  const img = useRef<HTMLImageElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const draw = useCallback(() => { if (img.current && cv.current && img.current.complete) alphaShadow(cv.current, img.current, size); }, [size]);
  useEffect(draw, [draw]);
  const fit = aspectFit(item.aspect);
  return (
    <a
      ref={(el) => register(index, el)}
      href={`#${item.key}`}
      draggable={false}
      aria-label={`${item.title}, ${item.edition.replace(" Edition", "")}, EUR ${item.price}${item.lock ? `, locked, ${item.lock.sold} of ${item.lock.threshold} sold to unlock` : item.soldOut ? ", sold out" : ""}`}
      className="ld-tile"
      onClick={(e) => onTap(e, index)}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(index, true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(index, false)}
      style={{ top: `${top * 100}%`, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
    >
      <div className="in" style={{ transform: `scale(${fit.scale.toFixed(3)})` }}>
        <div className="pad">
          {!item.lock && <canvas ref={cv} aria-hidden="true" />}
          <div className="pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img ref={img} src={item.image} alt={`${item.title} in ${item.edition.replace(" Edition", "")}`} draggable={false} loading={eager ? "eager" : "lazy"} decoding="async"
              onLoad={draw} style={item.lock ? { filter: "blur(14px)" } : undefined} />
          </div>
        </div>
      </div>
      {item.lock && <div className="lock"><Lock /><span>{item.lock.sold}/{item.lock.threshold}</span></div>}
    </a>
  );
}

/* ---------- the one-screen shop ---------- */
function Overview({ filter, setFilter, embedded, onLeaveUp, onDiscover, instant }: {
  filter: "All" | Group; setFilter: (g: "All" | Group) => void; embedded: boolean; onLeaveUp?: () => void;
  onDiscover: (it: Item) => void; instant: boolean;
}) {
  const items = useMemo(() => (filter === "All" ? ITEMS : ITEMS.filter((i) => i.group === filter)), [filter]);
  const [idx, setIdx] = useState(0);
  const [dim, setDim] = useState({ w: 0, h: 0 });
  const [band, setBand] = useState<{ top: number; bottom: number } | null>(null);
  const [touched, setTouched] = useState(false);
  const [loadAll, setLoadAll] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const tiles = useRef<(HTMLAnchorElement | null)[]>([]);
  const engine = useRef<ReturnType<typeof depthRowCarousel> | null>(null);
  const touchUI = useRef(false);
  const geo: DepthRowGeo | null = useMemo(() => (dim.w ? depthRowGeo(dim.w, dim.h, band) : null), [dim, band]);
  const live = useRef({ items, geo, w: 0 });
  live.current = { items, geo, w: dim.w };
  const leave = useRef(onLeaveUp);
  leave.current = onLeaveUp;

  useEffect(() => { const t = setTimeout(() => setLoadAll(true), 1500); touchUI.current = matchMedia("(hover: none)").matches; return () => clearTimeout(t); }, []);
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const measure = () => {
      setDim((d) => (d.w === el.clientWidth && d.h === el.clientHeight ? d : { w: el.clientWidth, h: el.clientHeight }));
      const t = topRef.current, r = hudRef.current;
      const b = t && r ? { top: t.offsetTop + t.offsetHeight, bottom: r.offsetTop } : null;
      setBand((o) => (o && b && o.top === b.top && o.bottom === b.bottom ? o : b));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (topRef.current) ro.observe(topRef.current);
    if (hudRef.current) ro.observe(hudRef.current);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const e = depthRowCarousel({
      stage: el,
      tiles: () => tiles.current.slice(0, live.current.items.length),
      widths: () => live.current.items.map((i) => aspectFit(i.aspect).width),
      geo: () => live.current.geo,
      stageWidth: () => live.current.w,
      onIndex: setIdx,
      onInteract: () => setTouched(true),
      onLeaveStart: () => leave.current?.(),
      instant,
    });
    engine.current = e;
    return () => e.destroy();
  }, [instant]);
  useLayoutEffect(() => { engine.current?.layout(); }, [geo]);
  const first = useRef(true);
  useLayoutEffect(() => {
    if (!geo) return;
    const fromRight = first.current && embedded ? 0 : 4;
    first.current = false;
    setIdx(0);
    engine.current?.reset(fromRight);
  }, [items, !!geo]); // eslint-disable-line react-hooks/exhaustive-deps

  const cur = items[Math.min(idx, items.length - 1)];
  const dark = cur?.theme !== "light";
  const ink = dark ? "#ffffff" : INK;
  const count = `${String(Math.min(idx + 1, items.length)).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
  const names = useMemo(() => { const m = new Map<string, string>(); for (const i of ITEMS) if (!m.has(i.slug)) m.set(i.slug, i.name); return [...m]; }, []);
  const compact = geo?.compact ?? false;
  const onTap = (e: React.MouseEvent, i: number) => {
    e.preventDefault();
    if (engine.current?.dragging) return;
    if (touchUI.current && i !== engine.current?.index) { setTouched(true); engine.current?.go(i); return; }
    if (i !== engine.current?.index) { engine.current?.go(i); return; }
    onDiscover(items[i]);
  };
  const btns = cur && (
    <div className="ld-btns">
      <button type="button" aria-label="Previous" className="ld-round" style={{ borderColor: `${ink}55` }} onClick={() => engine.current?.step(-1)}><Chev left /></button>
      <button type="button" aria-label="Next" className="ld-round" style={{ borderColor: `${ink}55` }} onClick={() => engine.current?.step(1)}><Chev /></button>
      <a href={`#${cur.key}`} className="ld-disc" style={{ background: ink, color: dark ? INK : "#fff" }} onClick={(e) => { e.preventDefault(); onDiscover(cur); }}>Discover<Chev /></a>
    </div>
  );

  return (
    <section className={`ld-ov${embedded ? "" : " -solo"}`} style={{ color: ink }} aria-label="Shop">
      <div className="ld-bg" aria-hidden="true">
        <div className="base" />
        {ITEMS.map((e) => <div key={e.key} style={{ background: bgFor(e), opacity: cur?.key === e.key ? 1 : 0 }} />)}
      </div>
      {!compact && geo && (
        <div className="ld-names" aria-hidden="true" style={{ top: geo.rowCenter * dim.h - 0.3 * geo.size }}>
          {names.map(([slug, name]) => {
            const on = cur?.slug === slug;
            return (
              <p key={slug} className="ld-display" style={{ fontSize: `min(${(88 / Math.max(name.length, 6) / 0.6).toFixed(1)}vw, 32vh)`, opacity: on ? 0.11 : 0, translate: `0 ${on ? 0 : 28}px` }}>{name}</p>
            );
          })}
        </div>
      )}
      <div ref={stage} className="ld-row" data-lenis-prevent="" onDragStart={(e) => e.preventDefault()}>
        {geo && items.map((it, i) => (
          <Tile key={it.key} item={it} index={i} size={geo.size} top={geo.rowCenter} eager={i < 6 || loadAll}
            register={(n, el) => { tiles.current[n] = el; }} onTap={onTap} onHover={(n, on) => engine.current?.hover(n, on)} />
        ))}
      </div>
      {geo && dim.w < 768 && (
        <div className="ld-swipe" aria-hidden="true" style={{ top: Math.min(geo.rowCenter * dim.h + geo.size / 2 + 6, (band?.bottom ?? dim.h) - 36) }}>
          <div>
            <div className="pill" style={{ opacity: touched ? 0 : 1, background: dark ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.4)", boxShadow: `inset 0 0 0 1px ${ink}33` }}>
              <span className="dotw"><span className="dot" /></span>Swipe to explore
              <svg viewBox="0 0 20 12" fill="none"><path d="M1 6h17M13 1.5 18 6l-5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
          </div>
        </div>
      )}
      <div ref={topRef} className="ld-top">
        <nav aria-label="Filter products" className="ld-chips">
          {GROUPS.map((g) => {
            const n = g === "All" ? ITEMS.length : ITEMS.filter((i) => i.group === g).length;
            const on = filter === g;
            return (
              <button key={g} type="button" aria-pressed={on} className="ld-chip" onClick={() => g !== filter && setFilter(g)}
                style={on ? { background: ink, color: dark ? INK : "#fff", borderColor: ink } : { borderColor: `${ink}55` }}>
                {g}<span>{n}</span>
              </button>
            );
          })}
        </nav>
        <p className="ld-count" aria-live="polite">{count}</p>
      </div>
      {cur && (
        <div ref={hudRef} className={`ld-hud${compact ? " -compact" : ""}`}>
          {compact ? (
            <div className="ld-compact">
              <div className="nm"><span className="ld-display">{cur.title}</span><span className="ld-script">{cur.edition}</span></div>
              {btns}
            </div>
          ) : (
            <div className="split">
              <div className="meta">
                <p className="ld-unit"><span className="m">{count} · </span>{cur.unit}{cur.soldOut ? " · Sold out" : ""}</p>
                <h2 className="ld-title ld-display">{cur.title}</h2>
                <p className="ld-ed ld-script">{cur.edition}</p>
              </div>
              <div className="ld-acts">
                <p className="ld-ed-m ld-script">{cur.edition}</p>
                {btns}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

/* ---------- product view ---------- */
function Product({ item, onClose, onPick, onAdd }: { item: Item; onClose: () => void; onPick: (it: Item) => void; onAdd: (it: Item, q: number) => void }) {
  const [inn, setIn] = useState(false);
  const [tab, setTab] = useState<"overview" | "details">("overview");
  const [side, setSide] = useState<"front" | "back">("front");
  const [qty, setQty] = useState(1);
  const img = useRef<HTMLImageElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { const r = requestAnimationFrame(() => setIn(true)); return () => cancelAnimationFrame(r); }, []);
  useEffect(() => { setQty(1); setSide("front"); }, [item.key]);
  const draw = () => { if (img.current && cv.current && box.current && img.current.complete) alphaShadow(cv.current, img.current, box.current.clientWidth); };
  const variants = ITEMS.filter((i) => i.slug === item.slug);
  const at = ITEMS.indexOf(item);
  const light = item.theme === "light";
  const blocked = !!item.soldOut || !!item.lock;
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className={`ld-pdp${inn ? " -in" : ""}${light ? " -light" : ""}`} role="dialog" aria-label={`${item.title}, ${item.edition}`}>
      <div className="bg" style={{ background: bgFor(item) }} />
      <div className="tabs">
        <button type="button" className="tab" onClick={onClose}><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M7.5 2.5 4 6l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>Back</button>
        <button type="button" className={`tab${tab === "overview" ? " -on" : ""}`} onClick={() => setTab("overview")}>Overview</button>
        <button type="button" className={`tab${tab === "details" ? " -on" : ""}`} onClick={() => setTab("details")}>Details</button>
      </div>
      <div className="body">
        <div className="info">
          <p className="unit">{item.unit}</p>
          <div className="fb">
            <button type="button" className={side === "front" ? "-on" : ""} onClick={() => setSide("front")}><i />Front</button>
            <span className="sl">/</span>
            <button type="button" className={side === "back" ? "-on" : ""} onClick={() => setSide("back")}><i />Back</button>
          </div>
          <h2 className="ld-display">{item.title}</h2>
          <p className="ed ld-script">{item.edition}</p>
          {tab === "overview" ? (
            <>
              <p className="line">{[item.material, ...item.facts.slice(1)].join(" · ")}</p>
              <div className="chips">{item.facts.slice(0, 3).map((f) => <span key={f}>{f}</span>)}</div>
              <p className="size">{item.size}</p>
              <p className="note">{item.note}</p>
            </>
          ) : (
            <dl>
              <dt>Material</dt><dd>{item.material}</dd>
              <dt>Size</dt><dd>{item.size}</dd>
              <dt>Made</dt><dd>By hand, one piece at a time (sample)</dd>
              <dt>Care</dt><dd>Wipe dry, wax twice a year</dd>
              <dt>Status</dt><dd>{item.lock ? `Locked, ${item.lock.sold} of ${item.lock.threshold} sold to unlock` : item.soldOut ? "Sold out" : "Ready to ship"}</dd>
            </dl>
          )}
        </div>
        <div className="pic" ref={box}>
          <div className="pad">
            <canvas ref={cv} aria-hidden="true" />
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img ref={img} src={item.image} alt={`${item.title} in ${item.edition.replace(" Edition", "")}`} className={side === "back" ? "-back" : ""} onLoad={draw}
                style={item.lock ? { filter: "blur(14px)" } : undefined} />
            </div>
          </div>
        </div>
      </div>
      <div className="sw">
        <div className="row">
          {variants.map((v) => <button key={v.key} type="button" aria-label={v.edition} className={v.key === item.key ? "-on" : ""} style={{ background: v.swatch }} onClick={() => onPick(v)} />)}
        </div>
        <small>Find your colour</small>
      </div>
      <div className="mchips">{item.facts.slice(0, 2).map((f) => <span key={f}>{f}</span>)}</div>
      <div className="buy">
        <p className="price">{fmt(item.price * qty)}</p>
        <div className="qty">
          <button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
          <span>{qty}</span>
          <button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
        </div>
        <button type="button" className="now" disabled={blocked} onClick={() => onAdd(item, qty)}>{item.lock ? "Locked" : item.soldOut ? "Sold out" : "Buy now"}</button>
        <div className="pn">
          <button type="button" aria-label="Previous product" onClick={() => onPick(ITEMS[(at - 1 + ITEMS.length) % ITEMS.length])}><Chev left /></button>
          <button type="button" aria-label="Next product" onClick={() => onPick(ITEMS[(at + 1) % ITEMS.length])}><Chev /></button>
        </div>
      </div>
      <div className="foot"><span>© 2026 Ledra (sample shop). Design replica of patike.ch for the Motion Library, not affiliated.</span><span>@ledra.bench</span></div>
    </div>
  );
}

/* ---------- preloader: the monogram fills from its outline up, then the curtain splits ---------- */
function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const outA = useRef<HTMLDivElement>(null), outB = useRef<HTMLDivElement>(null), fillA = useRef<HTMLDivElement>(null), fillB = useRef<HTMLDivElement>(null);
  const shadeL = useRef<HTMLDivElement>(null), shadeR = useRef<HTMLDivElement>(null), blur = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t0 = performance.now();
    let ready = false, shown = 0, raf = 0, done = false;
    const map = (e: number) => {
      const t = Math.min(1, e / 100);
      const n = 100 * (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
      return { outline: Math.max(0, Math.min(100, 2 * n)), fill: Math.max(0, Math.min(100, (n - 50) * 2)), overlay: 0.5 * Math.max(0, 1 - e / 80) };
    };
    const paint = (v: number) => {
      const m = map(v);
      if (outA.current) outA.current.style.transform = `translateY(${100 - m.outline}%)`;
      if (outB.current) outB.current.style.transform = `translateY(${m.outline - 100}%)`;
      if (fillA.current) fillA.current.style.transform = `translateY(${100 - m.fill}%)`;
      if (fillB.current) fillB.current.style.transform = `translateY(${m.fill - 100}%)`;
      if (shadeL.current) shadeL.current.style.opacity = String(m.overlay);
      if (shadeR.current) shadeR.current.style.opacity = String(m.overlay);
    };
    paint(0);
    const loop = (t: number) => {
      if (done) return;
      const want = ready ? 100 : Math.min(99, (100 * (t - t0)) / 1800);
      shown += (want - shown) * (ready ? 0.12 : 0.08);
      if (ready && shown > 99.5) shown = 100;
      paint(shown);
      if (shown >= 100) {
        done = true;
        setTimeout(() => { onReveal(); setPhase("exiting"); }, 150);
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const b = requestAnimationFrame(() => { if (blur.current) { blur.current.style.transition = "filter 1400ms cubic-bezier(0.16, 1, 0.3, 1)"; blur.current.style.filter = "blur(0px)"; } });
    const bt = setTimeout(() => { if (blur.current) blur.current.style.filter = "none"; }, 1500);
    Promise.all([
      new Promise<void>((r) => (document.readyState === "complete" ? r() : window.addEventListener("load", () => r(), { once: true }))),
      new Promise<void>((r) => setTimeout(r, 1800)),
      document.fonts?.ready ?? Promise.resolve(),
    ]).then(() => { ready = true; });
    return () => { done = true; cancelAnimationFrame(raf); cancelAnimationFrame(b); clearTimeout(bt); };
  }, [onReveal]);
  useEffect(() => {
    if (phase !== "exiting") return;
    const t = setTimeout(() => { setPhase("done"); onDone(); }, 900);
    return () => clearTimeout(t);
  }, [phase, onDone]);
  if (phase === "done") return null;
  return (
    <div className={`ld-pre${phase === "exiting" ? " -out" : ""}`} aria-hidden="true">
      <div className="half l"><div><div ref={shadeL} className="shade" /></div></div>
      <div className="half r"><div><div ref={shadeR} className="shade" /></div></div>
      <div className="mid">
        <div className="logo">
          <div ref={blur} className="blur">
            <div ref={outA} className="wipe"><div ref={outB}><Mono outline stroke={30} /></div></div>
            <div ref={fillA} className="wipe" style={{ color: "#fff" }}><div ref={fillB}><Mono stroke={30} /></div></div>
          </div>
        </div>
        <p className="word">Ledra</p>
      </div>
      <span className="cred">{"A Motion Library design replica\nsample shop, not affiliated"}</span>
    </div>
  );
}

/* ---------- pill navigation with the menu and cart drawers ---------- */
function Nav({ cart, onFilter, onHome }: { cart: { item: Item; qty: number }[]; onFilter: (g: "All" | Group) => void; onHome: () => void }) {
  const [open, setOpen] = useState<null | "menu" | "cart">(null);
  const [view, setView] = useState<"main" | "shop">("main");
  const mainRef = useRef<HTMLDivElement>(null), shopRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(260);
  useLayoutEffect(() => {
    const el = view === "main" ? mainRef.current : shopRef.current;
    if (el) setH(el.offsetHeight);
  }, [view, open]);
  useEffect(() => { if (!open) setView("main"); }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const n = cart.reduce((a, l) => a + l.qty, 0);
  const total = cart.reduce((a, l) => a + l.qty * l.item.price, 0);
  const pick = (g: "All" | Group) => { onFilter(g); setOpen(null); };
  return (
    <header className="ld-nav">
      <div className="wrap">
        <div className={`ld-pill${open ? " -open" : ""}`}>
          <div className="ld-bar">
            <a className="ld-logo" href="#top" aria-label="Ledra" onClick={(e) => { e.preventDefault(); setOpen(null); onHome(); }}><Mono stroke={34} /></a>
            <div className="r">
              <button type="button" className="ld-ib -menu" aria-label={open === "menu" ? "Close menu" : "Open menu"} aria-expanded={open === "menu"} onClick={() => setOpen((o) => (o === "menu" ? null : "menu"))}><Dots /></button>
              <div className="ld-div"><span /></div>
              <button type="button" className={`ld-ib -cart${open === "cart" ? " -on" : ""}`} aria-label="Cart" aria-expanded={open === "cart"} onClick={() => setOpen((o) => (o === "cart" ? null : "cart"))}><Bag /><span className="n">{n}</span></button>
            </div>
          </div>
          <div className={`ld-drawer${open === "menu" ? " -open" : ""}`}>
            <div>
              <div className="ld-menu">
                <div className="ld-views" style={{ height: h }}>
                  <div ref={mainRef} className={`ld-view${view === "main" ? "" : " -off"}`}>
                    <button type="button" className="ld-tilebtn -wide" style={{ background: `radial-gradient(120% 120% at 20% -15%, ${MENU.shopGlow}, transparent 65%)` }} onClick={() => setView("shop")}>
                      <span className="lb">Shop</span><span className="ic">{icons.arrow}</span>
                    </button>
                    <div className="ld-grid2">
                      {MENU.main.map((m) => (
                        <button key={m.label} type="button" className="ld-tilebtn -sq" style={{ background: `radial-gradient(120% 120% at 20% -15%, ${m.glow}, transparent 65%)` }}
                          onClick={() => pick("All")}>
                          <span className="ic">{icons[m.label]}</span><span className="lb">{m.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div ref={shopRef} className={`ld-view${view === "shop" ? "" : " -off"}`}>
                    <button type="button" className="ld-tilebtn -back" aria-label="Back to main menu" onClick={() => setView("main")} style={{ background: "radial-gradient(120% 120% at 20% -15%, rgba(90,90,90,0.4), transparent 65%)" }}>
                      <span className="ic">{icons.back}</span><span className="lb">Back</span>
                    </button>
                    <span className="ld-h">Overview</span>
                    <button type="button" className="ld-tilebtn -row" onClick={() => pick("All")} style={{ background: "radial-gradient(120% 120% at 20% -15%, rgba(90,90,90,0.4), transparent 65%)" }}>
                      <span className="lb">Overview</span><span className="ic">{icons.arrow}</span>
                    </button>
                    <span className="ld-h">Products</span>
                    <div className="ld-grid3">
                      {(["Leather", "Workwear", "Accessories"] as Group[]).map((g, i) => (
                        <button key={g} type="button" className="ld-tilebtn -sq" onClick={() => pick(g)}
                          style={{ background: `radial-gradient(120% 120% at 20% -15%, ${["rgba(169,131,95,0.45)", "rgba(120,120,120,0.4)", "rgba(90,90,90,0.4)"][i]}, transparent 65%)` }}>
                          <span className="ic">{icons.arrow}</span><span className="lb">{g}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="ld-mfoot"><span>© 2026 Ledra (sample)</span><span>Design replica</span></div>
              </div>
            </div>
          </div>
          <div className={`ld-drawer${open === "cart" ? " -open" : ""}`}>
            <div>
              <div className="ld-cart">
                {cart.length === 0 ? <p className="empty">Your cart is empty.</p> : (
                  <>
                    <ul>
                      {cart.map((l) => (
                        <li key={l.item.key}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={l.item.image} alt="" />
                          <span className="t">{l.item.title}<small>{l.item.edition} · {l.qty}x</small></span>
                          <span>{fmt(l.qty * l.item.price)}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="tot"><span>Total</span><span>{fmt(total)}</span></p>
                    <p className="note">Sample cart. This replica takes no orders.</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- page ---------- */
export default function Site() {
  const [mode, setMode] = useState<"film" | "solo" | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [intro, setIntro] = useState(true);
  const [filter, setFilter] = useState<"All" | Group>("All");
  const [pdp, setPdp] = useState<Item | null>(null);
  const [cart, setCart] = useState<{ item: Item; qty: number }[]>([]);
  const [still, setStill] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLElement>(null);
  const film = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const leaveUp = useRef<() => void>(() => {});
  const skipNow = useRef<() => void>(() => {});
  const home = useRef<() => void>(() => {});

  useEffect(() => {
    const r = reduced();
    setStill(r);
    const f = query("film");
    setMode(f === "1" ? "film" : f === "0" || r ? "solo" : hardwareWebGL() ? "film" : "solo");
    if (query("intro") === "0" || r) { setIntro(false); setRevealed(true); }
  }, []);

  // stage height follows the scroller (the sticky stage is one frame tall)
  useEffect(() => {
    const s = scroller.current;
    if (!s || !root.current) return;
    const set = () => root.current!.style.setProperty("--stage-h", `${s.clientHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(s);
    return () => ro.disconnect();
  }, [mode]);

  // the film: Lenis on the framed scroller, the sky engine and the hand-over to the shop
  useEffect(() => {
    if (mode !== "film") return;
    const wrapper = scroller.current, content = film.current, cv = canvas.current, ov = layer.current;
    if (!wrapper || !content || !cv || !ov) return;
    const sky = skyThread({ canvas: cv, path: MONOGRAM, viewBox: MONO_VIEWBOX, phases: PHASES, fov: 22 });
    const fit = () => sky.resize(cv.clientWidth, cv.clientHeight);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);
    const lenis = new Lenis({ wrapper, content, smoothWheel: true, duration: 1.1 });
    let raf = 0, playing = false, holdT: number | null = null;
    const last: Record<string, string> = {};
    let shown: boolean | null = null, active: boolean | null = null, paused = false;
    const limit = () => Math.max(1, lenis.limit);
    const xferAt = () => (limit() * DRAW_VH) / (DRAW_VH + XFER_VH);
    const tick = (t: number) => {
      lenis.raf(t);
      const { progress, transfer } = filmClock(Math.min(1, Math.max(0, lenis.scroll / limit())));
      sky.set(progress, transfer);
      const h = Math.min(1, Math.max(0, progress / 0.01));
      if (hint.current) hint.current.style.opacity = String(1 - h * h * (3 - 2 * h));
      for (const k of Object.keys(OV)) {
        const [a, b, f] = OV[k];
        const v = f(Math.min(1, Math.max(0, (transfer - a) / (b - a)))).toFixed(4);
        if (last[k] !== v) { last[k] = v; ov.style.setProperty(`--ov-${k}`, v); }
      }
      const vis = transfer > OV.bg[0];
      if (vis !== shown) { shown = vis; ov.style.visibility = vis ? "visible" : "hidden"; }
      const act = transfer >= 0.92;
      if (act !== active) { active = act; ov.style.pointerEvents = act ? "auto" : "none"; ov.inert = !act; }
      const cover = transfer >= OV.bg[1];
      if (cover !== paused) { paused = cover; sky.pause(cover); }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const showSkip = (on: boolean) => {
      const s = skip.current;
      if (!s) return;
      s.style.opacity = on ? "1" : "0"; s.style.pointerEvents = on ? "auto" : "none"; s.tabIndex = on ? 0 : -1;
    };
    const finish = () => {
      playing = false;
      if (holdT !== null) clearTimeout(holdT);
      holdT = null;
      wrapper.style.overflowY = "";
      lenis.start();
      showSkip(false);
      try { localStorage.setItem("ledra_film_seen", "1"); } catch { /* private mode */ }
    };
    const play = () => {
      const { progress, transfer } = filmClock(lenis.scroll / limit());
      if (playing || progress > 0.02 || transfer > 0) return;
      let seen = false;
      try { seen = localStorage.getItem("ledra_film_seen") === "1"; } catch { /* private mode */ }
      const T = seen ? PLAY_AGAIN : PLAY_FIRST;
      playing = true;
      wrapper.style.overflowY = "hidden";
      lenis.stop();
      showSkip(true);
      lenis.scrollTo(xferAt(), {
        duration: T.draw, easing: easeGlide, lock: true, force: true,
        onComplete: () => {
          holdT = window.setTimeout(() => {
            holdT = null;
            lenis.scrollTo(limit(), { duration: T.transfer, easing: easeGlide, lock: true, force: true, onComplete: finish });
          }, T.hold * 1000);
        },
      });
    };
    skipNow.current = () => {
      if (!playing) return;
      if (holdT !== null) clearTimeout(holdT);
      holdT = null;
      showSkip(false);
      lenis.scrollTo(limit(), { duration: 0.9, easing: easeInOut3, lock: true, force: true, onComplete: finish });
    };
    let back = false;
    leaveUp.current = () => {
      if (back) return;
      back = true;
      setTimeout(() => (back = false), 900);
      lenis.scrollTo(xferAt(), { duration: 1.2 });
    };
    home.current = () => { lenis.scrollTo(0, { immediate: true, force: true }); sky.reset(); };
    const onWheel = (e: WheelEvent) => { if (e.deltaY > 0) play(); };
    let ty: number | null = null;
    const onTs = (e: TouchEvent) => { ty = e.touches.length === 1 ? e.touches[0].clientY : null; };
    const onTm = (e: TouchEvent) => { if (ty !== null && ty - e.touches[0].clientY > 8) { ty = null; play(); } };
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest?.("input, textarea, select")) return;
      if (e.key === "Escape" && playing) skipNow.current();
      else if (["ArrowDown", "PageDown", " ", "End"].includes(e.key)) play();
    };
    wrapper.addEventListener("wheel", onWheel, { passive: true });
    wrapper.addEventListener("touchstart", onTs, { passive: true });
    wrapper.addEventListener("touchmove", onTm, { passive: true });
    window.addEventListener("keydown", onKey);
    const p = query("p");
    if (p !== null) requestAnimationFrame(() => lenis.scrollTo(limit() * Math.min(1, Math.max(0, +p)), { immediate: true, force: true }));
    return () => {
      cancelAnimationFrame(raf);
      if (holdT !== null) clearTimeout(holdT);
      ro.disconnect();
      wrapper.removeEventListener("wheel", onWheel);
      wrapper.removeEventListener("touchstart", onTs);
      wrapper.removeEventListener("touchmove", onTm);
      window.removeEventListener("keydown", onKey);
      wrapper.style.overflowY = "";
      lenis.destroy();
      sky.destroy();
    };
  }, [mode]);

  const onReveal = useCallback(() => setRevealed(true), []);
  const onDone = useCallback(() => setIntro(false), []);
  const add = (it: Item, q: number) => setCart((c) => {
    const i = c.findIndex((l) => l.item.key === it.key);
    if (i < 0) return [...c, { item: it, qty: q }];
    const n = [...c]; n[i] = { item: it, qty: n[i].qty + q }; return n;
  });
  const chooseFilter = (g: "All" | Group) => { setPdp(null); setFilter(g); };

  return (
    <div ref={root} className={`ledra${revealed ? " -revealed" : ""}`} id="top">
      {intro && mode !== null && !still && <Preloader onReveal={onReveal} onDone={onDone} />}
      <Nav cart={cart} onFilter={chooseFilter} onHome={() => { setPdp(null); home.current(); }} />
      <div className="ld-frame">
        <main ref={scroller as React.RefObject<HTMLElement>} className="ld-scroll">
          {mode === "film" && (
            <section ref={film as React.RefObject<HTMLElement>} className="ld-film" style={{ height: `calc(var(--stage-h, 100dvh) * ${(DRAW_VH + XFER_VH) / 100})` }}>
              <div className="ld-stage">
                <canvas ref={canvas} role="img" aria-label="The Ledra L drawn as one continuous line across the sky" />
                <div ref={hint} className="ld-hint">
                  <p>Start to scroll</p>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <button ref={skip} type="button" tabIndex={-1} className="ld-skip" onClick={() => skipNow.current()}>Skip</button>
                <div ref={layer} className="ld-ovlayer" data-lenis-prevent="" style={{ ["--ov-bg" as string]: 0, ["--ov-name" as string]: 0, ["--ov-row" as string]: 0, ["--ov-top" as string]: 0, ["--ov-hud" as string]: 0 }}>
                  <Overview filter={filter} setFilter={chooseFilter} embedded onLeaveUp={() => leaveUp.current()} onDiscover={setPdp} instant={still} />
                </div>
              </div>
            </section>
          )}
          {mode === "solo" && <Overview filter={filter} setFilter={chooseFilter} embedded={false} onDiscover={setPdp} instant={still} />}
        </main>
        {pdp && <Product key="pdp" item={pdp} onClose={() => setPdp(null)} onPick={setPdp} onAdd={add} />}
      </div>
      <p className="sr">Ledra is a fictional leather workshop. Products, prices and editions are samples; this page is a design replica of patike.ch made for the Motion Library and is not affiliated with it.</p>
    </div>
  );
}
