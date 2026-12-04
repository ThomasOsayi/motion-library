/* Stage 2: a white room, a backlit human hand rises and turns while glass shards printed with
   figures fly past it, refracting it. At the end the hand turns to stone. */
import * as THREE from "three";
import { makeHand, handMaterial, HAND_POSES, mixPose } from "@/lib/patterns/stylized-hand";
import { glassShard } from "@/lib/patterns/glass-shards";
import { Ctx, fsQuad, fitCam, sr, range, mix, makeRT, sizeRT, orthoCam, rng } from "./gl";
import { shardPrint } from "./tex";
import { SHARD_STATS } from "./content";

const BG_FS = `precision highp float;varying vec2 vUv;uniform float uAspect,uGlow;
void main(){vec2 d=vUv-vec2(.5,.62);d.x*=uAspect*.75;float r=length(d);
  vec3 c=mix(vec3(1.),vec3(.78,.78,.79),smoothstep(.1,1.,r));
  c=mix(c,vec3(.55,.55,.57),smoothstep(.75,1.3,r));
  c+=uGlow*(1.-smoothstep(0.,.45,r))*.15;
  gl_FragColor=vec4(c,1.);}`;

export function makeStage2(ctx: Ctx) {
  const { renderer } = ctx;
  const bg = fsQuad(BG_FS, { uAspect: { value: ctx.aspect }, uGlow: { value: 1 } });
  const scene = new THREE.Scene();
  const shardScene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, ctx.aspect, 0.1, 100);
  cam.position.set(0, 0, 12);
  const mat = handMaterial({ color: 0xdcae98, deep: 0x8a3a28, rim: 0xfff0e8, sss: 0.45, fadeArm: 0.5 });
  mat.uniforms.uLightDir.value.set(-0.2, 0.6, -0.7).normalize();
  const hand = makeHand({ material: mat, armLength: 5 });
  scene.add(hand.group);

  const behind = makeRT(ctx, 0.5);
  const R = rng(4);
  const shards = SHARD_STATS.map((_, i) => {
    const print = shardPrint(i);
    const s = glassShard({ seed: i * 13 + 2, w: 6.4, h: 4, print, bg: behind.texture });
    shardScene.add(s.mesh);
    return { ...s, print, t0: 0.08 + i * 0.12, side: i % 2 ? 1 : -1, rx: (R() - 0.5) * 0.8, ry: (R() - 0.5) * 1.2, rz: (R() - 0.5) * 0.9, y: (R() - 0.5) * 2 };
  });
  // a few loose splinters
  const splinters = Array.from({ length: 14 }, (_, i) => {
    const s = glassShard({ seed: 100 + i, w: 0.5 + R() * 0.9, h: 0.15 + R() * 0.25, bg: behind.texture });
    shardScene.add(s.mesh);
    return { ...s, t0: R() * 0.75, x: (R() - 0.5) * 9, y: (R() - 0.5) * 6, sp: 0.5 + R() };
  });

  function layout() { fitCam(cam, ctx, 35); bg.u.uAspect.value = ctx.aspect; sizeRT(ctx, behind, 0.5); }
  layout();

  return {
    render(target: THREE.WebGLRenderTarget, p: number, dt: number) {
      const t = ctx.time;
      const ph = ctx.aspect < 1;
      const rise = sr(p, 0, 0.18);
      hand.setPose(mixPose(mixPose(HAND_POSES.open, HAND_POSES.relaxed, 0.5 + Math.sin(p * 12) * 0.3), HAND_POSES.claw, sr(p, 0.5, 0.7) * 0.5));
      hand.group.scale.setScalar(ph ? 1.6 : 2.2);
      hand.group.position.set(mix(0.4, -0.1, p) + ctx.pointer.x * 0.15, mix(-9, ph ? -1.2 : -1.9, rise) + Math.sin(t * 0.8) * 0.06, 0);
      hand.group.rotation.set(0.15 - ctx.pointer.y * 0.1, mix(-0.4, 2.6, sr(p, 0.05, 0.8)) + ctx.pointer.x * 0.15, mix(-0.15, 0.35, sr(p, 0.2, 0.75)));
      const stone = sr(p, 0.72, 0.84);
      mat.uniforms.uStone.value = stone;
      mat.uniforms.uGlow.value = sr(p, 0.78, 0.84) * (1 - sr(p, 0.84, 0.95)) * 0.5;
      bg.u.uGlow.value = 1;

      cam.position.set(ctx.pointer.x * 0.2, ctx.pointer.y * 0.15, 12);
      cam.lookAt(0, 0, 0);

      // pass 1: room + hand (also what the shards refract)
      renderer.setRenderTarget(behind);
      renderer.autoClear = false; renderer.clear();
      renderer.render(bg.scene, orthoCam); renderer.render(scene, cam);
      renderer.setRenderTarget(target); renderer.clear();
      renderer.render(bg.scene, orthoCam); renderer.render(scene, cam);

      // pass 2: shards
      shards.forEach((s, i) => {
        const k = range(p, s.t0, s.t0 + 0.26);
        s.mesh.visible = k > 0 && k < 1;
        const z = mix(-14, 10, k);
        s.mesh.position.set(s.side * mix(2.6, 0.4, k) * (ph ? 0.5 : 1) + Math.sin(k * 3 + i) * 0.4, s.y + mix(-0.5, 0.6, k), z);
        s.mesh.rotation.set(s.rx + k * 0.6, s.ry - s.side * k * 0.9, s.rz + k * 0.4);
        s.material.uniforms.uTime.value = t;
        s.material.uniforms.uOpacity.value = sr(k, 0, 0.15) * (1 - sr(k, 0.85, 1));
      });
      splinters.forEach((s) => {
        const k = range(p, s.t0, s.t0 + 0.2);
        s.mesh.visible = k > 0 && k < 1;
        s.mesh.position.set(s.x, s.y + k, mix(-12, 11, k));
        s.mesh.rotation.set(k * 4 * s.sp, k * 3, k * 2);
        s.material.uniforms.uOpacity.value = sr(k, 0, 0.2) * (1 - sr(k, 0.8, 1));
      });
      renderer.render(shardScene, cam);
      renderer.autoClear = true;
      void dt;
    },
    resize: layout,
    dispose() {
      hand.dispose(); mat.dispose(); bg.m.dispose(); behind.dispose();
      shards.forEach((s) => { s.dispose(); s.print.dispose(); }); splinters.forEach((s) => s.dispose());
    },
  };
}
