// sky-thread: a three.js film of one glowing glass thread that draws a logo across the sky. The camera rides just
// behind the thread's bright tip (per-phase back / height / side offsets in the tip's own frame, damped) through puff
// clouds while the sky turns day, sunset, night (stars, clouds gone) and sunrise; in the logo phase it pulls back to a
// frontal view so the finished outline reads as one line, and the "transfer" value then flies the camera through the
// logo while the field of view swells (+9deg at the midpoint). Fully driven from outside: call `set(progress, transfer)`
// from a scroll handler; it renders on its own loop with damping and stops rendering once the page above is opaque.
import * as THREE from "three";

export type SkyPhase = { id: string; vh: number; drawTo: number; cam: [number, number, number]; day: string };

export type SkyThreadOptions = {
  canvas: HTMLCanvasElement;
  /** logo as one SVG path, drawn in order */
  path: string;
  viewBox: [number, number, number, number];
  phases: SkyPhase[];
  height?: number; // logo height in world units (default .95)
  radius?: number; // thread radius (default .0085)
  fov?: number;
  anchors?: { dayEnd: number; sunsetMid: number; nightMid: number; sunriseMid: number; sunriseHoldEnd: number; dayStart: number };
  sunset?: [string, string];
  night?: [string, string];
  sunrise?: [string, string];
  cloudTint?: { day: string; sunset: string; night: string; sunrise: string };
  onFrame?: () => void;
  dpr?: number;
};

const C0 = new THREE.Vector3(0, 0.1, -3);
const smooth = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const lin = (e: number, a: number, b: number) => (b <= a ? (e < a ? 0 : 1) : Math.min(1, Math.max(0, (e - a) / (b - a))));

function samplePath(d: string, vb: [number, number, number, number], n: number, height: number) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const p = document.createElementNS(ns, "path");
  p.setAttribute("d", d);
  svg.appendChild(p);
  svg.setAttribute("style", "position:absolute;width:0;height:0;visibility:hidden");
  document.body.appendChild(svg);
  const len = p.getTotalLength();
  const raw: [number, number][] = [];
  for (let i = 0; i <= n; i++) { const q = p.getPointAtLength((len * i) / n); raw.push([q.x, q.y]); }
  svg.remove();
  let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity;
  for (const [x, y] of raw) { minY = Math.min(minY, y); maxY = Math.max(maxY, y); minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
  const s = height / (maxY - minY);
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  void vb;
  return raw.map(([x, y]) => new THREE.Vector3((x - cx) * s + C0.x, -(y - cy) * s + C0.y, C0.z));
}

function puffTexture() {
  // a cumulus puff: dense white blobs in a flattened heap, shaded cooler towards the bottom
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * 56;
    const x = 128 + Math.cos(a) * r * 1.25, y = 136 + Math.sin(a) * r * 0.55 - Math.random() * 20, s = 34 + Math.random() * 44;
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    gr.addColorStop(0, "rgba(255,255,255,0.95)");
    gr.addColorStop(0.55, "rgba(255,255,255,0.55)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  }
  g.globalCompositeOperation = "source-atop";
  const sh = g.createLinearGradient(0, 70, 0, 230);
  sh.addColorStop(0, "rgba(255,255,255,0)");
  sh.addColorStop(1, "rgba(120,150,180,0.55)");
  g.fillStyle = sh;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.25, "rgba(255,255,255,0.65)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function skyThread(o: SkyThreadOptions) {
  const A = o.anchors ?? { dayEnd: 0.12, sunsetMid: 0.245, nightMid: 0.4, sunriseMid: 0.7, sunriseHoldEnd: 0.95, dayStart: 0.99 };
  const pal = {
    sunset: (o.sunset ?? ["#8A6BB0", "#FF8C3D"]).map((c) => new THREE.Color(c)),
    night: (o.night ?? ["#070B1E", "#141B3C"]).map((c) => new THREE.Color(c)),
    sunrise: (o.sunrise ?? ["#7C86B4", "#FFC873"]).map((c) => new THREE.Color(c)),
  };
  const tint = o.cloudTint ?? { day: "#e4f0f8", sunset: "#FF9A57", night: "#A8BEDD", sunrise: "#FFCE8C" };
  const cloudTint = { day: new THREE.Color(tint.day), sunset: new THREE.Color(tint.sunset), night: new THREE.Color(tint.night), sunrise: new THREE.Color(tint.sunrise) };
  const phases = o.phases;
  const total = phases.reduce((a, p) => a + p.vh, 0);
  const bounds = [0];
  { let acc = 0; for (const p of phases) { acc += p.vh; bounds.push(acc / total); } }
  const drawB = [0, ...phases.map((p) => p.drawTo)];
  const dayCols = phases.map((p) => new THREE.Color(p.day));
  const phaseOf = (e: number) => { for (let i = 0; i < phases.length; i++) if (e < bounds[i + 1]) return i; return phases.length - 1; };
  const local = (i: number, e: number) => lin(e, bounds[i], bounds[i + 1]);
  const drawAt = (e: number) => { const i = phaseOf(e); return drawB[i] + local(i, e) * (drawB[i + 1] - drawB[i]); };

  // renderer
  const renderer = new THREE.WebGLRenderer({ canvas: o.canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(o.dpr ?? 1.5, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#bfe2f5");
  scene.fog = new THREE.FogExp2("#cfe6ef", 0.07);
  const baseFov = o.fov ?? 22;
  const camera = new THREE.PerspectiveCamera(baseFov, 1, 0.01, 120);

  // sky dome
  const skyU = { topColor: { value: new THREE.Color() }, horizonColor: { value: new THREE.Color() }, span: { value: 0.42 } };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(45, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
      vertexShader: "varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
      fragmentShader: "uniform vec3 topColor; uniform vec3 horizonColor; uniform float span; varying vec3 vDir; void main(){ float t = clamp(vDir.y / span * 0.5 + 0.5, 0.0, 1.0); t = smoothstep(0.0,1.0,t); gl_FragColor = vec4(mix(horizonColor, topColor, t), 1.0);\n#include <colorspace_fragment>\n}",
    }),
  );
  sky.position.copy(C0);
  scene.add(sky);

  // stars
  const starN = 1400;
  const sp = new Float32Array(starN * 3), seed = new Float32Array(starN), sz = new Float32Array(starN);
  for (let i = 0; i < starN; i++) {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(30);
    v.y = Math.abs(v.y) * 0.9 + 1;
    sp.set([v.x + C0.x, v.y + C0.y, v.z + C0.z], i * 3);
    seed[i] = Math.random() * 100;
    sz[i] = Math.pow(Math.random(), 3);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
  starGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  starGeo.setAttribute("aSize", new THREE.BufferAttribute(sz, 1));
  const starU = { uTime: { value: 0 }, uOpacity: { value: 0 }, uPx: { value: 1 } };
  const stars = new THREE.Points(starGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: starU,
    vertexShader: "attribute float aSeed; attribute float aSize; uniform float uTime; uniform float uPx; varying float vB; void main(){ vB = 0.55 + 0.45 * sin(uTime * (0.8 + fract(aSeed) * 1.6) + aSeed); gl_PointSize = (1.6 + aSize * 3.6) * uPx; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: "uniform float uOpacity; varying float vB; void main(){ float d = length(gl_PointCoord - 0.5); float f = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(0.92,0.95,1.0), f * vB * uOpacity); }",
  }));
  scene.add(stars);

  // path, thread
  const pts = samplePath(o.path, o.viewBox, 320, o.height ?? 0.95);
  const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.5);
  const threadU = { uDraw: { value: 0 }, uTint: { value: new THREE.Color("#ffffff") }, uGlow: { value: 1 } };
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 1400, o.radius ?? 0.0085, 10, false),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: threadU,
      vertexShader: "varying vec3 vN; varying vec3 vV; varying float vU; void main(){ vU = uv.x; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }",
      fragmentShader: `uniform float uDraw; uniform vec3 uTint; uniform float uGlow; varying vec3 vN; varying vec3 vV; varying float vU;
        void main(){
          if (vU > uDraw) discard;
          vec3 n = normalize(vN); vec3 v = normalize(vV);
          float facing = clamp(abs(dot(n, v)), 0.0, 1.0);
          float fres = pow(1.0 - facing, 1.5);
          vec3 dn = fwidth(n); float variance = clamp(dot(dn, dn), 0.0, 1.0);
          float coreExp = 14.0 / (1.0 + 14.0 * variance); float specExp = 40.0 / (1.0 + 40.0 * variance);
          float core = pow(facing, coreExp);
          vec3 l = normalize(vec3(-0.45, 0.8, 0.55));
          float spec = pow(max(dot(reflect(-l, n), v), 0.0), specExp) * sqrt(specExp / 40.0);
          vec3 rim = mix(vec3(1.0), uTint, 0.55);
          vec3 col = rim * (0.75 + 0.5 * fres) + vec3(1.0) * (spec * 1.5 + core * 0.25);
          float a = clamp(0.1 + 0.95 * fres + 0.28 * core + spec, 0.0, 1.0);
          float head = smoothstep(uDraw - 0.035, uDraw, vU) * uGlow;
          col = mix(col, vec3(1.0), head); a = mix(a, 1.0, head);
          gl_FragColor = vec4(col, a);
          #include <colorspace_fragment>
        }`,
    }),
  );
  tube.renderOrder = 3;
  scene.add(tube);
  const dot = dotTexture();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: 0xffffff, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  glow.scale.setScalar(0.05);
  glow.renderOrder = 4;
  scene.add(glow);

  // sparkles shed by the tip
  const sparkN = 90;
  const spPos = new Float32Array(sparkN * 3), spVel: THREE.Vector3[] = [], spLife = new Float32Array(sparkN), spAlpha = new Float32Array(sparkN);
  for (let i = 0; i < sparkN; i++) { spVel.push(new THREE.Vector3()); spLife[i] = 0; }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute("position", new THREE.BufferAttribute(spPos, 3));
  sparkGeo.setAttribute("aAlpha", new THREE.BufferAttribute(spAlpha, 1));
  const sparkU = { uPx: { value: 1 }, uMap: { value: dot } };
  const sparks = new THREE.Points(sparkGeo, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: sparkU,
    vertexShader: "attribute float aAlpha; uniform float uPx; varying float vA; void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = clamp(0.018 / -mv.z * 900.0, 2.0, 22.0) * uPx; gl_Position = projectionMatrix * mv; }",
    fragmentShader: "uniform sampler2D uMap; varying float vA; void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vec3(1.0), t.a * vA); }",
  }));
  sparks.renderOrder = 5;
  scene.add(sparks);
  let spawn = 0;

  // clouds: clusters of puffs placed round the path, in front of and behind the logo plane
  const puff = puffTexture();
  const clouds: { s: THREE.Sprite; base: number; drift: number; far: boolean }[] = [];
  const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
  // clusters along the line (the day opening reads as a cumulus field) plus a scatter in a box round the logo,
  // never in its plane, so every chase view has cloud ahead of it
  const addCluster = (cx: number, cy: number, cz: number, n: number, k0: number, k1: number) => {
    for (let i = 0; i < n; i++) {
      const m = new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0, color: 0xffffff, fog: true });
      const s = new THREE.Sprite(m);
      const k = k0 + rnd() * (k1 - k0);
      s.scale.set(k * 1.6, k, 1);
      s.position.set(cx + (rnd() - 0.5) * 0.7, cy + (rnd() - 0.5) * 0.22, cz + (rnd() - 0.5) * 0.4);
      scene.add(s);
      clouds.push({ s, base: 0.6 + rnd() * 0.4, drift: (rnd() - 0.5) * 0.015, far: false });
    }
  };
  for (let c = 0; c < 22; c++) {
    const at = curve.getPointAt(Math.min(0.999, Math.pow(c / 21, 1.25)));
    addCluster(at.x + (rnd() - 0.5) * 0.9, at.y + (rnd() - 0.5) * 0.6, C0.z + (rnd() < 0.5 ? -1 : 1) * (0.25 + rnd() * 1.1), 10, 0.22, 0.6);
  }
  for (let c = 0; c < 20; c++) {
    addCluster(C0.x + (rnd() - 0.5) * 3.4, C0.y + (rnd() - 0.5) * 2.6, C0.z + (rnd() < 0.5 ? -1 : 1) * (0.5 + rnd() * 1.8), 7, 0.2, 0.45);
  }
  // a far bank that stays as a soft horizon
  for (let i = 0; i < 26; i++) {
    const m = new THREE.SpriteMaterial({ map: puff, transparent: true, depthWrite: false, opacity: 0, fog: true });
    const s = new THREE.Sprite(m);
    const k = 1.4 + rnd() * 1.8;
    s.scale.set(k * 1.8, k, 1);
    s.position.set(C0.x + (rnd() - 0.5) * 12, C0.y - 1.2 + rnd() * 0.9, C0.z - 6 - rnd() * 6);
    scene.add(s);
    clouds.push({ s, base: 0.5 + rnd() * 0.3, drift: (rnd() - 0.5) * 0.02, far: true });
  }

  // colour by time of day
  const tmpA = new THREE.Color(), tmpB = new THREE.Color();
  const hA = { h: 0, s: 0, l: 0 }, hB = { h: 0, s: 0, l: 0 };
  function hslLerp(a: THREE.Color, b: THREE.Color, t: number, out: THREE.Color) {
    if (t <= 0) return out.copy(a);
    if (t >= 1) return out.copy(b);
    a.getHSL(hA); b.getHSL(hB);
    let dh = hB.h - hA.h; if (dh > 0.5) dh -= 1; else if (dh < -0.5) dh += 1;
    return out.setHSL(THREE.MathUtils.euclideanModulo(hA.h + dh * t, 1), THREE.MathUtils.lerp(hA.s, hB.s, t), THREE.MathUtils.lerp(hA.l, hB.l, t));
  }
  function stage(e: number) {
    const s = (x: number, a: number, b: number) => smooth(lin(x, a, b));
    if (e <= A.dayEnd || e >= A.dayStart) return { from: "day", to: "day", t: 0 };
    if (e <= A.sunsetMid) return { from: "day", to: "sunset", t: s(e, A.dayEnd, A.sunsetMid) };
    if (e <= A.nightMid) return { from: "sunset", to: "night", t: s(e, A.sunsetMid, A.nightMid) };
    if (e <= A.sunriseMid) return { from: "night", to: "sunrise", t: s(e, A.nightMid, A.sunriseMid) };
    if (e <= A.sunriseHoldEnd) return { from: "sunrise", to: "sunrise", t: 0 };
    return { from: "sunrise", to: "day", t: s(e, A.sunriseHoldEnd, A.dayStart) };
  }
  function dayColour(e: number, out: THREE.Color) {
    out.setRGB(0, 0, 0);
    let wsum = 0;
    for (let i = 0; i < phases.length; i++) {
      const a = bounds[i], b = bounds[i + 1], r = Math.min(0.06, Math.max(0.005, (b - a) * 0.3));
      let w = 0;
      if (e >= a && e <= b) w = 1;
      else if (e > a - r && e < b + r) { const q = e < a ? (e - (a - r)) / r : 1 - (e - b) / r; w = q * q * (3 - 2 * q); }
      if (w) { out.r += dayCols[i].r * w; out.g += dayCols[i].g * w; out.b += dayCols[i].b * w; wsum += w; }
    }
    return wsum > 1e-6 ? out.multiplyScalar(1 / wsum) : out;
  }
  const top = new THREE.Color(), hor = new THREE.Color();
  function skyColours(e: number) {
    const st = stage(e);
    const P = pal as Record<string, THREE.Color[]>;
    if (st.from === "day" && st.to === "day") { dayColour(e, top); hor.copy(top); return st; }
    if (st.from === "day") { dayColour(A.dayEnd, tmpA); hslLerp(tmpA, P.sunset[0], st.t, top); hslLerp(tmpA, P.sunset[1], st.t, hor); return st; }
    if (st.to === "day") { dayColour(A.dayStart, tmpB); top.copy(P.sunrise[0]).lerp(tmpB, st.t); hor.copy(P.sunrise[1]).lerp(tmpB, st.t); return st; }
    hslLerp(P[st.from][0], P[st.to][0], st.t, top); hslLerp(P[st.from][1], P[st.to][1], st.t, hor);
    return st;
  }
  const ctint = new THREE.Color();
  const CT = cloudTint as Record<string, THREE.Color>;
  const cloudOp: Record<string, number> = { day: 1, sunset: 1, night: 0, sunrise: 1 };

  // camera rig
  const camOff = new THREE.CatmullRomCurve3(phases.map((p) => new THREE.Vector3(...p.cam)), true);
  const monoIdx = Math.max(0, phases.findIndex((p) => p.id === "monogram"));
  const flyTo = new THREE.Vector3(C0.x + 0.39 * ((o.height ?? 0.95) / 0.95), C0.y + 0.2, C0.z);
  const flyLook = new THREE.Vector3(flyTo.x, flyTo.y, C0.z - 12);
  const UP = new THREE.Vector3(0, 1, 0);
  const tip = new THREE.Vector3(), tan = new THREE.Vector3(), up = new THREE.Vector3(), side = new THREE.Vector3(), rr = new THREE.Vector3();
  const want = new THREE.Vector3(), look = new THREE.Vector3(), front = new THREE.Vector3(), off = new THREE.Vector3(), tmpV = new THREE.Vector3();
  let camPos: THREE.Vector3 | null = null, camLook: THREE.Vector3 | null = null, upRef: THREE.Vector3 | null = null;
  let progress = 0, transfer = 0, last = performance.now(), running = true, paused = false, time = 0;

  function rig(dt: number) {
    const h = Math.tan(THREE.MathUtils.degToRad(baseFov) / 2);
    const logoH = o.height ?? 0.95;
    const D = logoH / 0.6 / (2 * h); // frontal distance: the logo fills 60% of the height
    const v = Math.max(1, (logoH * 0.75) / 0.6 / camera.aspect / (2 * h) / D);
    const u = Math.min(0.9999, Math.max(0.0001, drawAt(progress)));
    curve.getPointAt(u, tip);
    curve.getTangentAt(u, tan).normalize();
    if (!upRef) { upRef = new THREE.Vector3(); side.crossVectors(tan, UP); if (side.lengthSq() < 1e-6) side.set(1, 0, 0); side.normalize(); upRef.crossVectors(side, tan).normalize(); }
    else { rr.copy(upRef).addScaledVector(tan, -upRef.dot(tan)); if (rr.lengthSq() < 1e-6) { side.crossVectors(tan, UP).normalize(); rr.crossVectors(side, tan).normalize(); } else rr.normalize(); upRef.copy(rr); }
    side.crossVectors(tan, upRef).normalize();
    up.crossVectors(side, tan).normalize();
    const pi = phaseOf(progress);
    camOff.getPoint((pi + local(pi, progress)) / phases.length, off);
    off.multiplyScalar(Math.sqrt(v));
    want.copy(tip).addScaledVector(tan, -off.x).addScaledVector(up, off.y).addScaledVector(side, off.z);
    look.copy(tip).addScaledVector(tan, 0.04);
    front.set(C0.x, C0.y + 0.22 * D * v, C0.z + D * v);
    const m0 = bounds[monoIdx], m1 = bounds[monoIdx] + (bounds[monoIdx + 1] - bounds[monoIdx]) * 0.45;
    const L = smooth(lin(progress, m0, m1));
    want.lerp(front, L);
    look.lerp(C0, L);
    const tr = smooth(transfer / 0.6);
    let fly = 0;
    if (tr > 0) {
      fly = smooth(tr / 0.55);
      const z0 = want.z;
      want.x += (flyTo.x - want.x) * fly;
      want.y += (flyTo.y - want.y) * fly;
      want.z = z0 + (flyTo.z - 2.5 - z0) * tr;
      look.lerp(tmpV.copy(flyLook), fly);
    }
    const fov = baseFov + 9 * Math.sin(Math.PI * tr);
    if (Math.abs(camera.fov - fov) > 0.001) { camera.fov = fov; camera.updateProjectionMatrix(); }
    if (!camPos || !camLook) { camPos = want.clone(); camLook = look.clone(); }
    else {
      const lp = 5 + 11 * fly, ll = 6 + 10 * fly, d = Math.min(dt, 0.05);
      camPos.set(THREE.MathUtils.damp(camPos.x, want.x, lp, d), THREE.MathUtils.damp(camPos.y, want.y, lp, d), THREE.MathUtils.damp(camPos.z, want.z, lp, d));
      camLook.set(THREE.MathUtils.damp(camLook.x, look.x, ll, d), THREE.MathUtils.damp(camLook.y, look.y, ll, d), THREE.MathUtils.damp(camLook.z, look.z, ll, d));
    }
    const minD = 0.3 * (1 - L) * (tr > 0 ? 0 : 1);
    tmpV.subVectors(camPos, tip);
    const dd = tmpV.length();
    if (dd < minD && dd > 1e-6) camPos.copy(tip).addScaledVector(tmpV, minD / dd);
    camera.position.copy(camPos);
    camera.lookAt(camLook);
    return { u, L };
  }

  function frame() {
    if (!running) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    time += dt;
    if (!paused) {
      const st = skyColours(progress);
      skyU.topColor.value.copy(top);
      skyU.horizonColor.value.copy(hor);
      (scene.background as THREE.Color).copy(hor);
      (scene.fog as THREE.FogExp2).color.copy(hor);
      // stars: a bump round the night peak
      const nw = 0.22;
      starU.uOpacity.value = smooth(1 - Math.abs(progress - A.nightMid) / nw);
      starU.uTime.value = time;
      // clouds
      const ca = st.from === st.to ? cloudOp[st.from] : THREE.MathUtils.lerp(cloudOp[st.from], cloudOp[st.to], st.t);
      if (st.from === st.to) ctint.copy(CT[st.from]); else hslLerp(CT[st.from], CT[st.to], st.t, ctint);
      const clear = 1 - smooth(lin(progress, 0.66, 0.74));
      for (const c of clouds) {
        c.s.position.x += c.drift * dt;
        const m = c.s.material as THREE.SpriteMaterial;
        m.opacity = c.base * ca * (c.far ? 0.12 + 0.88 * clear : clear);
        m.color.copy(ctint);
      }
      const { u } = rig(dt);
      threadU.uDraw.value = u;
      tmpA.copy(top).getHSL(hA);
      threadU.uTint.value.setHSL(hA.h, Math.max(hA.s, 0.55), Math.min(0.72, hA.l + 0.45));
      const ember = smooth(lin(progress, bounds[phases.length - 1], 1));
      threadU.uGlow.value = 1 - ember;
      glow.position.copy(tip);
      (glow.material as THREE.SpriteMaterial).opacity = (1 - ember) * (progress > 0.002 ? 1 : 0);
      glow.scale.setScalar(0.022 + 0.004 * Math.sin(time * 6));
      // sparkles
      spawn += dt * (progress > 0.002 && progress < 0.86 ? 60 : 0);
      for (let i = 0; i < sparkN; i++) {
        if (spLife[i] <= 0 && spawn >= 1) {
          spawn -= 1; spLife[i] = 0.6 + Math.random() * 0.9;
          spPos.set([tip.x, tip.y, tip.z], i * 3);
          spVel[i].randomDirection().multiplyScalar(0.02 + Math.random() * 0.05).addScaledVector(tan, -0.05);
        }
        if (spLife[i] > 0) {
          spLife[i] -= dt;
          spPos[i * 3] += spVel[i].x * dt; spPos[i * 3 + 1] += spVel[i].y * dt - 0.004 * dt; spPos[i * 3 + 2] += spVel[i].z * dt;
          spAlpha[i] = Math.max(0, Math.min(1, spLife[i] * 1.4)) * (0.5 + 0.5 * Math.sin(time * 20 + i));
        } else spAlpha[i] = 0;
      }
      sparkGeo.attributes.position.needsUpdate = true;
      sparkGeo.attributes.aAlpha.needsUpdate = true;
      renderer.render(scene, camera);
      o.onFrame?.();
    }
    raf = requestAnimationFrame(frame);
  }
  let raf = requestAnimationFrame(frame);

  return {
    set(p: number, t: number) { progress = p; transfer = t; },
    /** stop drawing while something opaque covers the canvas */
    pause(v: boolean) { paused = v; },
    resize(w: number, h: number) {
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      const px = renderer.getPixelRatio();
      starU.uPx.value = px; sparkU.uPx.value = px;
    },
    reset() { camPos = null; camLook = null; upRef = null; },
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      scene.traverse((obj) => {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose?.();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose()); else mat?.dispose?.();
      });
      puff.dispose(); dot.dispose();
      renderer.dispose();
    },
  };
}

/** True when WebGL is hardware accelerated (software rasterisers get the plain fallback). */
export function hardwareWebGL() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ?? c.getContext("webgl", { failIfMajorPerformanceCaveat: true })) as WebGLRenderingContext | null;
    if (!gl) return false;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const r = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return !/swiftshader|llvmpipe|softpipe|software|basic render driver/i.test(r);
  } catch {
    return false;
  }
}
