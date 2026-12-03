"use client";
import { Fragment, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { makeInk, type Ink } from "@/lib/patterns/ink";
import { initReel } from "./reel";
import {
  ABOUT_LEAD, ABOUT_SIDE, BAND, CITY, EMAIL, FILTERS, HERO_WHO, LINKEDIN, LINKEDIN_SHORT, MENU, NAME, PROJECTS, ROLES, ROLE_HOLD, STATEMENT, WORK_INTRO,
} from "./content";

/* Letters that roll over to a copy of themselves on hover */
function Roll({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="roll" aria-hidden="true">
        {Array.from(text).map((c, i) => (
          <span key={i} className="ch" style={{ ["--i" as string]: i }}>
            {c}
          </span>
        ))}
      </span>
    </>
  );
}
/* Pill label with a second copy to roll to */
function PL({ children }: { children: ReactNode }) {
  return (
    <span className="pl-roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}
const ext = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});
const Arrow = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M7 1v12M2 8l5 5 5-5" />
  </svg>
);

export default function Site() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const html = document.documentElement;
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = root) => r.querySelector(s) as T;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = root) => Array.from(r.querySelectorAll(s)) as T[];
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window | Document | HTMLElement, ev: K | string, fn: EventListenerOrEventListenerObject, opt?: AddEventListenerOptions) => {
      t.addEventListener(ev, fn, opt);
      cleanups.push(() => t.removeEventListener(ev, fn, opt));
    };

    /* ---------- state classes on <html> (also set before paint by the inline script) ---------- */
    let still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      const s = localStorage.getItem("osy-motion");
      if (s !== null) still = s !== "1";
    } catch {}
    html.classList.toggle("osy-still", still);
    let darkSaved = false;
    try {
      darkSaved = localStorage.getItem("osy-theme") === "dark";
    } catch {}
    html.classList.toggle("osy-dark", darkSaved);
    const isDark = () => html.classList.contains("osy-dark");
    let motion = !still;
    const motionFns: ((on: boolean) => void)[] = [];
    const themeFns: (() => void)[] = [];
    const env = { motion: () => motion, dark: isDark, onMotion: (f: (on: boolean) => void) => motionFns.push(f), onTheme: (f: () => void) => themeFns.push(f) };

    /* ---------- loading screen: once per visit, never with Motion off ---------- */
    let seen = false;
    try {
      seen = sessionStorage.getItem("osy-loaded") === "1";
    } catch {}
    const loading = motion && !seen;
    html.classList.toggle("osy-loading", loading);
    const loaded = new EventTarget();
    let ldRaf = 0;
    if (loading) {
      const box = $(".loader"), num = $("#osyLdNum"), g = $<SVGGElement>("#osyLdDrops");
      const NS = "http://www.w3.org/2000/svg";
      const drops = Array.from({ length: 7 }, (_, i) => {
        const c = document.createElementNS(NS, "circle");
        g.appendChild(c);
        return { el: c, a: (i / 7) * 6.283, s: 0.6 + Math.random() * 0.9, o: 18 + Math.random() * 22, r: 6 + Math.random() * 8 };
      });
      const start = performance.now();
      let ready = document.readyState === "complete", shown = 0, done = false, flood = 0, gone = false, lastF = start;
      const onLoad = () => (ready = true);
      on(window, "load", onLoad);
      const cap = setTimeout(onLoad, 3500);
      cleanups.push(() => clearTimeout(cap));
      const finish = () => {
        try {
          sessionStorage.setItem("osy-loaded", "1");
        } catch {}
        box.classList.add("flood");
        setTimeout(() => {
          box.classList.add("lift");
          html.classList.remove("osy-loading");
          loaded.dispatchEvent(new Event("done"));
          setTimeout(() => {
            gone = true;
            box.style.display = "none";
          }, 900);
        }, 420);
      };
      const frame = () => {
        const now = performance.now(), dt = Math.min(0.1, (now - lastF) / 1000) * 60;
        lastF = now;
        const t = (now - start) / 1000;
        const goal = ready && t > 0.5 ? 100 : Math.min(88, 100 * (1 - Math.exp(-t * 0.9)));
        shown += (goal - shown) * (1 - Math.pow(1 - (ready ? 0.2 : 0.07), dt));
        if (goal === 100 && shown > 98.6) shown = 100;
        num.textContent = String(Math.floor(shown));
        const p = shown / 100;
        if (shown === 100 && !done) {
          done = true;
          finish();
        }
        if (done) flood = Math.min(1, flood + 0.055 * dt);
        drops.forEach((d, k) => {
          const ang = d.a + t * d.s * (k % 2 ? -1 : 1);
          const orbit = d.o * (1 - p * 0.75) + Math.sin(t * 2 + k) * 4;
          d.el.setAttribute("cx", (Math.cos(ang) * orbit).toFixed(2));
          d.el.setAttribute("cy", (Math.sin(ang) * orbit).toFixed(2));
          d.el.setAttribute("r", (d.r * (0.35 + p * 1.6) + flood * flood * 440).toFixed(2));
        });
        if (!gone) ldRaf = requestAnimationFrame(frame);
      };
      ldRaf = requestAnimationFrame(frame);
    }

    /* ---------- cursor: a drop of ink with trailing drops, goo-filtered into one liquid shape ---------- */
    let curRaf = 0;
    if (fine) {
      const NS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("class", "osy-cursor");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML =
        '<defs><filter id="osyGoo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b"/>' +
        '<feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"/></filter></defs><g filter="url(#osyGoo)" fill="#fff"></g>';
      const g = svg.querySelector("g")!;
      const drops = Array.from({ length: 7 }, (_, i) => {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("r", "0");
        g.appendChild(c);
        return { el: c, x: -100, y: -100, base: 9 - i * 1.05 };
      });
      document.body.appendChild(svg);
      html.classList.add("osy-cur");
      cleanups.push(() => {
        svg.remove();
        html.classList.remove("osy-cur");
      });
      let mx = -100, my = -100, big = 0, bigT = 0, press = 0, seenC = false;
      const CLICK = 'a,button,[role="button"],label,summary,select';
      const TEXT = 'input,textarea,[contenteditable="true"]';
      const tick = () => {
        curRaf = 0;
        const calm = !motion;
        let moving = false;
        big += (bigT - big) * 0.18;
        press *= 0.86;
        drops.forEach((d, i) => {
          const tx = i ? drops[i - 1].x : mx, ty = i ? drops[i - 1].y : my;
          const k = calm ? 1 : i ? 0.42 : 0.5;
          d.x += (tx - d.x) * k;
          d.y += (ty - d.y) * k;
          if (Math.abs(tx - d.x) > 0.1 || Math.abs(ty - d.y) > 0.1) moving = true;
          let r = d.base;
          if (i === 0) r += big * 18 + press * 8; // swells over links, splashes on click
          else r *= 1 - Math.abs(big) * 0.5;
          if (calm && i) r = 0;
          d.el.setAttribute("cx", d.x.toFixed(1));
          d.el.setAttribute("cy", d.y.toFixed(1));
          d.el.setAttribute("r", Math.max(0, r).toFixed(2));
        });
        if (moving || Math.abs(bigT - big) > 0.01 || press > 0.01) curRaf = requestAnimationFrame(tick);
      };
      on(window, "pointermove", ((e: PointerEvent) => {
        if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        mx = e.clientX;
        my = e.clientY;
        if (!seenC) {
          seenC = true;
          drops.forEach((d) => {
            d.x = mx;
            d.y = my;
          });
        }
        svg.classList.add("on");
        const t = e.target as Element | null;
        if (t?.closest) {
          if (t.closest(TEXT)) {
            svg.classList.remove("on");
            return;
          }
          bigT = t.closest('[data-cursor="small"]') ? -0.34 : t.closest(CLICK) ? 1 : 0;
        }
        if (!curRaf) curRaf = requestAnimationFrame(tick);
      }) as EventListener, { passive: true });
      on(window, "pointerdown", ((e: PointerEvent) => {
        if (e.pointerType === "mouse") press = 1;
        if (!curRaf) curRaf = requestAnimationFrame(tick);
      }) as EventListener);
      on(document, "mouseleave", () => svg.classList.remove("on"));
      on(document, "mouseenter", () => svg.classList.add("on"));
      on(window, "blur", () => svg.classList.remove("on"));
    }

    /* ---------- pills, bars and the back-to-top link lean toward the cursor ---------- */
    if (fine)
      $$(".pill, .bars, .top-link").forEach((el) => {
        on(el, "pointermove", ((e: PointerEvent) => {
          if (!motion) return;
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px,${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px)`;
        }) as EventListener);
        on(el, "pointerleave", () => (el.style.transform = ""));
      });
    const setLabel = (b: HTMLElement, t: string) => $$(".pl-roll > span", b).forEach((s) => (s.textContent = t));

    /* ---------- smooth scrolling (Lenis), off with Motion off ---------- */
    let lenis: Lenis | null = null, lenisRaf = 0;
    const startLenis = () => {
      if (lenis || !motion) return;
      lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      const raf = (t: number) => {
        if (!lenis) return;
        lenis.raf(t);
        lenisRaf = requestAnimationFrame(raf);
      };
      lenisRaf = requestAnimationFrame(raf);
    };
    const stopLenis = () => {
      if (!lenis) return;
      cancelAnimationFrame(lenisRaf);
      lenis.destroy();
      lenis = null;
    };
    startLenis();
    motionFns.push((m) => (m ? startLenis() : stopLenis()));
    cleanups.push(stopLenis);

    /* ---------- Motion switch ---------- */
    const motionBtns = $$<HTMLButtonElement>("#osyMotionToggle, #osyNavMotion");
    const setMotion = (m: boolean) => {
      motion = m;
      html.classList.toggle("osy-still", !m);
      motionBtns.forEach((b) => b.setAttribute("aria-pressed", m ? "true" : "false"));
      try {
        localStorage.setItem("osy-motion", m ? "1" : "0");
      } catch {}
      motionFns.forEach((f) => f(m));
    };
    motionBtns.forEach((b) => {
      b.setAttribute("aria-pressed", motion ? "true" : "false");
      on(b, "click", () => setMotion(!motion));
    });

    /* ---------- inks: hero pool, the about photo tray, footer pool ---------- */
    const inks: Ink[] = [];
    const inkTop = makeInk($("#osyInkTop"), $("#top"), [[0.36, 0.6, 0.9, 0.004, -0.002], [0.66, 0.4, 0.7, -0.003, 0.003]], $<HTMLElement>("#osyHintTop"), env);
    if (inkTop) inks.push(inkTop);
    const portraitImg = $<HTMLImageElement>("#osyPortraitImg");
    const inkMe = makeInk($("#osyInkMe"), $("#osyPortrait"), [[0.42, 0.62, 1.2, 0.001, -0.001], [0.6, 0.42, 1.0, -0.001, 0.001], [0.48, 0.3, 0.8, 0, 0.001]], null, env, {
      target: portraitImg, pull: 0.012, flow: 0.45, auto: false, stir: -1.4, decay: 1, radius: 3.2, push: 2.6, sim: 0.6,
    });
    if (inkMe) {
      inks.push(inkMe);
      $("#osyPortrait").classList.add("gl");
    }
    const inkFoot = makeInk($("#osyInkFoot"), $("#contact"), [[0.22, 0.7, 0.9, 0.003, -0.003], [0.8, 0.3, 0.8, -0.004, 0.002], [0.5, 0.12, 0.6, 0, 0.003]], $<HTMLElement>("#osyHintFoot"), env);
    if (inkFoot) inks.push(inkFoot);
    cleanups.push(() => inks.forEach((i) => i.destroy()));

    /* ---------- dark mode: champagne glitter; the new colour spills out of the switch ---------- */
    const themeBtn = $<HTMLButtonElement>("#osyThemeBtn"), themeToggle = $<HTMLButtonElement>("#osyThemeToggle");
    const bits = $(".tgl-bits");
    const paintTheme = () => {
      const d = isDark();
      themeBtn.setAttribute("aria-checked", d ? "true" : "false");
      themeToggle.setAttribute("aria-pressed", d ? "true" : "false");
      themeFns.forEach((f) => f());
    };
    const burst = (toDark: boolean) => {
      if (!motion) return;
      const knob = $(".tgl-knob", themeBtn);
      knob.animate([{ scale: "1 1" }, { scale: "1.5 .7", offset: 0.35 }, { scale: ".86 1.14", offset: 0.7 }, { scale: "1 1" }], { duration: 720, easing: "ease-out" });
      const k = knob.getBoundingClientRect(), cx = k.left + k.width / 2 + (toDark ? 32 : -32), cy = k.top + k.height / 2;
      for (let i = 0; i < 18; i++) {
        const s = document.createElement("i"), a = rand(0, 6.283), dist = rand(26, 78);
        let sz = toDark ? rand(2, 5) : rand(3, 8);
        s.className = "tgl-bit" + (toDark ? " sv" + (i % 4 === 0 ? " star" : "") : "");
        if (toDark && i % 4 === 0) sz = rand(7, 11);
        s.style.cssText = `left:${cx}px;top:${cy}px;width:${sz}px;height:${sz}px`;
        bits.appendChild(s);
        const dx = Math.cos(a) * dist, dy = Math.sin(a) * dist * 0.8 - (toDark ? 18 : 6), c = "translate(-50%,-50%) ";
        const kf = toDark
          ? [
              { transform: c + "scale(0)", opacity: 1 },
              { transform: c + `translate(${dx}px,${dy}px) scale(1) rotate(60deg)`, opacity: 1, offset: 0.55 },
              { transform: c + `translate(${dx * 1.25}px,${dy * 1.25 - 6}px) scale(0) rotate(120deg)`, opacity: 0 },
            ]
          : [
              { transform: c + "scale(.3)", opacity: 1 },
              { transform: c + `translate(${dx * 0.8}px,${dy - 14}px) scale(1)`, opacity: 1, offset: 0.35 },
              { transform: c + `translate(${dx}px,${dy + 46}px) scale(.7)`, opacity: 0 },
            ];
        s.animate(kf, { duration: rand(650, 1050), easing: toDark ? "cubic-bezier(.2,.7,.2,1)" : "cubic-bezier(.3,.1,.6,1)", fill: "forwards" }).onfinish = () => s.remove();
      }
    };
    const setTheme = (d: boolean, from: HTMLElement) => {
      if (d === isDark()) return;
      try {
        localStorage.setItem("osy-theme", d ? "dark" : "light");
      } catch {}
      const apply = () => {
        html.classList.toggle("osy-dark", d);
        paintTheme();
      };
      const b = from.getBoundingClientRect();
      let x = b.left + b.width / 2, y = b.top + b.height / 2;
      if (from === themeBtn) {
        const tr = $(".tgl-track", themeBtn).getBoundingClientRect();
        x = tr.left + tr.width / 2;
        y = tr.top + tr.height / 2;
        burst(d);
        // a drop of the new colour lands in whichever pool is behind the switch
        ([[inkTop, $("#top")], [inkFoot, $("#contact")]] as [Ink | null, HTMLElement][]).forEach(([ink, host]) => {
          if (!ink) return;
          const hr = host.getBoundingClientRect();
          if (y > hr.top && y < hr.bottom) setTimeout(() => ink.dropAt(x - hr.left - 40, y - hr.top - 40, 1.2), motion ? 260 : 0);
        });
      }
      const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
      if (!motion || !doc.startViewTransition) {
        apply();
        return;
      }
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      doc
        .startViewTransition(apply)
        .ready.then(() => {
          html.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
            { duration: 1100, easing: "cubic-bezier(.7,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
          );
        })
        .catch(() => {});
    };
    [themeBtn, themeToggle].forEach((b) => on(b, "click", () => setTheme(!isDark(), b)));
    paintTheme();

    // the switch tucks away while you read down, comes back on scroll up or at the end
    {
      let lastY = scrollY, acc = 0;
      on(window, "scroll", () => {
        const y = scrollY, d = y - lastY;
        lastY = y;
        acc = d > 0 === acc > 0 ? acc + d : d;
        const end = y + innerHeight > document.documentElement.scrollHeight - 80;
        if (y < 120 || end || acc < -40) themeBtn.classList.remove("tgl-away");
        else if (acc > 40) themeBtn.classList.add("tgl-away");
      }, { passive: true });
    }

    /* ---------- full-screen menu ---------- */
    const menu = $(".menu"), menuBtn = $<HTMLButtonElement>("#osyMenuBtn"), menuClose = $<HTMLButtonElement>("#osyMenuClose");
    let menuOpen = false;
    const setMenu = (open: boolean, focusBack?: boolean) => {
      menuOpen = open;
      menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (lenis) open ? lenis.stop() : lenis.start();
      if (open) $<HTMLElement>("nav a", menu)?.focus();
      else if (focusBack) menuBtn.focus();
    };
    on(menuBtn, "click", () => setMenu(true));
    on(menuClose, "click", () => setMenu(false, true));
    on(menu, "click", ((e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (a && !/^#/.test(a.getAttribute("href") || "")) setMenu(false);
    }) as EventListener);
    on(document, "keydown", ((e: KeyboardEvent) => {
      if (!menuOpen) return;
      if (e.key === "Escape") return setMenu(false, true);
      if (e.key === "Tab") {
        const items = $$<HTMLElement>("a,button", menu);
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    }) as EventListener);

    /* ---------- folded nav: a glass "Menu" pill once the header has scrolled away ---------- */
    {
      const dock = $(".dock"), btn = $<HTMLButtonElement>("#osyDockBtn"), links = $$<HTMLAnchorElement>(".dock-links a"), hero = $("#top");
      let open = false;
      const wide = matchMedia("(min-width: 861px)");
      const setOpen = (v: boolean, focusBtn?: boolean) => {
        open = v;
        dock.classList.toggle("open", v);
        btn.setAttribute("aria-expanded", String(v));
        links.forEach((a) => (a.tabIndex = v ? 0 : -1));
        if (!v && focusBtn) btn.focus({ preventScroll: true });
      };
      on(btn, "click", () => {
        if (!wide.matches) {
          setOpen(false);
          setMenu(true);
          return;
        }
        setOpen(!open);
      });
      links.forEach((a) => on(a, "click", () => setOpen(false)));
      on(document, "keydown", ((e: KeyboardEvent) => open && e.key === "Escape" && setOpen(false, true)) as EventListener);
      on(document, "pointerdown", ((e: PointerEvent) => open && !dock.contains(e.target as Node) && setOpen(false)) as EventListener);
      const check = () => {
        const past = hero.getBoundingClientRect().bottom < 60;
        dock.classList.toggle("in", past);
        if (!past && open) setOpen(false);
      };
      on(window, "scroll", check, { passive: true });
      on(window, "resize", check);
      check();
    }

    /* in-page links glide with Lenis */
    on(root, "click", ((e: MouseEvent) => {
      const a = (e.target as Element).closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1), t = id ? document.getElementById(id) : null;
      if (!t) return;
      e.preventDefault();
      if (menuOpen) setMenu(false);
      if (lenis) lenis.scrollTo(t, { offset: 0, duration: 1.4 });
      else t.scrollIntoView({ behavior: motion ? "smooth" : "auto" });
      if (id !== "top") {
        t.setAttribute("tabindex", "-1");
        t.focus({ preventScroll: true });
      }
    }) as EventListener);

    /* ---------- the title in the middle of the ink: every switch uses a different effect ---------- */
    let roleTimer = 0;
    {
      const roleEl = $(".role"), hero = $("#top");
      let wi = 0, fx = 0;
      const GLYPHS = "<>/{}[]=+*#_01;:";
      const layer = (w: string[], cls?: string) => {
        const s = document.createElement("span");
        s.className = "role-layer" + (cls ? " " + cls : "");
        w.forEach((word) => {
          const ln = document.createElement("span");
          ln.className = "ln";
          for (const ch of word) {
            const l = document.createElement("span");
            l.className = "rl";
            l.textContent = ch;
            ln.appendChild(l);
          }
          s.appendChild(ln);
        });
        return s;
      };
      const letters = (el: Element) => Array.from(el.querySelectorAll<HTMLElement>(".rl"));
      const clean = (w: string[]) => {
        roleEl.innerHTML = "";
        roleEl.appendChild(layer(w));
      };
      const nudgeInk = () => {
        if (!inkTop) return;
        const r = roleEl.getBoundingClientRect(), h = hero.getBoundingClientRect();
        inkTop.dropAt(r.left - h.left + r.width * rand(0.2, 0.8), r.top - h.top + r.height * rand(0.3, 0.7), 0.9);
      };
      type FX = (from: Element, to: string[], done: () => void) => void;
      // 1. the letters soak into the water and the new ones come into focus
      const bleed: FX = (from, to, done) => {
        letters(from).forEach((l) =>
          l.animate(
            [
              { filter: "blur(0px)", opacity: 1, transform: "none" },
              { filter: "blur(24px)", opacity: 0, transform: `translateY(${rand(-30, 30)}px) scale(1.4)` },
            ],
            { duration: 800, delay: rand(0, 300), easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" },
          ),
        );
        const nl = layer(to);
        roleEl.appendChild(nl);
        letters(nl).forEach((l) =>
          l.animate(
            [
              { filter: "blur(24px)", opacity: 0, transform: "scale(1.4)" },
              { filter: "blur(0px)", opacity: 1, transform: "none" },
            ],
            { duration: 1000, delay: 560 + rand(0, 360), easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          ),
        );
        setTimeout(() => {
          clean(to);
          done();
        }, 2000);
      };
      // 2. it decodes like it's being compiled
      const decode: FX = (_from, to, done) => {
        const nl = layer(to);
        roleEl.innerHTML = "";
        roleEl.appendChild(nl);
        const L = letters(nl), word = to.join("");
        const plan = L.map((_, i) => 260 + i * 48 + rand(0, 200));
        const end = Math.max(...plan);
        const t0 = performance.now();
        const tick = () => {
          const t = performance.now() - t0;
          L.forEach((l, i) => {
            l.textContent = t < plan[i] ? GLYPHS[(Math.random() * GLYPHS.length) | 0] : word[i];
            l.style.opacity = t < plan[i] ? "0.55" : "1";
          });
          if (t < end + 30) setTimeout(tick, 45);
          else {
            clean(to);
            done();
          }
        };
        tick();
      };
      // 3. each letter rolls up like a split-flap board
      const roll: FX = (from, to, done) => {
        from.classList.add("clip");
        letters(from).forEach((l, i) => l.animate([{ transform: "none" }, { transform: "translateY(-110%)" }], { duration: 620, delay: i * 30, easing: "cubic-bezier(.65,0,.25,1)", fill: "forwards" }));
        const nl = layer(to, "clip");
        roleEl.appendChild(nl);
        const L = letters(nl);
        L.forEach((l, i) => l.animate([{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 700, delay: 160 + i * 30, easing: "cubic-bezier(.65,0,.25,1)", fill: "backwards" }));
        setTimeout(() => {
          clean(to);
          done();
        }, 160 + L.length * 30 + 760);
      };
      // 4. the two lines slide apart off the edges, the new ones slide in from the other side
      const split: FX = (from, to, done) => {
        from.querySelectorAll<HTMLElement>(".ln").forEach((ln, k) =>
          ln.animate(
            [
              { transform: "none", letterSpacing: "-.02em", opacity: 1 },
              { transform: `translateX(${k ? 60 : -60}vw)`, letterSpacing: ".3em", opacity: 0 },
            ],
            { duration: 900, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" },
          ),
        );
        const nl = layer(to);
        roleEl.appendChild(nl);
        nl.querySelectorAll<HTMLElement>(".ln").forEach((ln, k) =>
          ln.animate(
            [
              { transform: `translateX(${k ? -60 : 60}vw)`, letterSpacing: ".3em", opacity: 0 },
              { transform: "none", letterSpacing: "-.02em", opacity: 1 },
            ],
            { duration: 1100, delay: 380, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" },
          ),
        );
        setTimeout(() => {
          clean(to);
          done();
        }, 1550);
      };
      const EFFECTS = [roll, bleed, split, decode];
      const schedule = (ms: number) => {
        clearTimeout(roleTimer);
        roleTimer = window.setTimeout(next, ms);
      };
      function next() {
        const from = roleEl.querySelector(".role-layer")!;
        wi = (wi + 1) % ROLES.length;
        const to = ROLES[wi];
        if (!motion) {
          clean(to);
          schedule(ROLE_HOLD[wi] + 800);
          return;
        }
        nudgeInk();
        const fn = EFFECTS[fx];
        fx = (fx + 1) % EFFECTS.length;
        fn(from, to, () => schedule(ROLE_HOLD[wi]));
      }
      clean(ROLES[0]);
      if (loading) letters(roleEl).forEach((l) => (l.style.opacity = "0"));
      const intro = () => {
        letters(roleEl).forEach((l) => (l.style.opacity = ""));
        if (motion) {
          letters(roleEl).forEach((l, i) =>
            l.animate(
              [
                { opacity: 0, transform: "translateY(40%)", filter: "blur(16px)" },
                { opacity: 1, transform: "none", filter: "blur(0px)" },
              ],
              { duration: 1200, delay: 300 + i * 50, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
            ),
          );
          schedule(ROLE_HOLD[0] + 1200);
        } else schedule(ROLE_HOLD[0]);
      };
      if (loading) loaded.addEventListener("done", intro, { once: true });
      else intro();
      on(document, "visibilitychange", () => (document.hidden ? clearTimeout(roleTimer) : schedule(ROLE_HOLD[wi])));
    }
    cleanups.push(() => clearTimeout(roleTimer));

    /* ---------- big letters lift away from the cursor, like they float on the water ---------- */
    const lifter = (host: HTMLElement, sel: string) => {
      if (!fine) return;
      let mx = -1e4, my = -1e4, raf = 0;
      const lift = () => {
        raf = 0;
        if (!motion) return;
        const L = host.querySelectorAll<HTMLElement>(sel);
        if (!L.length) return;
        const fs = parseFloat(getComputedStyle(L[0]).fontSize);
        L.forEach((l) => {
          const b = l.getBoundingClientRect(), dx = b.left + b.width / 2 - mx, dy = b.top + b.height / 2 - my;
          const d = Math.sqrt(dx * dx + dy * dy), k = Math.exp((-d * d) / (fs * fs * 1.6));
          l.style.translate = `${((dx / (d + 1)) * k * fs * 0.08).toFixed(1)}px ${(-k * fs * 0.14).toFixed(1)}px`;
        });
      };
      on(host, "pointermove", ((e: PointerEvent) => {
        mx = e.clientX;
        my = e.clientY;
        if (!raf) raf = requestAnimationFrame(lift);
      }) as EventListener);
      on(host, "pointerleave", () => {
        mx = my = -1e4;
        if (!raf) raf = requestAnimationFrame(lift);
      });
    };
    lifter($("#top"), ".role .rl");
    lifter($("#contact"), ".foot-title .ch");

    /* ---------- scroll-driven: intro words fill in, progress bar ---------- */
    const words = $$(".statement .w"), introSec = $("#intro"), introBar = $(".progress");
    const update = () => {
      const vh = innerHeight, r = introSec.getBoundingClientRect();
      const p = motion ? clamp(-r.top / Math.max(1, r.height - vh), 0, 1) : 1;
      const k = clamp(p / 0.8, 0, 1) * (words.length + 1);
      words.forEach((w, i) => (w.style.opacity = motion ? (0.14 + clamp(k - i, 0, 1) * 0.86).toFixed(3) : ""));
      introBar.style.setProperty("--p", p.toFixed(3));
    };
    let queued = false;
    const queue = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        update();
      });
    };
    on(window, "scroll", queue, { passive: true });
    on(window, "resize", queue);
    motionFns.push(queue);
    update();

    /* ---------- skills band drifts, speeds up and flips with your scroll; the hello slides together ---------- */
    let bandRaf = 0;
    {
      const track = $(".band-track"), about = $("#about"), hello = $(".ab-hello");
      let x = 0, lastY = scrollY, boost = 0, dir = 1;
      const sm = (a: number, b: number, v: number) => {
        v = clamp((v - a) / (b - a), 0, 1);
        return v * v * (3 - 2 * v);
      };
      const loop = () => {
        bandRaf = requestAnimationFrame(loop);
        const y = scrollY, dy = y - lastY;
        lastY = y;
        if (!motion) {
          track.style.transform = "";
          hello.style.setProperty("--s", "0");
          return;
        }
        if (Math.abs(dy) > 0.5) dir = dy > 0 ? 1 : -1;
        boost += (Math.min(Math.abs(dy), 80) * 0.25 - boost) * 0.1;
        x -= (0.5 + boost) * dir;
        const half = track.scrollWidth / 2;
        if (half > 0) {
          if (-x > half) x += half;
          if (x > 0) x -= half;
        }
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
        const r = about.getBoundingClientRect();
        const t = clamp((innerHeight - r.top) / (innerHeight + r.height * 0.5), 0, 1);
        hello.style.setProperty("--s", (1 - sm(0, 0.75, t)).toFixed(4));
      };
      bandRaf = requestAnimationFrame(loop);
    }
    cleanups.push(() => cancelAnimationFrame(bandRaf));

    /* ---------- work: filter the stack by role ---------- */
    {
      const btns = $$<HTMLButtonElement>(".w-filter"), cards = $$(".w-card"), live = $(".w-live"), tot = $(".w-tot");
      const has = (c: HTMLElement, r: string) => (c.dataset.roles || "").split(" ").includes(r);
      btns.forEach((b) => {
        const r = b.dataset.role!;
        b.querySelector("b")!.textContent = String(r === "all" ? cards.length : cards.filter((c) => has(c, r)).length);
        on(b, "click", () => {
          const shown: string[] = [];
          btns.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
          cards.forEach((c) => {
            const v = r === "all" || has(c, r);
            c.hidden = !v;
            if (v) shown.push(c.dataset.name || "");
          });
          tot.textContent = String(shown.length).padStart(2, "0");
          live.textContent = `Showing ${shown.length} ${shown.length === 1 ? "project" : "projects"}: ${shown.join(", ")}.`;
          document.dispatchEvent(new CustomEvent("osy:workfilter"));
        });
      });
    }
    const reel = initReel($("#work"), { still: () => !motion, dark: isDark, root, lenis: () => lenis });
    cleanups.push(reel.destroy);

    /* ---------- copy email ---------- */
    {
      const btn = $<HTMLButtonElement>("#osyCopyMail"), status = $(".copy-status");
      on(btn, "click", () => {
        const done = (ok: boolean) => {
          status.textContent = ok ? "Copied to your clipboard." : `Couldn’t copy. The address is ${EMAIL}.`;
          if (ok) {
            setLabel(btn, "Copied");
            setTimeout(() => setLabel(btn, "Copy"), 1800);
          }
        };
        navigator.clipboard?.writeText(EMAIL).then(() => done(true), () => done(false)) ?? done(false);
      });
    }

    return () => {
      cancelAnimationFrame(ldRaf);
      cancelAnimationFrame(curRaf);
      cleanups.forEach((f) => f());
      html.classList.remove("osy-loading", "osy-dark", "osy-still");
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div className="osy" ref={rootRef}>
      <div className="loader" aria-hidden="true">
        <p className="ld-name">
          <span>{NAME[0]}</span>
          <span>{NAME[1]}</span>
        </p>
        <svg className="ld-blob" viewBox="-100 -100 200 200">
          <defs>
            <filter id="osyLdGoo" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" />
            </filter>
            <filter id="osyLdGlit" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9" result="goo" />
              <feFlood floodColor="#221E19" result="base" />
              <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves={1} seed={2} result="n">
                <animate attributeName="seed" values="2;7;13;19;29;41" dur="0.7s" calcMode="discrete" repeatCount="indefinite" />
              </feTurbulence>
              <feColorMatrix in="n" values="0 0 0 0 .98  0 0 0 0 .88  0 0 0 0 .68  9 0 0 0 -5.3" result="dots" />
              <feComposite in="dots" in2="base" operator="over" />
              <feComposite in2="goo" operator="in" />
            </filter>
          </defs>
          <g id="osyLdDrops" filter="url(#osyLdGoo)" />
        </svg>
        <p className="ld-count">
          <span id="osyLdNum">0</span>
        </p>
        <p className="ld-note">
          <span className="t-ink">Stirring the ink</span>
          <span className="t-dark">Stirring the champagne</span>
        </p>
      </div>
      <a className="skip" href="#osyMain">
        Skip to content
      </a>

      <header className="head">
        <a className="name-stack" href="#top" aria-label={`${NAME.join(" ")}, home`}>
          <span><Roll text={NAME[0]} /></span>
          <span><Roll text={NAME[1]} /></span>
        </a>
        <nav className="head-nav" aria-label="Main">
          {MENU.map((m) => (
            <a key={m.label} href={m.href} {...ext(m.href)}>
              <span><Roll text={m.label} /></span>
            </a>
          ))}
          <button type="button" className="nav-motion roll-host" id="osyNavMotion" aria-pressed="true">
            <span><Roll text="Motion" /></span>
            <span className="nav-sw" aria-hidden="true">
              <span className="nav-knob" />
            </span>
          </button>
        </nav>
        <button type="button" className="bars" id="osyMenuBtn" aria-expanded="false" aria-label="Open menu">
          <span />
          <span />
        </button>
      </header>

      <button type="button" className="tgl" id="osyThemeBtn" role="switch" aria-checked="false" aria-label="Dark mode">
        <span className="tgl-say" aria-hidden="true">
          <span className="t-ink">Add some sparkle</span>
          <span className="t-dark">Back to paper</span>
        </span>
        <span className="tgl-track" aria-hidden="true">
          <span className="tgl-knob" />
        </span>
      </button>
      <div className="tgl-bits" aria-hidden="true" />

      <div className="menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
        <div className="menu-top">
          <a className="name-stack" href="#top">
            <span><Roll text={NAME[0]} /></span>
            <span><Roll text={NAME[1]} /></span>
          </a>
          <button type="button" className="bars x" id="osyMenuClose" aria-label="Close menu">
            <span />
            <span />
          </button>
        </div>
        <nav aria-label="Site">
          <ol>
            {MENU.map((m, i) => (
              <li key={m.label}>
                <a href={m.href} style={{ ["--i" as string]: i }} {...ext(m.href)}>
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  <span><Roll text={m.label} /></span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu-foot">
          <div className="toggles">
            <button type="button" className="motion" id="osyMotionToggle" aria-pressed="true">
              <span className="sw" aria-hidden="true">
                <span className="knob" />
              </span>
              <span>Animations</span>
            </button>
            <button type="button" className="motion" id="osyThemeToggle" aria-pressed="false">
              <span className="sw" aria-hidden="true">
                <span className="knob" />
              </span>
              <span>Dark mode</span>
            </button>
          </div>
          <div className="links">
            <a className="pill" href={`mailto:${EMAIL}`}>
              <PL>Email <i aria-hidden="true">↗</i></PL>
            </a>
            <a className="pill" href={LINKEDIN} target="_blank" rel="noopener">
              <PL>LinkedIn <i aria-hidden="true">↗</i></PL>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="dock">
        <nav className="dock-links" aria-label="Main, folded">
          <div>
            {MENU.map((m, i) => (
              <a key={m.label} href={m.href} style={{ ["--i" as string]: i }} tabIndex={-1} {...ext(m.href)}>
                <span><Roll text={m.label} /></span>
              </a>
            ))}
          </div>
        </nav>
        <button type="button" className="dock-btn" id="osyDockBtn" aria-expanded="false">
          <span className="dock-say">
            <span className="m">Menu</span>
            <span className="c">Close</span>
          </span>
          <span className="dock-ic" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <main id="osyMain">
        <section className="pool" id="top" aria-labelledby="osyHeroTitle">
          <h1 className="sr-only" id="osyHeroTitle">
            {NAME.join(" ")}, full-stack developer and founder in {CITY}
          </h1>
          <canvas id="osyInkTop" aria-hidden="true" />
          <div className="over" aria-hidden="true">
            <div className="hero-role">
              <p className="role" />
            </div>
            <div className="pool-foot">
              <span className="hero-who">
                {HERO_WHO[0]}
                <br />
                {HERO_WHO[1]}
              </span>
              <span className="hint" id="osyHintTop">
                <span className="hint-mouse">
                  Move to stir the <span className="t-ink">ink</span>
                  <span className="t-dark">champagne</span>. Click to drop more.
                </span>
                <span className="hint-touch">
                  Tap to drop some <span className="t-ink">ink</span>
                  <span className="t-dark">champagne</span>.
                </span>
              </span>
              <a className="arrow-dn" href="#intro" tabIndex={-1}>
                Scroll <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section className="intro" id="intro" aria-label="Introduction">
          <div className="intro-pin">
            <p className="statement">
              {STATEMENT.split(/(\s+)/).map((part, i) =>
                /^\s+$/.test(part) ? <Fragment key={i}>{part}</Fragment> : part ? <span key={i} className="w">{part}</span> : null,
              )}
            </p>
            <span className="progress" aria-hidden="true">
              <i />
            </span>
          </div>
        </section>

        <section className="work" id="work" aria-label="Selected work">
          <div className="w-stage">
            <canvas className="w-gl" aria-hidden="true" />
            <div className="w-top">
              <p className="label">Selected work</p>
              <p className="w-count" aria-hidden="true">
                <span className="w-num">01</span> / <span className="w-tot">{String(PROJECTS.length).padStart(2, "0")}</span>
              </p>
              <p className="sr-only w-live" aria-live="polite" />
            </div>
            <div className="w-copy">
              <h3 className="w-title" />
              <p className="w-meta" />
              <p className="w-line" />
              <a className="w-cta" href={PROJECTS[0].href} target="_blank" rel="noopener">
                {PROJECTS[0].cta} <i aria-hidden="true">→</i>
              </a>
            </div>
            <a aria-label={`Open ${PROJECTS[0].name}`} className="w-frame" data-cursor="small" draggable={false} href={PROJECTS[0].href} target="_blank" rel="noopener" />
            <p className="w-hint" aria-hidden="true">
              Move over the picture to stir the water
            </p>
            <ol className="w-index" aria-label="Projects">
              {PROJECTS.map((p, i) => (
                <li key={p.name}>
                  <button type="button">
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <span>{p.name}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="w-list">
            <div className="w-list-head">
              <h2>Selected work</h2>
              <p>{WORK_INTRO}</p>
              <div className="w-filters" role="group" aria-label="Show projects by role">
                {FILTERS.map((f) => (
                  <button key={f.role} type="button" className="w-filter" data-role={f.role} aria-pressed={f.role === "all"}>
                    {f.label} <b>0</b>
                  </button>
                ))}
              </div>
            </div>
            {PROJECTS.map((p, i) => (
              <article key={p.name} className="w-card" aria-labelledby={`osyW${i}`} data-roles={p.roles} data-name={p.name}>
                <a className="w-head" href={p.href} id={`osyW${i}`} target="_blank" rel="noopener">
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  <span><Roll text={p.name} /></span>
                  {p.status && (
                    <span className="w-status">
                      <i aria-hidden="true" />
                      {p.status}
                    </span>
                  )}
                  <span className="w-role">{p.role}</span>
                </a>
                <a aria-hidden="true" className="w-media" href={p.href} tabIndex={-1} target="_blank" rel="noopener">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt="" loading="lazy" draggable={false} />
                </a>
                <div className="w-info">
                  <p className="w-desc" dangerouslySetInnerHTML={{ __html: p.desc }} />
                  <a className="w-link" href={p.href} target="_blank" rel="noopener">
                    {p.cta} <i aria-hidden="true">→</i>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="band" aria-label={`What I do: ${BAND.join(", ")}`}>
          <div className="band-track" aria-hidden="true">
            {[0, 1].map((k) => (
              <span key={k}>
                {BAND.map((b) => (
                  <Fragment key={b}>
                    {b} <i>●</i>{" "}
                  </Fragment>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section className="about" id="about" aria-labelledby="osyAboutTitle">
          <div className="wrap">
            <p className="label ab-top">About</p>
            <div className="ab-stage">
              <h2 className="ab-hello" id="osyAboutTitle" aria-label={`Hi, I’m ${NAME[0]}.`}>
                <span className="l1" aria-hidden="true">
                  Hi, I’m
                </span>
                <span className="l2" aria-hidden="true">
                  {NAME[0]}.
                </span>
              </h2>
              <figure className="portrait-col">
                <div className="portrait" id="osyPortrait">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img id="osyPortraitImg" src="/osayi/me.jpg" alt="Los Angeles at dusk" draggable={false} />
                  <canvas id="osyInkMe" aria-hidden="true" />
                </div>
                <figcaption className="portrait-cap">
                  <span className="t-mouse">Stir the tray. It develops again.</span>
                  <span className="t-touch">
                    Tap to drop <span className="t-ink">ink</span>
                    <span className="t-dark">champagne</span>. Watch it develop.
                  </span>
                </figcaption>
              </figure>
            </div>
            <div className="ab-copy">
              <p className="ab-lead">{ABOUT_LEAD}</p>
              <div className="ab-side">
                <p>{ABOUT_SIDE}</p>
                <div className="ab-acts">
                  <a className="pill" href={`mailto:${EMAIL}`}>
                    <PL>Email <i aria-hidden="true">↗</i></PL>
                  </a>
                  <a className="pill" href={LINKEDIN} target="_blank" rel="noopener">
                    <PL>LinkedIn <i aria-hidden="true">↗</i></PL>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="pool" id="contact" aria-labelledby="osyContactTitle">
          <canvas id="osyInkFoot" aria-hidden="true" />
          <div className="over">
            <div className="pool-top">
              <span className="name-stack" aria-hidden="true">
                <span>{NAME[0]}</span>
                <span>{NAME[1]}</span>
              </span>
              <a className="top-link" href="#top">
                <span><Roll text="Back to top ↑" /></span>
              </a>
            </div>
            <div className="foot-hero">
              <h2 className="foot-title" id="osyContactTitle">
                <span className="ft-wrap">
                  <span className="ft-ln">
                    <span><Roll text="Let’s" /></span>
                  </span>
                  <span className="ft-ln">
                    <span><Roll text="build!" /></span>
                  </span>
                </span>
              </h2>
              <div className="reach">
                <div className="reach-row">
                  <span className="reach-k">Email</span>
                  <a className="reach-v" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                  <button type="button" className="pill pill-sm reach-act" id="osyCopyMail" aria-label="Copy email address">
                    <PL>Copy</PL>
                  </button>
                </div>
                <div className="reach-row">
                  <span className="reach-k">LinkedIn</span>
                  <a className="reach-v" href={LINKEDIN} target="_blank" rel="noopener">
                    {LINKEDIN_SHORT}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a className="pill pill-sm reach-act" href={LINKEDIN} target="_blank" rel="noopener" tabIndex={-1} aria-hidden="true">
                    <PL>Open ↗</PL>
                  </a>
                </div>
                <p className="copy-status" aria-live="polite" />
              </div>
            </div>
            <div className="pool-foot">
              <span className="city">{CITY}</span>
              <span className="hint" id="osyHintFoot" aria-hidden="true">
                <span className="hint-mouse">One more stir before you go?</span>
                <span className="hint-touch">Tap for one more drop.</span>
              </span>
              <span className="foot-links">
                <span>© 2026</span>
              </span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
