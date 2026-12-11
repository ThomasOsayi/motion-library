/* Pattern: draw-countdown (see PATTERNS.md). No dependencies.
   Days / hours / minutes / seconds to the end of the current month (a monthly prize draw, a sale end,
   a shipping cutoff) in a given time zone. Each changed cell gets a short tick class so CSS can nudge
   it (translateY(-4px), opacity .4 -> 1 over .35s); respect reduced motion in CSS.

   const stop = drawCountdown(root, { zone: "Europe/Copenhagen" });
   markup: <b data-u="d"></b> <b data-u="h"></b> <b data-u="m"></b> <b data-u="s"></b>
   or pass `to` (a Date) for a fixed deadline. */

function zoneOffsetMs(zone: string, at: Date) {
  const p = new Intl.DateTimeFormat("en-US", {
    timeZone: zone, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(at).reduce<Record<string, string>>((a, x) => ((a[x.type] = x.value), a), {});
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
  return asUtc - at.getTime();
}

/** Midnight at the start of next month in `zone`, as a Date. */
export function monthEnd(zone = "Europe/Copenhagen", now = new Date()) {
  const off = zoneOffsetMs(zone, now);
  const local = new Date(now.getTime() + off);
  const target = Date.UTC(local.getUTCFullYear(), local.getUTCMonth() + 1, 1);
  return new Date(target - zoneOffsetMs(zone, new Date(target - off)));
}

export function drawCountdown(root: HTMLElement, o: { zone?: string; to?: Date; tickClass?: string } = {}) {
  const cls = o.tickClass ?? "is-tick";
  const cells = Object.fromEntries([...root.querySelectorAll<HTMLElement>("[data-u]")].map((b) => [b.dataset.u!, b]));
  const pad = (n: number) => String(n).padStart(2, "0");
  let to = o.to ?? monthEnd(o.zone);
  const put = (u: string, v: string) => {
    const b = cells[u];
    if (!b || b.textContent === v) return;
    b.textContent = v;
    b.classList.remove(cls);
    void b.offsetWidth;
    b.classList.add(cls);
  };
  const tick = () => {
    let s = Math.max(0, Math.floor((to.getTime() - Date.now()) / 1000));
    if (s === 0 && !o.to) { to = monthEnd(o.zone); s = Math.floor((to.getTime() - Date.now()) / 1000); }
    put("d", String(Math.floor(s / 86400)));
    put("h", pad(Math.floor(s / 3600) % 24));
    put("m", pad(Math.floor(s / 60) % 60));
    put("s", pad(s % 60));
  };
  tick();
  const id = window.setInterval(tick, 1000);
  return () => window.clearInterval(id);
}
