/* Pattern: particle-globe-assemble (see PATTERNS.md). Needs three.
   A dotted world (land points from a 1-bit equirectangular mask, white = land) that assembles from the
   screen edges: every point starts on a frame just outside the viewport and flies to its place on a unit
   sphere (expo out, 0.45 of the build each, delays swept west to east), the camera dollies in from 1.145x,
   a fresnel rim glows up, then great-circle arcs draw out of the hub(s) and carry a faint light packet on
   their own 12 to 30 s cycles. The globe spins slowly, can be dragged (spin with release velocity, small
   tilt that springs back) and only renders while on screen and the tab is visible.

   const g = particleGlobe(box, canvas, { mask: "/x/land.png", hub: { lat, lng }, cities, links });
   g.setEnabled(true)  // start the build (e.g. once a loader has gone)
   g.destroy()
   Layout: the globe's diameter is min(maxSize, 0.66 x min(w, h)) and its centre sits
   max(0.38h, size/2 + top) from the top of the box, so copy can be stacked below it. */

import * as THREE from "three";

export type GlobeCity = { name: string; lat: number; lng: number; hub?: boolean };
export type ParticleGlobeOpts = {
  mask: string; // url of the land mask
  cities: GlobeCity[]; // brighter dots; the first hub gets the accent and the pulse
  links: [string, string][]; // arcs by city name, drawn from the first name
  color?: string; // dots, lines and rim (#F0F0F8)
  accent?: string; // hub dot (#E4007C)
  count?: number; // fibonacci samples on the sphere before the land test (52000)
  mobileCount?: number; // same below 768px (22000)
  maxSize?: number; // max globe diameter in px (512)
  top?: number; // min px between the box top and the globe's upper edge (120)
  spin?: number; // auto spin in rad/s (0.055)
  build?: number; // seconds for the points to land (2.4)
  reduced?: boolean;
  onReady?: () => void; // first frame drawn
};

const TAN = Math.tan((40 * Math.PI) / 360); // half of a 40deg vertical fov
const expoOut = (x: number) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
function toXYZ(lat: number, lng: number, r = 1): [number, number, number] {
  const a = (lat * Math.PI) / 180, b = (lng * Math.PI) / 180;
  return [r * Math.cos(a) * Math.cos(b), r * Math.sin(a), -r * Math.cos(a) * Math.sin(b)];
}

const ROT = /* glsl */ `
  uniform float uSpin; uniform float uTilt;
  vec3 turn(vec3 v) {
    float c = cos(uSpin), s = sin(uSpin);
    vec3 r = vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
    float ct = cos(uTilt), st = sin(uTilt);
    return vec3(r.x, ct * r.y - st * r.z, st * r.y + ct * r.z);
  }`;

const POINT_VS = /* glsl */ `
  attribute vec3 aFrom; attribute float aDelay; attribute float aSize; attribute float aSeed; attribute float aHub; attribute float aLink;
  uniform float uTime; uniform float uBuild; uniform float uArcs; uniform float uPx; uniform float uScale; uniform float uCam; uniform float uMotion;
  varying float vA; varying float vHub;
  ${ROT}
  float eo(float x) { return x >= 1.0 ? 1.0 : 1.0 - pow(2.0, -10.0 * x); }
  void main() {
    float packet = step(0.0, aLink);
    vec3 home = turn(position);
    float k = eo(clamp((uBuild - aDelay) / 0.45, 0.0, 1.0));
    vec3 p = mix(aFrom, home, k);
    p += home * sin(uTime * 0.6 + aSeed * 6.2832) * 0.004 * k * uMotion; // breathing once landed
    // packet: rides the arc from position to aFrom; aDelay holds its cycle frequency, aLink its phase
    float ang = acos(clamp(dot(position, aFrom), -1.0, 1.0));
    float sa = max(sin(ang), 0.0001);
    float cyc = fract(uTime * aDelay + aLink);
    float run = step(cyc, 0.2);
    float tr = clamp(cyc / 0.2, 0.0, 1.0); tr = tr * tr * (3.0 - 2.0 * tr);
    vec3 gc = (sin((1.0 - tr) * ang) * position + sin(tr * ang) * aFrom) / sa;
    vec3 pk = turn(gc * (1.0 + 0.3 * sin(3.14159 * tr)));
    vec4 mv = modelViewMatrix * vec4(mix(p, pk, packet), 1.0);
    float front = clamp((mv.z + uCam + 1.0) * 0.5, 0.0, 1.0);
    float pulse = 1.0 + aHub * 0.3 * sin(uTime * 2.2 + aSeed) * uMotion;
    gl_PointSize = aSize * pulse * mix(0.72, 1.0, front) * uScale * uPx / max(-mv.z, 0.001);
    float tw = 0.86 + 0.14 * sin(uTime * 1.4 + aSeed * 12.566) * uMotion;
    float world = smoothstep(0.0, 0.12, uBuild) * tw;
    float gate = smoothstep(0.85, 1.0, uArcs) * uMotion;
    float pa = gate * smoothstep(0.0, 0.08, tr) * (1.0 - smoothstep(0.92, 1.0, tr)) * run;
    vA = mix(world, pa, packet) * mix(0.16, 1.0, front);
    vHub = aHub;
    gl_Position = projectionMatrix * mv;
  }`;
const POINT_FS = /* glsl */ `
  uniform vec3 uColor; uniform vec3 uAccent; varying float vA; varying float vHub;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = 1.0 - smoothstep(0.14, 0.5, d);
    if (disc < 0.004) discard;
    gl_FragColor = vec4(mix(uColor, uAccent, vHub), disc * vA);
  }`;
const LINE_VS = /* glsl */ `
  attribute float aT; attribute float aOff; attribute float aFreq;
  uniform float uCam; varying float vT; varying float vOff; varying float vFreq; varying float vFront;
  ${ROT}
  void main() {
    vec4 mv = modelViewMatrix * vec4(turn(position), 1.0);
    vFront = clamp((mv.z + uCam + 1.0) * 0.5, 0.0, 1.0);
    vT = aT; vOff = aOff; vFreq = aFreq;
    gl_Position = projectionMatrix * mv;
  }`;
const LINE_FS = /* glsl */ `
  uniform float uTime; uniform float uArcs; uniform float uMotion; uniform vec3 uColor; uniform float uBase;
  varying float vT; varying float vOff; varying float vFreq; varying float vFront;
  void main() {
    float reveal = clamp((uArcs - vT * 0.85) / 0.15, 0.0, 1.0); // drawn out of the hub
    float cyc = fract(uTime * vFreq + vOff);
    float run = step(cyc, 0.2);
    float tr = clamp(cyc / 0.2, 0.0, 1.0); tr = tr * tr * (3.0 - 2.0 * tr);
    float d = tr - vT;
    float beam = (d >= 0.0 ? exp(-d * 40.0) : 0.0) * run;
    float gate = smoothstep(0.85, 1.0, uArcs) * uMotion;
    gl_FragColor = vec4(uColor, (uBase + beam * 0.42 * gate) * reveal * mix(0.28, 1.0, vFront));
  }`;
const RIM_VS = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() { vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const RIM_FS = /* glsl */ `
  uniform vec3 uColor; uniform float uI; varying vec3 vN; varying vec3 vV;
  void main() { gl_FragColor = vec4(uColor, pow(1.0 - abs(dot(vV, normalize(vN))), 3.5) * uI); }`;

async function loadMask(url: string, signal: AbortSignal) {
  const img = new Image();
  img.decoding = "async";
  img.src = url;
  await img.decode();
  if (signal.aborted) return null;
  const c = document.createElement("canvas");
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext("2d", { willReadFrequently: true });
  if (!x) return null;
  x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data, W = c.width, H = c.height;
  return (lat: number, lng: number) => {
    const u = clamp(Math.floor(((lng + 180) / 360) * W), 0, W - 1), v = clamp(Math.floor(((90 - lat) / 180) * H), 0, H - 1);
    return d[(v * W + u) * 4] > 127;
  };
}

export function particleGlobe(box: HTMLElement, canvas: HTMLCanvasElement, o: ParticleGlobeOpts) {
  const reduced = !!o.reduced;
  const phone = matchMedia("(max-width: 767px)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const maxSize = o.maxSize ?? 512, topPad = o.top ?? 120, spinRate = reduced ? 0 : o.spin ?? 0.055, buildT = o.build ?? 2.4;
  const abort = new AbortController();
  let dead = false, running = false, enabled = false, visible = true, raf = 0;

  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" }); }
  catch { return { setEnabled() {}, destroy() {} }; }
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
  const color = new THREE.Color(o.color ?? "#F0F0F8"), accent = new THREE.Color(o.accent ?? "#E4007C");

  const U = {
    uTime: { value: 0 }, uBuild: { value: reduced ? 1 : 0 }, uArcs: { value: reduced ? 1 : 0 }, uPx: { value: 1 }, uScale: { value: 1 },
    uCam: { value: 3 }, uMotion: { value: reduced ? 0 : 1 }, uSpin: { value: 0 }, uTilt: { value: 0 }, uColor: { value: color }, uAccent: { value: accent },
  };
  const rimMat = new THREE.ShaderMaterial({
    vertexShader: RIM_VS, fragmentShader: RIM_FS, uniforms: { uColor: { value: color }, uI: { value: 0 } },
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
  });
  const rimGeo = new THREE.SphereGeometry(1.045, 48, 48);
  scene.add(new THREE.Mesh(rimGeo, rimMat));

  // arcs: great circles lifted by up to 30% in the middle
  const byName = Object.fromEntries(o.cities.map((c) => [c.name, c]));
  const arcs = o.links.flatMap(([a, b]) => {
    const A = byName[a], B = byName[b];
    if (!A || !B) return [];
    const pa = toXYZ(A.lat, A.lng), pb = toXYZ(B.lat, B.lng);
    const ang = Math.acos(clamp(pa[0] * pb[0] + pa[1] * pb[1] + pa[2] * pb[2], -1, 1)), s = Math.sin(ang);
    return s < 1e-4 ? [] : [{ pa, pb, ang, s, off: Math.random(), freq: 1 / (18 + 12 * Math.random()) }];
  });

  let w = 1, h = 1, camZ = 3, ndcY = 0.24;
  const resize = () => {
    w = Math.max(1, Math.round(box.clientWidth)); h = Math.max(1, Math.round(box.clientHeight));
    const pr = Math.min(devicePixelRatio || 1, 2);
    renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
    const size = Math.min(maxSize, 0.66 * Math.min(w, h));
    camZ = h / (TAN * size);
    ndcY = 1 - (Math.max(0.38 * h, size / 2 + topPad) / h) * 2;
    U.uPx.value = pr; U.uScale.value = (0.5 * h) / TAN;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(box);

  const hub = o.cities.find((c) => c.hub) ?? o.cities[0];
  let spin = 0;
  if (hub) { const [x, , z] = toXYZ(hub.lat, hub.lng); spin = -Math.atan2(x, z); }
  let tilt = 0, vel = spinRate, dragging = false, touchMaybe = false, touch = false, sx = 0, sy = 0, lx = 0, ly = 0;
  const down = (e: PointerEvent) => {
    if (dragging || touchMaybe) return;
    touch = e.pointerType === "touch"; sx = lx = e.clientX; sy = ly = e.clientY; vel = 0;
    if (touch) touchMaybe = true;
    else { dragging = true; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; }
  };
  const move = (e: PointerEvent) => {
    if (touchMaybe && !dragging) {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { dragging = true; lx = e.clientX; ly = e.clientY; }
      else if (Math.abs(dy) > 8) { touchMaybe = false; return; } else return;
    }
    if (!dragging) return;
    const dx = e.clientX - lx, dy = e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
    spin += 0.0045 * dx; vel = clamp(0.0045 * dx * 60, -2.2, 2.2);
    if (!touch) { const give = 1 - Math.min(1, Math.abs(tilt) / 0.55); tilt = clamp(tilt + 0.0035 * dy * (0.35 + 0.65 * give), -0.55, 0.55); }
  };
  const up = (e: PointerEvent) => {
    touchMaybe = false;
    if (!dragging) return;
    dragging = false;
    if (!touch) { try { canvas.releasePointerCapture(e.pointerId); } catch {} canvas.style.cursor = "grab"; }
  };
  canvas.style.touchAction = "pan-y";
  if (fine) canvas.style.cursor = "grab";
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);

  const geos: THREE.BufferGeometry[] = [], mats: THREE.Material[] = [rimMat];
  let built = false, ready = false, clock = reduced ? buildT : 0, last = 0;
  const place = () => { cam.position.y = -ndcY * TAN * cam.position.z; };
  cam.position.z = reduced ? camZ : camZ * 1.145; place();

  const frame = (now: number) => {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(last ? (now - last) / 1000 : 0, 0.05);
    last = now;
    clock = Math.min(clock + dt, 4.4);
    U.uTime.value += dt;
    U.uBuild.value = Math.min(clock / buildT, 1);
    U.uArcs.value = reduced ? 1 : clamp((clock - (buildT + 0.25)) / 1.3, 0, 1);
    cam.position.z = reduced ? camZ : camZ + camZ * 0.145 * (1 - expoOut(Math.min(clock / 3, 1)));
    place();
    U.uCam.value = cam.position.z;
    rimMat.uniforms.uI.value = 0.32 * expoOut(Math.min(clock / buildT, 1));
    if (!dragging) {
      vel += (spinRate - vel) * (1 - Math.exp(-1.6 * dt));
      spin += vel * dt;
      tilt += (0 - tilt) * (1 - Math.exp(-0.9 * dt));
    }
    U.uSpin.value = spin; U.uTilt.value = tilt;
    renderer.render(scene, cam);
    if (!ready) { ready = true; o.onReady?.(); }
  };
  const sync = () => {
    const go = enabled && visible && !document.hidden && built && !dead;
    if (go && !running) { running = true; last = 0; raf = requestAnimationFrame(frame); }
    else if (!go && running) { running = false; cancelAnimationFrame(raf); }
  };
  const io = new IntersectionObserver((es) => { for (const e of es) visible = e.isIntersecting; sync(); }, { threshold: 0 });
  io.observe(box);
  document.addEventListener("visibilitychange", sync);

  (async () => {
    const land = await loadMask(o.mask, abort.signal).catch(() => null);
    if (!land || dead) return;
    const N = phone ? o.mobileCount ?? 22000 : o.count ?? 52000;
    const pos: number[] = [], from: number[] = [], delay: number[] = [], size: number[] = [], seed: number[] = [], hubA: number[] = [], link: number[] = [];
    const aspect = w / h, startZ = 1.145 * camZ, yOff = -ndcY * TAN * startZ;
    // flight origins: a frame just outside the screen edges, at a spread of depths around the camera's path
    const origin = () => {
      const t = 2 * Math.random() - 1, r = 1.06 + 0.28 * Math.random();
      let x: number, y: number;
      if (Math.random() < w / (w + h)) { x = t * r; y = Math.random() < 0.5 ? r : -r; } else { x = Math.random() < 0.5 ? r : -r; y = t * r; }
      const dist = startZ - 1.2 + 2.8 * Math.random(), half = dist * TAN;
      from.push(x * half * aspect, y * half + yOff, startZ - dist);
    };
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(Math.max(0, 1 - y * y)), th = golden * i;
      const x = Math.cos(th) * r, z = Math.sin(th) * r;
      const lng = (180 * Math.atan2(-z, x)) / Math.PI, lat = (180 * Math.asin(y)) / Math.PI;
      if (!land(lat, lng)) continue;
      pos.push(x, y, z); origin();
      delay.push(((lng + 180) / 360) * 0.33 + 0.22 * Math.random());
      size.push(0.008 + 0.005 * Math.random()); seed.push(Math.random()); hubA.push(0); link.push(-1);
    }
    for (const c of o.cities) {
      const isHub = c === hub;
      pos.push(...toXYZ(c.lat, c.lng)); origin();
      delay.push(c.hub ? 0.05 : ((c.lng + 180) / 360) * 0.33 + 0.22 * Math.random());
      size.push(isHub ? 0.02 : c.hub ? 0.017 : 0.013); seed.push(Math.random()); hubA.push(isHub ? 1 : 0); link.push(-1);
    }
    for (const a of arcs) {
      pos.push(...a.pa); from.push(...a.pb); delay.push(a.freq); size.push(0.012); seed.push(Math.random()); hubA.push(0); link.push(a.off);
    }
    const g = new THREE.BufferGeometry();
    const f32 = (v: number[]) => new Float32Array(v);
    g.setAttribute("position", new THREE.BufferAttribute(f32(pos), 3));
    g.setAttribute("aFrom", new THREE.BufferAttribute(f32(from), 3));
    g.setAttribute("aDelay", new THREE.BufferAttribute(f32(delay), 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(f32(size), 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(f32(seed), 1));
    g.setAttribute("aHub", new THREE.BufferAttribute(f32(hubA), 1));
    g.setAttribute("aLink", new THREE.BufferAttribute(f32(link), 1));
    const pm = new THREE.ShaderMaterial({ vertexShader: POINT_VS, fragmentShader: POINT_FS, uniforms: U, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false });
    const pts = new THREE.Points(g, pm);
    pts.frustumCulled = false;
    scene.add(pts);

    const lp: number[] = [], lt: number[] = [], lo: number[] = [], lf: number[] = [];
    for (const a of arcs) {
      const n = Math.max(32, Math.round(64 * a.ang));
      let px = 0, py = 0, pz = 0, pt = 0;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1), k1 = Math.sin((1 - t) * a.ang) / a.s, k2 = Math.sin(t * a.ang) / a.s, lift = 1 + 0.3 * Math.sin(Math.PI * t);
        const x = (a.pa[0] * k1 + a.pb[0] * k2) * lift, y = (a.pa[1] * k1 + a.pb[1] * k2) * lift, z = (a.pa[2] * k1 + a.pb[2] * k2) * lift;
        if (i > 0) { lp.push(px, py, pz, x, y, z); lt.push(pt, t); lo.push(a.off, a.off); lf.push(a.freq, a.freq); }
        px = x; py = y; pz = z; pt = t;
      }
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.BufferAttribute(f32(lp), 3));
    lg.setAttribute("aT", new THREE.BufferAttribute(f32(lt), 1));
    lg.setAttribute("aOff", new THREE.BufferAttribute(f32(lo), 1));
    lg.setAttribute("aFreq", new THREE.BufferAttribute(f32(lf), 1));
    const lm = new THREE.ShaderMaterial({
      vertexShader: LINE_VS, fragmentShader: LINE_FS,
      uniforms: { uTime: U.uTime, uArcs: U.uArcs, uSpin: U.uSpin, uTilt: U.uTilt, uCam: U.uCam, uMotion: U.uMotion, uColor: U.uColor, uBase: { value: 0.3 } },
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false,
    });
    const lines = new THREE.LineSegments(lg, lm);
    lines.frustumCulled = false;
    scene.add(lines);
    geos.push(g, lg); mats.push(pm, lm);
    box.dataset.particles = String(pos.length / 3);
    built = true;
    sync();
  })();

  return {
    setEnabled(v: boolean) { enabled = v; sync(); },
    destroy() {
      dead = true; abort.abort(); running = false; cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up);
      geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); rimGeo.dispose(); renderer.dispose();
    },
  };
}
