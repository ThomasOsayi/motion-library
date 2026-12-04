// Dotted orthographic globe on a 2D canvas (land dots from Natural Earth 110m, public domain, baked to
// public/toolshed/land-dots.json). focus(lat, lon) eases the globe to a place; dots near it light up.
import gsap from "gsap";

export function makeGlobe(canvas: HTMLCanvasElement, o: { land: string; dot?: string; hi?: string; tilt?: number }) {
  const ctx = canvas.getContext("2d")!;
  let pts: Float32Array | null = null;
  let W = 0, H = 0, dpr = 1, visible = true, alive = true, dirty = true;
  const view = { lon: 100, lat: 20 };
  const focusPt = { lat: 0, lon: 0, on: 0 };
  fetch(o.land).then((r) => r.json()).then((a: number[]) => {
    if (!alive) return;
    pts = new Float32Array(a.length);
    for (let i = 0; i < a.length; i++) pts[i] = (a[i] * Math.PI) / 180;
    dirty = true;
  }).catch(() => {});
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr);
    dirty = true;
  }
  function draw() {
    if (!pts) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) / 2 - 1, cx = W / 2, cy = H / 2;
    const l0 = (view.lon * Math.PI) / 180, p0 = (view.lat * Math.PI) / 180;
    const sp0 = Math.sin(p0), cp0 = Math.cos(p0);
    const fl = (focusPt.lon * Math.PI) / 180, fp = (focusPt.lat * Math.PI) / 180;
    const sfp = Math.sin(fp), cfp = Math.cos(fp);
    const r = Math.max(1, R * 0.0105);
    for (let i = 0; i < pts.length; i += 2) {
      const lon = pts[i], lat = pts[i + 1];
      const cl = Math.cos(lat), sl = Math.sin(lat), dl = lon - l0;
      const cosc = sp0 * sl + cp0 * cl * Math.cos(dl);
      if (cosc < 0) continue;
      const x = cx + R * cl * Math.sin(dl);
      const y = cy - R * (cp0 * sl - sp0 * cl * Math.cos(dl));
      // great-circle closeness to focus
      const d = sfp * sl + cfp * cl * Math.cos(lon - fl);
      const near = d > 0.9965 ? focusPt.on : 0;
      ctx.globalAlpha = near ? 1 : 0.25 + 0.75 * cosc;
      ctx.fillStyle = near ? o.hi ?? "#a1ff62" : o.dot ?? "#4f4c4c";
      ctx.fillRect(x - r, y - r, r * 2 * (near ? 1.25 : 1), r * 2 * (near ? 1.25 : 1));
    }
    ctx.globalAlpha = 1;
  }
  const tick = () => { if (alive && visible && dirty) { dirty = false; draw(); } };
  gsap.ticker.add(tick);
  const io = new IntersectionObserver((e) => { visible = e[0]?.isIntersecting ?? true; if (visible) dirty = true; });
  io.observe(canvas);
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();
  return {
    focus(lat: number, lon: number, immediate = false) {
      if (immediate) { focusPt.lat = lat; focusPt.lon = lon; }
      const tlat = Math.max(-35, Math.min(45, lat * 0.8));
      let tl = lon; const d = ((tl - view.lon + 540) % 360) - 180; tl = view.lon + d;
      if (immediate) { view.lon = tl; view.lat = tlat; focusPt.on = 1; dirty = true; return; }
      gsap.to(focusPt, { on: 0, duration: 0.15, overwrite: true, onUpdate: () => { dirty = true; }, onComplete: () => { focusPt.lat = lat; focusPt.lon = lon; } });
      gsap.to(view, { lon: tl, lat: tlat, duration: 1.2, ease: "power3.inOut", onUpdate: () => { dirty = true; } });
      gsap.to(focusPt, { on: 1, duration: 0.3, delay: 1, onUpdate: () => { dirty = true; } });
    },
    kill() { alive = false; gsap.ticker.remove(tick); io.disconnect(); ro.disconnect(); },
  };
}
