/* Stage 4: above a white cloud deck. "Introducing", then the wordmark, then the camera sinks and
   the clouds part over the miniature city while the "Real ..." lines play. */
import * as THREE from "three";
import { Ctx, fsQuad, sr, mix, orthoCam } from "./gl";
import { getCity } from "./city";

const SKY_FS = `precision highp float;varying vec2 vUv;uniform float uCity;
void main(){vec3 c=mix(vec3(.97,.98,.985),vec3(.9,.93,.95),vUv.y*.6);gl_FragColor=vec4(c,1.);}`;

export function makeStage4(ctx: Ctx) {
  const { renderer } = ctx;
  const city = getCity(ctx);
  const sky = fsQuad(SKY_FS, { uCity: { value: 0 } });
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf2f5f6, 30, 120);
  const cam = new THREE.PerspectiveCamera(40, ctx.aspect, 0.5, 400);
  const look = new THREE.Vector3();
  function layout() { cam.aspect = ctx.aspect; cam.fov = ctx.aspect < 1 ? 62 : 40; cam.updateProjectionMatrix(); }
  layout();

  return {
    enter() { scene.add(city.group); scene.add(city.clouds); },
    render(target: THREE.WebGLRenderTarget, p: number, dt: number) {
      if (city.group.parent !== scene) { scene.add(city.group); scene.add(city.clouds); }
      const t = ctx.time;
      const d = sr(p, 0.08, 1);
      // camera sinks from above the deck toward an oblique view of the campus
      const h = mix(78, 30, d), back = mix(10, 34, d);
      cam.position.set(Math.sin(t * 0.03) * 2 + ctx.pointer.x * 1.5, h + ctx.pointer.y * 0.8, back);
      look.set(0, 0, mix(-2, 2, d));
      cam.lookAt(look);
      const part = sr(p, 0.45, 1.0);
      city.layoutClouds(cam, part, t);
      city.cloudM.uniforms.uTime.value = t;
      city.cloudM.uniforms.uOp.value = 1;
      city.holoM.uniforms.uOp.value = 0; (city.holoCap.material as THREE.MeshBasicMaterial).opacity = 0;
      (scene.fog as THREE.Fog).near = mix(10, 40, d); (scene.fog as THREE.Fog).far = mix(70, 160, d);
      renderer.setRenderTarget(target);
      renderer.autoClear = false; renderer.clear();
      renderer.render(sky.scene, orthoCam);
      renderer.render(scene, cam);
      renderer.autoClear = true;
      void dt;
    },
    resize: layout,
    dispose() { sky.m.dispose(); },
  };
}
