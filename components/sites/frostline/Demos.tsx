"use client";
// Animated product demos for the Frostline replica: the hero sign-in flow, the fake vault login, the
// old-way vs passkey race, the credential audit panel and the four drawn charts. Each loop runs only
// while on screen; with reduced motion each shows its final, readable state.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { makeGlyph, type GlyphKind } from "./glyphs";
import { AUDIT, MASTER } from "./content";

const RM = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Run `start` while the element is visible; it returns a stop function. */
function useVisibleLoop(ref: React.RefObject<HTMLElement | null>, start: () => () => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop: (() => void) | null = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stop) stop = start();
      else if (!e.isIntersecting && stop) { stop(); stop = null; }
    }, { threshold: 0.05 });
    io.observe(el);
    return () => { io.disconnect(); stop?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function Glyph({ kind, className, palette, alpha, zoom, spin, width }: { kind: GlyphKind; className?: string; palette?: string[]; alpha?: number; zoom?: number; spin?: number; width?: number }) {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => makeGlyph(c.current!, { kind, palette, alpha, zoom, spin, width, still: RM() }), [kind, palette, alpha, zoom, spin, width]);
  return <canvas ref={c} className={className} aria-hidden="true" />;
}

export function Mark({ className }: { className?: string }) {
  // Frostline mark: a six-point crystal made of chamfered bars
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M10.6 1h2.8v6.2l4.4-4.4 2 2-4.4 4.4H22v2.8h-6.6l4.4 4.4-2 2-4.4-4.4V23h-2.8v-6.6L6.2 20.8l-2-2 4.4-4.4H2v-2.8h6.6L4.2 5.2l2-2 4.4 4.4V1Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo-art ${className ?? ""}`}>
      <Mark className="logo-mark" />
      <span className="logo-word">frostline</span>
    </span>
  );
}

const Cursor = ({ className = "" }: { className?: string }) => (
  <svg className={`ptr ${className}`} viewBox="0 0 16 20" aria-hidden="true"><path d="M1 1v15.5l4.1-3.9 2.7 6 2.6-1.1-2.7-5.9H13L1 1Z" fill="#fff" stroke="#000" strokeWidth="1.1" strokeLinejoin="round" /></svg>
);

/* ---------------- hero: the sign-in flow ---------------- */
export function FlowDemo() {
  const root = useRef<HTMLDivElement>(null);
  useVisibleLoop(root, () => {
    const R = root.current!;
    const q = (s: string) => R.querySelector<HTMLElement>(s)!;
    const email = q("[data-f-email]"), cur = q("[data-f-cursor]");
    const full = "alex@kestrelfreight.com";
    if (RM()) return () => {};
    const typed = { n: 0 };
    const pos = (sel: string, dx = 0.5, dy = 0.6) => {
      const r = R.getBoundingClientRect(), t = q(sel).getBoundingClientRect();
      return { x: t.left - r.left + t.width * dx, y: t.top - r.top + t.height * dy };
    };
    const tl = gsap.timeline({ repeat: -1, defaults: { ease: "power2.inOut" } });
    tl.set(["[data-f-s1]", "[data-f-s3]", "[data-f-s4]", "[data-f-s5]"].map(q), { autoAlpha: 0 })
      .set(q("[data-f-s1]"), { autoAlpha: 1, scale: 1 })
      .set(q("[data-f-card1]"), { scale: 0.92 })
      .set(cur, { x: () => R.clientWidth * 0.62, y: () => R.clientHeight * 0.85, autoAlpha: 1, scale: 1 })
      .set(typed, { n: 0, onComplete: () => { email.textContent = ""; } })
      .set("[data-f-opt1],[data-f-send],[data-f-approve]", { clearProps: "all" })
      .set(q("[data-f-sent]"), { autoAlpha: 0 })
      .set(q("[data-f-face]"), { autoAlpha: 0 })
      .set(q("[data-f-ok]"), { autoAlpha: 0, scale: 0.5 })
      .set(q("[data-f-ask]"), { autoAlpha: 1 })
      .set(q("[data-f-check]"), { autoAlpha: 0 })
      .to(q("[data-f-card1]"), { scale: 1.06, duration: 3, ease: "none" }, 0)
      .to(typed, { n: full.length, duration: 1.1, ease: "none", onUpdate: () => { email.textContent = full.slice(0, Math.round(typed.n)); } }, 0.3)
      .to(cur, { x: () => pos("[data-f-continue]").x, y: () => pos("[data-f-continue]").y, duration: 0.8 }, 1.4)
      .to(cur, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }, 2.25)
      .to(q("[data-f-continue]"), { filter: "brightness(1.25)", duration: 0.1, yoyo: true, repeat: 1 }, 2.25)
      .to(q("[data-f-s1]"), { autoAlpha: 0, duration: 0.45 }, 2.7)
      .to(cur, { autoAlpha: 0, duration: 0.2 }, 2.7)
      // choose a method
      .fromTo(q("[data-f-s3]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6 }, 3.4)
      .fromTo(q("[data-f-s3]"), { scale: 1.04 }, { scale: 1, duration: 3.6, ease: "power1.out" }, 3.4)
      .set(cur, { x: () => R.clientWidth * 0.8, y: () => R.clientHeight * 0.9 }, 3.5)
      .to(cur, { autoAlpha: 1, duration: 0.2 }, 3.9)
      .to(cur, { x: () => pos("[data-f-opt1]", 0.92).x, y: () => pos("[data-f-opt1]", 0.92).y, duration: 0.9 }, 4.0)
      .to(q("[data-f-opt1]"), { borderColor: "rgba(255,190,140,.85)", boxShadow: "0 0 0 1px rgba(255,152,255,.4)", duration: 0.25 }, 4.8)
      .to(cur, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }, 5.3)
      .to(q("[data-f-methods]"), { autoAlpha: 0, duration: 0.3 }, 5.7)
      .fromTo(q("[data-f-s4]"), { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 5.9)
      .to(cur, { x: () => pos("[data-f-send]", 0.85).x, y: () => pos("[data-f-send]", 0.85).y, duration: 0.8 }, 6.1)
      .to(cur, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }, 6.95)
      .to(q("[data-f-send]"), { backgroundColor: "#3a6dff", duration: 0.1, yoyo: true, repeat: 1 }, 6.95)
      .to(q("[data-f-sent]"), { autoAlpha: 1, duration: 0.3 }, 7.1)
      // phone approval
      .to(q("[data-f-s3]"), { opacity: 0.22, duration: 0.6 }, 7.9)
      .to(cur, { autoAlpha: 0, duration: 0.2 }, 7.9)
      .fromTo(q("[data-f-s5]"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 8.0)
      .set(cur, { x: () => pos("[data-f-approve]", 0.7).x + 30, y: () => pos("[data-f-approve]", 0.7).y + 40 }, 8.6)
      .to(cur, { autoAlpha: 1, duration: 0.2 }, 8.7)
      .to(cur, { x: () => pos("[data-f-approve]", 0.6).x, y: () => pos("[data-f-approve]", 0.6).y, duration: 0.6 }, 8.8)
      .to(cur, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 }, 9.45)
      .to(q("[data-f-approve]"), { backgroundColor: "#dfe4ff", duration: 0.1, yoyo: true, repeat: 1 }, 9.45)
      .to(cur, { autoAlpha: 0, duration: 0.2 }, 9.8)
      .to(q("[data-f-ask]"), { autoAlpha: 0, duration: 0.3 }, 9.7)
      .to(q("[data-f-face]"), { autoAlpha: 1, duration: 0.4 }, 9.9)
      .to(q("[data-f-scan]"), { scale: 1.08, duration: 0.35, yoyo: true, repeat: 3, ease: "sine.inOut" }, 10.3)
      .to(q("[data-f-check]"), { autoAlpha: 1, duration: 0.3 }, 11.6)
      .to(q("[data-f-ok]"), { autoAlpha: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, 11.7)
      .to(R.querySelectorAll("[data-f-s5],[data-f-s3]"), { autoAlpha: 0, duration: 0.5 }, 12.9)
      .to({}, { duration: 0.3 });
    return () => tl.kill();
  });
  return (
    <div className="FlowDemo" ref={root} role="img" aria-label="Animated walkthrough of a Frostline passwordless sign-in: email, push approval on a phone and a biometric check">
      <div className="fd-main">
        <div className="fd-s fd-s1" data-f-s1>
          <Glyph kind="wave" className="fd-mist" palette={["#3a3a40", "#9a9aa4", "#4a4a52", "#c9c9d0"]} alpha={0.35} zoom={1.25} spin={0.05} />
          <div className="fd-card1" data-f-card1>
            <div className="fd-app"><span className="fd-appico" /> Web App</div>
            <div className="fd-h">Sign in to continue</div>
            <div className="fd-in"><span data-f-email>alex@kestrelfreight.com</span><i className="fd-caret" /></div>
            <div className="fd-btn" data-f-continue>Continue</div>
          </div>
        </div>
        <div className="fd-s fd-s3" data-f-s3>
          <div className="fd-left"><Glyph kind="mobius" className="fd-wire" zoom={1.35} spin={0.12} width={0.9} /></div>
          <div className="fd-right">
            <div className="fd-methods" data-f-methods>
              <Glyph kind="bolt" className="fd-mini" zoom={0.9} />
              <div className="fd-h2">Choose how to verify<br />it&apos;s you:</div>
              <div className="fd-opt" data-f-opt1><span className="fd-oi">▢</span><span><b>Frostline Authenticator · Push</b><small>Approve the request on your registered phone</small></span></div>
              <div className="fd-opt"><span className="fd-oi">◎</span><span><b>Biometric card or security key</b><small>Use a FIDO2 key or a paired card</small></span></div>
              <div className="fd-more">Show more ways to sign in ›</div>
            </div>
            <div className="fd-s4" data-f-s4>
              <div className="fd-back">‹ Go back</div>
              <div className="fd-in fd-in2">alex@kestrelfreight.com</div>
              <div className="fd-rem"><i>✓</i> Remember this device</div>
              <div className="fd-send" data-f-send>Send phone notification</div>
              <div className="fd-sent" data-f-sent>A notification was sent to your phone.<br />Not you? <u>Start over</u></div>
            </div>
            <div className="fd-foot">First time here? · Set up Frostline</div>
          </div>
        </div>
        <div className="fd-s5" data-f-s5>
          <div className="fd-phone">
            <div className="fd-notch" />
            <div className="fd-plogo"><Mark className="fd-pmark" /> frostline</div>
            <div className="fd-ask" data-f-ask>
              <Glyph kind="torus" className="fd-pglyph" zoom={1.1} />
              <div className="fd-ph">Are you signing in<br />to Web App?</div>
              <div className="fd-approve" data-f-approve>Approve</div>
              <div className="fd-deny">Don&apos;t allow</div>
            </div>
            <div className="fd-face" data-f-face>
              <Glyph kind="print" className="fd-pglyph" zoom={1.15} />
              <div className="fd-scan" data-f-scan><svg viewBox="0 0 24 24"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M9 9.5v1M15 9.5v1M12 9v4h-1M9 16c1.6 1.3 4.4 1.3 6 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg><span>Face ID</span></div>
              <div className="fd-ph">Checking biometrics</div>
              <small className="fd-psub">Look at your phone to finish signing in</small>
              <div className="fd-ok" data-f-ok>✓</div>
              <div className="fd-check" data-f-check>Signed in</div>
            </div>
          </div>
        </div>
        <span data-f-cursor className="fd-cursor"><Cursor /></span>
      </div>
    </div>
  );
}

/* ---------------- the fake vault login ---------------- */
export function PhishDemo() {
  const root = useRef<HTMLDivElement>(null);
  useVisibleLoop(root, () => {
    const R = root.current!;
    const em = R.querySelector<HTMLElement>("[data-p-email]")!, pw = R.querySelector<HTMLElement>("[data-p-pass]")!;
    const btn = R.querySelector<HTMLElement>("[data-p-btn]")!, cap = R.querySelector<HTMLElement>("[data-p-cap]")!;
    const full = MASTER.email;
    if (RM()) { em.textContent = full; pw.textContent = "•".repeat(14); cap.classList.add("show"); return () => {}; }
    let ids: number[] = [];
    const at = (f: () => void, t: number) => ids.push(window.setTimeout(f, t));
    const run = () => {
      ids.forEach(clearTimeout); ids = [];
      em.textContent = ""; pw.textContent = ""; em.classList.add("focus"); pw.classList.remove("focus"); btn.classList.remove("pressed"); cap.classList.remove("show");
      let t = 500;
      for (let i = 1; i <= full.length; i++) { const s = full.slice(0, i); at(() => (em.textContent = s), t); t += 48; }
      at(() => { em.classList.remove("focus"); pw.classList.add("focus"); }, (t += 320));
      for (let i = 1; i <= 14; i++) { const s = "•".repeat(i); at(() => (pw.textContent = s), t + 85 * i); }
      at(() => { pw.classList.remove("focus"); btn.classList.add("pressed"); }, (t += 1600));
      at(() => btn.classList.remove("pressed"), t + 220);
      at(() => cap.classList.add("show"), t + 450);
      at(run, t + 5200);
    };
    run();
    return () => ids.forEach(clearTimeout);
  });
  return (
    <div className="pdemo" ref={root}>
      <div className="phish-cap"><span className="phish-tag">Typical password manager</span> How an AI-built fake sign-in page looks</div>
      <div className="pframe">
        <div className="phish">
          <div className="pbar"><i /><i /><i /><span className="purl">⚠ Not secure&nbsp;&nbsp;|&nbsp;&nbsp;lockbox-account-verify.co</span></div>
          <div className="pform">
            <div className="plogo"><span>🔒</span> LockBox <small>Example of a conventional password manager, not Frostline</small></div>
            <div><label>Email</label><div className="pin" data-p-email /></div>
            <div><label>Master password</label><div className="pin" data-p-pass /></div>
            <div className="pbtn" data-p-btn>Unlock vault</div>
            <div className="pcap" data-p-cap><svg viewBox="0 0 16 16"><path d="M8 1.5 15 14H1L8 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /><path d="M8 6v3.5M8 11.4v.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg> Master password sent to attacker</div>
          </div>
        </div>
      </div>
      <div className="verdict">
        <span className="shield">✓</span>
        <span className="verdict-txt"><b>With Frostline, there is nothing to capture.</b><small>No master password exists. Sign-in is biometric and bound to the device, so even a pixel-perfect fake page collects nothing.</small></span>
      </div>
    </div>
  );
}

/* ---------------- old way vs Frostline ---------------- */
export function RaceDemo() {
  const root = useRef<HTMLDivElement>(null);
  useVisibleLoop(root, () => {
    const R = root.current!;
    const $ = (id: string) => R.querySelector<HTMLElement>(`[data-r="${id}"]`)!;
    const pass = $("pass"), err = $("err"), otp = $("otp"), status = $("status"), totp = $("totp"), code = $("code"), label = $("label"), fill = $("fill");
    const cur = $("cursor"), row = $("row"), laptop = $("laptop"), phone = $("phone"), push = $("push"), face = $("face"), check = $("check"), product = $("product"), done = $("done");
    const boxes = () => [...otp.querySelectorAll("i")];
    if (RM()) { product.classList.add("show", "blurred"); done.classList.add("show"); status.textContent = "✓ Signed in. Eventually."; pass.textContent = "••••••••••"; return () => {}; }
    let ids: number[] = [];
    const at = (f: () => void, t: number) => ids.push(window.setTimeout(f, t));
    const dots = (n: number, t0: number, step: number) => { for (let i = 1; i <= n; i++) at(() => (pass.textContent = "•".repeat(i)), t0 + i * step); };
    const drain = (cls: string) => { fill.className = ""; void fill.offsetHeight; fill.className = cls; };
    const run = () => {
      ids.forEach(clearTimeout); ids = [];
      pass.textContent = ""; pass.classList.add("focus"); err.classList.remove("show"); otp.classList.remove("show"); boxes().forEach((b) => (b.textContent = ""));
      totp.classList.remove("show", "expired"); status.textContent = "Enter your password";
      cur.style.left = "12%"; cur.style.top = "85%"; cur.classList.remove("clicked"); row.classList.remove("active");
      phone.classList.remove("show"); push.classList.remove("show", "tapped"); face.classList.remove("show", "ok"); check.classList.remove("show"); product.classList.remove("show", "blurred"); done.classList.remove("show");
      // old way
      dots(10, 400, 160);
      at(() => { err.classList.add("show"); pass.textContent = ""; }, 2300);
      at(() => err.classList.remove("show"), 3100);
      dots(10, 3100, 140);
      at(() => { pass.classList.remove("focus"); status.textContent = "Now open your authenticator app for a code…"; otp.classList.add("show"); }, 4900);
      at(() => { totp.classList.add("show"); code.textContent = "618 402"; label.textContent = "Authenticator · Client Portal"; drain("drain-fast"); }, 6000);
      ["6", "1", "8", "4"].forEach((d, i) => at(() => (boxes()[i].textContent = d), 6900 + 400 * i));
      at(() => { totp.classList.add("expired"); label.textContent = "Code expired"; boxes().forEach((b) => (b.textContent = "")); status.textContent = "Code expired. Waiting for a new one…"; }, 8600);
      at(() => { totp.classList.remove("expired"); code.textContent = "275 913"; label.textContent = "Authenticator · Client Portal"; drain("drain-slow"); status.textContent = "Try again with the new code…"; }, 9500);
      ["2", "7", "5", "9", "1", "3"].forEach((d, i) => at(() => (boxes()[i].textContent = d), 10000 + 350 * i));
      at(() => (status.textContent = "Verifying…"), 12400);
      at(() => (status.textContent = "✓ Signed in. Eventually."), 13600);
      // Frostline
      at(() => {
        const dest = row.querySelector<HTMLElement>(".kz-dest")!, lr = laptop.getBoundingClientRect(), dr = dest.getBoundingClientRect();
        cur.style.left = `${dr.left - lr.left + dr.width / 2}px`; cur.style.top = `${dr.top - lr.top + dr.height / 2 + 4}px`;
      }, 500);
      at(() => { cur.classList.add("clicked"); row.classList.add("active"); }, 1800);
      at(() => phone.classList.add("show"), 2100);
      at(() => push.classList.add("show"), 2350);
      at(() => { push.classList.add("tapped"); face.classList.add("show"); }, 3000);
      at(() => face.classList.add("ok"), 3800);
      at(() => { check.classList.add("show"); product.classList.add("show"); }, 4100);
      at(() => { product.classList.add("blurred"); done.classList.add("show"); }, 6100);
      at(run, 16500);
    };
    run();
    return () => ids.forEach(clearTimeout);
  });
  return (
    <div className="race" ref={root}>
      <div className="race-card">
        <div className="race-head"><span>The old way</span></div>
        <div className="race-body">
          <div className="mini-bar"><i className="dot" /><i className="dot" /><i className="dot" /><span>portal.clientco.com/login</span></div>
          <div className="mini-form">
            <label>Password</label>
            <div className="fl-input" data-r="pass" />
            <div className="race-err" data-r="err">Wrong password. Please try again.</div>
            <div className="otp" data-r="otp"><i /><i /><i /><i /><i /><i /></div>
            <div className="totp" data-r="totp"><span className="totp-ico">🔒</span><span className="totp-txt"><small data-r="label">Authenticator · Client Portal</small><b data-r="code">618 402</b></span><span className="totp-ring"><span data-r="fill" /></span></div>
            <div className="race-status" data-r="status">Enter your password</div>
          </div>
        </div>
        <div className="race-foot">Passwords, apps, codes, retries. Every sign-in, every day.</div>
      </div>
      <div className="race-card kz">
        <div className="race-head"><span>With Frostline</span></div>
        <div className="race-body">
          <div className="kz-scene">
            <div className="kz-laptop" data-r="laptop">
              <div className="kz-title">Welcome to Frostline</div>
              <div className="kz-sub">Sign in securely with your passkey</div>
              <div className="kz-label">YOUR PAIRED ACCOUNTS</div>
              <div className="kz-acct"><span className="kz-badge ac">LL</span><span className="kz-acct-txt"><b>Larkspur Labs</b><small>maya@larkspur.io</small></span><span className="kz-dest">Dashboard<small><i />Available</small></span></div>
              <div className="kz-acct" data-r="row"><span className="kz-badge nw">KF</span><span className="kz-acct-txt"><b>Kestrel Freight</b><small>maya@kestrel.co</small></span><span className="kz-dest">Portal<small><i />Available</small></span></div>
              <div className="kz-product" data-r="product">
                <div className="kzp-side"><div className="kzp-logo" /><div className="kzp-nav on" /><div className="kzp-nav" /><div className="kzp-nav" /><div className="kzp-nav" /></div>
                <div className="kzp-main">
                  <div className="kzp-top"><div className="kzp-search" /><div className="kzp-avatar" /></div>
                  {["visa w1", "g w2", "visa w3", "g w1"].map((c, i) => (<div className="kzp-row" key={i}><div className={`kzp-chip ${c.split(" ")[0]}`} /><div className={`kzp-line ${c.split(" ")[1]}`} /><div className={`kzp-tag ${i % 2 ? "alt" : ""}`} /></div>))}
                </div>
              </div>
              <div className="kz-signed" data-r="done"><span className="kz-done-check">✓</span><b>Signed in to Kestrel Portal</b><small>Welcome back, Maya</small></div>
              <span className="kz-cursor" data-r="cursor"><Cursor /></span>
            </div>
            <div className="kz-phone" data-r="phone">
              <div className="kz-notch" />
              <div className="kz-push" data-r="push"><div className="kz-push-head"><span className="kz-push-ico">F</span> Frostline · now</div><div className="kz-push-body">Sign-in request:<br /><b>Kestrel Portal</b></div></div>
              <div className="kz-face" data-r="face"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3M9 9.5v1M15 9.5v1M12 9v4h-1M9 16c1.6 1.3 4.4 1.3 6 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg></div>
              <div className="kz-check" data-r="check">✓</div>
            </div>
          </div>
        </div>
        <div className="race-foot">One click on the laptop. One glance at the phone. Done.</div>
      </div>
    </div>
  );
}

/* ---------------- credential audit panel ---------------- */
const GREEN = ["#0c3b22", "#5fe09a", "#1d7a47", "#b6ffd6", "#2fae68"];
export function AuditPanel() {
  const [tab, setTab] = useState<"sec" | "ten">("sec");
  const tiles = [
    { n: 1632, p: "11%", c: "pink", pill: ["risk", "At Risk"], l: "Weak Passwords", w: 11 },
    { n: 1400, p: "9%", c: "green", pill: ["ok", "Secure"], l: "Reused Passwords", w: 9 },
    { n: 840, p: "6%", c: "amber", pill: ["warn", "Needs Attention"], l: "Compromised Credentials", w: 6 },
    { n: 45, p: "9%", c: "green", pill: ["ok", "Secure"], l: "Empty Vaults", w: 9 },
  ];
  const stats = [
    { n: "5", l: "Managed Tenants", tag: "", ico: "▥" },
    { n: "463", l: "Active Users", tag: "524 total", ico: "◍" },
    { n: "14,983", l: "Total Credentials", tag: "20.4K vault items", ico: "⚿" },
    { n: "10", l: "Vaults in Recovery", tag: "", ico: "▣" },
  ];
  return (
    <div className="aud" data-aud>
      <div className="aud-top">
        <b className="aud-title">Credential Audit</b>
        <div className="aud-switch" role="group" aria-label="Audit view">
          <button className={tab === "sec" ? "on" : ""} aria-pressed={tab === "sec"} onClick={() => setTab("sec")}>Security Overview</button>
          <button className={tab === "ten" ? "on" : ""} aria-pressed={tab === "ten"} onClick={() => setTab("ten")}>Tenant Overview</button>
        </div>
      </div>
      {tab === "sec" ? (
        <div className="aud-panel" role="img" aria-label="Security overview: score 83 of 100, 1632 weak, 1400 reused, 840 compromised credentials, 45 empty vaults (sample data)">
          <div className="aud-main">
            <div className="aud-score">
              <div className="aud-score-art"><Glyph kind="wave" className="aud-wave" palette={GREEN} alpha={0.6} zoom={1.5} spin={0.06} width={0.8} /></div>
              <div className="aud-score-body">
                <label>General Security Score</label>
                <div><span className="aud-pill ok">Secure</span></div>
                <div className="aud-big green">83<small>/100</small></div>
              </div>
            </div>
            <div className="aud-grid">
              {tiles.map((t) => (
                <div className="aud-tile" key={t.l}>
                  <div className="aud-tile-top"><div className={`aud-num ${t.c}`}>{t.n}<small>/{t.p}</small></div><span className={`aud-pill ${t.pill[0]}`}>{t.pill[1]}</span></div>
                  <div className="aud-bar"><span className={t.c} style={{ width: `${t.w * 4}%` }} data-bar /></div>
                  <label>{t.l}</label>
                </div>
              ))}
            </div>
          </div>
          <div className="aud-sub">Tenant Overview</div>
          <div className="aud-tenants">
            {stats.map((s) => (
              <div className="aud-stat" key={s.l}><div className="aud-stat-top"><span className="aud-ico">{s.ico}</span><span className="aud-tag">{s.tag}</span></div><div className="aud-stat-n">{s.n}</div><label>{s.l}</label></div>
            ))}
          </div>
        </div>
      ) : (
        <div className="aud-panel" role="img" aria-label="Tenant security table for five sample tenants with score, active users, weak, reused and compromised credentials">
          <div className="aud-sub aud-sub0">Tenant Security</div>
          <div className="aud-tblwrap">
            <div className="aud-tbl">
              <div className="aud-tr aud-th">{["Tenant", "Score", "Active Users", "Weak", "Reused", "Compromised", "Empty Vaults", ""].map((h, i) => <span key={i}>{h}</span>)}</div>
              {AUDIT.tenants.map((t) => (
                <div className="aud-tr" key={t.n}>
                  <span className="aud-tenant"><i className="aud-av">{t.n[0]}</i><b>{t.n}</b></span>
                  <span className="aud-scorecell"><i className="aud-dots">{t.dots.map((d, i) => <em key={i} className={d} />)}</i>{t.s}</span>
                  <span><b>{t.u}</b><small>{t.ut} total</small></span>
                  <span><b className="pink">{t.w}</b><small>{t.wp}%</small></span>
                  <span><b className="amber">{t.r}</b><small>{t.rp}%</small></span>
                  <span><b className="green">{t.c}</b><small>{t.cp}%</small></span>
                  <span><b>{t.e}</b></span>
                  <span className="aud-view"><svg viewBox="0 0 12 12"><path d="M1 6s2-3.5 5-3.5S11 6 11 6 9 9.5 6 9.5 1 6 1 6Z" fill="none" stroke="currentColor" /><circle cx="6" cy="6" r="1.5" fill="currentColor" /></svg> View</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- drawn charts for the AI phishing cards ---------------- */
const IR = ["#fff7a7", "#f48445", "#ff98ff", "#5a66ee", "#91bdff", "#dc36c3"];
function Grad({ id, angle = 0 }: { id: string; angle?: number }) {
  return (
    <linearGradient id={id} gradientTransform={`rotate(${angle} .5 .5)`}>
      {IR.map((c, i) => <stop key={i} offset={i / (IR.length - 1)} stopColor={c} />)}
    </linearGradient>
  );
}
const lerpHex = (a: string, b: string, t: number) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) + (((pb >> s) & 255) - ((pa >> s) & 255)) * t);
  return `rgb(${ch(16)},${ch(8)},${ch(0)})`;
};
const palAt = (x: number) => { const f = Math.max(0, Math.min(0.9999, x)) * (IR.length - 1), i = Math.floor(f); return lerpHex(IR[i], IR[i + 1], f - i); };

export function ChartFigure({ kind }: { kind: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (RM()) { el.classList.add("in"); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (kind === "surge") {
    const paths = Array.from({ length: 14 }, (_, k) => {
      const o = k * 3.2;
      return `M-10 ${226 + o} C 70 ${230 + o}, 110 ${214 + o * 0.6}, 160 ${190 + o * 0.5} S 230 ${120 + o * 0.4}, 262 ${150 + o * 0.5} S 330 ${70 + o * 0.3}, 360 ${58 + o * 0.25} S 430 ${46 + o * 0.2}, 470 ${42 + o * 0.15}`;
    });
    return (
      <svg ref={ref} className="chart" viewBox="0 0 460 300" preserveAspectRatio="none" aria-hidden="true">
        <defs><Grad id="g-surge" /><linearGradient id="g-surge-f" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#5a66ee" stopOpacity=".18" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient></defs>
        {paths.map((d, i) => <path key={i} d={d} pathLength={1} className={`draw ${i === 0 ? "main" : ""}`} fill="none" stroke="url(#g-surge)" strokeWidth={i === 0 ? 2.4 : 0.7} strokeOpacity={i === 0 ? 1 : 0.5 - i * 0.03} style={{ transitionDelay: `${0.15 + i * 0.04}s` }} />)}
        <g className="badge" transform="translate(262 150)"><circle r="15" fill="#0b0b0d" stroke="#fff" strokeOpacity=".5" /><text textAnchor="middle" dy="3" fontSize="8" fill="#fff">2025</text></g>
      </svg>
    );
  }
  if (kind === "fan") {
    const N = 96, a0 = -58, span = 296, cx = 300, cy = 210, r = 92;
    return (
      <svg ref={ref} className="chart" viewBox="0 0 460 300" aria-hidden="true">
        {Array.from({ length: N }, (_, i) => {
          const a = ((a0 + (span * i) / (N - 1)) * Math.PI) / 180;
          return <line key={i} x1={cx} y1={cy} x2={cx + Math.sin(a) * r} y2={cy - Math.cos(a) * r} pathLength={1} className="draw" stroke={palAt(1 - i / N)} strokeWidth=".8" strokeOpacity=".85" style={{ transitionDelay: `${i * 0.012}s` }} />;
        })}
        <path d={`M${cx + Math.sin((a0 * Math.PI) / 180) * r} ${cy - Math.cos((a0 * Math.PI) / 180) * r} A ${r} ${r} 0 1 1 ${cx + Math.sin(((a0 + span) * Math.PI) / 180) * r} ${cy - Math.cos(((a0 + span) * Math.PI) / 180) * r}`} pathLength={1} className="draw main" fill="none" stroke="url(#g-fan)" strokeWidth="1.6" />
        <defs><Grad id="g-fan" angle={90} /></defs>
      </svg>
    );
  }
  if (kind === "cost") {
    const paths = Array.from({ length: 14 }, (_, k) => {
      const o = k * 3;
      return `M-10 ${110 + o * 0.3} C 60 ${108 + o * 0.3}, 120 ${112 + o * 0.4}, 170 ${130 + o * 0.5} S 230 ${236 + o * 0.6}, 300 ${246 + o * 0.6} S 420 ${252 + o}, 470 ${254 + o}`;
    });
    return (
      <svg ref={ref} className="chart" viewBox="0 0 460 300" preserveAspectRatio="none" aria-hidden="true">
        <defs><Grad id="g-cost" /></defs>
        {paths.map((d, i) => <path key={i} d={d} pathLength={1} className={`draw ${i === 0 ? "main" : ""}`} fill="none" stroke="url(#g-cost)" strokeWidth={i === 0 ? 2.2 : 0.7} strokeOpacity={i === 0 ? 1 : 0.45 - i * 0.025} style={{ transitionDelay: `${0.15 + i * 0.04}s` }} />)}
        <g className="badge" transform="translate(300 228)"><rect x="-22" y="-11" width="44" height="22" rx="11" fill="#0b0b0d" stroke="#fff" strokeOpacity=".4" /><text textAnchor="middle" dy="3.5" fontSize="10" fill="#fff">-90%</text></g>
      </svg>
    );
  }
  return (
    <svg ref={ref} className="chart" viewBox="0 0 460 300" aria-hidden="true">
      <defs><linearGradient id="g-bar" x1="0" y1="1" x2="0" y2="0"><stop stopColor="#5a66ee" /><stop offset=".45" stopColor="#ff98ff" /><stop offset=".8" stopColor="#f48445" /><stop offset="1" stopColor="#fff7a7" /></linearGradient></defs>
      <g className="bar b1"><rect x="292" y="248" width="24" height="26" rx="4" fill="url(#g-bar)" opacity=".85" /></g>
      <g className="bar b2"><rect x="336" y="140" width="34" height="134" rx="5" fill="url(#g-bar)" /></g>
      {Array.from({ length: 10 }, (_, i) => <line key={i} x1={338 + i * 3.2} y1="144" x2={338 + i * 3.2} y2="270" stroke="#fff" strokeOpacity=".12" />)}
      <g className="badge" transform="translate(304 232)"><rect x="-17" y="-9" width="34" height="18" rx="9" fill="#0b0b0d" stroke="#fff" strokeOpacity=".4" /><text textAnchor="middle" dy="3" fontSize="8" fill="#fff">11%</text></g>
      <g className="badge main" transform="translate(353 124)"><rect x="-17" y="-9" width="34" height="18" rx="9" fill="#0b0b0d" stroke="#fff" strokeOpacity=".4" /><text textAnchor="middle" dy="3" fontSize="8" fill="#fff">51%</text></g>
    </svg>
  );
}
