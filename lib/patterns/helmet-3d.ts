/* Pattern: helmet-3d (see PATTERNS.md). Needs three.
   A full-face racing helmet generated in code: lathe shell bent into a chin bar and neck flare, a
   mirrored iridescent visor on its own lathe segment with a rubber seal, hinge plates, crown vents and a
   rear spoiler. The livery is painted on a canvas (topographic contour bands, stripes, chequers, chrome,
   mirror tiles, dots, seams...) with a top band, side numbers and a chin monogram, so every variant is
   original and costs no downloads.

   const h = makeHelmet({ livery: { base: "#d2ff00", ink: "#111", pattern: "topo", number: "27", band: "CASTELL" } });
   scene.add(h.group); h.setLivery({...}); const wire = h.makeWire(0xffffff, .25); h.dispose();
   const urls = await helmetStills([spec, spec2], { size: 480, rotY: -.6 });   // PNG blob URLs, one renderer

   The group is ~1.25 units tall, centred on the origin, facing +z. Pair with an environment map for the
   visor (`helmetEnv(renderer)` builds one from RoomEnvironment). */

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type LiveryPattern = "topo" | "stripes" | "check" | "chrome" | "tiles" | "dots" | "flame" | "seams" | "split" | "glitter" | "plain";
export type LiverySpec = {
  base: string; ink?: string; accent?: string; pattern?: LiveryPattern;
  number?: string; band?: string; bandBg?: string; bandInk?: string; mono?: string;
  seed?: number; scale?: number; metal?: number; rough?: number; visor?: string;
};
export type HelmetOpts = { livery?: LiverySpec; textureSize?: number; envMap?: THREE.Texture | null; segments?: number };

type P = [number, number];
const PROFILE: P[] = [[.4, -.52], [.47, -.45], [.53, -.3], [.56, -.1], [.566, .05], [.552, .2], [.505, .34], [.415, .46], [.29, .55], [.14, .6], [0, .615]];
const SX = .92, SZ = 1.08;

function smooth(pts: P[], n = 6) {
  const out: P[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([Math.max(0, f(p0[0], p1[0], p2[0], p3[0])), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const SMOOTH = smooth(PROFILE);
const rAt = (y: number) => {
  for (let i = 1; i < SMOOTH.length; i++) {
    const [r0, y0] = SMOOTH[i - 1], [r1, y1] = SMOOTH[i];
    if (y >= y0 && y <= y1) return r0 + (r1 - r0) * ((y - y0) / Math.max(1e-6, y1 - y0));
  }
  return 0;
};
/** canvas v (0 bottom, 1 crown) for a helmet height y, matching the lathe's index based uv */
export const helmetV = (y: number) => {
  for (let i = 1; i < SMOOTH.length; i++) {
    const y0 = SMOOTH[i - 1][1], y1 = SMOOTH[i][1];
    if (y >= y0 && y <= y1) return (i - 1 + (y - y0) / Math.max(1e-6, y1 - y0)) / (SMOOTH.length - 1);
  }
  return y < 0 ? 0 : 1;
};

const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function bend(g: THREE.BufferGeometry, inset = 0) {
  // chin bar: the front of the lower shell drops and pushes forward; the back flares at the neck
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const r = Math.hypot(x, z) || 1e-6, ca = z / r;
    const front = Math.pow(Math.max(0, ca), 3), back = Math.pow(Math.max(0, -ca), 2);
    const low = sstep(-.12, -.52, y);
    y -= .17 * front * low;
    const k = 1 + .05 * back * sstep(-.25, -.52, y) - inset;
    x *= k * SX; z = z * k * SZ + .07 * front * low;
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
}

/* ---------- noise for the painted patterns (seamless around the helmet) ---------- */
function makeNoise(seed: number) {
  const perm = new Uint8Array(512);
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const base = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [base[i], base[j]] = [base[j], base[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = base[i & 255];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const h = (x: number, y: number, z: number) => perm[(perm[(perm[x & 255] + y) & 255] + z) & 255] / 255;
  return (x: number, y: number, z: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi, u = fade(xf), v = fade(yf), w = fade(zf);
    const l = (a: number, b: number, t: number) => a + (b - a) * t;
    return l(
      l(l(h(xi, yi, zi), h(xi + 1, yi, zi), u), l(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v),
      l(l(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), l(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v), w);
  };
}
const hex = (c: string) => { const n = parseInt(c.replace("#", ""), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };

/** paints a livery onto a 2:1 canvas: u 0 = back seam, .5 = front; canvas top = crown */
export function paintLivery(cv: HTMLCanvasElement, L: LiverySpec) {
  const W = cv.width, H = cv.height, c = cv.getContext("2d")!;
  const ink = L.ink ?? "#111112", acc = L.accent ?? "#ffffff", pat = L.pattern ?? "topo", sc = L.scale ?? 1;
  const Y = (y: number) => (1 - helmetV(y)) * H; // helmet height -> canvas y
  c.fillStyle = L.base; c.fillRect(0, 0, W, H);
  if (pat === "topo" || pat === "flame" || pat === "glitter") {
    const n = makeNoise(L.seed ?? 7), img = c.getImageData(0, 0, W, H), d = img.data;
    const [br, bg, bb] = hex(L.base), [ir, ig, ib] = hex(ink), [ar, ag, ab] = hex(acc);
    for (let j = 0; j < H; j++) {
      const v = j / H;
      for (let i = 0; i < W; i++) {
        const a = (i / W) * Math.PI * 2, cx = Math.cos(a) * 1.6 * sc + 9, cz = Math.sin(a) * 1.6 * sc + 9, cy = v * 3.2 * sc;
        let f = n(cx, cy, cz) * .65 + n(cx * 2.1, cy * 2.1, cz * 2.1) * .35;
        let r = br, g = bg, b = bb;
        if (pat === "topo") {
          const band = Math.abs(((f * 7) % 1) - .5);
          const k = sstep(.16, .12, band);
          r = r + (ir - r) * k; g = g + (ig - g) * k; b = b + (ib - b) * k;
        } else if (pat === "flame") {
          const t = f + (1 - v) * .55;
          const k = sstep(.74, .76, t), k2 = sstep(.86, .88, t);
          r = r + (ar - r) * k; g = g + (ag - g) * k; b = b + (ab - b) * k;
          r = r + (ir - r) * k2; g = g + (ig - g) * k2; b = b + (ib - b) * k2;
        } else {
          const sp = Math.random(); f = sp > .985 ? 1 : sp > .93 ? .5 : 0;
          r = Math.min(255, r + (ar - r) * f); g = Math.min(255, g + (ag - g) * f); b = Math.min(255, b + (ab - b) * f);
        }
        const o = (j * W + i) * 4; d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
  } else if (pat === "stripes") {
    c.fillStyle = ink;
    for (let k = 0; k < 3; k++) { const w = W * (.035 - k * .008), x = W * .5 + (k - 1) * W * .06 - w / 2; c.fillRect(x, 0, w, H); }
    c.fillStyle = acc; c.fillRect(W * .5 - W * .008, 0, W * .016, H);
    c.fillStyle = ink; c.fillRect(0, Y(-.2), W, H * .05);
  } else if (pat === "check") {
    const s = H / 14;
    c.fillStyle = ink;
    for (let j = 0; j < 7; j++) for (let i = 0; i < W / s; i++) if ((i + j) % 2 === 0) c.fillRect(i * s, j * s, s, s);
    const g = c.createLinearGradient(0, 0, 0, H * .55); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, L.base);
    c.fillStyle = g; c.fillRect(0, 0, W, H * .55);
  } else if (pat === "tiles") {
    const s = H / 26;
    for (let j = 0; j < H / s; j++) for (let i = 0; i < W / s; i++) {
      const l = 150 + Math.random() * 105; c.fillStyle = `rgb(${l},${l},${l + 6})`; c.fillRect(i * s + 1, j * s + 1, s - 2, s - 2);
    }
  } else if (pat === "dots") {
    const rnd = makeNoise(L.seed ?? 3);
    for (let k = 0; k < 420; k++) {
      const x = (k * 97.13) % W, y = (k * 57.77 + rnd(k, 1, 2) * 90) % H, r = 4 + rnd(k * .3, 2, 1) * 16;
      c.fillStyle = k % 3 === 0 ? acc : ink; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    }
  } else if (pat === "seams") {
    c.strokeStyle = ink; c.lineWidth = H * .018;
    c.beginPath(); c.moveTo(0, Y(.1)); c.lineTo(W, Y(.1)); c.stroke();
    for (let k = 0; k < 4; k++) { c.beginPath(); const x = (k + .5) * W / 4; c.moveTo(x, 0); c.bezierCurveTo(x + W * .08, H * .35, x - W * .08, H * .65, x, H); c.stroke(); }
  } else if (pat === "split") {
    c.fillStyle = ink; c.fillRect(0, 0, W / 2, H);
    c.fillStyle = acc; c.fillRect(W / 2 - W * .01, 0, W * .02, H);
  } else if (pat === "chrome") {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#f2f2f2"); g.addColorStop(.35, "#8d8f93"); g.addColorStop(.5, "#ffffff"); g.addColorStop(.7, "#5d5f63"); g.addColorStop(1, "#d8d8d8");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  // crown stripe, top band with a name, side numbers, chin monogram
  if (L.band) {
    const y0 = Y(.235), y1 = Y(.17);
    c.fillStyle = L.bandBg ?? "#f4f4ed"; c.fillRect(W * .3, y0, W * .4, y1 - y0);
    c.fillStyle = L.bandInk ?? "#111112";
    c.font = `italic 800 ${Math.round((y1 - y0) * .72)}px Arial, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(L.band, W * .5, (y0 + y1) / 2 + 1);
    c.fillStyle = ink; c.fillRect(W * .3, y1, W * .4, H * .008);
  }
  if (L.number) {
    c.font = `italic 900 ${Math.round(H * .17)}px Arial, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
    for (const u of [.25, .75]) {
      c.lineWidth = H * .02; c.strokeStyle = ink; c.strokeText(L.number, W * u, Y(-.05));
      c.fillStyle = acc; c.fillText(L.number, W * u, Y(-.05));
    }
  }
  if (L.mono) {
    c.font = `italic 900 ${Math.round(H * .05)}px Arial, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = ink; c.fillText(L.mono, W * .5, Y(-.26));
  }
}

export function helmetEnv(renderer: THREE.WebGLRenderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), .03).texture;
  pm.dispose();
  return env;
}

export function makeHelmet(o: HelmetOpts = {}) {
  const seg = o.segments ?? 96, ts = o.textureSize ?? 1024;
  const group = new THREE.Group();
  const pts = SMOOTH.map(([r, y]) => new THREE.Vector2(r, y));

  const shellGeo = new THREE.LatheGeometry(pts, seg, Math.PI, Math.PI * 2);
  bend(shellGeo);
  const cv = document.createElement("canvas"); cv.width = ts; cv.height = ts / 2;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const shellMat = new THREE.MeshPhysicalMaterial({ map: tex, roughness: .32, metalness: .05, clearcoat: 1, clearcoatRoughness: .06, envMap: o.envMap ?? null, envMapIntensity: .55 });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  group.add(shell);

  const innerGeo = new THREE.LatheGeometry(pts, 48, Math.PI, Math.PI * 2);
  bend(innerGeo, .03);
  const inner = new THREE.Mesh(innerGeo, new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: .9, side: THREE.BackSide }));
  group.add(inner);

  // visor + seal: lathe segments over the eye port
  const seg2 = (y0: number, y1: number, off: number, a0: number, a1: number) => {
    const vp: THREE.Vector2[] = [];
    for (let k = 0; k <= 16; k++) { const y = y0 + (y1 - y0) * (k / 16); vp.push(new THREE.Vector2(rAt(y) + off, y)); }
    const g = new THREE.LatheGeometry(vp, 48, a0, a1 - a0);
    const p = g.attributes.position as THREE.BufferAttribute;
    // eye port: the band narrows toward the sides and its top edge arcs, like a real visor
    const yc = (y0 + y1) / 2 + .01, am = Math.max(Math.abs(a0), Math.abs(a1));
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), a = Math.atan2(x, z), q = a / am;
      const y = yc + (p.getY(i) - yc) * (1 - .38 * q * q) - .03 * q * q;
      const r = rAt(y) + off;
      p.setXYZ(i, Math.sin(a) * r * SX, y, Math.cos(a) * r * SZ);
    }
    g.computeVertexNormals();
    return g;
  };
  const seal = new THREE.Mesh(seg2(-.165, .205, .008, -1.08, 1.08), new THREE.MeshStandardMaterial({ color: 0x141414, roughness: .7 }));
  const visorMat = new THREE.MeshPhysicalMaterial({ color: 0x5a5f69, metalness: 1, roughness: .03, iridescence: .6, iridescenceIOR: 1.5, iridescenceThicknessRange: [250, 520], envMap: o.envMap ?? null, envMapIntensity: 1.25 });
  const visor = new THREE.Mesh(seg2(-.13, .17, .016, -.98, .98), visorMat);
  group.add(seal, visor);
  // hinge plates
  const plateGeo = new THREE.CylinderGeometry(.055, .055, .02, 24);
  for (const s of [-1, 1]) {
    const a = 1.02 * s, r = rAt(.02) + .018;
    const pl = new THREE.Mesh(plateGeo, new THREE.MeshStandardMaterial({ color: 0x2a2a2c, metalness: .6, roughness: .35, envMap: o.envMap ?? null }));
    pl.position.set(Math.sin(a) * r * SX, .02, Math.cos(a) * r * SZ);
    pl.rotation.z = Math.PI / 2; pl.rotation.y = a;
    pl.lookAt(pl.position.clone().multiplyScalar(2)); pl.rotateX(Math.PI / 2);
    group.add(pl);
  }
  // rear spoiler and crown vents
  const dark = new THREE.MeshStandardMaterial({ color: 0x18181a, roughness: .5, metalness: .2 });
  const spoiler = new THREE.Mesh(new THREE.BoxGeometry(.36, .028, .16), dark);
  spoiler.position.set(0, .43, -.42); spoiler.rotation.x = -.62; group.add(spoiler);
  for (const s of [-1, 1]) {
    const v = new THREE.Mesh(new THREE.CapsuleGeometry(.022, .07, 4, 8), dark);
    v.position.set(s * .09, .52, .27); v.rotation.x = 1.0; group.add(v);
  }
  const chin = new THREE.Mesh(new THREE.CapsuleGeometry(.03, .1, 4, 8), dark);
  chin.position.set(0, -.36, .66); chin.rotation.z = Math.PI / 2; chin.rotation.y = 0; group.add(chin);

  const setLivery = (L: LiverySpec) => {
    paintLivery(cv, L); tex.needsUpdate = true;
    shellMat.metalness = L.metal ?? (L.pattern === "chrome" || L.pattern === "tiles" ? .95 : .05);
    shellMat.roughness = L.rough ?? (L.pattern === "chrome" || L.pattern === "tiles" ? .12 : .32);
    if (L.visor) visorMat.color.set(L.visor);
  };
  if (o.livery) setLivery(o.livery);
  const setEnv = (e: THREE.Texture | null) => {
    group.traverse((m) => { const mm = (m as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (mm && "envMap" in mm) { mm.envMap = e; mm.needsUpdate = true; } });
  };
  /** wireframe copy of the shell, for build-in effects */
  const makeWire = (color = 0xffffff, opacity = .3) => {
    const w = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.LatheGeometry(smooth(PROFILE, 3).map(([r, y]) => new THREE.Vector2(r, y)), 36, Math.PI, Math.PI * 2).applyMatrix4(new THREE.Matrix4())),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }));
    const p = (w.geometry.attributes.position as THREE.BufferAttribute);
    const tmp = new THREE.BufferGeometry(); tmp.setAttribute("position", p.clone()); bend(tmp);
    w.geometry.setAttribute("position", tmp.attributes.position);
    w.scale.setScalar(1.015);
    return w;
  };
  const dispose = () => {
    group.traverse((m) => { const mm = m as THREE.Mesh; mm.geometry?.dispose(); const mat = mm.material as THREE.Material | undefined; mat?.dispose?.(); });
    tex.dispose();
  };
  return { group, shell, visor, canvas: cv, texture: tex, setLivery, setEnv, makeWire, dispose };
}

/** renders a list of liveries to transparent PNG blob URLs with one throwaway renderer */
export type StillPose = { rotY?: number; rotX?: number; size?: number; pad?: number };
export async function helmetStills(specs: LiverySpec[], o: { size?: number; rotY?: number; rotX?: number; pad?: number } = {}, poses: StillPose[] = []) {
  const size = o.size ?? 480;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(size, size, false); renderer.setPixelRatio(1);
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping;
  const env = helmetEnv(renderer);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(20, 1, .1, 50); cam.position.set(0, .05, 4.2 * (o.pad ?? 1));
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(2, 3, 4); scene.add(key, new THREE.AmbientLight(0xffffff, .5));
  const h = makeHelmet({ envMap: env, textureSize: 768 });
  h.group.rotation.set(o.rotX ?? .08, o.rotY ?? -.65, 0);
  scene.add(h.group);
  const out: string[] = [];
  for (let i = 0; i < specs.length; i++) {
    const s = specs[i], ps = poses[i] ?? {};
    h.setLivery(s);
    const sz = ps.size ?? size;
    renderer.setSize(sz, sz, false);
    h.group.rotation.set(ps.rotX ?? o.rotX ?? .08, ps.rotY ?? o.rotY ?? -.65, 0);
    cam.position.z = 4.2 * (ps.pad ?? o.pad ?? 1);
    renderer.render(scene, cam);
    const blob: Blob | null = await new Promise((r) => renderer.domElement.toBlob(r, "image/png"));
    out.push(blob ? URL.createObjectURL(blob) : "");
    await new Promise((r) => setTimeout(r, 0));
  }
  h.dispose(); env.dispose(); renderer.dispose(); renderer.forceContextLoss();
  return out;
}
