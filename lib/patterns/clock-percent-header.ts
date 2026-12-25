/* Pattern: clock-percent-header (see PATTERNS.md). No dependencies.
   The two live readouts of a gallery-style header: a city clock in a mono face whose colon blinks once a second
   (Intl time zone, so it shows the studio's time, not the visitor's), and a two-digit "00%" that follows how far
   down the page you are. Feed the percent from your own scroller (Lenis, a looped page, a pinned stage).

   const clock = attachClock(el, { timeZone: "Europe/Lisbon" });     // fills el with <span>HH</span><span>:</span><span>MM</span>
   const pct = attachScrollPercent(el, { progress: () => lenis.progress });  // or omit progress for window scroll
   clock.kill(); pct.kill(); */

export type ClockOpts = { timeZone?: string; blink?: boolean; hour12?: boolean };

export function attachClock(el: HTMLElement, o: ClockOpts = {}) {
  const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: o.hour12 ?? false, timeZone: o.timeZone });
  el.innerHTML = "<span></span><span data-colon>:</span><span></span>";
  const [h, c, m] = Array.from(el.children) as HTMLElement[];
  let on = true;
  const tick = () => {
    const parts = fmt.formatToParts(new Date());
    h.textContent = parts.find((p) => p.type === "hour")?.value ?? "";
    m.textContent = parts.find((p) => p.type === "minute")?.value ?? "";
    if (o.blink !== false) { on = !on; c.style.opacity = on ? "1" : "0"; }
  };
  tick();
  const id = window.setInterval(tick, 1000);
  return { kill: () => clearInterval(id) };
}

export type PercentOpts = { progress?: () => number; digits?: number; max?: number };

export function attachScrollPercent(el: HTMLElement, o: PercentOpts = {}) {
  const digits = o.digits ?? 2;
  const max = o.max ?? 99;
  const read = o.progress ?? (() => {
    const lim = document.documentElement.scrollHeight - innerHeight;
    return lim > 0 ? scrollY / lim : 0;
  });
  let last = "";
  let raf = 0;
  const loop = () => {
    const v = Math.max(0, Math.min(max, Math.floor(read() * 100)));
    const s = String(v).padStart(digits, "0") + "%";
    if (s !== last) { el.textContent = s; last = s; }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return { kill: () => cancelAnimationFrame(raf) };
}
