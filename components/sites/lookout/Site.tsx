"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { STARS, LINES, julian, lst, altAz, sunRaDec, field } from "./sky";

const LAT = 34.05, LON = -118.24; // Los Angeles
const FAINT = field(520);

type Win = { x: number; y: number; open: boolean };

export default function Site() {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const date = useRef<HTMLSpanElement>(null);
  const [night, setNight] = useState(false);
  const [labels, setLabels] = useState(true);
  const [fast, setFast] = useState(false);
  const [explain, setExplain] = useState(false);
  const [visible, setVisible] = useState<string[]>([]);
  const [wins, setWins] = useState<Record<string, Win>>({ happen: { x: 0, y: 0, open: true }, shop: { x: 0, y: 0, open: true } });
  const live = useRef({ night: false, labels: true, fast: false, pan: 0 });

  useEffect(() => { live.current.night = night; live.current.labels = labels; live.current.fast = fast; }, [night, labels, fast]);

  useEffect(() => {
    const c = cv.current!;
    const g = c.getContext("2d")!;
    const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, sim = Date.now(), last = performance.now(), lastList = 0;
    const dpr = Math.min(devicePixelRatio, 2);
    const size = () => { c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr; };
    size(); addEventListener("resize", size);

    // drag to turn the sky
    let drag = false, sx = 0, sp = 0;
    const down = (e: PointerEvent) => { if ((e.target as HTMLElement) !== c) return; drag = true; sx = e.clientX; sp = live.current.pan; c.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (drag) live.current.pan = sp + (e.clientX - sx) * 0.005; };
    const up = () => { drag = false; };
    c.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up);

    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
    const fmtD = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", weekday: "short", month: "short", day: "numeric", year: "numeric" });

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = now - last; last = now;
      const L = live.current;
      sim += L.fast ? dt * 900 : dt;
      if (!drag && !RM && !L.fast) L.pan += dt * 0.000004;
      const w = c.clientWidth, h = c.clientHeight;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      const bg = L.night ? "#050608" : "#ffffff", fg = L.night ? "255,255,255" : "0,0,0";
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      const jd = julian(sim), ls = lst(jd, LON);
      const S = Math.max(w, h) * 0.62, cx = w / 2, cy = h * 0.46;
      const proj = (ra: number, dec: number) => {
        const { alt, az } = altAz(ra, dec, ls, LAT);
        const r = Math.tan((Math.PI / 2 - alt) / 2);
        return { x: cx - S * r * Math.sin(az - L.pan), y: cy - S * r * Math.cos(az - L.pan), alt };
      };
      // horizon ring and cardinal points
      g.strokeStyle = `rgba(${fg},0.18)`; g.lineWidth = 1; g.setLineDash([3, 5]);
      g.beginPath(); g.arc(cx, cy, S, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      g.font = "500 10px ui-monospace, monospace"; g.fillStyle = `rgba(${fg},0.5)`;
      ["N", "E", "S", "W"].forEach((k, i) => { const a = i * Math.PI / 2 - L.pan; g.fillText(k, cx - (S - 14) * Math.sin(a) - 3, cy - (S - 14) * Math.cos(a) + 3); });

      for (const [ra, dec, m] of FAINT) {
        const p = proj(ra, dec); if (p.alt < -0.1) continue;
        g.fillStyle = `rgba(${fg},${0.4 + (6 - m) * 0.15})`; const r = Math.max(1, 2.6 - m * 0.3); g.fillRect(p.x, p.y, r, r);
      }
      const P: Record<string, { x: number; y: number; alt: number }> = {};
      for (const k in STARS) P[k] = proj(STARS[k][0], STARS[k][1]);
      g.strokeStyle = `rgba(${fg},0.55)`; g.lineWidth = 0.8;
      for (const [a, b] of LINES) {
        if (P[a].alt < -0.15 || P[b].alt < -0.15) continue;
        g.beginPath(); g.moveTo(P[a].x, P[a].y); g.lineTo(P[b].x, P[b].y); g.stroke();
      }
      g.font = "500 11px ui-monospace, monospace";
      const up: string[] = [];
      for (const k in STARS) {
        const p = P[k], m = STARS[k][2]; if (p.alt < -0.15) continue;
        if (p.alt > 0) up.push(k);
        const r = Math.max(1.4, 4.2 - m * 1.1);
        g.fillStyle = `rgba(${fg},${p.alt < 0 ? 0.35 : 1})`; g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.fill();
        if (L.labels && m < 1.7) { g.fillStyle = `rgba(${fg},0.85)`; g.fillText(k, p.x + 6, p.y - 5); }
      }
      // the sun, drawn as a ring with rays
      const sun = sunRaDec(jd), sp2 = proj(sun.raH, sun.dec);
      if (sp2.alt > -0.3) {
        g.strokeStyle = `rgba(${fg},0.9)`; g.lineWidth = 1.2; g.beginPath(); g.arc(sp2.x, sp2.y, 7, 0, Math.PI * 2); g.stroke();
        for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g.beginPath(); g.moveTo(sp2.x + Math.cos(a) * 10, sp2.y + Math.sin(a) * 10); g.lineTo(sp2.x + Math.cos(a) * 14, sp2.y + Math.sin(a) * 14); g.stroke(); }
        if (L.labels) { g.fillStyle = `rgba(${fg},0.85)`; g.fillText("Sun", sp2.x + 16, sp2.y - 6); }
      }
      if (clock.current) clock.current.textContent = fmt.format(sim) + " PT";
      if (date.current) date.current.textContent = fmtD.format(sim);
      if (now - lastList > 1000) { lastList = now; setVisible(up.sort((a, b) => STARS[a][2] - STARS[b][2]).slice(0, 8)); }
    };
    raf = requestAnimationFrame(draw);

    if (!RM) {
      gsap.from(".lk-logo", { y: -30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2 });
      gsap.from(".lk-win", { scale: 0.9, opacity: 0, duration: 0.6, stagger: 0.15, ease: "back.out(1.6)", delay: 0.6 });
    }
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); c.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
  }, []);

  // windows can be dragged by their title bar
  const grab = (k: string) => (e: React.PointerEvent) => {
    const start = { x: e.clientX, y: e.clientY }, from = { ...wins[k] };
    const mv = (ev: PointerEvent) => setWins((w) => ({ ...w, [k]: { ...w[k], x: from.x + ev.clientX - start.x, y: from.y + ev.clientY - start.y } }));
    const end = () => { removeEventListener("pointermove", mv); removeEventListener("pointerup", end); };
    addEventListener("pointermove", mv); addEventListener("pointerup", end);
  };
  const close = (k: string) => setWins((w) => ({ ...w, [k]: { ...w[k], open: false } }));

  return (
    <div className={`lk ${night ? "is-night" : ""}`} ref={root}>
      <canvas ref={cv} className="lk-sky" aria-label="A live chart of the sky over Los Angeles" />

      <header className="lk-head">
        <nav><a href="#">Shop</a><a href="#">Our universe</a><button onClick={() => setWins((w) => ({ ...w, happen: { ...w.happen, open: true } }))}>Happenings</button></nav>
        <a href="#" className="lk-logo" aria-label="Lookout, home">
          <svg viewBox="0 0 24 24" aria-hidden><path d="M12 1l2.2 7.8L22 11l-7.8 2.2L12 21l-2.2-7.8L2 11l7.8-2.2z" /></svg>
          <span>Lookout</span>
        </a>
        <nav className="lk-head-r"><a href="#">Account</a><a href="#">Cart (0)</a><a href="#">Contact</a></nav>
      </header>

      {wins.happen.open && (
        <section className="lk-win lk-happen" style={{ transform: `translate(${wins.happen.x}px, ${wins.happen.y}px)` }}>
          <div className="lk-bar" onPointerDown={grab("happen")}><b>Happenings</b><button onClick={() => close("happen")} aria-label="Close">×</button></div>
          <p>What is coming up at Lookout this month.</p>
          <div className="lk-event">
            <svg viewBox="0 0 40 40" aria-hidden><circle cx="20" cy="20" r="18" /><path d="M10 26l8-12 6 8 4-5 6 9" /></svg>
            <div><b>Rooftop night</b><small>Date to be announced · 8 PM</small></div>
            <span>TBA</span>
          </div>
          <small className="lk-fine">A fictional event series, made for study.</small>
        </section>
      )}

      {wins.shop.open && (
        <section className="lk-win lk-shop" style={{ transform: `translate(${wins.shop.x}px, ${wins.shop.y}px)` }}>
          <div className="lk-bar" onPointerDown={grab("shop")}><b>Shop</b><button onClick={() => close("shop")} aria-label="Close">×</button></div>
          <svg className="lk-patch" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="46" /><circle cx="50" cy="50" r="38" />
            <path d="M30 66l26-26M52 36l12 12M28 70l-6 6M60 30l6-6" /><circle cx="70" cy="30" r="3" /><circle cx="36" cy="34" r="1.5" /><circle cx="66" cy="62" r="1.5" />
          </svg>
          <b>Telescope patch</b><small>Sample item</small>
        </section>
      )}

      <div className="lk-hud">
        <div className="lk-hud-l">
          <button className="lk-toggle" onClick={() => setNight(!night)} aria-pressed={night}><i />{night ? "Night" : "Day"}</button>
          <span className="lk-place">Los Angeles, CA</span>
          <span ref={clock} className="lk-clock">--:--:-- PT</span>
          <span className="lk-coords"><span ref={date} /> · 34.05° N, 118.24° W</span>
        </div>
        <div className="lk-hud-r">
          <button className="lk-chip" onClick={() => setFast(!fast)} aria-pressed={fast}>{fast ? "Live time" : "Speed up time"}</button>
          <button className="lk-chip" onClick={() => setLabels(!labels)} aria-pressed={labels}>{labels ? "Hide names" : "Show names"}</button>
          <button className="lk-chip lk-chip-k" onClick={() => setExplain(!explain)} aria-expanded={explain}>What am I looking at?</button>
          <span className="lk-next"><small>Next night</small><b>TBA</b></span>
        </div>
      </div>

      <aside className={`lk-explain ${explain ? "is-on" : ""}`} aria-hidden={!explain}>
        <b>The sky above Los Angeles, right now.</b>
        <p>Positions are worked out from each star’s coordinates and the current sidereal time, then projected from the point straight overhead. Drag to turn the sky. The dashed ring is the horizon.</p>
        <small>Brightest stars up now</small>
        <ul>{visible.map((v) => <li key={v}>{v}</li>)}</ul>
        <small className="lk-fine">Approximate positions, bright stars only; the faint field is decorative.</small>
      </aside>

      <footer className="lk-foot"><span>Look up</span><span>Lookout is fictional · design replica for study</span></footer>
    </div>
  );
}
