"use client";
// Castell hero: one WebGL canvas. Topographic contour field + cut-out portrait + a generated 3D helmet that
// is revealed over the face wherever the pointer leaves a liquid trail. On scroll the whole frame shrinks
// into a card in the next section and turns into a green-toned monochrome print.
import * as THREE from "three";
import { makeHelmet, helmetEnv, type LiverySpec } from "@/lib/patterns/helmet-3d";
import { makeLiquidTrail } from "@/lib/patterns/liquid-trail";

const SNOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z); vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.; vec4 s1=floor(b1)*2.+1.; vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D tFace, tMask, tHelmet, tWire, tTrail;
uniform vec4 uFaceRect;
uniform vec2 uMouse, uCover;
uniform float uTime, uReveal, uFilter, uCursorI, uHH, uWire, uAspect, uZoom, uPace, uFaceIn;
uniform vec3 cBg, cOutline, cCurFg, cCurBg, cCurOutline, cFilter;
${SNOISE}
const float PI = 3.14159265;
vec3 toSRGB(vec3 c){ return pow(clamp(c, 0., 1.), vec3(1./2.2)); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
float hl(float b, float s){ return s < .5 ? 2.*b*s : 1. - 2.*(1.-b)*(1.-s); }
void main(){
  vec2 suv = .5 + (vUv - .5) * uCover / uZoom;
  // contour field (zooms in from huge during the reveal)
  float RS = 25.;
  vec2 p = suv; p.x *= uAspect;
  p.y += (RS + RS/3.) * (1. - uReveal); p.y /= 1. + RS * (1. - uReveal);
  vec2 m = uMouse * .5 + .5; m.x *= uAspect;
  float cur = clamp((1. - distance(m, p) * 3.) * uPace, -.75, 1.);
  float nd = .5 + snoise(vec3(p, uTime * .01)) * .5;
  float nf = .5 + snoise(vec3(p + cur * .15 + nd * .5, uTime * .1)) * .5;
  float v = nf * 3.;
  float band = step(.5, fract(v));
  float f = v * 2.;
  float edge = 1. - smoothstep(0., fwidth(f) * 1.1, abs(fract(f + .5) - .5));
  vec3 bg = mix(cBg, cOutline, edge * uReveal);
  vec3 curBg = mix(mix(cCurBg, cCurFg, band), cCurOutline, edge);
  // liquid trail -> blob mask
  float tr = texture2D(tTrail, suv).r;
  float ce = step(.1 + snoise(vec3(suv * 6., uTime * .3)) * .03, tr);
  bg = mix(bg, curBg, ce * uCursorI);
  // helmet hover: a curved wipe from the bottom
  float hov = suv.y + sin(suv.x * PI) * sin(uHH * PI) * .2;
  float hh = step(1. - hov, uHH);
  ce = clamp((ce + hh) * uCursorI, 0., 1.);
  bg = mix(bg, curBg, hh);
  // portrait
  vec2 fu = (suv - uFaceRect.xy) / uFaceRect.zw;
  float inF = step(0., fu.x) * step(fu.x, 1.) * step(0., fu.y) * step(fu.y, 1.);
  vec2 fuv = fu;
  vec3 face = texture2D(tFace, fuv).rgb;
  float fa = texture2D(tMask, fuv).r * inF * uFaceIn * smoothstep(0., .1, fu.x) * smoothstep(1., .9, fu.x);
  vec3 base = mix(bg, face, fa);
  // helmet + wireframe
  vec4 hm = texture2D(tHelmet, suv);
  vec3 hc = toSRGB(hm.rgb / max(hm.a, .001));
  vec3 fin = mix(base, hc, ce * hm.a);
  float w = texture2D(tWire, suv).a;
  fin = mix(fin, vec3(1.), w * uWire * (1. - ce * hm.a) * .3);
  // print: monochrome portrait on near black, hard-light green
  float g = mix(.5, dot(face, vec3(.299, .587, .114)) * 1.05 + .04, fa);
  g = (g - .5) * .85 + .5;
  vec3 pr = g * vec3(.95, .975, .9) + (cFilter - .3) * .08;
  gl_FragColor = vec4(mix(fin, pr, uFilter), 1.);
}`;

// colours as raw sRGB triplets: the composite works in display space
const raw = (h: string) => { const n = parseInt(h.slice(1), 16); return new THREE.Color().setRGB((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, THREE.LinearSRGBColorSpace); };

export type HeroOpts = { livery: LiverySpec; reduced?: boolean; mobile?: boolean };
export type Rect = { x: number; y: number; w: number; h: number };

export function makeHero(canvas: HTMLCanvasElement, o: HeroOpts) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
  const dpr = Math.min(devicePixelRatio || 1, o.mobile ? 1.5 : 1.25);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  renderer.localClippingEnabled = true;
  renderer.autoClear = false;

  const env = helmetEnv(renderer);
  const hScene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(15, 1, .1, 100);
  const D = 9; cam.position.set(0, 0, D);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(2.5, 3, 5);
  const rim = new THREE.DirectionalLight(0xe9ffd0, 1.2); rim.position.set(-4, 1, -2);
  hScene.add(key, rim, new THREE.AmbientLight(0xffffff, .55));
  const helmet = makeHelmet({ envMap: env, livery: o.livery, textureSize: 1024 });
  const pivot = new THREE.Group(); pivot.add(helmet.group); hScene.add(pivot);
  const wScene = new THREE.Scene();
  const clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), -.8);
  const wire = helmet.makeWire(0xffffff, 1);
  (wire.material as THREE.LineBasicMaterial).clippingPlanes = [clip];
  const wPivot = new THREE.Group(); wPivot.add(wire); wScene.add(wPivot);

  const rtH = new THREE.WebGLRenderTarget(4, 4, { samples: 4 });
  const rtW = new THREE.WebGLRenderTarget(4, 4, { samples: 2 });
  const trail = makeLiquidTrail(renderer, { res: .22, decay: .982, radius: .1, flow: .0016, grow: 1.2 });

  const loader = new THREE.TextureLoader();
  const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blank.needsUpdate = true;
  const U = {
    tFace: { value: blank as THREE.Texture }, tMask: { value: blank as THREE.Texture }, tHelmet: { value: rtH.texture }, tWire: { value: rtW.texture }, tTrail: { value: trail.texture },
    uFaceRect: { value: new THREE.Vector4(0, 0, 1, 1) }, uMouse: { value: new THREE.Vector2(0, -2) }, uCover: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 }, uReveal: { value: o.reduced ? 1 : 0 }, uFilter: { value: 0 }, uCursorI: { value: 1 }, uHH: { value: 0 }, uWire: { value: 1 },
    uAspect: { value: 1 }, uZoom: { value: 1 }, uPace: { value: 0 }, uFaceIn: { value: 0 },
    cBg: { value: raw("#f8f8f3") }, cOutline: { value: raw("#cbcbb9") }, cCurFg: { value: raw("#cfd2c5") },
    cCurBg: { value: raw("#e8e8df") }, cCurOutline: { value: raw("#e8e8df") }, cFilter: { value: raw("#50593f") },
  };
  const comp = new THREE.ShaderMaterial({ vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`, fragmentShader: FRAG, uniforms: U, depthTest: false, depthWrite: false });
  const cScene = new THREE.Scene(); cScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), comp));
  const cCam = new THREE.Camera();
  let loaded = 0;
  const onTex = () => { loaded++; };
  loader.load("/castell/portrait.jpg", (t) => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; U.tFace.value = t; onTex(); });
  loader.load("/castell/portrait-mask.jpg", (t) => { t.minFilter = THREE.LinearFilter; t.generateMipmaps = false; U.tMask.value = t; onTex(); });

  let W = 1, H = 1;
  const face = { x: 0, y: 0, w: 1, h: 1 };
  const resize = () => {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false);
    rtH.setSize(W * dpr, H * dpr); rtW.setSize(W * dpr, H * dpr);
    trail.resize(W, H);
    cam.aspect = W / H; cam.updateProjectionMatrix();
    U.uAspect.value = W / H;
    // portrait placement (px, y down): head fills the middle like a magazine cover
    const mob = W < 768;
    const ih = mob ? Math.max(H * 1.12, W * 2.45) : H * 1.36, iw = ih * 2 / 3;
    face.w = iw; face.h = ih; face.x = (W - iw) / 2; face.y = mob ? H * .2 : H * .086;
    U.uFaceRect.value.set(face.x / W, 1 - (face.y + ih) / H, iw / W, ih / H);
    // helmet: centred on the head, a little bigger than it
    const Hv = 2 * D * Math.tan((15 / 2) * Math.PI / 180), ppu = H / Hv;
    const hp = ih * (mob ? .56 : .6), s = hp / ppu / 1.3;
    const cx = face.x + iw * .495, cy = face.y + ih * (mob ? .285 : .268);
    for (const g of [pivot, wPivot]) { g.position.set((cx / W - .5) * Hv * (W / H), (.5 - cy / H) * Hv, 0); g.scale.setScalar(s); }
  };
  resize();

  // pointer (eased) + pace
  const mouse = new THREE.Vector2(0, -2), eased = new THREE.Vector2(0, -2);
  let pace = 0, active = false, lastMove = 0, locked = false;
  const onMove = (x: number, y: number) => {
    const nx = (x / W) * 2 - 1, ny = -((y / H) * 2 - 1);
    if (!active) { eased.set(nx, ny); active = true; }
    mouse.set(nx, ny); lastMove = performance.now();
  };
  const pm = (e: PointerEvent) => { if (e.pointerType === "touch" && !locked) return; onMove(e.clientX, e.clientY); };
  const pl = () => { active = false; };
  window.addEventListener("pointermove", pm, { passive: true });
  document.addEventListener("pointerleave", pl);
  const tm = (e: TouchEvent) => { if (!locked) return; const t = e.touches[0]; if (t) onMove(t.clientX, t.clientY); };
  window.addEventListener("touchmove", tm, { passive: true });

  // state driven from outside
  let shrink = 0, target: Rect | null = null, run = true, ghost: { t: number; dur: number } | null = null, intro = o.reduced ? 1 : 0;
  const st = { cursorI: 1, wire: 1, hh: 0 };
  let raf = 0, last = performance.now();
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!run) return;
    U.uTime.value += dt;
    // ghost pointer: sweeps over the face during the intro so the reveal is seen without a mouse
    let tUv: THREE.Vector2 | null = null, tPace = 0;
    if (ghost) {
      ghost.t += dt;
      const k = ghost.t / ghost.dur;
      if (k >= 1) ghost = null;
      else {
        const gx = face.x + face.w * (.26 + .5 * k), gy = face.y + face.h * (.2 + .12 * Math.sin(k * Math.PI * 3));
        onMove(gx, gy); if (k > .98) active = false;
      }
    }
    if (active) {
      const prev = eased.clone();
      eased.lerp(mouse, 1 - Math.pow(.001, dt * 1.2));
      const sp = prev.distanceTo(eased) / Math.max(dt, 1e-3);
      pace += (Math.min(1, sp * .35) - pace) * Math.min(1, dt * 8);
      if (now - lastMove > 120) pace *= Math.pow(.02, dt);
      tUv = new THREE.Vector2(eased.x * .5 + .5, eased.y * .5 + .5); tPace = pace;
    } else pace *= Math.pow(.05, dt);
    U.uMouse.value.copy(eased); U.uPace.value = pace * 4;
    trail.update(dt, tUv, tPace * 1.4);
    U.tTrail.value = trail.texture;

    // shrink into the card
    const e = shrink < .5 ? 2 * shrink * shrink : 1 - Math.pow(-2 * shrink + 2, 2) / 2;
    let rx = 0, ry = 0, rw = W, rh = H;
    if (target && shrink > 0) { rx = target.x * e; ry = target.y * e; rw = W + (target.w - W) * e; rh = H + (target.h - H) * e; }
    if (ry > H || ry + rh < 0) { renderer.setScissorTest(false); renderer.setRenderTarget(null); renderer.clear(); return; }
    st.cursorI += ((shrink > .44 ? 0 : 1) - st.cursorI) * Math.min(1, dt * 7);
    st.wire += ((shrink > .44 ? 0 : 1) - st.wire) * Math.min(1, dt * 7);
    U.uCursorI.value = st.cursorI; U.uWire.value = st.wire * Math.min(1, intro * 1.2);
    U.uFilter.value = Math.min(1, e * 1.15);
    U.uZoom.value = 1 + .5 * e;
    // cover-map the full frame into the rect
    const ra = rw / rh, va = W / H;
    U.uCover.value.set(ra > va ? 1 : ra / va, ra > va ? va / ra : 1);
    U.uHH.value = st.hh;

    // helmet pose: leans toward the pointer
    const rx2 = active ? -eased.y * .08 : 0, ry2 = active ? eased.x * .14 : 0;
    pivot.rotation.x += (rx2 - pivot.rotation.x) * Math.min(1, dt * 3);
    pivot.rotation.y += (ry2 - pivot.rotation.y) * Math.min(1, dt * 3);
    wPivot.rotation.copy(pivot.rotation);
    clip.constant = -.75 + 1.5 * Math.min(1, intro);

    renderer.setScissorTest(false);
    renderer.setRenderTarget(rtH); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(hScene, cam);
    renderer.setRenderTarget(rtW); renderer.clear(); renderer.render(wScene, cam);
    renderer.setRenderTarget(null); renderer.clear();
    const y0 = H - ry - rh;
    renderer.setViewport(rx, y0, rw, rh); renderer.setScissor(rx, y0, rw, rh); renderer.setScissorTest(true);
    renderer.render(cScene, cCam);
    renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H);
  };
  raf = requestAnimationFrame(frame);
  window.addEventListener("resize", resize);

  return {
    /** 0..1 intro: reveal + wire build */
    setIntro(v: number) { intro = v; U.uReveal.value = Math.min(1, v * 1.25); U.uFaceIn.value = Math.min(1, v * 3); },
    playGhost(dur = 2.6) { ghost = { t: 0, dur }; },
    splat(x: number, y: number, r = .1) { trail.splat({ x: x / W, y: 1 - y / H }, r); },
    setShrink(p: number, t: Rect | null) { shrink = p; target = t; },
    setHover(v: number) { st.hh = v; },
    hoverState: st,
    setLocked(v: boolean) { locked = v; if (!v) active = false; },
    setRunning(v: boolean) { run = v; if (!v) { renderer.setRenderTarget(null); renderer.clear(); } },
    get ready() { return loaded >= 2; },
    kill() {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize); window.removeEventListener("pointermove", pm); document.removeEventListener("pointerleave", pl); window.removeEventListener("touchmove", tm);
      helmet.dispose(); trail.dispose(); rtH.dispose(); rtW.dispose(); env.dispose(); comp.dispose(); renderer.dispose();
    },
  };
}
