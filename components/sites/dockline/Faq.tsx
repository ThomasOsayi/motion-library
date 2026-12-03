"use client";

import { useState } from "react";
import { CONTACT, FAQ } from "./content";
import { Icon } from "./bits";

export function Faq() {
  const [t, setT] = useState(0);
  const [o, setO] = useState(-1);
  return (
    <div className="faq">
      <div className="faq-side">
        <h2 className="faq-h">{FAQ.title}</h2>
        <p className="faq-p">{FAQ.lede}</p>
      </div>
      <div className="faq-main">
        <div className="faq-tabs" role="tablist">
          {FAQ.tabs.map((x, k) => (
            <button key={x.tab} type="button" role="tab" aria-selected={k === t} className={`tab${k === t ? " is-on" : ""}`} onClick={() => { setT(k); setO(-1); }}>{x.tab}</button>
          ))}
        </div>
        <ul className="acc" key={t}>
          {FAQ.tabs[t].items.map(([q, a], k) => (
            <li key={q} className={k === o ? "is-open" : ""}>
              <button type="button" aria-expanded={k === o} onClick={() => setO(k === o ? -1 : k)}><span>{q}</span><Icon n="plus" /></button>
              <div className="acc-a"><div><p>{a}</p></div></div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  return (
    <form className="cform" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="cform-grid">
        <label className="fld is-dark"><span className="fld-l">Full name *</span><input required placeholder="Jordan Lee" autoComplete="name" /></label>
        <label className="fld is-dark"><span className="fld-l">Role or title *</span><input required placeholder="Yard manager" /></label>
        <label className="fld is-dark"><span className="fld-l">Phone number</span><input type="tel" placeholder="(555) 010-0199" autoComplete="tel" /></label>
        <label className="fld is-dark"><span className="fld-l">Email *</span><input type="email" required placeholder="name@company.com" autoComplete="email" /></label>
        <label className="fld is-dark is-full"><span className="fld-l">Company name *</span><input required placeholder="Acme Freight" autoComplete="organization" /></label>
        <label className="fld is-dark is-full"><span className="fld-l">What can we help with? *</span>
          <select required defaultValue=""><option value="" disabled>Select options</option>{CONTACT.help.map((h) => <option key={h}>{h}</option>)}</select>
        </label>
      </div>
      <button type="submit" className="cform-btn"><span className="ul">{sent ? "Received" : "Submit"}</span></button>
      {sent && <p className="calc-ok" role="status">Thanks. This is a demo form, nothing was sent.</p>}
    </form>
  );
}
