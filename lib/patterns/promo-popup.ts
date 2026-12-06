/* Pattern: promo-popup (see PATTERNS.md). Needs gsap.
   A promo dialog (image left, white card right, small CLOSE text top-right) that fades in over a dimmed
   page a few seconds after load and fades out for good on CLOSE, a backdrop click or Escape.
   Optional per-session memory so it only shows once.

   const popup = promoPopup(el, { delay: 5, close: ".x", backdrop: ".bg", remember: "promo-seen" });
   popup.open(); popup.close(); popup.kill(); */

import gsap from "gsap";

export type PromoPopupOptions = {
  delay?: number; // seconds after init before it fades in (5)
  fade?: number; // fade duration in and out (1)
  close?: string; // selector of the close control (".popup-close")
  backdrop?: string; // selector of the dimmed backdrop that also closes it (".popup-background")
  remember?: string | false; // sessionStorage key; when set and already seen, it never opens
  auto?: boolean; // open automatically after `delay` (true)
  onOpen?: () => void;
  onClose?: () => void;
};

export type PromoPopup = { open: () => void; close: () => void; kill: () => void; isOpen: () => boolean };

const seen = (k: string | false | undefined) => {
  if (!k) return false;
  try { return sessionStorage.getItem(k) === "1"; } catch { return false; }
};
const mark = (k: string | false | undefined) => {
  if (!k) return;
  try { sessionStorage.setItem(k, "1"); } catch { /* storage blocked */ }
};

export function promoPopup(el: HTMLElement, o: PromoPopupOptions = {}): PromoPopup {
  const fade = o.fade ?? 1;
  const closeEl = el.querySelector<HTMLElement>(o.close || ".popup-close");
  const bg = el.querySelector<HTMLElement>(o.backdrop || ".popup-background");
  let open = false;
  let tween: gsap.core.Tween | null = null;
  gsap.set(el, { autoAlpha: 0 });
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.setAttribute("aria-hidden", "true");

  const show = () => {
    if (open) return;
    open = true;
    tween?.kill();
    el.setAttribute("aria-hidden", "false");
    tween = gsap.to(el, { autoAlpha: 1, duration: fade, ease: "none" });
    o.onOpen?.();
  };
  const hide = () => {
    if (!open) { delayed?.kill(); return; }
    open = false;
    mark(o.remember);
    tween?.kill();
    el.setAttribute("aria-hidden", "true");
    tween = gsap.to(el, { autoAlpha: 0, duration: fade, ease: "none" });
    o.onClose?.();
  };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") hide(); };
  const onClose = (e: Event) => { e.preventDefault(); hide(); };
  closeEl?.addEventListener("click", onClose);
  bg?.addEventListener("click", onClose);
  addEventListener("keydown", onKey);

  const delayed = o.auto === false || seen(o.remember) ? null : gsap.delayedCall(o.delay ?? 5, show);

  return {
    open: show,
    close: hide,
    isOpen: () => open,
    kill: () => {
      delayed?.kill();
      tween?.kill();
      closeEl?.removeEventListener("click", onClose);
      bg?.removeEventListener("click", onClose);
      removeEventListener("keydown", onKey);
    },
  };
}
