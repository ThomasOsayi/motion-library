/* Pattern: flavor-can (see PATTERNS.md). Needs three. Extends code-can (tuned).
   A drinks can built from primitives (open cylinder body wearing a canvas label, metal neck, lid, ring
   pull and base), so the packaging is all code. `buildCan()` is the bare mesh (Tuned uses it);
   `makeFlavorCan()` adds the scene, a RoomEnvironment for the metal, a pointer-follow group and the
   flavour swap from Zumi: the can winds up .6 turn (.3s power2.in), swaps its label, then lands on a full
   turn with a soft elastic (1.3s elastic.out(.34,.26)) while sliding sideways and back (.5s yoyo).

   const c = makeFlavorCan(canvas, { labels: [cv1, cv2], height: 3.2, radius: .58, worldHeight: 46 });
   c.swap(1, +1);            // label index, direction
   c.pointer(nx, ny);        // 0..1 pointer; gsap quickTo .6s power3 on the inner group
   gsap.to(c.outer.rotation, {...}) / c.camera.position...   // drive scroll poses yourself
   c.destroy();

   Labels are canvases painted by the caller, wrapped round the body with u = .25 facing the camera.
   A label aspect of about 2*PI*radius : height keeps the art undistorted. */

import * as THREE from "three";
import gsap from "gsap";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type CanBuild = { height?: number; radius?: number; map?: THREE.Texture | null; metalness?: number; roughness?: number; segments?: number };

/** The bare can mesh: body with the label, neck, lid, ring pull and base. Origin at the can's centre. */
export function buildCan({ height = 3.2, radius = 0.82, map = null, metalness = 0.35, roughness = 0.32, segments = 64 }: CanBuild = {}) {
  const H = height, R = radius, S = segments;
  const body = new THREE.MeshStandardMaterial({ map, metalness, roughness });
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9d9d9, metalness: 1, roughness: 0.25 });
  const group = new THREE.Group();
  const side = new THREE.Mesh(new THREE.CylinderGeometry(R, R, H, S, 1, true), body); group.add(side);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.86, R, 0.2, S), metal); top.position.y = H / 2 + 0.1; group.add(top);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.82, R * 0.82, 0.04, S), metal); lid.position.y = H / 2 + 0.2; group.add(lid);
  const tab = new THREE.Mesh(new THREE.TorusGeometry(R * 0.2, R * 0.043, 8, 24), metal);
  tab.rotation.x = Math.PI / 2; tab.position.set(0, H / 2 + 0.23, R * 0.24);
  const tabPivot = new THREE.Group(); tabPivot.position.set(0, H / 2 + 0.22, 0); tab.position.y -= H / 2 + 0.22; tabPivot.add(tab); group.add(tabPivot);
  const bot = new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.86, 0.18, S), metal); bot.position.y = -H / 2 - 0.09; group.add(bot);
  side.rotation.y = -Math.PI / 2;
  const dispose = () => { group.traverse((o) => { if ((o as THREE.Mesh).geometry) (o as THREE.Mesh).geometry.dispose(); }); body.dispose(); metal.dispose(); };
  return { group, side, body, metal, tab: tabPivot, height: H + 0.42, dispose };
}

export type FlavorCanOpts = {
  labels: HTMLCanvasElement[];
  start?: number;
  height?: number; radius?: number;
  /** can height in world units (the camera defaults match a 46-unit can at z 84, fov 40) */
  worldHeight?: number;
  fov?: number; cameraZ?: number; cameraY?: number;
  maxDpr?: number;
  exposure?: number;
  /** sideways slide during a swap, as a fraction of the can height */
  slide?: number;
};

export function makeFlavorCan(canvas: HTMLCanvasElement, o: FlavorCanOpts) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, o.maxDpr ?? 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = o.exposure ?? 1;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const camera = new THREE.PerspectiveCamera(o.fov ?? 40, 1, 1, 400);
  camera.position.set(0, o.cameraY ?? 0, o.cameraZ ?? 84);

  const textures = o.labels.map((cv) => {
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  });
  let cur = o.start ?? 0;
  const can = buildCan({ height: o.height ?? 3.2, radius: o.radius ?? 0.58, map: textures[cur], metalness: 0.3, roughness: 0.38 });
  can.metal.roughness = 0.22;
  const k = (o.worldHeight ?? 46) / can.height;
  can.group.scale.setScalar(k);
  const outer = new THREE.Group();   // scroll poses
  const mouse = new THREE.Group();   // pointer follow
  const spin = new THREE.Group();    // swap spins
  spin.add(can.group); mouse.add(spin); outer.add(mouse); scene.add(outer);
  const unit = (o.worldHeight ?? 46) / 46; // pointer offsets are tuned for a 46-unit can

  const q = (t: object, p: string) => gsap.quickTo(t, p, { duration: 0.6, ease: "power3" });
  const qx = q(mouse.position, "x"), qy = q(mouse.position, "y"), qry = q(mouse.rotation, "y"), qrx = q(mouse.rotation, "x"), qrz = q(mouse.rotation, "z");
  const pointer = (nx: number, ny: number) => {
    qx(2 * (nx - 0.5) * unit); qy(-4 * (ny - 0.5) * unit);
    qry((nx - 0.5) / 2); qrx(((ny - 0.5) * Math.PI) / 12); qrz((nx - 0.5) / 10);
  };

  const setLabel = (i: number) => { cur = i; can.body.map = textures[i]; can.body.needsUpdate = true; };
  let swapTl: gsap.core.Timeline | null = null;
  const swap = (i: number, dir: 1 | -1) => {
    swapTl?.kill();
    const slide = (o.slide ?? 0.065) * (o.worldHeight ?? 46);
    swapTl = gsap.timeline()
      .fromTo(spin.rotation, { y: 0 }, { y: 0.3 * dir * 2 * Math.PI, ease: "power2.in", duration: 0.3 })
      .to(spin.rotation, { y: 2 * dir * Math.PI, ease: "elastic.out(0.34, 0.26)", duration: 1.3 })
      .fromTo(spin.position, { x: 0 }, { x: -slide * dir, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0)
      .call(() => setLabel(i), [], 0.3);
  };

  let w = 0, h = 0;
  const resize = () => {
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (W === w && H === h) return;
    w = W; h = H; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const render = () => renderer.render(scene, camera);
  let running = false;
  const tick = () => render();
  const start = () => { if (!running) { running = true; gsap.ticker.add(tick); } };
  const stop = () => { if (running) { running = false; gsap.ticker.remove(tick); } };

  return {
    renderer, scene, camera, outer, mouse, spin, can, get index() { return cur; },
    pointer, swap, setLabel, render, start, stop, resize,
    destroy() {
      stop(); swapTl?.kill(); ro.disconnect();
      [qx, qy, qry, qrx, qrz].forEach((f) => (f as unknown as { tween: gsap.core.Tween }).tween?.kill());
      can.dispose(); textures.forEach((t) => t.dispose()); env.dispose(); pm.dispose(); renderer.dispose();
    },
  };
}
export type FlavorCan = ReturnType<typeof makeFlavorCan>;
