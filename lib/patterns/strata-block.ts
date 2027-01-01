/* Pattern: strata-block (see PATTERNS.md). Needs three.
   A sticky full-screen three.js stage that films a cut block of ground (or any layered product: a mattress, a
   road build-up, a cake) as the page scrolls through a tall section. The block is built from stacked slabs whose
   top and bottom faces wander with value noise, so the strata read as real ground on the cut faces. A camera flies
   a centripetal Catmull-Rom path through keyframes (position, target and a screen pan), the slabs explode apart and
   settle back, a pipe glows when water runs, and DOM chapters fade in and out over scene ranges. HTML labels ride on
   projected 3D anchors, a horizon line follows the projected surface with a live depth readout, and at the end a
   photo grows out of the projected top face to full screen (the render hands over to a real photo).

   Scroll progress is smoothed (lerp .085 per frame) and remapped to scene time through monotone pairs, so the
   chapters can hold while the scroll keeps moving. Pointer parallax nudges the camera on fine pointers.

   Markup (inside the replica):
     <section data-sb>                              (height: 100svh stage + a runway, e.g. 760svh)
       <div data-sb-stage>                          (position: sticky; top: 0; height: 100svh; overflow: hidden)
         <canvas data-sb-canvas />
         <div data-sb-photo><img /></div>           (optional hand-over photo, absolute inset 0)
         <div data-sb-horizon><span data-sb-depth /></div>
         <span data-sb-lbl data-anchor="topsoil" data-from=".25" data-to=".39" data-side="right">..</span>
         <div data-sb-ch data-from="0" data-to=".105">chapter</div> ...
         <li data-sb-rail="0"> ...                  (optional step rail, lit by data-at thresholds)
       </div>
     </section>
   const kill = strataBlock(section, { layers, keys, remap, phases, ... });
   Reduced motion: do not call it; lay the chapters out as a normal stack instead (the replica does this). */

import * as THREE from "three";

export type StrataLayer = {
  id: string; top: number; bot: number; color: number;
  /** explode offsets: y, x, z */ ex: number; dx: number; dz: number;
  kind: "turf" | "soil" | "root" | "gravel" | "base";
};
export type CamKey = { p: number; pos: [number, number, number]; tgt: [number, number, number]; pan: [number, number] };
export type Curve = [number, number][];
export type StrataOpts = {
  width?: number; depth?: number;
  layers: StrataLayer[];
  keys: CamKey[];
  /** scroll progress to scene time pairs [scroll, scene], monotone */ remap: Curve;
  phases: Partial<Record<"explode" | "flow" | "moist" | "veg" | "raw" | "struct" | "grow" | "warm" | "rootFade" | "spin" | "reveal" | "bg" | "horizon" | "out" | "lKey" | "lSect" | "lRim" | "lHemi" | "lSub" | "lWarmPt", Curve>>;
  /** stepping stones and slabs on the top face: x, z, half x, half z */ pavers?: [number, number, number, number][];
  /** drip line points (world) */ pipe?: [number, number, number][];
  /** emitters (world) for the wet bulbs */ emitters?: [number, number, number][];
  /** scene time from which the hand-over photo grows out of the top face */ photoFrom?: number;
  /** rail step thresholds and the range in which the rail is live */ rail?: { at: number[]; from: number; to: number };
  onFrame?: (t: number) => void;
};

const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);
/** piecewise curve with smoothstep between keys, as the reference's phase curves */
export function curve(k: Curve) {
  return (p: number) => {
    for (let i = 0; i < k.length - 1; i++) {
      const [a, va] = k[i], [b, vb] = k[i + 1];
      if (p <= b || i === k.length - 2) { const t = b > a ? clamp((p - a) / (b - a)) : 0; return va + (vb - va) * smooth(t); }
    }
    return k[k.length - 1][1];
  };
}
/** monotone cubic (Fritsch-Carlson) through [x, y] pairs */
function monotone(pairs: Curve) {
  const X = pairs.map((p) => p[0]), Y = pairs.map((p) => p[1]), n = X.length;
  const d: number[] = [], m: number[] = [];
  for (let i = 0; i < n - 1; i++) d[i] = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = (d[i - 1] + d[i]) * 0.5;
  for (let i = 0; i < n - 1; i++) {
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return (x: number) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let i = 0; while (i < n - 2 && x > X[i + 1]) i++;
    const h = X[i + 1] - X[i], t = (x - X[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * Y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// value noise, as the reference builds its strata
const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
function vnoise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  const n0 = hash(i, j), n1 = hash(i + 1, j), n2 = hash(i, j + 1), n3 = hash(i + 1, j + 1);
  return n0 + (n1 - n0) * a + (n2 - n0) * b + (n0 - n1 - n2 + n3) * a * b;
}
function fbm(x: number, y: number, o = 3) { let s = 0, a = 0.5; for (let k = 0; k < o; k++) { s += a * vnoise(x, y); x *= 2.03; y *= 1.97; a *= 0.5; } return s; }
const surfaceFn = (seed: number, base: number, amp: number, f: number) => (x: number, z: number) =>
  base + (fbm(x * f + seed * 11.3, z * f + seed * 7.7) - 0.5) * amp + (vnoise(x * f * 3.7 + seed * 5.1, z * f * 3.3 + seed * 9.4) - 0.5) * amp * 0.42;

function rnd(seed: number) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** a cut-face texture for one stratum, painted on a canvas */
function faceTexture(kind: StrataLayer["kind"], color: number, seed: number) {
  const W = 1024, H = 256, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!, r = rnd(seed), col = { r: ((color >> 16) & 255) / 255, g: ((color >> 8) & 255) / 255, b: (color & 255) / 255 };
  const rgb = (k: number, a = 1) => `rgba(${Math.round(clamp(col.r * k) * 255)},${Math.round(clamp(col.g * k) * 255)},${Math.round(clamp(col.b * k) * 255)},${a})`;
  g.fillStyle = rgb(1); g.fillRect(0, 0, W, H);
  // soft horizontal banding
  for (let y = 0; y < H; y += 4) { g.fillStyle = rgb(0.86 + fbm(y * 0.03, seed) * 0.3, 0.35); g.fillRect(0, y, W, 4); }
  if (kind === "gravel" || kind === "base") {
    const n = kind === "gravel" ? 1700 : 2600;
    for (let i = 0; i < n; i++) {
      const x = r() * W, y = r() * H, s = kind === "gravel" ? 3 + r() * 9 : 1 + r() * 4, k = 0.7 + r() * 0.7;
      g.fillStyle = rgb(k, 0.9); g.beginPath(); g.ellipse(x, y, s, s * (0.6 + r() * 0.4), r() * 3, 0, 7); g.fill();
      if (kind === "gravel") { g.fillStyle = rgb(0.5, 0.5); g.beginPath(); g.ellipse(x + s * 0.2, y + s * 0.3, s * 0.8, s * 0.35, 0, 0, 7); g.fill(); }
    }
  } else {
    for (let i = 0; i < 5200; i++) { const x = r() * W, y = r() * H, s = 0.6 + r() * 2.2; g.fillStyle = rgb(0.62 + r() * 0.7, 0.55); g.fillRect(x, y, s, s); }
    for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H; g.fillStyle = rgb(0.75 + r() * 0.5, 0.35); g.beginPath(); g.ellipse(x, y, 8 + r() * 30, 3 + r() * 9, 0, 0, 7); g.fill(); }
    if (kind === "root" || kind === "turf") {
      g.strokeStyle = kind === "turf" ? "rgba(210,196,160,.35)" : "rgba(196,168,120,.32)"; g.lineWidth = 1;
      for (let i = 0; i < (kind === "turf" ? 420 : 140); i++) {
        let x = r() * W, y = kind === "turf" ? r() * H * 0.4 : r() * H; g.beginPath(); g.moveTo(x, y);
        for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 10; y += 3 + r() * 9; g.lineTo(x, y); } g.stroke();
      }
    }
    if (kind === "turf") { const gr = g.createLinearGradient(0, 0, 0, H * 0.3); gr.addColorStop(0, "rgba(92,110,62,1)"); gr.addColorStop(1, "rgba(92,110,62,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H * 0.3); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}
function topTexture(seed: number, grass: boolean) {
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S; const g = c.getContext("2d")!, r = rnd(seed);
  g.fillStyle = grass ? "#56653f" : "#5a4328"; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 16000; i++) {
    const x = r() * S, y = r() * S, k = r();
    g.fillStyle = grass ? `rgba(${70 + k * 60},${90 + k * 60},${40 + k * 30},.6)` : `rgba(${70 + k * 50},${52 + k * 36},${30 + k * 24},.6)`;
    g.fillRect(x, y, 1 + r() * 2, 1 + r() * 2);
  }
  if (grass) for (let x = 0; x < S; x += 64) { g.fillStyle = (x / 64) % 2 ? "rgba(255,255,230,.035)" : "rgba(0,0,0,.04)"; g.fillRect(x, 0, 64, S); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2);
  return t;
}

export function strataBlock(section: HTMLElement, o: StrataOpts) {
  const stage = section.querySelector<HTMLElement>("[data-sb-stage]")!;
  const canvas = section.querySelector<HTMLCanvasElement>("[data-sb-canvas]")!;
  const W = o.width ?? 9, D = o.depth ?? 6.4;
  const coarse = matchMedia("(pointer: coarse)").matches;
  const low = coarse || innerWidth < 760 || (navigator.hardwareConcurrency || 4) <= 4;

  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !low, alpha: true, powerPreference: "high-performance", stencil: false }); }
  catch { return null; }
  renderer.setClearColor(0, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0e0f0b, 0.0125);
  const root = new THREE.Group(); scene.add(root);
  const cam = new THREE.PerspectiveCamera(27, 1, 0.5, 90); scene.add(cam);
  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);

  // strata slabs with noisy top and bottom faces
  const L = o.layers;
  const faces = [surfaceFn(0, L[0].top, 0.09, 0.55), ...L.map((l, i) => surfaceFn(i + 1, l.bot, [0.17, 0.46, 0.52, 0.5, 0.34][i] ?? 0.4, [0.85, 0.62, 0.44, 0.38, 0.52][i] ?? 0.5))];
  const slabs: Record<string, THREE.Group> = {};
  const seg = low ? 26 : 48;
  const sideMats: THREE.MeshStandardMaterial[] = [];
  let turfTop: THREE.MeshStandardMaterial | null = null;
  const soilTopTex = keep(topTexture(9, false)), grassTopTex = keep(topTexture(3, true));
  L.forEach((l, i) => {
    const geo = keep(new THREE.BoxGeometry(W, 1, D, seg, 1, Math.round(seg * 0.7)));
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const fTop = faces[i], fBot = faces[i + 1];
    for (let k = 0; k < pos.count; k++) {
      const x = pos.getX(k), z = pos.getZ(k);
      pos.setY(k, pos.getY(k) > 0 ? (i === 0 ? 0 : fTop(x, z)) : fBot(x, z));
    }
    geo.computeVertexNormals();
    const tex = keep(faceTexture(l.kind, l.color, 20 + i * 7)); tex.repeat.set(2.2, 1);
    const side = keep(new THREE.MeshStandardMaterial({ map: tex, roughness: l.kind === "gravel" ? 0.84 : 0.98, metalness: 0 }));
    sideMats.push(side);
    const top = i === 0
      ? (turfTop = keep(new THREE.MeshStandardMaterial({ map: grassTopTex, roughness: 0.99 })))
      : keep(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.98, color: 0xcfc6b8 }));
    const mesh = new THREE.Mesh(geo, [side, side, top, side, side, side]);
    const grp = new THREE.Group(); grp.add(mesh); grp.userData.mid = (l.top + l.bot) / 2;
    root.add(grp); slabs[l.id] = grp;
  });
  const surface = slabs[L[0].id];

  // grass blades on the top face, off the paved footprints
  const pav = o.pavers ?? [];
  const inPave = (x: number, z: number, m = 0.06) => pav.some(([px, pz, hx, hz]) => Math.abs(x - px) < hx + m && Math.abs(z - pz) < hz + m);
  const blade = keep(new THREE.BufferGeometry());
  blade.setAttribute("position", new THREE.Float32BufferAttribute([-0.018, 0, 0, 0.018, 0, 0, 0.004, 1, 0.05], 3));
  blade.computeVertexNormals();
  const bladeMat = keep(new THREE.MeshStandardMaterial({ color: 0x6f8450, roughness: 1, side: THREE.DoubleSide }));
  const nBlades = low ? 1400 : 3600;
  const grass = new THREE.InstancedMesh(blade, bladeMat, nBlades);
  { const r = rnd(20260807), m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), e = new THREE.Euler(), c = new THREE.Color();
    let k = 0; while (k < nBlades) {
      const x = (r() - 0.5) * (W - 0.04), z = (r() - 0.5) * (D - 0.04); if (inPave(x, z)) continue;
      e.set((r() - 0.5) * 0.5, r() * 6.3, (r() - 0.5) * 0.5); q.setFromEuler(e); const h = 0.06 + r() * 0.07; s.set(1, h, 1); p.set(x, 0, z);
      m.compose(p, q, s); grass.setMatrixAt(k, m); c.setHSL(0.24 + r() * 0.04, 0.32 + r() * 0.15, 0.27 + r() * 0.12); grass.setColorAt(k, c); k++;
    } }
  surface.add(grass);

  // pavers and a valve box
  const paveMat = keep(new THREE.MeshStandardMaterial({ color: 0xcbc1a9, roughness: 0.86 }));
  const paves = new THREE.Group();
  pav.forEach(([x, z, hx, hz], i) => {
    const m = new THREE.Mesh(keep(new THREE.BoxGeometry(hx * 2, 0.09, hz * 2)), paveMat);
    m.position.set(x, 0.02 + (i % 3) * 0.004, z); m.rotation.y = [0.02, -0.031, 0.014, 0.036, -0.019, 0.027, 0][i % 7]; paves.add(m);
  });
  const valve = new THREE.Mesh(keep(new THREE.BoxGeometry(0.9, 0.05, 0.66)), keep(new THREE.MeshStandardMaterial({ color: 0x2f302b, roughness: 0.7 })));
  valve.position.set(-W / 2 + 0.86, 0.03, -D / 2 + 0.95); paves.add(valve);
  surface.add(paves);

  // drip line that breaks out of the front face, with a glow for water flow
  let pipeMat: THREE.MeshStandardMaterial | null = null;
  const pipeHost = slabs[L[2]?.id ?? L[0].id];
  if (o.pipe) {
    const pts = o.pipe.map((p) => new THREE.Vector3(...p));
    const tube = keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.07, 10, false));
    pipeMat = keep(new THREE.MeshStandardMaterial({ color: 0x111210, roughness: 0.45, emissive: 0x6e97ab, emissiveIntensity: 0 }));
    const m = new THREE.Mesh(tube, pipeMat); pipeHost.add(m);
    pipeHost.userData.pipe = m;
  }
  // wet bulbs around the emitters, on the front face
  const wetMat = keep(new THREE.MeshBasicMaterial({ color: 0x1b140d, transparent: true, opacity: 0, depthWrite: false }));
  const wets: THREE.Mesh[] = [];
  (o.emitters ?? []).forEach(([x, y, z]) => {
    const m = new THREE.Mesh(keep(new THREE.SphereGeometry(0.55, 20, 14)), wetMat); m.scale.set(1.25, 0.7, 0.15); m.position.set(x, y, D / 2 + 0.01); pipeHost.add(m); wets.push(m);
    void z;
  });
  // roots hanging into the root zone
  const rootMat = keep(new THREE.MeshStandardMaterial({ color: 0x8e7656, roughness: 1, transparent: true, opacity: 0.5 }));
  { const r = rnd(77); for (let i = 0; i < (low ? 8 : 16); i++) {
      const x0 = (r() - 0.5) * (W - 0.6), pts = [new THREE.Vector3(x0, -0.32, D / 2 + 0.004)];
      for (let k = 1; k <= 3; k++) pts.push(new THREE.Vector3(x0 + (r() - 0.5) * 0.3 * k * 0.4, -0.32 - k * (0.16 + r() * 0.14), D / 2 + 0.004));
      const m = new THREE.Mesh(keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.006 + r() * 0.006, 4, false)), rootMat);
      surface.add(m);
    } }

  // dashed corner lines shown while the strata are apart
  const latticeMat = keep(new THREE.LineBasicMaterial({ color: 0xe8e5da, transparent: true, opacity: 0, depthWrite: false }));
  const lattice = new THREE.Group();
  { const pts: number[] = []; for (const [x, z] of [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]]) for (let y = 4.6; y > -9.6; y -= 0.42) pts.push(x, y, z, x, y - 0.2, z);
    const g = keep(new THREE.BufferGeometry()); g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); lattice.add(new THREE.LineSegments(g, latticeMat)); root.add(lattice); }

  // lights, as the reference keys them
  const key = new THREE.DirectionalLight(0xfff3e2, 2.6); key.position.set(7.5, 11, 8); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc98a55, 1.05); rim.position.set(-8.5, 2.4, -7); scene.add(rim);
  const hemi = new THREE.HemisphereLight(0x7c8b96, 0x2e2118, 0.78); scene.add(hemi);
  const sect = new THREE.DirectionalLight(0xf2e5ce, 1.55); sect.position.set(4, 2.2, 13); scene.add(sect);
  const sub = new THREE.PointLight(0x8f9fa8, 0, 9.5, 2); sub.position.set(2.55, -3.3, 2.35); scene.add(sub);
  const warmPt = new THREE.PointLight(0xe8c28a, 0, 4.6, 2); warmPt.position.set(1.55, 0.22, 0.55); scene.add(warmPt);

  // camera path
  const K = o.keys;
  const P = new THREE.CatmullRomCurve3(K.map((k) => new THREE.Vector3(...k.pos)), false, "centripetal");
  const T = new THREE.CatmullRomCurve3(K.map((k) => new THREE.Vector3(...k.tgt)), false, "centripetal");
  const pathU = (t: number) => { const n = K.length - 1; for (let i = 0; i < n; i++) if (t <= K[i + 1].p || i === n - 1) { const f = K[i + 1].p - K[i].p; return (i + clamp(f > 0 ? (t - K[i].p) / f : 0)) / n; } return 1; };
  const panAt = (t: number, v: THREE.Vector2) => { const n = K.length - 1; for (let i = 0; i < n; i++) if (t <= K[i + 1].p || i === n - 1) { const f = K[i + 1].p - K[i].p, s = smooth(f > 0 ? clamp((t - K[i].p) / f) : 0); return v.set(K[i].pan[0] + (K[i + 1].pan[0] - K[i].pan[0]) * s, K[i].pan[1] + (K[i + 1].pan[1] - K[i].pan[1]) * s); } return v.set(0, 0); };
  const ph = Object.fromEntries(Object.entries(o.phases).map(([k, v]) => [k, curve(v!)])) as Record<string, (t: number) => number>;
  const f = (k: string, t: number, d = 0) => (ph[k] ? ph[k](t) : d);
  const remap = monotone(o.remap);

  // framing for narrow screens, as the reference's
  const fr = { dist: 1, panX: 1, panY: 0, fov: 27, elev: 0 };
  function frame() {
    const w = innerWidth, h = innerHeight, a = Math.max(w / h, 0.3);
    if (w >= 1024) { Object.assign(fr, { dist: 1, panX: 1, panY: 0, fov: 27, elev: 0 }); if (a > 2.1) fr.dist *= 0.94; if (a < 1.05) fr.dist *= 1.14; }
    else { fr.fov = a < 0.62 ? 30 : 29; const t = Math.tan((fr.fov * Math.PI) / 360); fr.dist = clamp(11.8 / (2 * t * a * 27.2), 0.95, 2.45); fr.panX = w < 700 ? 0 : 0.45; const mt = 11.8 / a; fr.panY = -(w < 700 ? 0.245 : 0.185) * mt; fr.elev = Math.min(3 / a - 0.6, 7); }
    (scene.fog as THREE.FogExp2).density = 0.0125 / fr.dist;
  }

  // DOM
  const chs = [...section.querySelectorAll<HTMLElement>("[data-sb-ch]")].map((el) => { const a = +el.dataset.from!, b = +el.dataset.to!; return { el, a, b, w: Math.min(0.03, (b - a) * 0.3), first: a <= 1e-4, last: b >= 0.9999, o: -1 }; });
  const lbls = [...section.querySelectorAll<HTMLElement>("[data-sb-lbl]")].map((el) => ({ el, a: +el.dataset.from!, b: +el.dataset.to!, anchor: el.dataset.anchor!, side: el.dataset.side || "right", off: +(el.dataset.off || 0) }));
  const rail = [...section.querySelectorAll<HTMLElement>("[data-sb-rail]")];
  const horizon = section.querySelector<HTMLElement>("[data-sb-horizon]"), depthEl = section.querySelector<HTMLElement>("[data-sb-depth]");
  const photo = section.querySelector<HTMLElement>("[data-sb-photo]"), photoImg = photo?.querySelector("img");
  const dims = section.querySelector<SVGSVGElement>("[data-sb-dims]");
  const anchorEl = section.querySelector<HTMLElement>("[data-sb-anchor]");
  let anchorY = -1;
  const measureAnchor = () => { anchorY = -1; if (!anchorEl) return; const r = anchorEl.getBoundingClientRect(); if (r.height < 1) return; const ch = anchorEl.closest<HTMLElement>("[data-sb-ch]"); const top = ch ? ch.getBoundingClientRect().top : 0; const k = parseFloat(getComputedStyle(anchorEl).getPropertyValue("--anchor")) || 0.5; anchorY = Math.min(Math.max(r.top + r.height * k - top, vh * 0.18), vh * 0.66); };
  const datum = section.querySelector<HTMLElement>("[data-sb-datum]");

  const anchors: Record<string, () => THREE.Vector3> = {};
  L.forEach((l) => { anchors[l.id] = () => new THREE.Vector3(W / 2, (l.top + l.bot) / 2, D / 2).applyMatrix4(slabs[l.id].matrixWorld); });
  anchors.turf = anchors[L[0].id];
  if (o.pipe) {
    const pp = o.pipe;
    anchors.irrig = () => new THREE.Vector3(...pp[Math.floor(pp.length / 2)]).applyMatrix4(pipeHost.matrixWorld);
    anchors.emit = () => new THREE.Vector3(...pp[pp.length - 1]).applyMatrix4(pipeHost.matrixWorld);
  }
  const v = new THREE.Vector3();
  const proj = (p: THREE.Vector3, w: number, h: number) => { v.copy(p).project(cam); return [(v.x * 0.5 + 0.5) * w, (-v.y * 0.5 + 0.5) * h]; };

  let vw = 0, vh = 0;
  function size() {
    const w = stage.clientWidth || innerWidth, h = stage.clientHeight || innerHeight;
    if (w === vw && h === vh) { measureAnchor(); return; } vw = w; vh = h; frame();
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, low ? 1.4 : 2)); renderer.setSize(w, h, false);
    cam.aspect = w / h; cam.fov = fr.fov; cam.updateProjectionMatrix();
    dims?.setAttribute("viewBox", `0 0 ${w} ${h}`);
    measureAnchor();
  }

  let top0 = 0, span = 1;
  const measure = () => { const r = section.getBoundingClientRect(); top0 = r.top + scrollY; span = Math.max(1, r.height - innerHeight); };
  const rawP = () => clamp((scrollY - top0) / span);

  const qpos = new THREE.Vector3(), qtgt = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), right = new THREE.Vector3(), dir = new THREE.Vector3(), pan = new THREE.Vector2();
  const waterTgt = new THREE.Vector3(2.35, -2.66, 1.55);
  let mx = 0, my = 0, sx = 0, sy = 0;
  const onMove = (e: PointerEvent) => { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2; };
  if (!coarse) addEventListener("pointermove", onMove, { passive: true });
  let introAt = performance.now();
  const intro = () => { const t = clamp((performance.now() - introAt) / 2100); return 1 - Math.pow(1 - t, 3); };

  function place(t: number) {
    const u = pathU(t);
    P.getPoint(u, qpos); T.getPoint(u, qtgt); qpos.multiplyScalar(fr.dist);
    const wi = f("flow", t) > 0 && t > 0.4 && t < 0.63 ? clamp((t - 0.4) / 0.052) * (1 - clamp((t - 0.578) / 0.046)) * (fr.dist > 1.12 ? 1 : 0) : 0;
    if (wi > 5e-4) { qtgt.lerp(waterTgt, 0.38 * wi); qpos.lerp(qtgt, 0.46 * wi); }
    const mt = Math.min(qpos.distanceTo(qtgt) / (27.2 * fr.dist), 1) * (1 - clamp((t - 0.88) / 0.075)), ht = 1 - 0.55 * clamp((t - 0.1) / 0.15);
    qpos.y += fr.elev * mt * ht;
    panAt(t, pan); dir.copy(qpos).sub(qtgt).normalize(); right.crossVectors(up, dir).normalize();
    const nt = 1 - clamp((t - 0.9) / 0.1), ax = pan.x * fr.panX, ay = pan.y + fr.panY * mt * ht;
    qpos.addScaledVector(right, ax).addScaledVector(up, ay); qtgt.addScaledVector(right, ax).addScaledVector(up, ay);
    if (!coarse) { sx += (mx - sx) * 0.045; sy += (my - sy) * 0.045; qpos.addScaledVector(right, -sx * 0.42 * nt); qpos.y += -sy * 0.26 * nt; }
    cam.position.copy(qpos); cam.lookAt(qtgt);
    cam.updateMatrixWorld(true);
    root.rotation.y = f("spin", t) + sx * 0.03 * nt; root.rotation.x = -sy * 0.016 * nt;
    const ex = f("explode", t), it = intro();
    root.position.y = (1 - it) * -1.05;
    L.forEach((l, i) => { const k = clamp((it - i * 0.06) / 0.72); const g = slabs[l.id]; g.position.set(l.dx * ex, l.ex * ex + l.ex * 0.055 * (1 - k), l.dz * ex); });
    // phases
    // hold the surface on the hero's datum (the gap in the headline) at the very top
    const we = anchorY > 0 ? 1 - clamp((t - 0.006) / 0.086) : 0;
    if (we > 0.002) {
      root.updateMatrixWorld(true); v.set(0, 0, 0).applyMatrix4(surface.matrixWorld).project(cam);
      const sy = (-v.y * 0.5 + 0.5) * vh, d = ((anchorY - sy) * we / vh) * 2 * cam.position.distanceTo(qtgt) * Math.tan((cam.fov * Math.PI) / 360);
      cam.position.addScaledVector(up, d); qtgt.addScaledVector(up, d); cam.lookAt(qtgt); cam.updateMatrixWorld(true);
    }
    lattice.visible = ex > 0.01; latticeMat.opacity = ex * 0.8;
    if (pipeHost.userData.pipe) (pipeHost.userData.pipe as THREE.Mesh).position.y = 1.86 * ex;
    const veg = f("veg", t, 1), grow = f("grow", t, 1), struct = f("struct", t, 1), moist = f("moist", t), flow = f("flow", t);
    grass.visible = veg * grow > 0.02; grass.scale.set(1, Math.max(0.02, veg * (0.4 + 0.6 * grow)), 1);
    if (turfTop) { turfTop.map = veg > 0.5 ? grassTopTex : soilTopTex; turfTop.color.setRGB(1, 1, 1); }
    paves.visible = struct > 0.02; paves.position.y = -1.15 * (1 - struct);
    wetMat.opacity = moist * 0.55; if (pipeMat) pipeMat.emissiveIntensity = flow * 0.22;
    rootMat.opacity = 0.85 * f("rootFade", t, 1);
    key.intensity = f("lKey", t, 2.6); sect.intensity = f("lSect", t, 1.55); rim.intensity = f("lRim", t, 1.05); hemi.intensity = f("lHemi", t, 0.78);
    sub.intensity = f("lSub", t) * 6; warmPt.intensity = f("lWarmPt", t) * 4;
    canvas.style.opacity = f("reveal", t, 1).toFixed(3);
    document.documentElement.style.setProperty("--sb-below", f("bg", t).toFixed(2));
    stage.style.setProperty("--sb-out", f("out", t).toFixed(3));
    cam.updateMatrixWorld(true); root.updateMatrixWorld(true);
  }

  function overlay(t: number) {
    // chapters
    for (const c of chs) {
      const a = Math.min(c.first ? 1 : clamp((t - c.a) / c.w), c.last ? 1 : clamp((c.b - t) / c.w));
      if (Math.abs(a - c.o) < 0.003) continue; c.o = a; const vis = a > 0.002;
      c.el.style.opacity = a.toFixed(3); c.el.style.transform = `translate3d(0,${((1 - a) * (t > (c.a + c.b) / 2 ? -26 : 26)).toFixed(1)}px,0)`;
      c.el.style.visibility = vis ? "visible" : "hidden"; c.el.inert = !vis;
    }
    // rail
    if (o.rail && rail.length) { let k = -1; o.rail.at.forEach((x, i) => { if (t >= x) k = i; }); if (t > o.rail.to || t < o.rail.from) k = -1; rail.forEach((li, i) => li.classList.toggle("is-live", i === k)); }
    // labels
    for (const l of lbls) {
      const a = Math.min(clamp((t - l.a) / 0.02), clamp((l.b - t) / 0.02));
      l.el.style.opacity = a.toFixed(3); if (a < 0.002) continue;
      const fn = anchors[l.anchor]; if (!fn) continue;
      const [x, y] = proj(fn(), vw, vh);
      l.el.style.transform = `translate3d(${(x + (l.side === "right" ? 14 : -14)).toFixed(1)}px,${(y + l.off).toFixed(1)}px,0)`;
    }
    // horizon on the projected surface, with the camera's depth below it
    if (horizon) {
      const a = f("horizon", t); if (a < 0.002) horizon.style.opacity = "0";
      else { const [, y] = proj(new THREE.Vector3(0, 0, 0).applyMatrix4(surface.matrixWorld), vw, vh); const w = clamp((y - 82) / 46); horizon.style.opacity = (a * w).toFixed(3); horizon.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        if (depthEl) { const d = Math.max(0, -cam.position.y); depthEl.textContent = (d < 0.005 ? "0.00" : d.toFixed(2)) + " m"; } }
    }
    // exploded dimension rig
    if (dims) {
      const ex = f("explode", t), da = clamp((ex - 0.5) / 0.4).toFixed(3); dims.style.opacity = da; if (datum) datum.style.opacity = da; const capEl = dims.parentElement?.querySelector<HTMLElement>("[data-sb-cap]"); if (capEl) capEl.style.opacity = da;
      if (ex > 0.5) {
        const topL = proj(new THREE.Vector3(-W / 2, 0, D / 2).applyMatrix4(slabs[L[0].id].matrixWorld), vw, vh);
        const lb = L[L.length - 1], bot = proj(new THREE.Vector3(-W / 2, lb.bot, D / 2).applyMatrix4(slabs[lb.id].matrixWorld), vw, vh);
        const x = Math.min(topL[0], bot[0]) - 26;
        const line = dims.querySelector("[data-v]"), d0 = dims.querySelector("[data-d]");
        line?.setAttribute("d", `M${x} ${topL[1]}V${bot[1]}M${x - 5} ${topL[1]}H${x + 5}M${x - 5} ${bot[1]}H${x + 5}`);
        const sy = proj(new THREE.Vector3(0, 0, 0).applyMatrix4(root.matrixWorld), vw, vh)[1];
        d0?.setAttribute("d", `M${x} ${sy}H${vw * 0.86}`);
        if (datum) datum.style.transform = `translate3d(${(vw * 0.86).toFixed(0)}px,${(sy - 6).toFixed(0)}px,0)`;
        const cap = dims.parentElement?.querySelector<HTMLElement>("[data-sb-cap]"); if (cap) cap.style.transform = `translate3d(${x.toFixed(0)}px,${(bot[1] + 14).toFixed(0)}px,0)`;
      }
    }
    // photo handover from the top face
    if (photo) {
      const F = o.photoFrom ?? 0.942;
      if (t < F) { photo.style.opacity = "0"; photo.style.visibility = "hidden"; }
      else {
        photo.style.visibility = "visible";
        const nt = clamp((t - F) / (1 - F)), at = smooth(clamp((nt - 0.12) / 0.78));
        const c = [[-W / 2, -D / 2], [W / 2, -D / 2], [W / 2, D / 2], [-W / 2, D / 2]].map(([x, z]) => proj(new THREE.Vector3(x, 0, z).applyMatrix4(surface.matrixWorld), vw, vh));
        const l = Math.min(...c.map((p) => p[0])), r = Math.max(...c.map((p) => p[0])), tp = Math.min(...c.map((p) => p[1])), b = Math.max(...c.map((p) => p[1]));
        photo.style.clipPath = `inset(${Math.max(0, tp * (1 - at)).toFixed(1)}px ${Math.max(0, (vw - r) * (1 - at)).toFixed(1)}px ${Math.max(0, (vh - b) * (1 - at)).toFixed(1)}px ${Math.max(0, l * (1 - at)).toFixed(1)}px)`;
        photo.style.opacity = Math.min(1, nt * 4.5).toFixed(3);
        if (photoImg) photoImg.style.transform = `scale(${(1.1 - 0.1 * at).toFixed(3)})`;
        photo.style.setProperty("--ph", smooth(clamp((nt - 0.34) / 0.52)).toFixed(3));
      }
    }
    o.onFrame?.(t);
  }

  let sm = -1, raf = 0, on = true, last = -1, dirty = true;
  function tick() {
    raf = 0; if (!on) return;
    const r = rawP(); if (sm < 0) sm = r; sm += (r - sm) * 0.085; if (Math.abs(r - sm) < 1.2e-4) sm = r;
    const t = remap(sm);
    section.classList.toggle("is-handed", r >= 0.9999);
    if (dirty || t !== last || intro() < 1 || !coarse) { place(t); renderer.render(scene, cam); overlay(t); last = t; dirty = false; }
    raf = requestAnimationFrame(tick);
  }
  const io = new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on && !raf) raf = requestAnimationFrame(tick); }, { rootMargin: "10% 0px 10% 0px" });
  io.observe(section);
  const onResize = () => { size(); measure(); dirty = true; };
  addEventListener("resize", onResize, { passive: true });
  size(); measure(); introAt = performance.now();
  document.fonts?.ready.then(() => { measureAnchor(); dirty = true; });
  place(remap(rawP())); renderer.render(scene, cam);
  raf = requestAnimationFrame(tick);

  return {
    ready: () => true,
    kill() {
      on = false; cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", onResize); removeEventListener("pointermove", onMove);
      disposables.forEach((d) => d.dispose()); grass.dispose(); renderer.dispose();
      document.documentElement.style.removeProperty("--sb-below");
    },
  };
}
