// Hooray 3D: every object is built from three.js primitives (no models).
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { MorphState } from "@/lib/patterns/morph-objects";

export const RED = "#ff5043";
export const INK = "#151515";

/** A room environment baked for one renderer (PMREM textures cannot be shared across WebGL contexts). */
export function env(renderer: THREE.WebGLRenderer) {
  const pm = new THREE.PMREMGenerator(renderer);
  const t = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  return t;
}

export const mat = {
  black: () => new THREE.MeshStandardMaterial({ color: INK, roughness: 0.32, metalness: 0.15, envMapIntensity: 0.9 }),
  red: () => new THREE.MeshStandardMaterial({ color: RED, roughness: 0.35, metalness: 0.05, envMapIntensity: 0.8 }),
  chrome: () => new THREE.MeshStandardMaterial({ color: "#f2f2f2", roughness: 0.06, metalness: 1, envMapIntensity: 2.4 }),
  white: () => new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.5, metalness: 0, envMapIntensity: 1.2, emissive: "#e2e2e2", emissiveIntensity: 0.5 }),
};

export const lights = (s: THREE.Scene) => {
  const k = new THREE.DirectionalLight(0xffffff, 1.6);
  k.position.set(3, 5, 6);
  s.add(k, new THREE.AmbientLight(0xffffff, 0.35));
};

/* ---------- a spinning scene with mouse parallax and a scroll value ---------- */
export function spinScene(
  canvas: HTMLCanvasElement,
  build: (g: THREE.Group) => void,
  o: { z?: number; fov?: number; float?: number; tilt?: number; scroll?: () => number; onScroll?: (g: THREE.Group, p: number) => void } = {},
) {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
  const scene = new THREE.Scene();
  scene.environment = env(renderer);
  lights(scene);
  const cam = new THREE.PerspectiveCamera(o.fov ?? 28, 1, 0.1, 100);
  cam.position.z = o.z ?? 12;
  const outer = new THREE.Group(), g = new THREE.Group();
  outer.add(g);
  scene.add(outer);
  build(g);
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e: PointerEvent) => { mouse.tx = e.clientX / innerWidth - 0.5; mouse.ty = e.clientY / innerHeight - 0.5; };
  if (!rm) addEventListener("pointermove", onMove, { passive: true });
  const size = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  size();
  let raf = 0, visible = false, t = 0, last = performance.now();
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.06;
    mouse.y += (mouse.ty - mouse.y) * 0.06;
    const tilt = o.tilt ?? 0.35;
    outer.rotation.y = mouse.x * tilt;
    outer.rotation.x = mouse.y * tilt * 0.6;
    if (!rm && o.float) { g.position.y = Math.sin(t * 0.9) * o.float; g.rotation.z = Math.sin(t * 0.6) * o.float * 0.15; }
    if (o.onScroll && o.scroll) o.onScroll(g, o.scroll());
    renderer.render(scene, cam);
    if (visible && !rm) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { size(); kick(); });
  ro.observe(canvas);
  const onScroll = () => { if (rm) kick(); };
  addEventListener("scroll", onScroll, { passive: true });
  return () => {
    cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
    removeEventListener("pointermove", onMove); removeEventListener("scroll", onScroll);
    scene.traverse((m) => { const x = m as THREE.Mesh; if (x.geometry) x.geometry.dispose(); if (x.material) (x.material as THREE.Material).dispose(); });
    renderer.dispose();
  };
}

/* ---------- hero: a desk-top still life of productivity objects ---------- */
export function buildHero(g: THREE.Group) {
  // chrome triangle frame (rounded corners)
  const tri = new THREE.Shape();
  const R = 2.2, pts = [0, 1, 2].map((i) => new THREE.Vector2(Math.cos(Math.PI / 2 + (i * Math.PI * 2) / 3) * R, Math.sin(Math.PI / 2 + (i * Math.PI * 2) / 3) * R));
  const path = new THREE.CurvePath<THREE.Vector3>();
  for (let i = 0; i < 3; i++) {
    const a = pts[i], b = pts[(i + 1) % 3], c = pts[(i + 2) % 3];
    const ab = b.clone().sub(a).normalize(), bc = c.clone().sub(b).normalize();
    const p1 = a.clone().add(ab.clone().multiplyScalar(0.35)), p2 = b.clone().sub(ab.clone().multiplyScalar(0.35)), p3 = b.clone().add(bc.clone().multiplyScalar(0.35));
    path.add(new THREE.LineCurve3(new THREE.Vector3(p1.x, p1.y, 0), new THREE.Vector3(p2.x, p2.y, 0)));
    path.add(new THREE.QuadraticBezierCurve3(new THREE.Vector3(p2.x, p2.y, 0), new THREE.Vector3(b.x, b.y, 0), new THREE.Vector3(p3.x, p3.y, 0)));
  }
  void tri;
  const frame = new THREE.Mesh(new THREE.TubeGeometry(path, 160, 0.09, 16, true), mat.chrome());
  frame.rotation.set(0.35, -0.5, 0.15);
  g.add(frame);

  // keyboard: slab plus a grid of keys
  const kb = new THREE.Group();
  kb.add(new THREE.Mesh(new RoundedBoxGeometry(3.6, 0.16, 1.3, 3, 0.05), mat.black()));
  const keyGeo = new RoundedBoxGeometry(0.21, 0.08, 0.21, 2, 0.03), keyMat = mat.black();
  const keys = new THREE.InstancedMesh(keyGeo, keyMat, 13 * 4);
  const m4 = new THREE.Matrix4();
  let n = 0;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 13; c++) { m4.makeTranslation(-1.5 + c * 0.25, 0.12, -0.42 + r * 0.28); keys.setMatrixAt(n++, m4); }
  kb.add(keys);
  kb.position.set(1.0, -1.1, 0.6);
  kb.rotation.set(0.75, -0.55, 0.28);
  g.add(kb);

  // phone slab with a star badge
  const phone = new THREE.Group();
  phone.add(new THREE.Mesh(new RoundedBoxGeometry(1.15, 1.7, 0.16, 4, 0.1), mat.black()));
  const star = new THREE.Shape();
  for (let i = 0; i < 10; i++) { const rr = i % 2 ? 0.13 : 0.3, a = Math.PI / 2 + (i * Math.PI) / 5; const x = Math.cos(a) * rr, y = Math.sin(a) * rr; if (i) star.lineTo(x, y); else star.moveTo(x, y); }
  const starM = new THREE.Mesh(new THREE.ExtrudeGeometry(star, { depth: 0.08, bevelEnabled: false }), mat.black());
  starM.position.set(0, 0.25, 0.08);
  phone.add(starM);
  phone.position.set(0.95, 1.05, -0.6);
  phone.rotation.set(-0.25, 0.55, -0.35);
  g.add(phone);

  // marker pen standing up
  const pen = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.1, 24), mat.black());
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 24), mat.black());
  tip.position.y = 0.72;
  pen.add(body, tip);
  pen.position.set(-0.75, 1.75, 0.2);
  pen.rotation.set(0.2, 0, 0.35);
  g.add(pen);

  // round speech bubble (sphere squashed) and a puck
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.55, 40, 24), mat.black());
  bubble.scale.set(1, 1.1, 0.55);
  bubble.position.set(-1.55, -0.95, 0.4);
  bubble.rotation.set(0, 0.6, 0.3);
  g.add(bubble);
  const puck = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.32, 48), mat.black());
  puck.position.set(0.25, -2.05, 0.3);
  puck.rotation.set(0.5, 0, 0.12);
  g.add(puck);

  // stylus lying across the keyboard
  const sty = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.1, 12), mat.black());
  sty.position.set(1.2, -0.6, 1.1);
  sty.rotation.set(0.2, 0.3, 1.05);
  g.add(sty);

  // a flat triangle shard
  const shard = new THREE.Shape();
  shard.moveTo(0, 0.35); shard.lineTo(-0.3, -0.2); shard.lineTo(0.3, -0.2); shard.closePath();
  const sh = new THREE.Mesh(new THREE.ExtrudeGeometry(shard, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }), mat.black());
  sh.position.set(0.55, -1.55, 0.9);
  sh.rotation.set(0.6, 0.2, 0.4);
  g.add(sh);

  g.scale.setScalar(0.82);
  g.rotation.y = -0.12;
}

/* ---------- manifesto: blocks, a sphere and coins that rearrange per point ---------- */
export function manifestoMeshes() {
  const blocks = [0, 1, 2, 3].map(() => new THREE.Mesh(new RoundedBoxGeometry(1, 1, 1, 3, 0.04), mat.black()));
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 32), mat.red());
  const coins = Array.from({ length: 10 }, () => new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 40), mat.black()));
  return [...blocks, sphere, ...coins];
}

const hidden = { s: 0 };
const ring = (n: number, r: number, spread = 1, tilt = 0): MorphState =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return { p: [Math.cos(a) * r * spread, Math.sin(a) * r, Math.sin(a * 2) * 0.4] as [number, number, number], r: [Math.PI / 2 + tilt + a * 0.3, a, 0.4] as [number, number, number], s: 1, c: i % 3 === 1 ? INK : RED };
  });

export const MANIFESTO_STATES: MorphState[] = [
  // 0 title: one big block, slightly turned
  [{ p: [0, 0, 0], r: [0.5, 0.7, 0], s: 2.3, c: INK }, { p: [0, 0, 0], r: [0.5, 0.7, 0], s: 0.001, c: INK }, { p: [0, 0, 0], r: [0.5, 0.7, 0], s: 0.001, c: INK }, { p: [0, 0, 0], r: [0.5, 0.7, 0], s: 0.001, c: INK }, { p: [0, 0, 0], s: 0 }, ...Array(10).fill(hidden)],
  // 1 crews: four blocks stacked into a stepped tower
  [{ p: [-0.55, -0.75, 0], r: [0.45, 0.7, 0], s: 1.05, c: INK }, { p: [0.55, -0.75, 0.2], r: [0.45, 0.7, 0], s: 1.05, c: INK }, { p: [-0.1, 0.35, -0.1], r: [0.45, 0.7, 0], s: 1.05, c: INK }, { p: [0.45, 1.4, -0.4], r: [0.45, 0.85, 0], s: 0.8, c: INK }, { p: [0, 0, 0], s: 0 }, ...Array(10).fill(hidden)],
  // 2 shaped around you: one block, red sphere in front
  [{ p: [0.35, 0.35, -0.4], r: [0.4, 0.75, 0], s: 1.7, c: INK }, { p: [0.35, 0.35, -0.4], s: 0.001, c: INK }, { p: [0.35, 0.35, -0.4], s: 0.001, c: INK }, { p: [0.35, 0.35, -0.4], s: 0.001, c: INK }, { p: [-0.55, -0.55, 1], s: 1.45, c: RED }, ...Array(10).fill(hidden)],
  // 3 private: red block, black sphere behind it
  [{ p: [-0.45, -0.25, 0.4], r: [0.8, 0.4, 0.3], s: 1.5, c: RED }, { p: [-0.45, -0.25, 0.4], s: 0.001, c: RED }, { p: [-0.45, -0.25, 0.4], s: 0.001, c: RED }, { p: [-0.45, -0.25, 0.4], s: 0.001, c: RED }, { p: [0.75, 0.55, -0.6], s: 1.15, c: INK }, ...Array(10).fill(hidden)],
  // 4 together: coins in a tight tilted ring
  [{ s: 0 }, { s: 0 }, { s: 0 }, { s: 0 }, { p: [0, 0, 0], s: 0 }, ...ring(10, 1.05, 0.55, 0.3)],
  // 5 your day: coins spread wide and small
  [{ s: 0 }, { s: 0 }, { s: 0 }, { s: 0 }, { p: [0, 0, 0], s: 0 }, ...ring(10, 1.6, 1, 1.2).map((s, i) => ({ ...s, s: 0.75, p: [s.p![0] * (i % 2 ? 1.1 : 0.8), s.p![1] * (i % 2 ? 0.85 : 1.1), s.p![2]] as [number, number, number] }))],
];

/* ---------- small single-object scenes ---------- */
export function buildDisc(g: THREE.Group) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.7, 72), mat.white());
  m.rotation.set(Math.PI / 2, 0.7, 0.15);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.18, 24, 96), mat.white());
  rim.rotation.set(0, 0.7, 0.15);
  rim.position.z = 0.0;
  g.add(m);
  void rim;
}

export function buildPostbox(g: THREE.Group) {
  const rim = new THREE.DirectionalLight(0xffffff, 2.2);
  rim.position.set(-4, 3, -2);
  g.add(rim);
  const box = new THREE.Group();
  const body = new THREE.Mesh(new RoundedBoxGeometry(1.5, 1.1, 2.6, 4, 0.06), mat.black());
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.6, 48, 1, false, 0, Math.PI), mat.black());
  top.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  top.position.y = 0.55;
  const flag = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.9, 0.18, 2, 0.02), mat.red());
  flag.position.set(0.8, 0.9, 0.6);
  const door = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.05, 48, 1, false, 0, Math.PI), mat.black());
  door.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  door.position.set(0, 0.56, 1.32);
  box.add(body, top, flag, door);
  box.position.y = 1.2;
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.5, 24), mat.black());
  post.position.y = -1.9;
  g.add(box, post);
  g.rotation.set(0.15, -0.6, 0);
}

export function buildMegaphone(g: THREE.Group) {
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.32, 2.4, 64, 1, true), mat.white());
  (cone.material as THREE.MeshStandardMaterial).side = THREE.DoubleSide;
  cone.rotation.z = Math.PI / 2;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.09, 16, 72), mat.white());
  lip.rotation.y = Math.PI / 2;
  lip.position.x = 1.2;
  const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 40), mat.white());
  throat.rotation.z = Math.PI / 2;
  throat.position.x = -1.6;
  const handle = new THREE.Mesh(new RoundedBoxGeometry(0.32, 1.1, 0.4, 3, 0.1), mat.white());
  handle.position.set(-0.9, -0.75, 0);
  handle.rotation.z = -0.25;
  g.add(cone, lip, throat, handle);
  g.rotation.set(0.1, 0.55, 0.25);
}
