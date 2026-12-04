/* Pattern: extrude-part (see PATTERNS.md). Needs three.
   A machined / moulded part made on the fly: a 2D section (hat, Z, C, I...) swept along a bent 3D
   path, shaded as dark satin composite with a studio environment, floating on a transparent canvas
   so it can sit over a CSS grid. Scroll drives its pose with `setProgress(p)`, it bobs gently, leans
   toward the pointer, and `anchors` (points on the part, 0..1 along the path plus an offset) are
   projected to screen pixels every frame so HTML callout chips can stick to the part.

   const part = makeExtrudePart(canvas, {
     section: [[0,0],[1,0],[1,.6],[1.6,.6]], // open polyline, thickened automatically
     path: [[-3,1.2,0],[-1,.4,0],[1,-.2,0],[3,-.4,0]],
     anchors: [{ at: .2, offset: [0,.5,0] }], onAnchors: (pts) => pts.forEach(...) });
   part.setProgress(p); part.kill(); */

import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Anchor = { at: number; offset?: [number, number, number] };
export type ExtrudePartOpts = {
  section?: [number, number][];  // open polyline of the section, in section units
  thickness?: number;            // wall thickness for the open section (default .09)
  path?: [number, number, number][]; // sweep path control points (Catmull-Rom)
  scale?: number;                // section scale (default .55)
  color?: string;                // base colour (default near black)
  roughness?: number;
  metalness?: number;
  dpr?: number;
  reduced?: boolean;
  pointer?: boolean;
  anchors?: Anchor[];
  onAnchors?: (pts: { x: number; y: number; visible: boolean }[]) => void;
  pose?: (p: number) => { rx: number; ry: number; rz: number; y: number; z: number };
};

// thicken an open polyline into a closed outline (offset both sides by t/2)
function thicken(pts: [number, number][], t: number) {
  const L: THREE.Vector2[] = [], R: THREE.Vector2[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = new THREE.Vector2(...pts[Math.max(0, i - 1)]), b = new THREE.Vector2(...pts[i]), c = new THREE.Vector2(...pts[Math.min(pts.length - 1, i + 1)]);
    const d1 = b.clone().sub(a).normalize(), d2 = c.clone().sub(b).normalize();
    const dir = (i === 0 ? d2 : i === pts.length - 1 ? d1 : d1.add(d2).normalize());
    const nrm = new THREE.Vector2(-dir.y, dir.x);
    // miter length so walls keep their thickness at corners
    const cos = i === 0 || i === pts.length - 1 ? 1 : Math.max(0.35, nrm.dot(new THREE.Vector2(-d2.y, d2.x)));
    L.push(b.clone().addScaledVector(nrm, t / 2 / cos));
    R.push(b.clone().addScaledVector(nrm, -t / 2 / cos));
  }
  return new THREE.Shape([...L, ...R.reverse()]);
}

const defaultPose = (p: number) => ({ rx: 1.25 - p * 0.55, ry: -0.7 + p * 0.62, rz: 0.4 - p * 0.36, y: 1.4 - p * 1.4, z: -2 + p * 2 });

export function makeExtrudePart(canvas: HTMLCanvasElement, o: ExtrudePartOpts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  const section = o.section ?? [[-0.9, 0], [-0.9, 0.55], [0, 0.55], [0, -0.55], [0.9, -0.55], [0.9, 0]];
  const shape = thicken(section, o.thickness ?? 0.09);
  const s = o.scale ?? 0.55;
  const shapeScaled = new THREE.Shape(shape.getPoints().map((p) => p.clone().multiplyScalar(s)));
  const pathPts = (o.path ?? [[-3.2, 1.6, -0.4], [-1.6, 0.5, 0], [0.4, -0.35, 0.2], [2.4, -0.7, 0], [3.4, -0.75, -0.2]]).map((v) => new THREE.Vector3(...v));
  const curve = new THREE.CatmullRomCurve3(pathPts, false, "centripetal");
  const geo = new THREE.ExtrudeGeometry(shapeScaled, { steps: 160, bevelEnabled: false, extrudePath: curve });
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(o.color ?? "#2a2b2f"), roughness: o.roughness ?? 0.32, metalness: o.metalness ?? 0.6, flatShading: false });
  const mesh = new THREE.Mesh(geo, mat);
  const pivot = new THREE.Group();
  // centre the part on its bounding box
  geo.computeBoundingBox();
  const c = new THREE.Vector3(); geo.boundingBox!.getCenter(c); mesh.position.copy(c).multiplyScalar(-1);
  pivot.add(mesh);
  scene.add(pivot);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xbfd2ff, 1.4); rim.position.set(-6, 2, -4); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, 0.15));

  const anchors = (o.anchors ?? []).map((a) => {
    const p = curve.getPointAt(Math.min(1, Math.max(0, a.at)));
    if (a.offset) p.add(new THREE.Vector3(...a.offset));
    return p.sub(c);
  });
  const pose = o.pose ?? defaultPose;
  let w = 1, h = 1, prog = 0, raf = 0, visible = true, tx = 0, ty = 0, px = 0, py = 0;
  const t0 = performance.now();
  const tmp = new THREE.Vector3();
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(o.dpr ?? 1.5, devicePixelRatio || 1));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 13 : 11;
    camera.updateProjectionMatrix();
  };
  const draw = (time: number) => {
    px += (tx - px) * 0.06; py += (ty - py) * 0.06;
    const q = pose(prog);
    const bob = o.reduced ? 0 : Math.sin(time * 0.9) * 0.08;
    pivot.rotation.set(q.rx + py * 0.12, q.ry + px * 0.2, q.rz);
    pivot.position.set(0, q.y + bob, q.z);
    renderer.render(scene, camera);
    if (o.onAnchors) {
      pivot.updateMatrixWorld();
      o.onAnchors(anchors.map((a) => {
        tmp.copy(a).applyMatrix4(pivot.matrixWorld).project(camera);
        return { x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h, visible: tmp.z < 1 };
      }));
    }
  };
  const frame = (now: number) => {
    raf = 0;
    if (!visible) return;
    draw((now - t0) / 1000);
    if (!o.reduced) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
  const onMove = (e: PointerEvent) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; };
  if (o.pointer !== false && !o.reduced) addEventListener("pointermove", onMove, { passive: true });
  const ro = new ResizeObserver(() => { resize(); draw(0); });
  ro.observe(canvas);
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick(); }, { threshold: 0 });
  io.observe(canvas);
  resize();
  draw(0);
  kick();

  return {
    setProgress(p: number) { prog = p; if (o.reduced) draw(0); },
    kill() {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener("pointermove", onMove);
      geo.dispose(); mat.dispose(); env.dispose(); pmrem.dispose(); renderer.dispose();
    },
  };
}
