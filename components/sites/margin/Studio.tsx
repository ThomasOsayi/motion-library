"use client";
import { useEffect, useRef, useState } from "react";
import { ENTRIES, STUDIO_NAV, STUDIO_TABS, type Entry } from "./content";

/* A small interactive mock of the CMS editor, drawn at a fixed 1014x634 design size and scaled
   to its frame. Sample data only. */

const W = 1014;
const H = 634;

function Icon({ name }: { name: string }) {
  const p: Record<string, string> = {
    home: "M3 8.5 8 4l5 4.5V13H3z",
    doc: "M4 2.5h5l3 3V13.5H4zM9 2.5v3h3",
    stack: "M2.5 5 8 2.5 13.5 5 8 7.5zM2.5 8 8 10.5 13.5 8M2.5 11 8 13.5 13.5 11",
    puzzle: "M3 6h2.5a1.5 1.5 0 1 1 3 0H11v2.5a1.5 1.5 0 1 1 0 3V13H3z",
    card: "M2.5 4h11v8h-11zM2.5 6.5h11",
    gear: "M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6l1.4 1.4M11 11l1.4 1.4M3.6 12.4 5 11M11 5l1.4-1.4",
    shield: "M8 2 13 4v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6V4z",
    list: "M3 3.5h10v9H3zM5 6h6M5 8h6M5 10h4",
    tag: "M2.5 2.5h5l6 6-5 5-6-6zM5 5h.01",
    hash: "M5.5 2.5 4.5 13.5M11.5 2.5l-1 11M2.5 6h11M2 10h11",
    rocket: "M9.5 2.5c2 0 4 2 4 4L8 12 4 8zM4 8l-1.5 3.5L4 13M8 12l-3.5 1.5",
    warn: "M8 2.5 14 13H2zM8 6.5v3M8 11.2v.01",
    search: "M7 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM10 10l3.5 3.5",
    chat: "M2.5 3h11v7.5H6L3 13v-2.5h-.5z",
    monitor: "M2 3h12v8H2zM6 13.5h4",
    sun: "M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 1.5v1.5M8 13v1.5M1.5 8H3M13 8h1.5",
    moon: "M12.5 9.5A5 5 0 0 1 6.5 3.5a5 5 0 1 0 6 6z",
    help: "M8 2.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zM6.5 6.5a1.5 1.5 0 1 1 2 1.4c-.4.2-.5.5-.5 1V9.5M8 11.3v.01",
    user: "M8 3a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 13.5c.8-2.4 2.7-3.5 5-3.5s4.2 1.1 5 3.5",
    chev: "M6 4l4 4-4 4",
  };
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={p[name] ?? p.doc} />
    </svg>
  );
}

export default function Studio() {
  const frame = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState("Journal/Entries");
  const [tab, setTab] = useState("Outline");
  const [entries, setEntries] = useState<Entry[]>(ENTRIES);
  const [hover, setHover] = useState<string | null>(null);
  const userTouched = useRef(false);

  // scale the fixed-size app into the frame
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // demo cursor: wanders the sidebar, opens an entry, publishes, closes. Stops once the visitor clicks.
  useEffect(() => {
    const c = cursor.current;
    const root = app.current;
    if (!c || !root) return;
    let alive = true;
    const at = (sel: string) => {
      const t = root.querySelector<HTMLElement>(sel);
      if (!t) return null;
      const r = t.getBoundingClientRect();
      const o = root.getBoundingClientRect();
      const s = o.width / W;
      return { x: (r.left - o.left + r.width * 0.35) / s, y: (r.top - o.top + r.height * 0.6) / s };
    };
    const move = (sel: string) => {
      const p = at(sel);
      if (p) c.style.transform = `translate(${p.x}px, ${p.y}px)`;
      return !!p;
    };
    const steps: [number, () => void][] = [
      [900, () => move('[data-nav="Journal/Drafts"]')],
      [800, () => (move('[data-nav="Journal/Tags"]'), setHover("Journal/Tags"))],
      [900, () => (move('[data-entry="1"]'), setHover(null))],
      [700, () => setOpen(1)],
      [1300, () => move('[data-act="publish"]')],
      [900, () => move('[data-entry="0"]')],
      [800, () => setOpen(0)],
      [1500, () => move('[data-tab="Metrics"]')],
      [900, () => (setTab("Metrics"), setOpen(null))],
      [1400, () => (move('[data-tab="Outline"]'), setTab("Outline"))],
      [900, () => move('[data-nav="Journal/Entries"]')],
    ];
    let i = 0;
    let to = 0;
    const run = () => {
      if (!alive || userTouched.current) return;
      const [d, f] = steps[i % steps.length];
      to = window.setTimeout(() => {
        if (!alive || userTouched.current) return;
        f();
        i++;
        run();
      }, d);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !to) run();
    });
    io.observe(root);
    return () => {
      alive = false;
      clearTimeout(to);
      io.disconnect();
    };
  }, []);

  const touch = () => {
    userTouched.current = true;
    if (cursor.current) cursor.current.style.opacity = "0";
  };
  const entry = open !== null ? entries[open] : null;

  return (
    <div className="studio" ref={frame} style={{ height: H * scale }}>
      <div className="studio-clip">
        <div className="studio-app" ref={app} style={{ width: W, height: H, transform: `scale(${scale})` }} onPointerDown={touch}>
          <div className="st-rail">
            <span className="st-avatar">mg<i /></span>
            <Icon name="home" />
            <Icon name="search" />
            <Icon name="chat" />
            <span className="st-rail-gap" />
            <Icon name="monitor" />
            <span className="st-rail-on"><Icon name="sun" /></span>
            <Icon name="moon" />
            <span className="st-rail-sp" />
            <Icon name="help" />
            <Icon name="user" />
          </div>
          <div className="st-main">
            <div className="st-top">
              <span className="st-proj"><b>m</b> Margin · Website</span>
              <span className="st-plus">+</span>
              <span className="st-k"><Icon name="search" /> ⌘ K</span>
              <nav className="st-tabs">
                {STUDIO_TABS.map((t) => (
                  <button key={t} data-tab={t} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>
                    {t}
                    {t === "Review" && <em>2</em>}
                  </button>
                ))}
              </nav>
              <span className="st-dot" />
              <span className="st-chat"><Icon name="chat" /> Chat</span>
            </div>
            <div className={`st-body ${entry ? "has-entry" : ""}`}>
              <aside className="st-side">
                <h4>Outline</h4>
                {STUDIO_NAV.map((g) => (
                  <div key={g.group} className="st-group">
                    <p>{g.group}</p>
                    {g.items.map((it) => {
                      const id = `${g.group}/${it.label}`;
                      return (
                        <button
                          key={id}
                          data-nav={id}
                          className={`${active === id ? "on" : ""} ${hover === id ? "hov" : ""}`}
                          onClick={() => (setActive(id), setOpen(null))}
                        >
                          <Icon name={it.icon} />
                          <span>{it.label}</span>
                          {it.more && <span className="st-chev"><Icon name="chev" /></span>}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </aside>
              <section className="st-list">
                {tab === "Metrics" ? (
                  <div className="st-metrics">
                    <h4>Reads this week</h4>
                    <div className="st-bars">
                      {[38, 52, 44, 71, 63, 88, 76].map((v, i) => (
                        <i key={i} style={{ height: `${v}%` }} />
                      ))}
                    </div>
                    <p>Cookie-free counts, sample data.</p>
                  </div>
                ) : (
                  <>
                    <h4>
                      Entries <span>{entries.length}</span>
                    </h4>
                    {entries.map((e, i) => (
                      <button key={e.slug} data-entry={i} className={open === i ? "on" : ""} onClick={() => setOpen(i)}>
                        <span className="st-t">{e.title}</span>
                        <span className="st-m">
                          {e.cat} · {e.date}
                        </span>
                        <span className={`st-badge ${e.status === "Draft" ? "draft" : ""}`}>{e.status}</span>
                      </button>
                    ))}
                  </>
                )}
              </section>
              {entry && (
                <section className="st-edit">
                  <label>Title <i>*</i></label>
                  <div className="st-in big">{entry.title}</div>
                  <label>Slug <i>*</i></label>
                  <div className="st-in mono">{entry.slug}</div>
                  <label>Date <i>*</i></label>
                  <div className="st-in">{entry.date}</div>
                  <label>Section</label>
                  <span className="st-chip">{entry.cat}</span>
                  <label>Tags</label>
                  <span className="st-chip">agents</span>
                  <label>Summary</label>
                  <div className="st-in area">A short sample summary for this entry. Edits here are not stored.</div>
                  <div className="st-foot">
                    <span>Last edited {entry.date}</span>
                    <button className="st-save">Save</button>
                    <button
                      className="st-pub"
                      data-act="publish"
                      onClick={() =>
                        setEntries((list) => list.map((x, i) => (i === open ? { ...x, status: "Published" } : x)))
                      }
                    >
                      Publish
                    </button>
                    <span className="st-more">···</span>
                  </div>
                </section>
              )}
            </div>
          </div>
          <div className="st-toast">
            Browse the outline <span>· Open a journal entry</span>
          </div>
          <div className="st-cursor" ref={cursor} aria-hidden="true">
            <svg viewBox="0 0 14 20"><path d="M1 1 L1 16.5 L5 12.8 L8 19 L10.6 17.8 L7.7 11.7 L13 11.7 Z" /></svg>
          </div>
        </div>
      </div>
    </div>
  );
}
