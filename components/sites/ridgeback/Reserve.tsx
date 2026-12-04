"use client";

import { useEffect, useRef, useState } from "react";
import { MODELS, RESERVE, img } from "./content";

/* Reservation drawer (the reserve flow of the reference): slides in from the right on desktop,
   rises as a bottom sheet on phones. Opened from any [data-reserve] button via the "rb:reserve"
   window event (detail = model id or ""). No payment details are collected: this is a replica. */

export default function Reserve({ onLock }: { onLock: (v: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [vehicle, setVehicle] = useState<string>("");
  const [energy, setEnergy] = useState<string>("");
  const [email, setEmail] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [optIn, setOptIn] = useState({ email: false, text: false });
  const [done, setDone] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lockRef = useRef(onLock);
  lockRef.current = onLock;

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) setVehicle(id);
      setDone(false); setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("rb:reserve", onOpen);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("rb:reserve", onOpen); window.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => {
    lockRef.current(open);
    document.documentElement.classList.toggle("rb-drawer-open", open);
    if (open) { panel.current?.scrollTo(0, 0); setTimeout(() => closeBtn.current?.focus(), 350); }
  }, [open]);

  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const ready = !!vehicle && !!energy && okEmail && first.trim().length > 0;
  const model = MODELS.find((m) => m.id === vehicle);
  const en = RESERVE.energy.find((x) => x.id === energy);

  return (
    <div className={`rs ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="rs_backdrop" onClick={() => setOpen(false)} />
      <button ref={closeBtn} type="button" className="rs_x" onClick={() => setOpen(false)} aria-label="Close reservation" tabIndex={open ? 0 : -1}>
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" /></svg>
      </button>
      <section ref={panel} className="rs_panel dust" role="dialog" aria-modal="true" aria-label="Reserve now" data-lenis-prevent>
        {!done ? (
          <form className="rs_form" onSubmit={(e) => { e.preventDefault(); if (ready) { setDone(true); panel.current?.scrollTo({ top: 0, behavior: "smooth" }); } }}>
            <h2 className="rs_title">{RESERVE.title}</h2>
            <p className="rs_cap">{RESERVE.sub}</p>

            <div className="rs_block">
              <h3 className="rs_label">Select a vehicle</h3>
              <p className="rs_cap">Update your selections later if you change your mind.</p>
              <div className="rs_cars">
                {MODELS.map((m) => (
                  <label key={m.id} className={`rs_car ${vehicle === m.id ? "is-on" : ""}`}>
                    <input type="radio" name="vehicle" value={m.id} checked={vehicle === m.id} onChange={() => setVehicle(m.id)} />
                    <span className="rs_car_head">
                      <span className="rs_radio" />
                      <span className="rs_car_name">{m.name}<sup>{m.kind}</sup></span>
                      <span className="rs_car_tag">{m.tag}</span>
                      <span className="rs_car_note">Entry model prices starting under {m.price}.<sup>1</sup><br />First deliveries targeted for 2028.<sup>2</sup></span>
                    </span>
                    <span className="rs_car_img"><img src={img(m.img)} alt={`${m.name} ${m.kind}`} loading="lazy" /></span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rs_block">
              <h3 className="rs_label">Select an energy system</h3>
              <div className="rs_box">
                {RESERVE.energy.map((x) => (
                  <label key={x.id} className={`rs_opt ${energy === x.id ? "is-on" : ""}`}>
                    <input type="radio" name="energy" value={x.id} checked={energy === x.id} onChange={() => setEnergy(x.id)} />
                    <span className="rs_radio" />
                    <span className="rs_opt_name">{x.name}</span>
                    <span className="rs_opt_range">{x.range}<sup>{x.note}</sup></span>
                    <span className="rs_opt_text">{x.text}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rs_block rs_fee">
              <div>
                <h3 className="rs_label">Reservation fee due today</h3>
                <p className="rs_amount">{RESERVE.fee}</p>
                <p className="rs_cap -wide">{RESERVE.feeText}</p>
              </div>
              <span className="rs_cur"><i />USA<svg viewBox="0 0 10 6" width="8"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" /></svg></span>
            </div>

            <div className="rs_block">
              <h3 className="rs_label">Payment</h3>
              <div className="rs_pay">This is a design replica: no payment step and no card details are collected. Submitting shows a sample summary only.</div>
            </div>

            <div className="rs_block">
              <h3 className="rs_label">Your info</h3>
              <div className="rs_fields">
                <label className="rs_f -full"><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" autoComplete="off" /></label>
                <label className="rs_f"><span>First name</span><input value={first} onChange={(e) => setFirst(e.target.value)} placeholder="First name" autoComplete="off" /></label>
                <label className="rs_f"><span>Last name</span><input value={last} onChange={(e) => setLast(e.target.value)} placeholder="Last name" autoComplete="off" /></label>
              </div>
              <p className="rs_cap -mt">Keep me posted about Ridgeback vehicles, events and news.</p>
              <div className="rs_checks">
                <label><input type="checkbox" checked={optIn.email} onChange={(e) => setOptIn({ ...optIn, email: e.target.checked })} /><i />Email</label>
                <label><input type="checkbox" checked={optIn.text} onChange={(e) => setOptIn({ ...optIn, text: e.target.checked })} /><i />Text</label>
              </div>
            </div>

            <button type="submit" className={`btn -secondary -full rs_submit ${ready ? "" : "is-off"}`} aria-disabled={!ready}><span className="btn_l">Reserve</span></button>
            <p className="rs_fine">By continuing, I confirm this is a sample flow in a design replica. Nothing is sent or stored, and pricing, options and specs shown are sample content.</p>
            <ol className="rs_notes">
              <li>Sample pricing for a fictional brand. Shown for layout study only.</li>
              <li>Delivery timing is invented sample content.</li>
              <li>Range figures are illustrative, not estimates of any real vehicle.</li>
              <li>The range extender option is fictional.</li>
            </ol>
          </form>
        ) : (
          <div className="rs_done">
            <h2 className="rs_title">You are in line.</h2>
            <p className="rs_cap">Sample summary. Nothing was charged, sent or stored.</p>
            {model && <div className="rs_sum_img"><img src={img(model.img)} alt="" /></div>}
            <dl className="rs_sum">
              <div><dt>Vehicle</dt><dd>{model?.name} {model?.kind}</dd></div>
              <div><dt>Energy</dt><dd>{en?.name}</dd></div>
              <div><dt>Name</dt><dd>{first} {last}</dd></div>
              <div><dt>Fee</dt><dd>{RESERVE.fee} (sample)</dd></div>
            </dl>
            <button type="button" className="btn -primary -full" onClick={() => setOpen(false)}><span className="btn_l">Back to the trail</span></button>
          </div>
        )}
      </section>
    </div>
  );
}
