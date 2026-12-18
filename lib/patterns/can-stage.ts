/* Pattern: can-stage (see PATTERNS.md). Needs three. Builds on flavor-can's `buildCan` mesh.
   A small three.js product stage for one or more drinks cans: a studio light rig like a product shoot
   (ambient .2, key 4/6/5 at 1.4, fill -4/2/3 at .5, rim 0/4/-5 at 1.1) plus a RoomEnvironment for the metal,
   a soft contact shadow disc under each can, and a plain pose object per can ({ x, y, rotX, rotY, rotZ, scale,
   opacity }) that callers tween with gsap or write every frame from `onFrame`. Renders only while the canvas is
   near the viewport. `snapshot()` renders one can to a PNG data URL (shop cards, previews) without a live loop.

   const st = makeCanStage(canvas, { labels: [cv1, cv2, cv3], camera: [0, .3, 7.6], fov: 26, canHeight: 2.55 });
   gsap.to(st.poses[1], { x: 0, opacity: 1, duration: .85 });
   st.onFrame = (dt, t) => { st.poses[0].rotY += dt * .2; };
   const png = st.snapshot(0, 480, 600, { rotY: -.35, rotX: .12 });
   st.destroy();

   Labels are canvases painted by the caller; the art centred on the canvas faces the camera at rotY 0. */

import * as THREE from "three";
import gsap from "gsap";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildCan } from "./flavor-can";

export type CanPose = { x: number; y: number; rotX: number; rotY: number; rotZ: number; scale: number; opacity: number };
export type CanStageOpts = {
  labels: HTMLCanvasElement[];
  camera?: [number, number, number];
  fov?: number;
  /** can height in world units */
  canHeight?: number;
  /** can radius against a 3.2 body height (label aspect = 2 PI r : 3.2) */
  radius?: number;
  /** shadow disc: y in world units below the can centre, opacity, radius as a multiple of the can radius */
  shadow?: { y?: number; opacity?: number; scale?: number } | false;
  maxDpr?: number;
  exposure?: number;
  /** label metalness / roughness (white matte label by default) */
  metalness?: number; roughness?: number;
  /** keep rendering even when off screen (for snapshots only stages) */
  manual?: boolean;
  /** IntersectionObserver margin for the render gate */
  margin?: string;
};

const shadowTexture = () => {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, "rgba(26,27,29,1)"); r.addColorStop(0.45, "rgba(26,27,29,.55)"); r.addColorStop(1, "rgba(26,27,29,0)");
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};

export function makeCanStage(canvas: HTMLCanvasElement, o: CanStageOpts) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, o.maxDpr ?? 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = o.exposure ?? 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.add(new THREE.AmbientLight(0xffffff, 0.2));
  const key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(4, 6, 5); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(-4, 2, 3); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(0, 4, -5); scene.add(rim);
  const cam = o.camera ?? [0, 0.3, 7.6];
  const camera = new THREE.PerspectiveCamera(o.fov ?? 26, 1, 0.1, 100);
  camera.position.set(cam[0], cam[1], cam[2]);
  camera.lookAt(0, 0, 0);

  const sh = o.shadow === false ? null : { y: -1.4, opacity: 0.3, scale: 1.7, ...(o.shadow || {}) };
  const shTex = sh ? shadowTexture() : null;
  const H = o.canHeight ?? 2.2;
  const textures = o.labels.map((cv) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = THREE.RepeatWrapping; t.offset.x = 0.25;
    return t;
  });
  const cans = textures.map((map) => {
    const c = buildCan({ height: 3.2, radius: o.radius ?? 0.74, map, metalness: o.metalness ?? 0.05, roughness: o.roughness ?? 0.62 });
    c.metal.color.set("#c8c8c8"); c.metal.metalness = 0.95; c.metal.roughness = 0.42;
    [c.body, c.metal].forEach((m) => { m.transparent = true; });
    const k = H / c.height;
    c.group.scale.setScalar(k);
    const root = new THREE.Group(); root.add(c.group); scene.add(root);
    let shadow: THREE.Mesh | null = null;
    if (sh && shTex) {
      const mat = new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: sh.opacity });
      shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      shadow.rotation.x = -Math.PI / 2;
      shadow.scale.setScalar((o.radius ?? 0.74) * k * 2 * sh.scale);
      scene.add(shadow);
    }
    return { mesh: c, root, shadow, k };
  });
  const poses: CanPose[] = cans.map(() => ({ x: 0, y: 0, rotX: 0, rotY: 0, rotZ: 0, scale: 1, opacity: 1 }));

  const apply = () => {
    cans.forEach((c, i) => {
      const p = poses[i];
      c.root.position.set(p.x, p.y, 0);
      c.root.rotation.set(p.rotX, p.rotY, p.rotZ);
      c.root.scale.setScalar(p.scale);
      c.mesh.body.opacity = p.opacity; c.mesh.metal.opacity = p.opacity;
      c.root.visible = p.opacity > 0.002;
      if (c.shadow && sh) {
        c.shadow.position.set(p.x, sh.y, 0);
        (c.shadow.material as THREE.MeshBasicMaterial).opacity = sh.opacity * p.opacity * Math.max(0, 1 - Math.max(0, p.y - 0) * 0.35);
        c.shadow.visible = p.opacity > 0.002;
      }
    });
  };

  let w = 0, h = 0;
  const resize = () => {
    const W = canvas.clientWidth, Hh = canvas.clientHeight;
    if (!W || !Hh || (W === w && Hh === h)) return;
    w = W; h = Hh; renderer.setSize(W, Hh, false); camera.aspect = W / Hh; camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(() => { resize(); if (!running) render(); }); ro.observe(canvas);

  const api = {
    renderer, scene, camera, poses, cans,
    onFrame: null as null | ((dt: number, t: number) => void),
    render() { apply(); renderer.render(scene, camera); },
    start() { start(); }, stop() { stop(); },
    /** render one can (others hidden) at the given pose into a PNG data URL */
    snapshot(i: number, W: number, Hh: number, pose: Partial<CanPose> = {}) {
      const keep = poses.map((p) => ({ ...p }));
      const pw = w, ph = h, pr = renderer.getPixelRatio();
      renderer.setPixelRatio(1); renderer.setSize(W, Hh, false); camera.aspect = W / Hh; camera.updateProjectionMatrix();
      poses.forEach((p, j) => { Object.assign(p, { x: 0, y: 0, rotX: 0, rotY: 0, rotZ: 0, scale: 1, opacity: j === i ? 1 : 0 }, j === i ? pose : {}); });
      apply(); renderer.render(scene, camera);
      const url = canvas.toDataURL("image/png");
      poses.forEach((p, j) => Object.assign(p, keep[j]));
      renderer.setPixelRatio(pr);
      if (pw && ph) { renderer.setSize(pw, ph, false); camera.aspect = pw / ph; camera.updateProjectionMatrix(); }
      return url;
    },
    destroy() {
      stop(); ro.disconnect(); io?.disconnect();
      cans.forEach((c) => { c.mesh.dispose(); if (c.shadow) { c.shadow.geometry.dispose(); (c.shadow.material as THREE.Material).dispose(); } });
      textures.forEach((t) => t.dispose()); shTex?.dispose(); env.dispose(); pm.dispose(); renderer.dispose();
    },
  };
  const render = () => api.render();

  let running = false, last = 0, t0 = performance.now();
  const tick = () => {
    const now = performance.now();
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
    api.onFrame?.(dt, (now - t0) / 1000);
    render();
  };
  const start = () => { if (!running) { running = true; last = 0; gsap.ticker.add(tick); } };
  const stop = () => { if (running) { running = false; gsap.ticker.remove(tick); } };
  let io: IntersectionObserver | null = null;
  if (!o.manual) {
    io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? start() : stop())); }, { rootMargin: o.margin ?? "600px 0px" });
    io.observe(canvas);
  }
  return api;
}
export type CanStage = ReturnType<typeof makeCanStage>;
