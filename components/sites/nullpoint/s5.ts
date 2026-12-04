/* Stage 5: the city becomes an explorable map in a rounded frame. Drag (or the joystick / arrow
   pad) to pan, +/- to zoom, and the green hologram over the campus is the call to action. */
import * as THREE from "three";
import { Ctx, StageScene, fsQuad, orthoCam, damp, clamp01 } from "./gl";
import { getCity } from "./city";

const SKY_FS = `precision highp float;varying vec2 vUv;void main(){gl_FragColor=vec4(mix(vec3(.93,.95,.96),vec3(.86,.9,.92),vUv.y),1.);}`;

export type MapControls = { pan: (dx: number, dz: number) => void; zoom: (d: number) => void; joy: (x: number, y: number) => void; onHolo?: () => void; hover: boolean };

export function makeStage5(ctx: Ctx): StageScene & { controls: MapControls } {
  const { renderer } = ctx;
  const city = getCity(ctx);
  const sky = fsQuad(SKY_FS, {});
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xeef2f3, 40, 150);
  const cam = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 400);
  const target = new THREE.Vector3(0, 0, 2), goal = new THREE.Vector3(0, 0, 2);
  let dist = 34, distGoal = 29;
  const joyV = new THREE.Vector2();
  let lastRender = 0;
  const ray = new THREE.Raycaster(); const ndc = new THREE.Vector2();
  let hoverK = 0;

  const controls: MapControls = {
    pan(dx, dz) { goal.x = THREE.MathUtils.clamp(goal.x + dx, -22, 22); goal.z = THREE.MathUtils.clamp(goal.z + dz, -22, 22); },
    zoom(d) { distGoal = THREE.MathUtils.clamp(distGoal + d, 14, 48); },
    joy(x, y) { joyV.set(x, y); },
    hover: false,
  };

  // drag to pan, wheel to zoom, click the hologram
  let drag: { x: number; y: number; moved: number } | null = null;
  const active = () => performance.now() - lastRender < 200;
  const canvas = renderer.domElement;
  const pd = (e: PointerEvent) => { if (!active()) return; drag = { x: e.clientX, y: e.clientY, moved: 0 }; };
  const pm = (e: PointerEvent) => {
    if (!active()) return;
    ndc.set((e.clientX / ctx.w) * 2 - 1, -(e.clientY / ctx.h) * 2 + 1);
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.moved += Math.abs(dx) + Math.abs(dy);
    const k = dist / ctx.h * 1.3;
    controls.pan(-dx * k, -dy * k);
  };
  const pu = () => {
    if (drag && drag.moved < 6 && controls.hover) controls.onHolo?.();
    drag = null;
  };
  const wh = (e: WheelEvent) => { if (!active()) return; controls.zoom(e.deltaY * 0.02); };
  canvas.addEventListener("pointerdown", pd); window.addEventListener("pointermove", pm); window.addEventListener("pointerup", pu);
  window.addEventListener("wheel", wh, { passive: true });

  function layout() { cam.aspect = ctx.aspect; cam.fov = ctx.aspect < 1 ? 60 : 40; cam.updateProjectionMatrix(); }
  layout();

  return {
    controls,
    enter() { scene.add(city.group); },
    render(rt, p, dt) {
      lastRender = performance.now();
      if (city.group.parent !== scene) scene.add(city.group);
      if (city.clouds.parent) city.clouds.parent.remove(city.clouds);
      const t = ctx.time;
      goal.x = THREE.MathUtils.clamp(goal.x + joyV.x * dt * 14, -22, 22);
      goal.z = THREE.MathUtils.clamp(goal.z - joyV.y * dt * 14, -22, 22);
      target.x = damp(target.x, goal.x, 5, dt); target.z = damp(target.z, goal.z, 5, dt);
      dist = damp(dist, distGoal, 4, dt);
      cam.position.set(target.x + ctx.pointer.x * 0.6, dist * 0.72, target.z + dist * 0.8);
      cam.lookAt(target);
      ray.setFromCamera(ndc, cam);
      const hit = ray.intersectObject(city.holo, false).length > 0 || ray.intersectObject(city.dome, false).length > 0;
      controls.hover = hit;
      hoverK = damp(hoverK, hit ? 1 : 0, 8, dt);
      city.holoM.uniforms.uTime.value = t;
      city.holoM.uniforms.uOp.value = clamp01(p * 3 + 0.3);
      city.holoM.uniforms.uHover.value = hoverK;
      (city.holoCap.material as THREE.MeshBasicMaterial).opacity = 0.25 * clamp01(p * 3 + 0.3) * (1 + hoverK);
      city.holo.rotation.y = t * 0.15;
      renderer.setRenderTarget(rt);
      renderer.autoClear = false; renderer.clear();
      renderer.render(sky.scene, orthoCam);
      renderer.render(scene, cam);
      renderer.autoClear = true;
    },
    resize: layout,
    dispose() {
      canvas.removeEventListener("pointerdown", pd); window.removeEventListener("pointermove", pm); window.removeEventListener("pointerup", pu);
      window.removeEventListener("wheel", wh); sky.m.dispose();
    },
  };
}
