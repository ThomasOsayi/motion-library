"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import type Lenis from "lenis";
import { makeLoopLenis } from "@/lib/patterns/lap-palette";
import { attachClock, attachScrollPercent } from "@/lib/patterns/clock-percent-header";
import { packCatalogue, revealCatalogue, type CatalogueCell } from "@/lib/patterns/catalogue-grid";
import { crosshairCursor } from "@/lib/patterns/crosshair-cursor";
import { makeBoxWipe } from "@/lib/patterns/box-wipe";
import { slotWordmarkLoader } from "@/lib/patterns/slot-wordmark-loader";
import { MATERIALS, PIECES, STUDIO, type MaterialId, type Piece } from "./content";
import { WordLeft, WordRight } from "./Wordmark";

type Tile = { piece: Piece; m: MaterialId };
type View = { kind: "index" } | { kind: "piece"; id: string; m: MaterialId };
const img = (id: string, v: string) => `/plinth/pieces/${id}-${v}.jpg`;
const matName = (m: MaterialId) => MATERIALS.find((x) => x.id === m)!.name;
const upper = (s: string) => s.replace(/_/g, " ").toUpperCase();
const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

const TILES: Tile[] = (["ash", "basalt", "trav"] as MaterialId[]).flatMap((m) => PIECES.map((piece) => ({ piece, m })));
const CELLS: CatalogueCell<Tile>[] = packCatalogue(TILES, { cols: 5, span: (t) => (t.piece.wide ? 2 : 1), seed: 11 });

function Wordmark({ id, hidden }: { id: string; hidden?: boolean }) {
  return (
    <div className="pl-wm" data-wm={id} style={hidden ? { visibility: "hidden" } : undefined} aria-label="Plinth">
      <WordLeft id={id} />
      <span className="pl-wm-gap" />
      <WordRight />
    </div>
  );
}

function Card({ t, span, reveal, onOpen, onHover }: { t: Tile; span: number; reveal: boolean; onOpen: (t: Tile) => void; onHover: (t: Tile | null) => void }) {
  return (
    <a
      className={`pl-card${span > 1 ? " -wide" : ""}`}
      style={{ ["--span" as string]: span }}
      href={`?piece=${t.piece.id}&m=${t.m}`}
      data-cursor="Explore"
      aria-label={`${t.piece.model} ${t.piece.title.replace(/_/g, " ")} in ${matName(t.m)} (sample)`}
      onClick={(e) => { e.preventDefault(); onOpen(t); }}
      onPointerEnter={() => onHover(t)}
      onPointerLeave={() => onHover(null)}
    >
      <p className="pl-card-mat">{matName(t.m)}</p>
      <div className="pl-card-frame">
        <div className="pl-card-rv" {...(reveal ? { "data-reveal": "" } : {})}>
          <div className="pl-card-rvi" data-reveal-inner="">
            <img src={img(t.piece.id, t.m)} alt="" loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
      <div className="pl-card-t"><span>{t.piece.model}</span><span>{t.piece.title}</span></div>
    </a>
  );
}

function Grid({ reveal, onOpen, onHover, limit }: { reveal: boolean; onOpen: (t: Tile) => void; onHover: (t: Tile | null) => void; limit?: number }) {
  const cells = limit ? CELLS.slice(0, limit) : CELLS;
  return (
    <div className="pl-grid">
      {cells.map((c, i) =>
        c.kind === "spacer" ? <div key={i} className="pl-spacer" /> : <Card key={i} t={c.item} span={c.span} reveal={reveal} onOpen={onOpen} onHover={onHover} />,
      )}
    </div>
  );
}

/* ---------- information drawer (desktop) and menu (phones) ---------- */
function Drawer({ mode, onClose, onSwitch }: { mode: null | "info" | "trade" | "menu"; onClose: () => void; onSwitch: (m: "info" | "trade") => void }) {
  const root = useRef<HTMLDivElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [imgI, setImgI] = useState(0);
  const open = mode !== null;
  useEffect(() => { if (!clock.current) return; const c = attachClock(clock.current, { timeZone: STUDIO.zone }); return c.kill; }, []);
  useEffect(() => {
    const el = root.current!;
    const bg = el.querySelector(".pl-dr-bg");
    const ov = el.querySelector(".pl-dr-ov");
    const items = el.querySelectorAll(".pl-dr-in");
    const r = reduced();
    gsap.killTweensOf([bg, ov, items]);
    if (open) {
      el.classList.add("is-open");
      gsap.to(bg, { scaleY: 1, duration: r ? 0 : 1.2, ease: "power3.inOut" });
      gsap.to(ov, { opacity: 0.6, duration: r ? 0 : 1.2, ease: "power3.inOut" });
      gsap.fromTo(items, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: r ? 0 : 1.2, ease: "power3.out", delay: r ? 0 : 0.48, stagger: 0.1 });
    } else {
      gsap.to(items, { autoAlpha: 0, duration: r ? 0 : 0.3 });
      gsap.to(ov, { opacity: 0, duration: r ? 0 : 0.6, ease: "power3.inOut" });
      gsap.to(bg, { scaleY: 0, duration: r ? 0 : 0.6, ease: "power3.inOut", delay: r ? 0 : 0.15, onComplete: () => el.classList.remove("is-open") });
    }
  }, [open, mode]);
  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setImgI((i) => (i + 1) % 6), 2400);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", key);
    return () => { clearInterval(id); removeEventListener("keydown", key); };
  }, [open, onClose]);
  const shots = ["p01", "p05", "p04", "p07", "p14", "p09"];
  const trade = mode === "trade";
  return (
    <div className={`pl-drawer${mode === "menu" ? " -menu" : ""}`} ref={root} aria-hidden={!open}>
      <div className="pl-dr-ov" onClick={onClose} />
      <div className="pl-dr-panel" role="dialog" aria-label={trade ? "Trade programme" : "About the studio"}>
        <div className="pl-dr-bg" />
        <div className="pl-dr-inner">
          <div className="pl-dr-mhead pl-dr-in">
            <span className="pl-dr-name">Plinth</span>
            <span className="pl-dr-clock"><span className="pl-mono" ref={clock} /> <span>{STUDIO.city}</span></span>
          </div>
          <button className="pl-dr-close" onClick={onClose}><span className="pl-plus" aria-hidden="true">+</span>{mode === "menu" ? "Close" : "(Close)"}</button>
          <div className="pl-dr-top">
            <div className="pl-dr-desc">
              <p className="pl-mono pl-dr-label pl-dr-in">{trade ? "(Trade_Programme)" : "(About_Plinth)"}</p>
              <p className="pl-dr-text pl-dr-in">{trade ? STUDIO.trade : STUDIO.about}</p>
              <nav className="pl-dr-mnav pl-dr-in" aria-label="Menu">
                <p className="pl-dr-mlabel">(Navigation)</p>
                <button onClick={() => onSwitch("trade")}>Trade</button>
                <button onClick={() => onSwitch("info")}>Information</button>
              </nav>
            </div>
            <div className="pl-dr-fin pl-dr-in">
              <p className="pl-mono pl-dr-label">(Finishes)</p>
              <ul>{MATERIALS.map((m) => <li key={m.id}>{m.name}</li>)}</ul>
            </div>
          </div>
          <div className="pl-dr-bottom">
            <p className="pl-dr-in">Collectible Furniture{"\n"}and Objects</p>
            <p className="pl-dr-in">Made In{"\n"}{STUDIO.city}</p>
            <p className="pl-dr-in pl-dr-contact"><span>Contact</span><a href={`mailto:${STUDIO.contact}`}>{STUDIO.contact}</a></p>
            <a className="pl-dr-in pl-dr-ig" href="#top" onClick={(e) => e.preventDefault()}>Instagram <span aria-hidden="true">↗</span></a>
          </div>
          <div className="pl-dr-imgs" aria-hidden="true">
            <div className="pl-dr-stack">
              {shots.map((s, i) => (
                <div key={s} className={`pl-dr-shot${i === imgI ? " is-on" : ""}`} style={{ zIndex: i === imgI ? 2 : 1 }}>
                  <img src={img(s, i % 2 ? "basalt" : "ash")} alt="" />
                </div>
              ))}
            </div>
            <div className="pl-dr-portrait"><img src={img("p07", "basalt")} alt="" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- full-screen zoom / 3D view ---------- */
function Zoom({ frames, onClose }: { frames: string[] | null; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [f, setF] = useState(0);
  const [shown, setShown] = useState<string[] | null>(null);
  useEffect(() => {
    const el = box.current!;
    gsap.killTweensOf(el);
    if (frames) {
      setShown(frames); setF(0);
      gsap.fromTo(el, { height: "0%" }, { height: "100%", duration: reduced() ? 0 : 1.2, ease: "power4.inOut" });
    } else if (shown) {
      gsap.to(el, { height: "0%", duration: reduced() ? 0 : 0.6, ease: "power4.inOut", onComplete: () => setShown(null) });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frames]);
  const onMove = (e: React.PointerEvent) => {
    if (!shown || shown.length < 2) return;
    const k = Math.min(shown.length - 1, Math.floor((e.clientX / innerWidth) * shown.length));
    setF(k);
  };
  return (
    <div className={`pl-zoom${shown ? " is-on" : ""}`} aria-hidden={!shown}>
      <div className="pl-zoom-box" ref={box} onDoubleClick={onClose} onPointerMove={onMove} data-cursor="Dbl-Click to Close">
        <div className="pl-zoom-in">
          {shown?.map((s, i) => <img key={s} src={s} alt="" style={{ opacity: i === f ? 1 : 0 }} />)}
          {shown && shown.length > 1 && <p className="pl-mono pl-zoom-hint">Move to turn the piece · {f + 1}/{shown.length}</p>}
          <button className="pl-zoom-close" onClick={onClose}>(Close)</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- finish switcher ---------- */
function Finishes({ open, piece, m, onPick, onClose }: { open: boolean; piece: Piece; m: MaterialId; onPick: (m: MaterialId) => void; onClose: () => void }) {
  const ids = MATERIALS.map((x) => x.id);
  const [cur, setCur] = useState(ids.indexOf(m));
  const drag = useRef<{ x: number; dx: number } | null>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) setCur(ids.indexOf(m)); }, [open, m]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setCur((c) => Math.min(ids.length - 1, c + 1));
      if (e.key === "ArrowLeft") setCur((c) => Math.max(0, c - 1));
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [open, onClose, ids.length]);
  if (!open) return null;
  const down = (e: React.PointerEvent) => { drag.current = { x: e.clientX, dx: 0 }; track.current!.dataset.dragging = "true"; (e.target as Element).setPointerCapture?.(e.pointerId); };
  const move = (e: React.PointerEvent) => { if (!drag.current) return; drag.current.dx = e.clientX - drag.current.x; track.current!.style.setProperty("--fdrag", `${drag.current.dx}px`); };
  const up = () => {
    const d = drag.current; drag.current = null; if (!track.current) return;
    track.current.dataset.dragging = "false"; track.current.style.setProperty("--fdrag", "0px");
    if (d && Math.abs(d.dx) > 60) setCur((c) => Math.max(0, Math.min(ids.length - 1, c + (d.dx < 0 ? 1 : -1))));
    else if (d && Math.abs(d.dx) < 4) { onPick(ids[cur]); }
  };
  return (
    <div className="pl-fin" role="dialog" aria-label="Choose a finish">
      <button className="pl-fin-close pl-mono" onClick={onClose}>(Close)</button>
      <div className="pl-fin-track" ref={track} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {ids.map((id, i) => (
          <div key={id} className="pl-fin-slide" aria-current={i === cur} style={{ ["--fc" as string]: `${(i - cur) * 104}%` }}>
            <img src={img(piece.id, id)} alt="" draggable={false} />
          </div>
        ))}
      </div>
      <p className="pl-fin-label pl-mono">{matName(ids[cur])} · {cur + 1}/{ids.length} · Click to choose</p>
    </div>
  );
}

/* ---------- piece page ---------- */
function PieceView({ id, m, onMaterial, onOpen, onZoom, onHover }: {
  id: string; m: MaterialId; onMaterial: (m: MaterialId) => void; onOpen: (t: Tile) => void; onZoom: (frames: string[]) => void; onHover: (t: Tile | null) => void;
}) {
  const piece = PIECES.find((p) => p.id === id) ?? PIECES[0];
  const [dd, setDd] = useState(false);
  const [fin, setFin] = useState(false);
  const [near, setNear] = useState<Piece | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const others = useMemo(() => { const i = PIECES.indexOf(piece); return [...PIECES.slice(i + 1), ...PIECES.slice(0, i)]; }, [piece]);
  const views = [img(piece.id, m), img(piece.id, "side"), img(piece.id, "rear"), img(piece.id, "top")];

  // spec rules draw in as they enter
  useEffect(() => {
    const lines = root.current!.querySelectorAll<HTMLElement>(".pl-spec-line");
    if (reduced()) { lines.forEach((l) => (l.style.transform = "scaleX(1)")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e, k) => {
      if (!e.isIntersecting) return;
      gsap.to(e.target, { scaleX: 1, duration: 1.2, ease: "power3.inOut", delay: k * 0.08 }); io.unobserve(e.target);
    }), { rootMargin: "0px 0px -8% 0px" });
    lines.forEach((l) => io.observe(l));
    return () => io.disconnect();
  }, [id]);

  // "More Plinths" drag rail with inertia; the card nearest the centre names itself above the rail
  useEffect(() => {
    const el = rail.current!;
    const track = el.querySelector<HTMLElement>(".pl-more-track")!;
    let x = 0, v = 0, dragging = false, lx = 0, raf = 0, moved = 0;
    const max = () => Math.max(0, track.scrollWidth - el.clientWidth);
    const apply = () => {
      x = Math.max(-max(), Math.min(0, x));
      track.style.transform = `translate3d(${x}px,0,0)`;
      const mid = el.getBoundingClientRect().left + el.clientWidth / 2;
      let best: Piece | null = null, bd = 1e9;
      track.querySelectorAll<HTMLElement>("[data-pid]").forEach((c) => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - mid); if (d < bd) { bd = d; best = PIECES.find((p) => p.id === c.dataset.pid) ?? null; } });
      setNear(best);
    };
    const loop = () => { if (!dragging) { v *= 0.93; x += v; if (Math.abs(v) < 0.1) v = 0; } apply(); raf = v || dragging ? requestAnimationFrame(loop) : 0; };
    const down = (e: PointerEvent) => { dragging = true; lx = e.clientX; v = 0; moved = 0; el.setPointerCapture(e.pointerId); if (!raf) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => { if (!dragging) return; const d = e.clientX - lx; lx = e.clientX; x += d; v = d; moved += Math.abs(d); };
    const up = () => { dragging = false; el.dataset.dragging = "false"; if (!raf) raf = requestAnimationFrame(loop); };
    const click = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("click", click, true);
    apply();
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("click", click, true); };
  }, [id]);

  const specs: [string, string][] = [["(Model)", piece.model], ["(Dimensions)", piece.dims], ["(Lead_Time)", piece.lead], ["(Place_Of_Origin)", "Portugal"], ["(Net_Weight)", piece.weight], ["(Gross_Crated_Weight)", piece.crated]];
  return (
    <div className="pl-piece" ref={root}>
      <div className="pl-stage" data-cursor="Dbl-Click to Expand" onDoubleClick={() => onZoom([img(piece.id, m)])}>
        <img src={img(piece.id, m)} alt={`${piece.model} ${piece.title.replace(/_/g, " ")} in ${matName(m)} (sample render)`} />
        <button className="pl-chip pl-mono" onClick={() => setFin(true)}>{matName(m)} <span aria-hidden="true">×</span></button>
      </div>
      <div className="pl-ph-head"><h1>{piece.model} {piece.title.replace(/_/g, " ")}</h1><span>Details</span><span className="pl-ph-scroll">Scroll</span></div>
      <div className="pl-ph-grid">
        <div className="pl-ph-details">
          <p className="pl-mono pl-ph-label">(About_Product)</p>
          <p className="pl-ph-about">{piece.about}</p>
          <dl className="pl-specs">
            {specs.map(([k, v]) => (
              <div key={k} className="pl-spec"><i className="pl-spec-line" /><dt className="pl-mono">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="pl-ph-side">
          <button className="pl-3d" onClick={() => onZoom(views)} data-cursor="Explore">
            <span className="pl-3d-arrow" aria-hidden="true">↗</span>
            <img src={img(piece.id, "side")} alt="" />
            <span className="pl-mono">(3D View)</span>
          </button>
          <div className={`pl-dd${dd ? " is-open" : ""}`}>
            <button className="pl-dd-main" onClick={() => setDd((o) => !o)} aria-expanded={dd}>
              <span className="pl-mono">Material</span><span className="pl-dd-cur">{matName(m)}</span><i className="pl-dd-arrow" />
            </button>
            <div className="pl-dd-list">
              <div>
                {MATERIALS.filter((x) => x.id !== m).map((x) => (
                  <button key={x.id} onClick={() => { setDd(false); onMaterial(x.id); }}>
                    <i className="pl-dd-bg" /><span className="pl-mono">{x.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          <a className="pl-inq pl-mono" href={`mailto:${STUDIO.contact}?subject=${encodeURIComponent(piece.model + " " + matName(m))}`}><span>Inquire about product</span></a>
          <a className="pl-tl pl-mono" href="#top" onClick={(e) => e.preventDefault()}>Tear sheet</a>
          <a className="pl-tl pl-mono" href="#top" onClick={(e) => e.preventDefault()}>Trade program</a>
        </div>
      </div>
      <section className="pl-study">
        <p className="pl-mono pl-ph-label">(Form_Study)</p>
        <div className="pl-study-grid">
          {[["side", "Side"], ["rear", "Rear three quarter"], ["top", "Top"]].map(([v, l]) => (
            <figure key={v}><div className="pl-study-img"><img src={img(piece.id, v)} alt="" loading="lazy" /></div><figcaption className="pl-mono">{l}</figcaption></figure>
          ))}
        </div>
      </section>
      <section className="pl-more">
        <div className="pl-more-head">
          <h2>More</h2><span className="pl-plus" aria-hidden="true">+</span>
          <p className="pl-more-name">{near && <><span className="pl-mono">{near.model}</span><span>{near.title.replace(/_/g, " ")}</span></>}</p>
          <h2>Plinths</h2>
        </div>
        <p className="pl-mono pl-more-cue">Drag to explore</p>
        <div className="pl-more-rail" ref={rail}>
          <div className="pl-more-track">
            {others.map((p) => (
              <a key={p.id} data-pid={p.id} className="pl-more-card" href={`?piece=${p.id}&m=${m}`} draggable={false} data-cursor="Explore"
                onClick={(e) => { e.preventDefault(); onOpen({ piece: p, m }); }} onPointerEnter={() => onHover({ piece: p, m })} onPointerLeave={() => onHover(null)}>
                <img src={img(p.id, m)} alt={`${p.model} ${p.title.replace(/_/g, " ")}`} draggable={false} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>
      <Finishes open={fin} piece={piece} m={m} onClose={() => setFin(false)} onPick={(x) => { setFin(false); onMaterial(x); }} />
    </div>
  );
}

const NOTE = (
  <p className="pl-note">Design replica for study. Plinth is a fictional studio: every piece, price, figure and detail is a sample, and the renders are original. Layout and motion after monolith.nyc.</p>
);

/* ---------- page ---------- */
export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const clockEl = useRef<HTMLSpanElement>(null);
  const pctEl = useRef<HTMLParagraphElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const wipeRef = useRef<ReturnType<typeof makeBoxWipe> | null>(null);
  const cursorRef = useRef<ReturnType<typeof crosshairCursor> | null>(null);
  const firstLoad = useRef(true);
  const [view, setView] = useState<View>({ kind: "index" });
  const [ready, setReady] = useState(false);
  const [drawer, setDrawer] = useState<null | "info" | "trade" | "menu">(null);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [hover, setHover] = useState<Tile | null>(null);
  const [zoom, setZoom] = useState<string[] | null>(null);

  // deep links (?piece=p05&m=ash) and the stored theme
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const p = q.get("piece"), m = q.get("m") as MaterialId | null;
    if (p && PIECES.some((x) => x.id === p)) setView({ kind: "piece", id: p, m: m && MATERIALS.some((x) => x.id === m) ? m : "ash" });
    try { const t = sessionStorage.getItem("plinth-theme"); if (t === "dark") setTheme("dark"); } catch { /* storage blocked */ }
  }, []);

  // chrome: cursor, clock, wipe
  useEffect(() => {
    const el = root.current!;
    cursorRef.current = crosshairCursor(el, { labels: ["Explore", "Dbl-Click to Expand", "Dbl-Click to Close"], className: "pl-cursor" });
    const c = attachClock(clockEl.current!, { timeZone: STUDIO.zone });
    wipeRef.current = makeBoxWipe(el, { left: STUDIO.wipeLeft, right: STUDIO.wipeRight, className: "pl-wipe" });
    return () => { cursorRef.current?.kill(); c.kill(); wipeRef.current?.kill(); };
  }, []);
  useEffect(() => { cursorRef.current?.set(zoom ? "Dbl-Click to Close" : null); }, [zoom]);

  // scroller per view: an endless loop on the index (the last screen clones the first), a plain one on a piece
  useEffect(() => {
    const el = root.current!;
    const r = reduced();
    let kill = () => {};
    if (!r) {
      const { lenis, kill: k } = makeLoopLenis(view.kind === "index" ? {} : { infinite: false, syncTouch: false });
      lenisRef.current = lenis; kill = k;
    } else lenisRef.current = null;
    const dupe = el.querySelector<HTMLElement>(".pl-dupe");
    const pct = attachScrollPercent(pctEl.current!, {
      progress: () => {
        const L = lenisRef.current;
        const y = L ? L.scroll : scrollY;
        const lim = view.kind === "index" && dupe ? dupe.offsetTop : document.documentElement.scrollHeight - innerHeight;
        return lim > 0 ? (((y % lim) + lim) % lim) / lim : 0;
      },
    });
    return () => { kill(); pct.kill(); lenisRef.current = null; };
  }, [view]);
  // picture wipes start once the loader has handed over
  useEffect(() => {
    if (!ready) return;
    return revealCatalogue(root.current!, { selector: ".pl-main [data-reveal]", inner: "[data-reveal-inner]" });
  }, [view, ready]);

  // first visit: slot loader that flies onto the hero wordmark
  useEffect(() => {
    if (!firstLoad.current) return;
    firstLoad.current = false;
    const el = root.current!;
    const loader = el.querySelector<HTMLElement>(".pl-loader");
    const target = el.querySelector<HTMLElement>('.pl-hero [data-wm="hero"]');
    if (!loader || !target || new URLSearchParams(location.search).get("piece")) { loader?.remove(); if (target) target.style.visibility = "visible"; setReady(true); return; }
    lenisRef.current?.stop();
    slotWordmarkLoader({
      root: loader, row: loader.querySelector(".pl-wm")!, slot: loader.querySelector(".pl-slot")!,
      imgs: Array.from(loader.querySelectorAll<HTMLElement>(".pl-slot img")), pct: loader.querySelector(".pl-ld-pct")!,
      letters: Array.from(loader.querySelectorAll<HTMLElement>(".pl-wm svg")), target,
      gap: "calc(var(--h) * 28 / 300)",
      onFly: () => setReady(true),
      onDone: () => { setReady(true); lenisRef.current?.start(); },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { try { sessionStorage.setItem("plinth-theme", theme); } catch { /* storage blocked */ } }, [theme]);
  useEffect(() => { if (drawer) lenisRef.current?.stop(); else lenisRef.current?.start(); }, [drawer]);

  const go = useCallback((v: View) => {
    const swap = () => {
      setView(v); setHover(null); setDrawer(null); setZoom(null);
      const url = v.kind === "piece" ? `?piece=${v.id}&m=${v.m}` : location.pathname;
      history.pushState(null, "", url);
      return new Promise<void>((res) => requestAnimationFrame(() => { window.scrollTo(0, 0); lenisRef.current?.scrollTo(0, { immediate: true }); requestAnimationFrame(() => res()); }));
    };
    if (wipeRef.current) wipeRef.current.run(swap); else swap();
  }, []);
  const openTile = useCallback((t: Tile) => go({ kind: "piece", id: t.piece.id, m: t.m }), [go]);
  const closeDrawer = useCallback(() => setDrawer(null), []);

  return (
    <div className={`plinth${ready ? " is-ready" : ""}`} data-theme={theme} ref={root} id="top">
      <header className="pl-nav">
        <div className="pl-nav-l">
          <a className="pl-nav-title" href="?" onClick={(e) => { e.preventDefault(); if (view.kind !== "index") go({ kind: "index" }); else lenisRef.current?.scrollTo(0); }}>Plinth</a>
          <p className="pl-nav-clock"><span className="pl-mono" ref={clockEl} /> <span>{STUDIO.city}</span></p>
          <p className="pl-nav-pct" ref={pctEl}>00%</p>
          {hover && <p className="pl-nav-hover"><span>{hover.piece.model}</span><span>{upper(hover.piece.title)}</span></p>}
        </div>
        <div className="pl-nav-r">
          <button className="pl-nav-link -trade" onClick={() => setDrawer("trade")}>Trade</button>
          <button className="pl-nav-link -info" onClick={() => setDrawer("info")}>Information</button>
          <button className="pl-nav-link -menu" onClick={() => setDrawer("menu")}>Menu</button>
          <button className="pl-dot" aria-label={theme === "light" ? "Turn on dark theme" : "Turn on light theme"} onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}><i /></button>
        </div>
      </header>

      <main className="pl-main">
        {view.kind === "index" ? (
          <>
            <section className="pl-hero"><Wordmark id="hero" hidden={!ready} /><Grid reveal onOpen={openTile} onHover={setHover} />{NOTE}</section>
            <section className="pl-dupe" aria-hidden="true"><Wordmark id="dupe" /><Grid reveal={false} onOpen={openTile} onHover={setHover} limit={12} /></section>
          </>
        ) : (
          <>
            <PieceView key={view.id} id={view.id} m={view.m} onMaterial={(m) => { setView({ ...view, m }); history.replaceState(null, "", `?piece=${view.id}&m=${m}`); }} onOpen={openTile} onZoom={setZoom} onHover={setHover} />
            {NOTE}
          </>
        )}
      </main>

      <div className="pl-loader" aria-hidden="true">
        <div className="pl-wm">
          <WordLeft id="ld" />
          <span className="pl-slot"><span className="pl-slot-in">{["p01", "p03", "p07", "p02", "p14", "p15", "p04", "p12"].map((s, i) => <img key={s} src={img(s, i % 3 === 1 ? "basalt" : i % 3 === 2 ? "trav" : "ash")} alt="" />)}</span></span>
          <WordRight />
        </div>
        <p className="pl-mono pl-ld-label" data-loader-label="">(Loading)</p>
        <p className="pl-mono pl-ld-pct" data-loader-label="">00%</p>
      </div>

      <Drawer mode={drawer} onClose={closeDrawer} onSwitch={(m) => setDrawer(m)} />
      <Zoom frames={zoom} onClose={() => setZoom(null)} />
    </div>
  );
}
