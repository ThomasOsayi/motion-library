/* Pattern: liquid-trail (see PATTERNS.md). Needs three.
   A low-res ping-pong render target that remembers where the pointer has been: every frame the old
   field drifts along a curl-ish noise flow, slowly evaporates, and a soft capsule is stamped along the
   pointer's path (radius grows with speed). Thresholded in your own shader (step(.1, r)) it gives
   liquid blob shapes that swell, wobble and melt away: use it to reveal one layer through another
   (a helmet over a face, a photo under paint, a colour fill over a pattern).

   const trail = makeLiquidTrail(renderer, { res: .25, decay: .975, radius: .09 });
   each frame: trail.update(dt, mouseUv, pace);  material.uniforms.tTrail.value = trail.texture;
   trail.splat(uv, r) stamps one blob (taps, intros); trail.clear(); trail.resize(w, h); trail.dispose(). */

import * as THREE from "three";

export type LiquidTrailOpts = { res?: number; decay?: number; radius?: number; flow?: number; grow?: number };

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tPrev;
uniform vec2 uA, uB;        // pointer segment (uv)
uniform float uR, uAmt, uDecay, uAspect, uTime, uFlow;
uniform vec3 uSplat;        // x, y, r (r<=0: none)
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p-a, ba = b-a; float t = clamp(dot(pa,ba)/max(dot(ba,ba),1e-6), 0., 1.); return length(pa - ba*t); }
void main(){
  vec2 asp = vec2(uAspect, 1.);
  // flow: curl of a slow noise field, so blobs wobble and creep instead of fading in place
  vec2 q = vUv * asp * 3.2 + uTime * .05;
  float e = .02;
  float nx = n(q + vec2(0., e)) - n(q - vec2(0., e));
  float ny = n(q + vec2(e, 0.)) - n(q - vec2(e, 0.));
  vec2 flow = vec2(nx, -ny) / (2.*e) * uFlow;
  float prev = texture2D(tPrev, vUv - flow / asp).r;
  // smear outward a touch so shapes swell like poured ink
  float s1 = texture2D(tPrev, vUv + vec2(.004, 0.)).r, s2 = texture2D(tPrev, vUv - vec2(.004, 0.)).r;
  float s3 = texture2D(tPrev, vUv + vec2(0., .004)).r, s4 = texture2D(tPrev, vUv - vec2(0., .004)).r;
  prev = max(prev, (s1 + s2 + s3 + s4) * .25 * .995);
  float v = prev * uDecay;
  vec2 p = vUv * asp;
  float wob = .75 + .5 * n(p * 9. + uTime * .6);
  float d = seg(p, uA * asp, uB * asp);
  v += smoothstep(uR * wob, 0., d) * uAmt;
  if (uSplat.z > 0.) v += smoothstep(uSplat.z * wob, 0., length(p - uSplat.xy * asp));
  gl_FragColor = vec4(clamp(v, 0., 1.), 0., 0., 1.);
}`;

export function makeLiquidTrail(renderer: THREE.WebGLRenderer, o: LiquidTrailOpts = {}) {
  const res = o.res ?? .25;
  const mk = () => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false });
  let a = mk(), b = mk();
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, depthTest: false, depthWrite: false,
    uniforms: {
      tPrev: { value: a.texture }, uA: { value: new THREE.Vector2(-9, -9) }, uB: { value: new THREE.Vector2(-9, -9) },
      uR: { value: o.radius ?? .09 }, uAmt: { value: 0 }, uDecay: { value: o.decay ?? .975 }, uAspect: { value: 1 },
      uTime: { value: 0 }, uFlow: { value: o.flow ?? .0012 }, uSplat: { value: new THREE.Vector3(0, 0, 0) },
    },
  });
  const scene = new THREE.Scene(), cam = new THREE.Camera();
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
  const last = new THREE.Vector2(-9, -9);
  let t = 0, pending: THREE.Vector3 | null = null, w = 4, hgt = 4;

  const resize = (W: number, H: number) => {
    w = Math.max(4, Math.round(W * res)); hgt = Math.max(4, Math.round(H * res));
    a.setSize(w, hgt); b.setSize(w, hgt); mat.uniforms.uAspect.value = W / H;
    clear();
  };
  const clear = () => {
    const cur = renderer.getRenderTarget(), cc = new THREE.Color(); renderer.getClearColor(cc); const ca = renderer.getClearAlpha();
    renderer.setClearColor(0x000000, 1);
    for (const rt of [a, b]) { renderer.setRenderTarget(rt); renderer.clear(); }
    renderer.setRenderTarget(cur); renderer.setClearColor(cc, ca);
  };
  /** uv in 0..1 (y up). pace 0..1 scales the stamp: pass 0 when the pointer is idle or away */
  const update = (dt: number, uv: THREE.Vector2 | null, pace: number) => {
    t += dt;
    const u = mat.uniforms;
    u.uTime.value = t;
    u.uDecay.value = Math.pow(o.decay ?? .975, dt * 60);
    if (uv && last.x > -5) { u.uA.value.copy(last); u.uB.value.copy(uv); u.uAmt.value = Math.min(1, pace) * .9; u.uR.value = (o.radius ?? .09) * (.6 + Math.min(1, pace) * (o.grow ?? .8)); }
    else u.uAmt.value = 0;
    if (uv) last.copy(uv); else last.set(-9, -9);
    if (pending) { u.uSplat.value.copy(pending); pending = null; } else u.uSplat.value.z = 0;
    u.tPrev.value = a.texture;
    const cur = renderer.getRenderTarget();
    renderer.setRenderTarget(b); renderer.render(scene, cam); renderer.setRenderTarget(cur);
    [a, b] = [b, a];
  };
  const splat = (uv: { x: number; y: number }, r = .12) => { pending = new THREE.Vector3(uv.x, uv.y, r); };
  return {
    get texture() { return a.texture; },
    update, splat, resize, clear,
    dispose: () => { a.dispose(); b.dispose(); mat.dispose(); },
  };
}
