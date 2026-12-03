"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { computeRoi, money, tweenNumber, type RoiModel } from "@/lib/patterns/roi-calc";

type In = { gates: number; shifts: number; days: number; drivers: number; arrivals: number; wage: number; dd: number };

/* Sample assumptions, shown under the result. Invented for this replica, not industry data. */
const A = {
  gateHours: 8, // staffed hours per gate per shift
  gateAuto: 0.5, // share of gate labour automated
  minPerArrival: 7, // manual minutes per arrival (check-in, paperwork, yard check)
  driverCost: 19, // tractor lease and fuel per yard driver hour, on top of wage
  driverGain: 0.18, // share of yard driver hours removed by smarter moves
  ddPerArrival: 11, // detention and demurrage exposure per arrival at level 1
  ddCut: 0.25, // share of that exposure avoided
};
const MODEL: RoiModel<In, typeof A> = {
  assumptions: A,
  lines: [
    { id: "labor", calc: (i, a) => {
      const gate = i.gates * i.shifts * a.gateHours * i.days * 52 * i.wage;
      const arr = ((i.arrivals * i.days * 52 * a.minPerArrival) / 60) * i.wage;
      return { cost: gate + arr, saving: gate * a.gateAuto + arr * 0.9 };
    } },
    { id: "drivers", calc: (i, a) => {
      const c = i.drivers * i.shifts * 8 * i.days * 52 * (i.wage + a.driverCost);
      return { cost: c, saving: c * a.driverGain };
    } },
    { id: "dd", calc: (i, a) => {
      const c = i.arrivals * i.days * 52 * a.ddPerArrival * i.dd;
      return { cost: c, saving: c * a.ddCut };
    } },
  ],
};

const FIELDS: { k: keyof In; label: string; min: number; max: number; pre?: string; full?: boolean }[] = [
  { k: "gates", label: "Number of gates", min: 1, max: 40 },
  { k: "shifts", label: "Shifts per day", min: 1, max: 4 },
  { k: "days", label: "Operating days per week", min: 1, max: 7 },
  { k: "drivers", label: "Yard drivers per shift", min: 0, max: 60 },
  { k: "arrivals", label: "Trailer arrivals per day", min: 0, max: 5000, full: true },
  { k: "wage", label: "Average hourly wage", min: 0, max: 200, pre: "$", full: true },
];

export default function Calc() {
  const [v, setV] = useState<In>({ gates: 2, shifts: 3, days: 6, drivers: 3, arrivals: 45, wage: 28, dd: 5 });
  const [raw, setRaw] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const r = useMemo(() => computeRoi(v, MODEL), [v]);
  const tot = useRef<HTMLSpanElement>(null), pct = useRef<HTMLSpanElement>(null);
  const ln = useRef<Record<string, HTMLSpanElement | null>>({});

  useEffect(() => {
    if (tot.current) tweenNumber(tot.current, r.total, (x) => money(x));
    if (pct.current) tweenNumber(pct.current, r.share * 100, (x) => `${Math.round(x)}%`);
    for (const id of ["labor", "drivers", "dd"]) { const el = ln.current[id]; if (el) tweenNumber(el, r.lines[id].saving, (x) => money(x)); }
  }, [r]);

  const set = (k: keyof In, s: string, min: number, max: number) => {
    setRaw((o) => ({ ...o, [k]: s }));
    const n = parseFloat(s);
    if (!Number.isNaN(n)) setV((o) => ({ ...o, [k]: Math.min(max, Math.max(min, n)) }));
  };

  return (
    <div className="calc">
      <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
        <p className="calc-kick">Calculator</p>
        <h3 className="calc-h">Describe your yard:</h3>
        <div className="calc-grid">
          {FIELDS.map((f) => (
            <label key={f.k} className={`fld${f.full ? " is-full" : ""}`}>
              <span className="fld-l">{f.label}</span>
              <span className="fld-row">
                {f.pre && <i>{f.pre}</i>}
                <input inputMode="numeric" value={raw[f.k] ?? String(v[f.k])} onChange={(e) => set(f.k, e.target.value, f.min, f.max)}
                  onBlur={() => setRaw((o) => { const c = { ...o }; delete c[f.k]; return c; })} aria-label={f.label} />
              </span>
            </label>
          ))}
        </div>
        <label className="sld">
          <span className="fld-l">How heavy are your yearly detention and demurrage charges?</span>
          <span className="sld-track" style={{ ["--v" as string]: (v.dd - 1) / 9 }}>
            <input type="range" min={1} max={10} step={1} value={v.dd} onChange={(e) => setV((o) => ({ ...o, dd: +e.target.value }))} aria-label="Detention and demurrage level" />
          </span>
          <span className="sld-scale"><span>1 - Low</span><b>{v.dd} - {v.dd <= 3 ? "Low" : v.dd <= 7 ? "Medium" : "High"}</b><span>10 - High</span></span>
        </label>
      </form>

      <div className="calc-out">
        <div className="calc-top">
          <p className="calc-say">With Dockline <span>your yard could save</span></p>
          <p className="calc-tot"><span ref={tot}>{money(r.total)}</span></p>
          <p className="calc-pct">Est. savings: <span ref={pct}>{Math.round(r.share * 100)}%</span></p>
        </div>
        <svg className="calc-curve" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 39.5C40 39.5 50 .5 90 .5H600" /></svg>
        <p className="calc-by">Estimated yearly savings by area:</p>
        <ul className="calc-lines">
          <li><span>Labor savings <em>(Gate, check-in, dispatch, yard audits)</em>:</span><b ref={(el) => { ln.current.labor = el; }}>{money(r.lines.labor.saving)}</b></li>
          <li><span>Yard driver savings <em>(Drivers and tractor leases)</em>:</span><b ref={(el) => { ln.current.drivers = el; }}>{money(r.lines.drivers.saving)}</b></li>
          <li><span>Detention & demurrage savings:</span><b ref={(el) => { ln.current.dd = el; }}>{money(r.lines.dd.saving)}</b></li>
        </ul>
        <form className="calc-more" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <p className="calc-more-h">Want a deeper look?</p>
          <p className="calc-more-p">Leave your work email if you would like a custom savings review with one of our yard specialists.</p>
          <div className="calc-more-row">
            <label className="fld is-dark"><span className="fld-l">Work email</span><input type="email" required placeholder="name@company.com" aria-label="Work email" /></label>
            <button type="submit" className="btn-sub"><span className="ul">{sent ? "Sent" : "Submit"}</span></button>
          </div>
          {sent && <p className="calc-ok" role="status">Thanks. This is a demo form, nothing was sent.</p>}
        </form>
        <p className="calc-note">Sample assumptions: {A.gateHours} staffed hours per gate per shift, {A.gateAuto * 100}% of gate labor automated, {A.minPerArrival} manual minutes per arrival, ${A.driverCost}/h tractor cost, {A.driverGain * 100}% fewer yard driver hours, ${A.ddPerArrival} detention exposure per arrival per level, {A.ddCut * 100}% of it avoided. Illustration only.</p>
      </div>
    </div>
  );
}
