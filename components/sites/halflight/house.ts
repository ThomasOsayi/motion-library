import * as THREE from "three";

// A procedural two-storey house, built from boxes. Scroll progress moves the camera through
// a list of waypoints; the scene only renders when the progress or the size changes.

export const STOPS = [
  { t: "Full view", s: "Complete building overview", pos: [26, 9, 30], look: [0, 3, 0] },
  { t: "Facade", s: "Lime-washed render, oak fins", pos: [4, 3.2, 17], look: [0, 3.4, 0] },
  { t: "Floor", s: "Pale terrazzo, one level throughout", pos: [10, 30, 14], look: [0, 0, 0] },
  { t: "Terrace", s: "Cantilevered upper deck", pos: [-17, 9, 10], look: [-4, 5, 0] },
  { t: "Pool", s: "Eight metre lap pool", pos: [16, 2.4, 13], look: [5, 0.4, 7.5] },
  { t: "Stairs", s: "Oak-lined outdoor stair", pos: [17, 4, -6], look: [8.3, 3, -2] },
  { t: "Windows & Doors", s: "Bronze-framed glazing", pos: [-6, 5.2, 14], look: [-1.5, 4.6, 0] },
] as const;

function skyTexture() {
  const c = document.createElement("canvas"); c.width = 4; c.height = 256;
  const g = c.getContext("2d")!;
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#4f7fb8"); gr.addColorStop(0.55, "#9cc0de"); gr.addColorStop(1, "#f2d9bd");
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function mountHouse(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = skyTexture();
  scene.fog = new THREE.Fog(0xcfd9e2, 60, 140);
  const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 400);

  scene.add(new THREE.HemisphereLight(0xdfeaf5, 0x3c4a32, 1.1));
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.4);
  sun.position.set(18, 26, 14); sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 80 });
  sun.shadow.bias = -0.0006;
  scene.add(sun);

  const mats: THREE.Material[] = [];
  const geos: THREE.BufferGeometry[] = [];
  const M = (color: number, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o }); mats.push(m); return m; };
  const wall = M(0xebe7e0), slab = M(0xd9d4cc), glass = M(0x2a3542, { roughness: 0.15, metalness: 0.4 }), frame = M(0x6b5640, { roughness: 0.5, metalness: 0.5 });
  const oak = M(0xa77d55, { roughness: 0.7 }), grass = M(0x34502c), pave = M(0xb9b3a8), water = M(0x3d8fd6, { roughness: 0.1, metalness: 0.1 });
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, shadow = true) => {
    const g = new THREE.BoxGeometry(w, h, d); geos.push(g);
    const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y, z);
    mesh.castShadow = shadow; mesh.receiveShadow = true; scene.add(mesh); return mesh;
  };

  // ground
  const gg = new THREE.PlaneGeometry(220, 220); geos.push(gg);
  const ground = new THREE.Mesh(gg, grass); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  box(30, 0.08, 24, pave, 0, 0.04, 2, false);

  // ground floor, set back; upper floor cantilevers over the terrace
  box(14, 3.2, 9, wall, 1, 1.6, -1);
  box(17, 0.35, 11, slab, -0.5, 3.35, -0.5);
  box(16, 3, 10, wall, -1, 5.0, -1);
  box(16.8, 0.3, 10.8, slab, -1, 6.65, -1);
  box(2.4, 0.25, 2.4, glass, 2, 6.9, -2); // skylight

  // ground floor glazing behind a row of oak fins
  box(12, 2.4, 0.1, glass, 1, 1.4, 3.52);
  for (let i = 0; i < 13; i++) box(0.18, 3, 0.5, oak, -5.4 + i * 1.07, 1.6, 4.1);
  // upper windows: tall slots on the front, a long window on the side
  [-6.5, -3.5, 2.5, 5.5].forEach((x) => { box(1.1, 2.2, 0.1, glass, x, 5, 4.02); box(1.3, 0.1, 0.4, frame, x, 6.12, 4.1); box(1.3, 0.1, 0.4, frame, x, 3.88, 4.1); });
  box(0.1, 1.6, 6, glass, -9.02, 5.1, -1);
  box(6, 2.2, 0.1, glass, 2, 5, -6.02);
  // terrace railing at the cantilever
  box(0.06, 1, 11, glass, -8.95, 4.05, -0.5);

  // pool and stair
  box(8, 0.12, 3.6, water, 5, 0.12, 8.6, false);
  box(8.6, 0.16, 0.3, pave, 5, 0.12, 6.65, false); box(8.6, 0.16, 0.3, pave, 5, 0.12, 10.55, false);
  for (let i = 0; i < 9; i++) box(1.6, 0.18, 0.55, oak, 8.9, 0.2 + i * 0.37, 2.6 - i * 0.55);
  box(0.06, 1, 5, frame, 9.75, 2.4, 0.4);

  // a few trees, kept simple
  const tg = new THREE.SphereGeometry(1, 12, 10); geos.push(tg);
  const tm = M(0x2f5b33);
  [[-14, -8, 2.2], [13, -9, 2.6], [-15, 9, 1.8], [16, 2, 1.5]].forEach(([x, z, r]) => {
    const t = new THREE.Mesh(tg, tm); t.scale.setScalar(r); t.position.set(x, r * 1.4, z); t.castShadow = true; scene.add(t);
    box(0.3, r * 1.2, 0.3, oak, x, r * 0.6, z);
  });

  const v1 = new THREE.Vector3(), v2 = new THREE.Vector3(), l1 = new THREE.Vector3(), l2 = new THREE.Vector3();
  const ease = (t: number) => t * t * (3 - 2 * t);
  let p = 0, dirty = true, raf = 0;
  const place = () => {
    const f = p * (STOPS.length - 1);
    const i = Math.min(STOPS.length - 2, Math.floor(f));
    const k = ease(Math.min(1, Math.max(0, f - i)));
    v1.fromArray(STOPS[i].pos as unknown as number[]); v2.fromArray(STOPS[i + 1].pos as unknown as number[]);
    l1.fromArray(STOPS[i].look as unknown as number[]); l2.fromArray(STOPS[i + 1].look as unknown as number[]);
    cam.position.lerpVectors(v1, v2, k);
    cam.lookAt(l1.lerp(l2, k));
  };
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    cam.fov = w / h < 0.8 ? 58 : 38; cam.updateProjectionMatrix(); dirty = true;
  };
  const tick = () => { raf = requestAnimationFrame(tick); if (!dirty) return; dirty = false; place(); renderer.render(scene, cam); };
  size(); tick();
  const ro = new ResizeObserver(size); ro.observe(canvas);

  return {
    set(v: number) { p = Math.min(1, Math.max(0, v)); dirty = true; },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); geos.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); (scene.background as THREE.Texture).dispose(); renderer.dispose(); },
  };
}
