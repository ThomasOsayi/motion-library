"use client";
/* Pattern: circle-drop-menu (see PATTERNS.md). React + CSS, no other dependencies.
   Phone menu that pours down from the top centre: a colour panel with a big rounded bottom (border-radius
   0 0 50% 50% / 0 0 22vw 22vw) is revealed by clip-path circle(0 -> 160% at 50% 0) over .85s
   cubic-bezier(.2,.8,.2,1) above a .55 black backdrop (fade .4s); the links (light, the current one bold, hairline rules)
   rise in 14px with a .06s stagger from .24s. Closing mirrors it: links fade up out in reverse order (.16s), the circle
   shrinks back into the top centre point and the backdrop fades over .5s cubic-bezier(.45,0,.55,1); the panel unmounts
   on its animationend (a 2s timer is only a fallback). The close button is a small dome. Escape, the backdrop or any
   link closes it. Animations are CSS keyframes, so reduced motion shortens them to nothing.

   <CircleDropMenu open={open} onClose={() => setOpen(false)} brand={<Logo />} links={[{ href: "#", label: "Home" }]} />
   <style>{circleDropMenuCss}</style> */

import { useEffect, useRef, useState, type ReactNode } from "react";

export function CircleDropMenu({ open, onClose, brand, links, current = 0, className = "" }: {
  open: boolean; onClose: () => void; brand: ReactNode; links: { href: string; label: string }[]; current?: number; className?: string;
}) {
  const [state, setState] = useState<"closed" | "open" | "closing">(open ? "open" : "closed");
  const t = useRef(0);

  useEffect(() => {
    clearTimeout(t.current);
    if (open) setState("open");
    else setState((s) => {
      if (s !== "open") return s;
      t.current = window.setTimeout(() => setState("closed"), 2000);
      return "closing";
    });
  }, [open]);

  useEffect(() => {
    if (state !== "open") return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [state, onClose]);

  useEffect(() => () => clearTimeout(t.current), []);

  if (state === "closed") return null;
  return (
    <div className={`cdm ${className}`} data-state={state}>
      <div className="cdm-back" onClick={onClose} />
      <div className="cdm-panel" role="dialog" aria-modal="true" aria-label="Menu"
        onAnimationEnd={(e) => { if (e.target === e.currentTarget && state === "closing") { clearTimeout(t.current); setState("closed"); } }}>
        <div className="cdm-head">{brand}<button type="button" className="cdm-close" aria-label="Close menu" onClick={onClose} /></div>
        <nav className="cdm-links">
          {links.map((l, i) => (
            <a key={l.href + i} href={l.href} onClick={onClose} className={i === current ? "is-current" : ""}
              style={{ animationDelay: state === "closing" ? `${(links.length - 1 - i) * 0.02}s` : `${0.24 + i * 0.06}s` }}>{l.label}</a>
          ))}
        </nav>
      </div>
    </div>
  );
}

export const circleDropMenuCss = `.cdm{--cdm-bg:#f7bc35;--cdm-ink:#000;--cdm-rule:rgba(0,0,0,.15)}
.cdm-back{position:fixed;inset:0;z-index:69;background:rgba(0,0,0,.55);animation:cdm-fade-in .4s ease both}
.cdm-panel{position:fixed;top:0;left:0;right:0;z-index:70;background:var(--cdm-bg);color:var(--cdm-ink);display:flex;flex-direction:column;padding:14px 20px 0;box-sizing:border-box;border-radius:0 0 50% 50%/0 0 22vw 22vw;animation:cdm-in .85s cubic-bezier(.2,.8,.2,1) both}
.cdm-head{display:flex;align-items:center;justify-content:space-between}
.cdm-close{width:44px;height:22px;border:0;padding:0;border-radius:44px 44px 0 0;background:var(--cdm-ink);cursor:pointer;align-self:flex-end;margin-top:12px;transition:transform .3s ease}
.cdm-close:hover{transform:scaleX(1.08)}
.cdm-links{display:flex;flex-direction:column;margin-top:24px;padding:0 8px 12vw}
.cdm-links a{font:300 clamp(22px,5.5vw,32px)/1.1 var(--cdm-font,inherit);letter-spacing:-.03em;color:var(--cdm-ink);padding:14px 0;border-bottom:1px solid var(--cdm-rule);text-decoration:none;animation:cdm-item .5s ease both}
.cdm-links a.is-current{font-weight:700}
.cdm[data-state=closing] .cdm-back{animation:cdm-fade-out .5s cubic-bezier(.45,0,.55,1) both}
.cdm[data-state=closing] .cdm-panel{animation:cdm-close .5s cubic-bezier(.45,0,.55,1) both}
.cdm[data-state=closing] .cdm-links a{animation:cdm-item-out .16s ease-in both}
@keyframes cdm-in{0%{clip-path:circle(0px at 50% 0)}100%{clip-path:circle(160% at 50% 0)}}
@keyframes cdm-close{0%{clip-path:circle(100% at 50% 0)}100%{clip-path:circle(0% at 50% 0)}}
@keyframes cdm-item{0%{opacity:0;transform:translateY(14px)}100%{opacity:1;transform:none}}
@keyframes cdm-item-out{0%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-10px)}}
@keyframes cdm-fade-in{0%{opacity:0}100%{opacity:1}}
@keyframes cdm-fade-out{0%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.cdm-back,.cdm-panel,.cdm-links a{animation-duration:.01ms!important;animation-delay:0s!important}}`;
