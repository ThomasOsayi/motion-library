/* Pattern: morph-objects (see PATTERNS.md). Needs three.
   One small three.js scene whose meshes glide between named "states" as a story advances: each state gives every mesh a
   position, rotation, scale and colour, and the scene eases toward the active state each frame
     value += (target - value) * (1 - exp(-dt * speed))
   so switching state mid-flight never jumps. Pair it with a sticky column of copy and call setState(i) when point i crosses
   the middle of the screen. Renders only while the canvas is on screen; with reduced motion it snaps and draws one frame.

   const m = morphObjects(canvas, meshes, states, { speed: 4.5 });
   m.setState(2); ... m.kill();
   meshes: THREE.Mesh[] that share nothing with other scenes (materials are cloned so colours can tween per mesh). */

import * as THREE from "three";

export type MeshState = { p?: [number, number, number]; r?: [number, number, number]; s?: number; c?: string };
export type MorphState = MeshState[];

export function morphObjects(
  canvas: HTMLCanvasElement,
  meshes: THREE.Mesh[],
  states: MorphState[],
  o: { speed?: number; fov?: number; z?: number; env?: (r: THREE.WebGLRenderer) => THREE.Texture; spin?: number; lights?: (s: THREE.Scene) => void } = {},
) {
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(1.5, devicePixelRatio));
  const scene = new THREE.Scene();
  if (o.env) scene.environment = o.env(renderer);
  if (o.lights) o.lights(scene);
  const cam = new THREE.PerspectiveCamera(o.fov ?? 30, 1, 0.1, 100);
  cam.position.z = o.z ?? 10;
  const root = new THREE.Group();
  scene.add(root);
  meshes.forEach((m) => {
    m.material = (m.material as THREE.MeshStandardMaterial).clone();
    root.add(m);
  });
  const cur = meshes.map((m) => ({ p: m.position.clone(), r: new THREE.Vector3(m.rotation.x, m.rotation.y, m.rotation.z), s: m.scale.x, c: (m.material as THREE.MeshStandardMaterial).color.clone() }));
  let active = 0;
  const target = (i: number) =>
    states[active][i] ?? { s: 0 };
  const apply = (k: number) => {
    meshes.forEach((m, i) => {
      const t = target(i), c = cur[i];
      if (t.p) c.p.lerp(new THREE.Vector3(...t.p), k);
      if (t.r) c.r.lerp(new THREE.Vector3(...t.r), k);
      c.s += ((t.s ?? 1) - c.s) * k;
      if (t.c) c.c.lerp(new THREE.Color(t.c), k);
      m.position.copy(c.p);
      m.rotation.set(c.r.x, c.r.y, c.r.z);
      m.scale.setScalar(Math.max(0.0001, c.s));
      m.visible = c.s > 0.002;
      (m.material as THREE.MeshStandardMaterial).color.copy(c.c);
    });
  };
  const size = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  };
  size();
  apply(1);
  let raf = 0, last = performance.now(), visible = false, t0 = 0;
  const frame = (now: number) => {
    raf = 0;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    t0 += dt;
    apply(rm ? 1 : 1 - Math.exp(-dt * (o.speed ?? 4.5)));
    if (!rm && o.spin) root.rotation.y = Math.sin(t0 * 0.4) * o.spin;
    renderer.render(scene, cam);
    if (visible && !rm) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { size(); kick(); });
  ro.observe(canvas);
  return {
    scene, root, camera: cam,
    setState(i: number) { if (i === active || !states[i]) return; active = i; kick(); },
    kill() {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      meshes.forEach((m) => (m.material as THREE.Material).dispose());
      renderer.dispose();
    },
  };
}
