"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import type { Replica } from "@/lib/library";
import { countUp } from "@/lib/patterns/count-up";
import { rowPreview } from "@/lib/patterns/row-preview";
import { WINGS, wingOf, spineOf, rand, type WingId } from "./books";

gsap.registerPlugin(ScrollTrigger);

export type PatternRef = { id: string; name: string; feel: string; cost: string; group: string; demo: string | null };

const host = (u: string) => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return u; } };
const fmtDate = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase();

type Book = Replica & { no: number; wing: WingId };

// small CSS-drawn objects that fill the shelves between books
function Decor({ kind }: { kind: number }) {
  if (kind === 0) return <span className="dc dc-plant" aria-hidden="true"><i /><i /><i /><i /><b /></span>;
  if (kind === 1) return <span className="dc dc-stack" aria-hidden="true"><i /><i /><i /></span>;
  if (kind === 2) return <span className="dc dc-globe" aria-hidden="true"><i /><b /></span>;
  if (kind === 3) return <span className="dc dc-glass" aria-hidden="true"><i /><b /></span>;
  return <span className="dc dc-end" aria-hidden="true" />;
}

// spine width is fixed per book, so shelves can be packed before render
const spineW = (b: { slug: string; name: string }) => Math.round(Math.min(78, Math.max(44, 34 + b.name.length * 2.4)) + rand(b.slug, 2) * 8);
const GAP = 3;
const DECOR = 110; // room kept on each shelf for a plant, globe or bookend

type ShelfRow = { wing: WingId; part: number; parts: number; books: Book[] };

// split one section into as few shelves as fit, then even them out
function packWing(wing: WingId, list: Book[], cap: number): ShelfRow[] {
  const total = list.reduce((t, b) => t + spineW(b) + GAP, 0);
  const n = Math.max(1, Math.ceil(total / Math.max(200, cap - DECOR)));
  const rows: ShelfRow[] = [];
  const per = total / n;
  let cur: Book[] = [], acc = 0;
  list.forEach((b, i) => {
    const w = spineW(b) + GAP;
    if (cur.length && rows.length < n - 1 && acc + w / 2 > per * (rows.length + 1)) { rows.push({ wing, part: rows.length, parts: n, books: cur }); cur = []; }
    cur.push(b); acc += w;
    if (i === list.length - 1) rows.push({ wing, part: rows.length, parts: n, books: cur });
  });
  if (!rows.length) rows.push({ wing, part: 0, parts: 1, books: [] });
  return rows.map((r) => ({ ...r, parts: rows.length }));
}

function BookSpine({ b, newest, onOpen, dim, idx }: { b: Book; newest: boolean; onOpen: (b: Book, el: HTMLElement) => void; dim: boolean; idx: number }) {
  const s = spineOf(b.slug);
  const w = spineW(b);
  const h = Math.round(80 + rand(b.slug, 3) * 18); // % of shelf height
  const lean = !dim && rand(b.slug, 4) > 0.88 ? -4 : 0;
  return (
    <button
      className={`bk bk--${s.font}${dim ? " is-dim" : ""}`}
      style={{ "--w": `${w}px`, "--h": `${h}%`, "--bg": s.bg, "--ink": s.ink, "--band": s.band ?? s.ink, "--lean": `${lean}deg`, "--i": idx } as React.CSSProperties}
      onClick={(e) => onOpen(b, e.currentTarget)}
      aria-label={`${b.name}, ${b.category}. Open`}
      data-slug={b.slug}
    >
      <span className="bk__body">
        <span className="bk__spine">
          <span className="bk__band" />
          <span className="bk__title">{b.name}</span>
          <span className="bk__band bk__band--b" />
          <span className="bk__no">{String(b.no).padStart(2, "0")}</span>
        </span>
        <span className="bk__top" />
        <span className="bk__cover"><img src={b.thumb} alt="" loading="lazy" /></span>
        <span className="bk__pages" />
      </span>
      {newest && <span className="bk__ribbon" aria-label="New arrival" />}
    </button>
  );
}

function Bay({ rows, side, counts, dimmed, newest, onOpen, frame, cap }: { rows: ShelfRow[]; side: "l" | "r"; cap: number; counts: Record<string, number>; dimmed: Set<string>; newest: string; onOpen: (b: Book, el: HTMLElement) => void; frame?: string }) {
  return (
    <div className={`ml-bay ml-bay--${side}`}>
      <div className="ml-crown"><span>{side === "l" ? "Section I" : "Section II"}</span></div>
      {rows.map((r, si) => {
        const wname = WINGS.find((w) => w.id === r.wing)!.name;
        const k = si + (side === "l" ? 0 : 2);
        const used = r.books.reduce((t, b) => t + spineW(b) + GAP, 0) + DECOR;
        const free = cap - used;
        return (
          <div key={`${r.wing}-${r.part}`} className="ml-shelf">
            <div className="ml-shelf__row">
              {k % 2 === 0 && <Decor kind={k % 4} />}
              {r.books.map((b, i) => <BookSpine key={b.slug} b={b} idx={i} newest={b.added === newest} onOpen={onOpen} dim={dimmed.has(b.slug)} />)}
              <Decor kind={4} />
              {k % 2 === 1 && <Decor kind={(k + 1) % 4} />}
              {free > 170 && <Decor kind={k % 2 === 0 ? 1 : 3} />}
              {free > 300 && <Decor kind={k % 2 === 0 ? 3 : 2} />}
            </div>
            <div className="ml-plank"><span className="ml-plate">{wname} {r.part === 0 ? <small>{counts[r.wing]}</small> : <small>cont.</small>}</span></div>
          </div>
        );
      })}
      {frame !== undefined && (
        <div className="ml-shelf ml-shelf--decor">
          <div className="ml-shelf__row"><Decor kind={2} /><Decor kind={1} /><span className="ml-frame"><img src={frame} alt="" /></span><Decor kind={0} /><Decor kind={3} /></div>
          <div className="ml-plank"><span className="ml-plate">Reading corner</span></div>
        </div>
      )}
    </div>
  );
}

export default function Shelf({ replicas, patterns }: { replicas: Replica[]; patterns: PatternRef[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [wing, setWing] = useState<WingId | "all">("all");
  const [open, setOpen] = useState<Book | null>(null);
  const [drawer, setDrawer] = useState<string | null>(null);
  const [motion, setMotion] = useState(true);
  const fromEl = useRef<HTMLElement | null>(null);
  const readerTl = useRef<gsap.core.Timeline | null>(null);

  const books: Book[] = useMemo(() => replicas.map((r, i) => ({ ...r, no: i + 1, wing: wingOf(r.slug, r.category) })), [replicas]);
  const newest = useMemo(() => books.reduce((m, b) => (b.added > m ? b.added : m), ""), [books]);
  const groups = useMemo(() => [...new Set(patterns.map((p) => p.group))], [patterns]);
  const thumbOf = useMemo(() => Object.fromEntries(replicas.map((r) => [r.slug, r.thumb])), [replicas]);
  const nameOf = useMemo(() => Object.fromEntries(replicas.map((r) => [r.slug, r.name])), [replicas]);
  const stamps = useMemo(() => {
    const m = new Map<string, number>(); books.forEach((b) => m.set(b.added, (m.get(b.added) || 0) + 1));
    return [...m.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  }, [books]);

  const match = (b: Book) => {
    if (wing !== "all" && b.wing !== wing) return false;
    const t = q.trim().toLowerCase(); if (!t) return true;
    const extra = [WINGS.find((w) => w.id === b.wing)?.name ?? "", /barber|beauty|tattoo|skincare/i.test(b.category) ? "salon" : "", /restaurant|pizz|caf|coffee|food/i.test(b.category) ? "restaurant food" : ""];
    return [b.name, b.category, host(b.reference), ...b.techniques, ...b.stack, ...extra].join(" ").toLowerCase().includes(t);
  };
  const hits = books.filter(match).length;
  const dimmed = new Set(books.filter((b) => !match(b)).map((b) => b.slug));

  // shelves: each section packs into as many shelves as the bay width needs,
  // then sections split across the two bookcases so their heights match
  const [cap, setCap] = useState(620);
  const [cols, setCols] = useState(2);
  const [packedReady, setPackedReady] = useState(false);
  const counts = useMemo(() => Object.fromEntries(WINGS.map((w) => [w.id, books.filter((b) => b.wing === w.id).length])), [books]);
  const packed = useMemo(() => WINGS.map((w) => packWing(w.id, books.filter((b) => b.wing === w.id), cap)), [books, cap]);
  const [leftRows, rightRows] = useMemo(() => {
    if (cols === 1) return [packed.flat(), [] as ShelfRow[]];
    // fill the left case shelf by shelf, carry on in the right one (which also holds the reading corner)
    const all = packed.flat();
    const half = Math.ceil((all.length + 1) / 2);
    return [all.slice(0, half), all.slice(half)];
  }, [packed, cols]);

  useEffect(() => {
    try { if (localStorage.getItem("ml-motion") === "off") setMotion(false); } catch { /* storage blocked */ }
  }, []);

  // measure how much shelf a bay really has; phones keep one long swipeable shelf per section
  useEffect(() => {
    const room = root.current!.querySelector<HTMLElement>(".ml-room")!;
    const measure = () => {
      const w = room.clientWidth;
      if (innerWidth <= 820) { setCols(1); setCap(100000); return; }
      const two = innerWidth > 1100;
      setCols(two ? 2 : 1);
      const caseW = Math.min(two ? 1400 : 760, w);
      const bayW = two ? (caseW - 26) / 2 : caseW;
      setCap(Math.floor(bayW - 44 - 20 - 8));
    };
    measure(); setPackedReady(true);
    const ro = new ResizeObserver(measure); ro.observe(room);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const R = root.current!;
    const RM = !motion || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const kills: (() => void)[] = [];
    let lenis: Lenis | null = null;
    if (FINE && !RM) {
      lenis = new Lenis({ duration: 1.15 });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
      kills.push(() => { gsap.ticker.remove(tick); lenis!.destroy(); });
    }
    (window as unknown as { __mlLenis?: Lenis | null }).__mlLenis = lenis;

    kills.push(countUp(R, { duration: 1.6 }));

    // lamp + gentle camera tilt follow the pointer over the stacks
    const stacks = R.querySelector<HTMLElement>(".ml-stacks")!;
    const st = { rx: 0, ry: 0 };
    const apply = () => { stacks.style.setProperty("--rx", `${st.rx.toFixed(2)}deg`); stacks.style.setProperty("--ry", `${st.ry.toFixed(2)}deg`); };
    const move = (e: PointerEvent) => {
      const r = stacks.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      stacks.style.setProperty("--lx", `${(x * 100).toFixed(1)}%`); stacks.style.setProperty("--ly", `${(y * 100).toFixed(1)}%`);
      if (!RM) gsap.to(st, { ry: (x - 0.5) * 5, rx: 3 - (y - 0.5) * 3, duration: 1.2, ease: "power3.out", onUpdate: apply, overwrite: true });
    };
    if (FINE) { stacks.addEventListener("pointermove", move); kills.push(() => stacks.removeEventListener("pointermove", move)); }

    const ctx = gsap.context(() => {
      if (RM) return;
      gsap.from(".ml-hero__k, .ml-hero h1 .ml-ln > span, .ml-hero__p, .ml-stats > *, .ml-desk", { yPercent: 40, autoAlpha: 0, duration: 1.2, stagger: 0.06, ease: "expo.out", delay: 0.1 });
      gsap.from(".ml-drawer", { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: ".ml-cabinet", start: "top 80%" } });
      gsap.from(".ml-card-lib", { rotate: -8, y: 80, autoAlpha: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".ml-foot", start: "top 85%" } });
    }, R);
    kills.push(() => ctx.revert());

    // header: solid after the hero
    const hdr = R.querySelector<HTMLElement>(".ml-hdr")!;
    const onScroll = () => hdr.classList.toggle("is-solid", scrollY > 60);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    kills.push(() => removeEventListener("scroll", onScroll));

    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return; const t = a.hash.length > 1 ? R.querySelector<HTMLElement>(a.hash) : null; if (!t) return;
      e.preventDefault(); if (lenis) lenis.scrollTo(t, { duration: 1.4, offset: -70 }); else t.scrollIntoView({ behavior: RM ? "auto" : "smooth" });
    };
    R.addEventListener("click", onAnchor); kills.push(() => R.removeEventListener("click", onAnchor));
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => kills.forEach((k) => k());
  }, [motion]);

  // books slide onto their shelves the first time each shelf comes into view;
  // rebuilt whenever the shelves are repacked for a new width
  useEffect(() => {
    if (!packedReady) return;
    const R = root.current!;
    const RM = !motion || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".ml-shelf").forEach((sh) => {
        gsap.from(sh.querySelectorAll(".bk, .dc"), { z: 160, y: -30, autoAlpha: 0, duration: 1, stagger: 0.04, ease: "power3.out", scrollTrigger: { trigger: sh, start: "top 85%", once: true } });
      });
    }, R);
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [packedReady, cap, cols, motion]);

  // catalog: photo preview of the demo replica follows the cursor over the index cards
  useEffect(() => {
    if (!drawer) return;
    const tray = root.current!.querySelector<HTMLElement>(".ml-tray");
    if (!tray) return;
    return rowPreview(tray, { rows: "[data-preview]", size: [240, 150], radius: 6, className: "ml-preview" });
  }, [drawer]);

  // reader: the book rises from the shelf and its cover swings open
  useEffect(() => {
    const l = (window as unknown as { __mlLenis?: Lenis | null }).__mlLenis;
    document.documentElement.classList.toggle("ml-locked", !!open);
    if (l) (open ? l.stop() : l.start());
    if (!open) return;
    const R = root.current!;
    const RM = !motion || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const book = R.querySelector<HTMLElement>(".rd-book")!, cover = R.querySelector<HTMLElement>(".rd-cover")!;
    const wide = innerWidth >= 820;
    readerTl.current?.kill();
    const tl = gsap.timeline();
    tl.fromTo(".rd-scrim", { autoAlpha: 0 }, { autoAlpha: 1, duration: RM ? 0 : 0.4 }, 0);
    if (wide) {
      const r = fromEl.current?.getBoundingClientRect();
      const c = book.getBoundingClientRect();
      const dx = r ? r.left + r.width / 2 - (c.left + c.width / 4) : 0, dy = r ? r.top + r.height / 2 - (c.top + c.height / 2) : 200;
      gsap.set(book, { xPercent: -25 });
      gsap.set(cover, { rotateY: 0 });
      tl.fromTo(book, { x: dx, y: dy, scale: 0.18, rotateY: -60, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, rotateY: 0, autoAlpha: 1, duration: RM ? 0 : 0.9, ease: "expo.out" }, 0)
        .to(cover, { rotateY: -178, duration: RM ? 0 : 1.1, ease: "power3.inOut" }, RM ? 0 : 0.55)
        .to(book, { xPercent: 0, duration: RM ? 0 : 1.1, ease: "power3.inOut" }, RM ? 0 : 0.55)
        .fromTo(".rd-page > *", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: RM ? 0 : 0.5 }, RM ? 0 : 1.2);
    } else {
      gsap.set(book, { xPercent: 0 }); gsap.set(cover, { rotateY: 0 });
      tl.fromTo(book, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: RM ? 0 : 0.6, ease: "power3.out" }, 0)
        .fromTo(".rd-page > *", { autoAlpha: 0 }, { autoAlpha: 1, stagger: 0.04, duration: RM ? 0 : 0.4 }, 0.2);
    }
    readerTl.current = tl;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open?.slug, motion]);

  const openBook = (b: Book, el: HTMLElement) => { fromEl.current = el; setOpen(b); };
  const close = () => {
    const RM = !motion || matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!readerTl.current || RM) { setOpen(null); return; }
    readerTl.current.timeScale(1.8).reverse().eventCallback("onReverseComplete", () => setOpen(null));
  };
  const step = (d: number) => {
    if (!open) return;
    const list = books.filter(match); const i = list.findIndex((x) => x.slug === open.slug);
    const nb = list[(i + d + list.length) % list.length];
    fromEl.current = root.current!.querySelector<HTMLElement>(`[data-slug="${nb.slug}"]`);
    setOpen(nb);
  };
  const toggleMotion = () => { setMotion((m) => { try { localStorage.setItem("ml-motion", m ? "off" : "on"); } catch { /* */ } return !m; }); };

  const groupCount = (g: string) => patterns.filter((p) => p.group === g).length;

  return (
    <div className={`ml${motion ? "" : " no-motion"}`} ref={root}>
      <header className="ml-hdr">
        <a href="#top" className="ml-brand"><span className="ml-brand__plate">ML</span> Motion Library</a>
        <nav>
          <a href="#stacks">The stacks</a>
          <a href="#catalog">Card catalog</a>
          <a href="/parts">Parts bin</a>
          <a href="https://github.com/ThomasOsayi/motion-library" target="_blank" rel="noreferrer">GitHub ↗</a>
          <button className="ml-motion" onClick={toggleMotion} aria-pressed={!motion}>{motion ? "Motion on" : "Motion off"}</button>
        </nav>
      </header>

      <main id="top">
        <section className="ml-hero">
          <p className="ml-hero__k">Reading room · Est. 2026</p>
          <h1><span className="ml-ln"><span>The Motion</span></span><span className="ml-ln"><span><em>Library</em></span></span></h1>
          <p className="ml-hero__p">Award-level websites, rebuilt one to one with new brands and copy, shelved by the kind of client they suit. Pull a book to read it. The card catalog indexes every reusable pattern.</p>
          <div className="ml-stats">
            <span><b data-count={replicas.length}>{replicas.length}</b> volumes</span>
            <span><b data-count={patterns.length}>{patterns.length}</b> patterns</span>
            <span><b data-count={WINGS.length}>{WINGS.length}</b> sections</span>
          </div>
          <div className="ml-desk">
            <label className="ml-search">
              <span>Ask the librarian</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="restaurant, pinned scroll, salon, WebGL…" />
              <em>{q || wing !== "all" ? `${hits} of ${books.length}` : ""}</em>
            </label>
            <div className="ml-wings" role="tablist" aria-label="Sections">
              <button role="tab" aria-selected={wing === "all"} className={wing === "all" ? "is-on" : ""} onClick={() => setWing("all")}>All</button>
              {WINGS.map((w) => <button key={w.id} role="tab" aria-selected={wing === w.id} className={wing === w.id ? "is-on" : ""} onClick={() => setWing(w.id)}>{w.name}</button>)}
            </div>
          </div>
        </section>

        <section className="ml-stacks" id="stacks" aria-label="Bookshelves">
          <div className="ml-room">
            <div className="ml-case">
              <Bay rows={leftRows} cap={cap} side="l" counts={counts} dimmed={dimmed} newest={newest} onOpen={openBook} frame={cols === 1 ? books[books.length - 1]?.thumb ?? "" : undefined} />
              {cols === 2 && <Bay rows={rightRows} cap={cap} side="r" counts={counts} dimmed={dimmed} newest={newest} onOpen={openBook} frame={books[books.length - 1]?.thumb ?? ""} />}
            </div>
          </div>
          <div className="ml-lamp" aria-hidden="true" />
          <p className="ml-hint"><span className="ml-hint--fine">Hover to pull a book forward. Click to open it. ← → turn between books while reading.</span><span className="ml-hint--touch">Swipe along a shelf. Tap a book to open it.</span></p>
        </section>

        <section className="ml-catalog" id="catalog">
          <div className="ml-catalog__head">
            <h2>Card <em>catalog</em></h2>
            <p>Every pattern the library has built, filed by drawer. Each card names where the code lives and which book shows it in use.</p>
          </div>
          <div className="ml-cabinet">
            {groups.map((g, i) => (
              <button key={g} className={`ml-drawer${drawer === g ? " is-open" : ""}`} onClick={() => setDrawer(drawer === g ? null : g)} aria-expanded={drawer === g}>
                <span className="ml-drawer__label"><small>Drawer {["I", "II", "III", "IV", "V", "VI"][i] ?? i + 1}</small>{g}<i>{groupCount(g)} cards</i></span>
                <span className="ml-drawer__pull" />
              </button>
            ))}
          </div>
          {drawer && (
            <div className="ml-tray" key={drawer}>
              <div className="ml-tray__track">
                {patterns.filter((p) => p.group === drawer).map((p, i) => {
                  const card = (
                    <>
                      <span className="ml-ic__no">{drawer.slice(0, 1).toUpperCase()}.{String(i + 1).padStart(3, "0")}</span>
                      <b>{p.id}</b>
                      <span className="ml-ic__name">{p.name}</span>
                      {p.feel && <span className="ml-ic__feel">For: {p.feel}</span>}
                      <span className="ml-ic__foot">{p.cost && <i>{p.cost}</i>}{p.demo ? <u>See it in {nameOf[p.demo]} →</u> : <u>No demo yet</u>}</span>
                    </>
                  );
                  return p.demo ? (
                    <Link key={p.id} href={`/sites/${p.demo}`} className="ml-ic" data-preview={thumbOf[p.demo]} style={{ "--r": `${(rand(p.id) - 0.5) * 3}deg` } as React.CSSProperties}>{card}</Link>
                  ) : (
                    <div key={p.id} className="ml-ic" style={{ "--r": `${(rand(p.id) - 0.5) * 3}deg` } as React.CSSProperties}>{card}</div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="ml-foot">
        <div className="ml-card-lib">
          <div className="ml-card-lib__head"><b>Motion Library</b><span>Borrower&apos;s card · HNO Consulting</span></div>
          <table>
            <thead><tr><th>Date shelved</th><th>Volumes</th><th>Running total</th></tr></thead>
            <tbody>
              {stamps.map(([d, n], i) => (
                <tr key={d}><td><span className="ml-stamp" style={{ "--r": `${(rand(d) - 0.5) * 8}deg` } as React.CSSProperties}>{fmtDate(d)}</span></td><td>{n}</td><td>{stamps.slice(0, i + 1).reduce((s, x) => s + x[1], 0)}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="ml-card-lib__fine">Internal reference library. Brands, copy and photography in every volume are original or from Unsplash.</p>
        </div>
      </footer>

      {open && (
        <div className="rd" role="dialog" aria-modal="true" aria-label={open.name}>
          <div className="rd-scrim" onClick={close} />
          <div className="rd-stage">
            <div className="rd-book" style={{ "--cbg": spineOf(open.slug).bg, "--cink": spineOf(open.slug).ink } as React.CSSProperties}>
              <div className="rd-page rd-page--r">
                <p className="rd-k">No. {String(open.no).padStart(2, "0")} · {open.category}</p>
                <h3>{open.name}</h3>
                <p className="rd-ref">After <a href={open.reference} target="_blank" rel="noreferrer">{host(open.reference)} ↗</a></p>
                <ul className="rd-tech">{open.techniques.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="rd-stack">{open.stack.join(" · ")}</p>
                <div className="rd-actions">
                  <Link href={`/sites/${open.slug}`} className="rd-go">Read this volume →</Link>
                  <span className="rd-date">Shelved {fmtDate(open.added)}</span>
                </div>
              </div>
              <div className="rd-cover">
                <div className="rd-cover__front">
                  <span className="rd-cover__frame"><img src={open.thumb} alt="" /></span>
                  <b>{open.name}</b>
                  <small>The Motion Library · No. {String(open.no).padStart(2, "0")}</small>
                </div>
                <div className="rd-cover__back rd-page">
                  <img src={open.thumb} alt={`${open.name} preview`} />
                  <p className="rd-ex">Ex libris · {WINGS.find((w) => w.id === open.wing)?.name}</p>
                </div>
              </div>
            </div>
            <div className="rd-nav">
              <button onClick={() => step(-1)} aria-label="Previous book">←</button>
              <button onClick={close} aria-label="Close">Return to shelf</button>
              <button onClick={() => step(1)} aria-label="Next book">→</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
