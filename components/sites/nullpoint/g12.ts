/* Gate 1 -> 2: the garden frame cracks into glass shards along a Voronoi web and blows toward the
   camera, revealing the white room of stage 2 behind it. Uses the glass-shards pattern. */
import * as THREE from "three";
import { shatterPlane } from "@/lib/patterns/glass-shards";
import { Ctx, StageScene, makeRT, sizeRT, range, easeInOut } from "./gl";

export function makeGate12(ctx: Ctx, getS1: () => StageScene | undefined, getS2: () => StageScene): StageScene {
  const { renderer } = ctx;
  const cap = makeRT(ctx);
  let captured = false;
  const shatter = shatterPlane({ cells: ctx.mobile ? 22 : 34, seed: 5 });
  const scene = new THREE.Scene();
  scene.add(shatter.group);
  const cam = new THREE.PerspectiveCamera(40, ctx.aspect, 0.05, 50);
  function layout() {
    cam.aspect = ctx.aspect; cam.updateProjectionMatrix();
    // place the shard plane so it exactly fills the view at z = 0
    const dist = 1 / Math.tan((cam.fov * Math.PI) / 360);
    cam.position.set(0, 0, dist);
    shatter.group.scale.set(ctx.aspect, 1, 1);
  }
  layout();
  shatter.setTexture(cap.texture);
  let origin = { x: 0.5, y: 0.5 };

  return {
    enter() { captured = false; },
    render(target, p, dt) {
      if (!captured) {
        const s1 = getS1();
        if (s1) { s1.render(cap, 1, 0); const hp = s1.holdPoint?.(); if (hp) origin = { x: hp.x / ctx.w, y: 1 - hp.y / ctx.h }; }
        shatter.setOrigin((origin.x - 0.5) * 2, (origin.y - 0.5) * 2);
        captured = true;
      }
      getS2().render(target, 0, dt);
      const crack = range(p, 0.28, 0.42);
      const fly = easeInOut(range(p, 0.4, 1));
      shatter.update({ crack, fly, time: ctx.time });
      renderer.setRenderTarget(target);
      renderer.autoClear = false;
      renderer.clearDepth();
      renderer.render(scene, cam);
      renderer.autoClear = true;
    },
    resize() { layout(); sizeRT(ctx, cap); },
    dispose() { cap.dispose(); shatter.dispose(); },
  };
}
