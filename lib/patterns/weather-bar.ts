/* Pattern: weather-bar (see PATTERNS.md). No dependencies.
   The club / venue info strip: opening hours, current temperature with a small condition icon and wind
   (speed + 16-point compass), shown in a thin bar beside a welcome line. Fills from `sample` right away and,
   with `live: { lat, lon }`, from Open-Meteo's free current-weather endpoint (no key), cached per tab in
   sessionStorage; failures keep the sample. Mark-up hooks: [data-wb-temp], [data-wb-wind], [data-wb-icon].
   The welcome line is a CSS marquee (two copies, translateX 0 to -50%, 28s linear) below 1200px.

   const kill = weatherBar(bar, { sample: { temp: 18, wind: 14, dir: 300, code: 1 } });
   weatherIcon(code) returns the 15px stroke icon markup on its own. */

export type WeatherNow = { temp: number; wind: number; dir: number; code: number };
export type WeatherBarOpts = { sample: WeatherNow; live?: { lat: number; lon: number }; unit?: "C" | "F"; cacheKey?: string };

const DIRS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
export const compass = (deg: number) => DIRS[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];

export function weatherKind(code: number) {
  if (code === 0) return "clear";
  if (code <= 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "partly";
}

const ICONS: Record<string, string> = {
  clear: '<circle cx="7.5" cy="7.5" r="2.6"/><path d="M7.5 1.4v1.4M7.5 12.2v1.4M1.4 7.5h1.4M12.2 7.5h1.4M3.2 3.2l1 1M10.8 10.8l1 1M3.2 11.8l1-1M10.8 4.2l1-1"/>',
  partly: '<path d="M5.2 4.6a2.6 2.6 0 0 1 4.6-.6"/><path d="M3.6 12h7.2a2.4 2.4 0 0 0 .2-4.8 3.3 3.3 0 0 0-6.3-.6A2.7 2.7 0 0 0 3.6 12z"/>',
  cloudy: '<path d="M3.4 11.8h7.8a2.6 2.6 0 0 0 .3-5.2 3.6 3.6 0 0 0-6.9-.7 2.9 2.9 0 0 0-1.2 5.9z"/>',
  fog: '<path d="M2 4.5h11M2 7.5h11M2 10.5h11"/>',
  rain: '<path d="M3.6 8.4h7.4a2.4 2.4 0 0 0 .2-4.8 3.3 3.3 0 0 0-6.3-.6 2.6 2.6 0 0 0-1.3 5.4z"/><path d="M5 10.4l-.7 2.6M7.6 10.4l-.7 2.6M10.2 10.4l-.7 2.6"/>',
  snow: '<path d="M3.6 8.4h7.4a2.4 2.4 0 0 0 .2-4.8 3.3 3.3 0 0 0-6.3-.6 2.6 2.6 0 0 0-1.3 5.4z"/><path d="M5.2 10.6v2.4M7.5 10.6v2.4M9.8 10.6v2.4"/>',
  storm: '<path d="M3.6 8h7.4a2.4 2.4 0 0 0 .2-4.8 3.3 3.3 0 0 0-6.3-.6A2.6 2.6 0 0 0 3.6 8z"/><path d="M8.2 8.8 6.4 11.4h2l-1.2 2.4"/>',
};

export function weatherIcon(code: number) {
  return `<svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[weatherKind(code)]}</svg>`;
}

export function weatherBar(bar: HTMLElement, o: WeatherBarOpts) {
  let alive = true;
  const unit = o.unit ?? "C";
  const paint = (w: WeatherNow) => {
    const t = bar.querySelector("[data-wb-temp]"), wi = bar.querySelector("[data-wb-wind]"), ic = bar.querySelector("[data-wb-icon]");
    if (t) t.textContent = `${Math.round(w.temp)}°${unit}`;
    if (wi) wi.textContent = `${Math.round(w.wind)} KM/H ${compass(w.dir)}`;
    if (ic) ic.innerHTML = weatherIcon(w.code);
  };
  paint(o.sample);
  if (o.live) {
    const key = o.cacheKey ?? "weather-bar";
    try { const c = sessionStorage.getItem(key); if (c) paint(JSON.parse(c)); } catch { /* private mode */ }
    const u = `https://api.open-meteo.com/v1/forecast?latitude=${o.live.lat}&longitude=${o.live.lon}&current=temperature_2m,weather_code,wind_speed_10m,wind_direction_10m&wind_speed_unit=kmh&temperature_unit=${unit === "F" ? "fahrenheit" : "celsius"}`;
    fetch(u).then((r) => r.json()).then((j) => {
      const c = j.current; if (!c || !alive) return;
      const w = { temp: c.temperature_2m, wind: c.wind_speed_10m, dir: c.wind_direction_10m, code: c.weather_code };
      paint(w);
      try { sessionStorage.setItem(key, JSON.stringify(w)); } catch { /* ignore */ }
    }).catch(() => { /* keep sample */ });
  }
  return () => { alive = false; };
}
