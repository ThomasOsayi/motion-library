"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

export type Part = {
  id: string; kind: "module" | "embedded"; role: string; group: string; desc: string; summary: string; usage: string;
  cost: "light" | "medium" | "heavy"; costNote: string; mobile: string; file: string; demos: string[]; usedBy: string[];
  exports: string[]; industries: string[]; moods: string[];
};

const ROLES: [string, string, string][] = [
  ["signature", "Heroes & backdrops", "The one moment people remember"],
  ["section", "Scroll sections", "Where the real content lives"],
  ["chrome", "Navigation & chrome", "Menus, cards, buttons, footers"],
  ["type", "Type", "Headlines that move"],
  ["micro", "Cursors & small stuff", "Finishing touches"],
];
const INDUSTRIES = ["food", "local", "hospitality", "commerce", "software", "luxury", "culture"];
const MOODS = ["calm", "playful", "editorial", "bold", "technical", "luxe"];
const COST_RANK = { light: 0, medium: 1, heavy: 2 } as const;
const hue = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

export default function PartsBin({ parts, thumbs }: { parts: Part[]; thumbs: Record<string, string> }) {
  const root = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");
  const [cost, setCost] = useState("all");
  const [kind, setKind] = useState("all");
  const [ind, setInd] = useState("all");
  const [open, setOpen] = useState<Part | null>(null);
  // orchestrator bench
  const [bInd, setBInd] = useState("local");
  const [bMood, setBMood] = useState<string[]>(["calm"]);
  const [bDevice, setBDevice] = useState<"phone" | "desktop">("phone");
  const [bNeeds, setBNeeds] = useState("booking, faq");
  const [plan, setPlan] = useState<{ slot: string; id: string }[]>([]);

  const shown = useMemo(() => parts.filter((p) =>
    (role === "all" || p.role === role) && (cost === "all" || p.cost === cost) && (kind === "all" || p.kind === kind) &&
    (ind === "all" || p.industries.includes(ind)) &&
    (!q || `${p.id} ${p.desc} ${p.summary}`.toLowerCase().includes(q.toLowerCase()))), [parts, q, role, cost, kind, ind]);
  const picked = useMemo(() => new Set(plan.map((p) => p.id)), [plan]);

  // same scoring as scripts/pick.mjs, run in the page
  const runPlan = () => {
    const needs = bNeeds.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    const budget = bDevice === "phone" ? "light" : "medium";
    const sc = (p: Part) => {
      let s = 0; const t = `${p.id} ${p.desc} ${p.summary}`.toLowerCase();
      s += p.industries.includes(bInd) ? 3 : 0; s += 2 * p.moods.filter((m) => bMood.includes(m)).length;
      s += 4 * needs.filter((n) => t.includes(n)).length; s += p.kind === "module" ? 2 : 0; s += Math.min(p.demos.length, 3) * 0.5;
      if (bDevice === "phone" && p.mobile) s += 1; if (COST_RANK[p.cost] > COST_RANK[budget]) s -= 100; return s;
    };
    const ranked = parts.map((p) => ({ p, s: sc(p) })).filter((x) => x.s > -50).sort((a, b) => b.s - a.s);
    const used = new Set<string>(); const out: { slot: string; id: string }[] = [];
    const take = (r: string, n: number) => ranked.filter((x) => x.p.role === r && !used.has(x.p.id)).slice(0, n).forEach((x) => { used.add(x.p.id); out.push({ slot: r, id: x.p.id }); });
    take("signature", 1); take("section", 3); take("chrome", 2); take("type", 1); if (bDevice === "desktop") take("micro", 1);
    setPlan(out); setRole("all"); setCost("all"); setKind("all"); setInd("all"); setQ("");
  };

  useEffect(() => {
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (RM) return;
    const ctx = gsap.context(() => {
      gsap.from(".pb-cab", { y: 60, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" });
      gsap.from(".pb-drawer", { y: 14, opacity: 0, duration: 0.4, stagger: { each: 0.004, from: "start" }, ease: "power2.out", delay: 0.2 });
    }, root);
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    if (!plan.length) return;
    const el = root.current?.querySelector(".pb-drawer.is-pick");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [plan]);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, []);

  const Chips = ({ value, set, opts }: { value: string; set: (v: string) => void; opts: [string, string][] }) => <div className="pb-chips">{opts.map(([v, l]) => <button key={v} className={value === v ? "is-on" : ""} onClick={() => set(v)}>{l}</button>)}</div>;

  return (
    <div className="pb" ref={root}>
      <header className="pb-hdr"><Link href="/" className="pb-brand"><span>ML</span> Motion Library</Link><nav><Link href="/">The stacks</Link><a href="#bench">Orchestrator bench</a><a href="#bins">The bins</a></nav></header>

      <section className="pb-intro">
        <p className="pb-kicker">Room 2 · the workshop</p>
        <h1>The Parts Bin</h1>
        <p className="pb-lede">Every replica in the stacks has been broken down into parts. <b>{parts.filter((p) => p.kind === "module").length}</b> are already extracted into <code>lib/patterns</code> and drop straight into a client build; <b>{parts.filter((p) => p.kind === "embedded").length}</b> still live inside the replica they came from and get pulled out the first time a client needs them.</p>
        <ul className="pb-legend"><li><i className="c-light" />light</li><li><i className="c-medium" />medium</li><li><i className="c-heavy" />heavy (one per page)</li><li><i className="k-module" />extracted module</li><li><i className="k-embedded" />still in a replica</li></ul>
      </section>

      <section className="pb-bench" id="bench">
        <div className="pb-bench-t"><p className="pb-kicker">The orchestrator bench</p><h2>Describe a client, get a parts list.</h2><p>The same rules the orchestrator skill uses: one signature moment, up to three sections, chrome and type to match, nothing heavy on a phone-first site, extracted modules first.</p></div>
        <div className="pb-form">
          <label>Industry<select value={bInd} onChange={(e) => setBInd(e.target.value)}>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select></label>
          <label>Visitors on<select value={bDevice} onChange={(e) => setBDevice(e.target.value as "phone" | "desktop")}><option value="phone">mostly phones</option><option value="desktop">mostly desktop</option></select></label>
          <div className="pb-moods"><span>Mood</span>{MOODS.map((m) => <button key={m} className={bMood.includes(m) ? "is-on" : ""} onClick={() => setBMood(bMood.includes(m) ? bMood.filter((x) => x !== m) : [...bMood, m])}>{m}</button>)}</div>
          <label className="wide">The site must do<input value={bNeeds} onChange={(e) => setBNeeds(e.target.value)} placeholder="booking, menu, pricing, map..." /></label>
          <button className="pb-run" onClick={runPlan}>Pull the parts →</button>
        </div>
        {plan.length > 0 && <ol className="pb-plan">{plan.map(({ slot, id }) => { const p = parts.find((x) => x.id === id)!; return <li key={id}><button onClick={() => setOpen(p)}><small>{slot}</small><b>{id}</b><span className={`pb-dot c-${p.cost}`} /></button></li>; })}<li className="pb-plan-x"><button onClick={() => setPlan([])}>clear</button></li></ol>}
      </section>

      <section className="pb-filters" id="bins">
        <input className="pb-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search parts: marquee, menu, pinned, map..." />
        <Chips value={role} set={setRole} opts={[["all", "All rooms"], ...ROLES.map(([r, l]) => [r, l] as [string, string])]} />
        <Chips value={cost} set={setCost} opts={[["all", "Any cost"], ["light", "Light"], ["medium", "Medium"], ["heavy", "Heavy"]]} />
        <Chips value={kind} set={setKind} opts={[["all", "Any state"], ["module", "Extracted"], ["embedded", "In a replica"]]} />
        <Chips value={ind} set={setInd} opts={[["all", "Any industry"], ...INDUSTRIES.map((i) => [i, i] as [string, string])]} />
        <p className="pb-count">{shown.length} parts</p>
      </section>

      <div className="pb-cabs">
        {ROLES.map(([r, label, sub]) => { const items = shown.filter((p) => p.role === r); if (!items.length) return null; return (
          <section key={r} className="pb-cab">
            <header><h3>{label}</h3><p>{sub}</p><span>{items.length}</span></header>
            <div className="pb-grid">{items.map((p) => (
              <button key={p.id} className={`pb-drawer k-${p.kind}${picked.has(p.id) ? " is-pick" : ""}${open?.id === p.id ? " is-open" : ""}`} onClick={() => setOpen(p)} style={{ "--h": hue(p.id) } as React.CSSProperties} aria-label={`${p.id}: ${p.desc}`}>
                <span className="pb-label"><b>{p.id}</b><small>{p.kind === "module" ? p.file.replace("lib/patterns/", "") : `in ${p.demos[0] || "replica"}`}</small></span>
                <span className="pb-pull" /><span className={`pb-dot c-${p.cost}`} />
              </button>))}</div>
          </section>); })}
      </div>

      {open && (
        <div className="pb-bench-over" onClick={() => setOpen(null)}>
          <article className="pb-card" onClick={(e) => e.stopPropagation()}>
            <button className="pb-x" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <p className="pb-kicker">{open.group} · {open.kind === "module" ? "extracted module" : "still inside a replica"}</p>
            <h2>{open.id}</h2>
            <p className="pb-desc">{open.desc}</p>
            <dl><div><dt>Cost</dt><dd><span className={`pb-dot c-${open.cost}`} /> {open.costNote || open.cost}</dd></div><div><dt>On phones</dt><dd>{open.mobile || "same as desktop"}</dd></div><div><dt>Where</dt><dd><code>{open.file || "replica source"}</code></dd></div>{open.exports.length > 0 && <div><dt>Exports</dt><dd><code>{open.exports.join(", ")}</code></dd></div>}{open.industries.length > 0 && <div><dt>Fits</dt><dd>{open.industries.join(", ")}{open.moods.length ? ` · ${open.moods.join(", ")}` : ""}</dd></div>}</dl>
            {open.usage && <pre>{open.usage}</pre>}
            {open.demos.length > 0 && <div className="pb-demos"><p>See it running</p><div>{open.demos.slice(0, 4).map((d) => <Link key={d} href={`/sites/${d}`}>{thumbs[d] && <img src={thumbs[d]} alt="" />}<span>{d} →</span></Link>)}</div></div>}
          </article>
        </div>
      )}

      <footer className="pb-foot"><p>Index built from <code>PATTERNS.md</code>, <code>lib/patterns/*</code> and the replicas that import them. Run <code>npm run index</code> to refresh <code>PARTS.json</code>, or <code>npm run pick -- --industry local --mood calm</code> for a plan in the terminal.</p><Link href="/">← Back to the stacks</Link></footer>
    </div>
  );
}
