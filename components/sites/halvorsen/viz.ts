/* Chapter 3 data view: ~1300 tiny artwork sprites (one 8x8 atlas, a single THREE.Points draw call) that
   form a ring of collector clusters, pull into a dense crowd, then roll up into a slowly turning ball.
   Lives in the drift-gallery's scene and is screen-locked to its camera. */

import * as THREE from "three";

export function makeViz(scene: THREE.Scene, camera: THREE.PerspectiveCamera, atlas: string, clusters = 10) {
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rand(); while (v === 0) v = rand(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const perCluster = 70, centre = 140, loose = 320;
  const n = clusters * perCluster + centre + loose;
  const ring = new Float32Array(n * 3), dense = new Float32Array(n * 3), ball = new Float32Array(n * 3);
  const tile = new Float32Array(n), aA = new Float32Array(n), aS = new Float32Array(n), unit = new Float32Array(n * 2);
  // unit-space layouts (radius 1), scaled by uR in the shader
  for (let i = 0; i < n; i++) {
    let x = 0, y = 0, a = 1;
    if (i < clusters * perCluster) {
      const c = Math.floor(i / perCluster), ang = -Math.PI / 2 + (c / clusters) * Math.PI * 2;
      x = Math.cos(ang) + gauss() * 0.075; y = Math.sin(ang) + gauss() * 0.075;
      a = rand() < 0.25 ? 0.35 : 1;
    } else if (i < clusters * perCluster + centre) {
      const r = Math.sqrt(rand()) * 0.12, t = rand() * Math.PI * 2;
      x = Math.cos(t) * r; y = Math.sin(t) * r;
    } else {
      const t = rand() * Math.PI * 2, r = 0.72 + rand() * 0.45;
      x = Math.cos(t) * r; y = Math.sin(t) * r; a = 0.18 + rand() * 0.2;
    }
    ring.set([x, y, (rand() - 0.5) * 0.08], i * 3);
    const dr = Math.pow(rand(), 0.9) * 0.95, dt = rand() * Math.PI * 2;
    dense.set([Math.cos(dt) * dr * 1.05, Math.sin(dt) * dr, (rand() - 0.5) * 0.1], i * 3);
    // uniform ball
    const u = rand() * 2 - 1, th = rand() * Math.PI * 2, rr = Math.cbrt(rand()) * 0.7;
    const s = Math.sqrt(1 - u * u);
    ball.set([s * Math.cos(th) * rr, u * rr, s * Math.sin(th) * rr], i * 3);
    tile[i] = Math.floor(rand() * 64);
    aA[i] = a;
    aS[i] = 0.7 + rand() * 0.6;
    unit.set([x, y], i * 2);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(ring, 3));
  geo.setAttribute("aDense", new THREE.BufferAttribute(dense, 3));
  geo.setAttribute("aBall", new THREE.BufferAttribute(ball, 3));
  geo.setAttribute("aTile", new THREE.BufferAttribute(tile, 1));
  geo.setAttribute("aA", new THREE.BufferAttribute(aA, 1));
  geo.setAttribute("aS", new THREE.BufferAttribute(aS, 1));
  const map = new THREE.TextureLoader().load(atlas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.generateMipmaps = false;
  map.minFilter = THREE.LinearFilter;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      uMap: { value: map }, uDense: { value: 0 }, uBall: { value: 0 }, uAlpha: { value: 0 }, uR: { value: 280 },
      uSize: { value: 9 }, uPx: { value: 1 }, uDist: { value: 1000 }, uRot: { value: 0 }, uFade: { value: 0 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aDense; attribute vec3 aBall; attribute float aTile; attribute float aA; attribute float aS;
      uniform float uDense, uBall, uR, uSize, uPx, uDist, uRot, uFade;
      varying float vA; varying float vTile;
      void main() {
        vec3 p = mix(mix(position, aDense, uDense), aBall, uBall);
        float c = cos(uRot), s = sin(uRot);
        p.xz = mat2(c, -s, s, c) * p.xz * mix(1.0, 1.0, uBall);
        p *= uR;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * aS * uPx * (uDist / -mv.z) * (1.0 - 0.05 * uBall) * (1.0 - 0.15 * uDense);
        // in the ball, back points fade a little (depth cue); ring keeps its faint loose points
        float depth = clamp(0.5 + p.z / (uR * 1.6), 0.0, 1.0);
        vA = mix(aA, 0.35 + 0.65 * depth, uBall) * (1.0 - uFade * (1.0 - step(0.13, length(position.xy))));
        vTile = aTile;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap; uniform float uAlpha;
      varying float vA; varying float vTile;
      void main() {
        float col = mod(vTile, 8.0), row = floor(vTile / 8.0);
        vec2 uv = vec2((col + gl_PointCoord.x) / 8.0, 1.0 - (row + gl_PointCoord.y) / 8.0);
        vec3 c = mix(texture2D(uMap, uv).rgb, vec3(0.93, 0.91, 0.88), 0.14);
        gl_FragColor = vec4(c, vA * uAlpha);
      }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  const group = new THREE.Group();
  group.add(pts);
  group.visible = false;
  group.userData.live = true;
  scene.add(group);

  let W = 1, H = 1, x = 0, rot = 0;
  const st = { alpha: 0, dense: 0, ball: 0, fade: 0, x: 0 };
  return {
    state: st,
    resize(w: number, h: number, dist: number, px: number) {
      W = w; H = h;
      mat.uniforms.uDist.value = dist;
      mat.uniforms.uPx.value = px;
      mat.uniforms.uR.value = Math.min(w * (w < 700 ? 0.3 : 0.5), h * 0.36);
      mat.uniforms.uSize.value = w < 700 ? 5 : 7.5;
    },
    /** centre of the ring and its radius in screen px (for DOM labels) */
    get ring() { return { cx: W / 2 + st.x * W, cy: H / 2, r: mat.uniforms.uR.value as number }; },
    unitAngle(i: number) { return -Math.PI / 2 + (i / clusters) * Math.PI * 2; },
    tick(dt: number) {
      x += (st.x - x) * 0.08;
      rot += dt * 0.12 * st.ball;
      mat.uniforms.uAlpha.value = st.alpha;
      mat.uniforms.uDense.value = st.dense;
      mat.uniforms.uBall.value = st.ball;
      mat.uniforms.uFade.value = st.fade;
      mat.uniforms.uRot.value = rot;
      group.visible = st.alpha > 0.003;
      group.position.set(camera.position.x * 0.6 + x * W, camera.position.y, 0);
    },
    dispose() { geo.dispose(); mat.dispose(); map.dispose(); scene.remove(group); },
  };
}
