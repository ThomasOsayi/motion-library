/* Pattern: line-mesh (see PATTERNS.md). Needs three.
   Iridescent "line-sculpture" forms drawn as thousands of hairlines in one WebGL canvas: a silk ribbon
   that folds in the wind, a soft wire cube, a tilted ring (black hole) or a draped sheet. All motion is
   computed in the vertex shader from (u, v, time), so the CPU only updates a few uniforms per frame.
   Additive blending makes dense folds glow; colours run along a multi-stop gradient.

   const m = makeLineMesh(canvas, { shape: "ribbon", lines: 120, segments: 260, palette: [...] });
   m.setProgress(0.4);  // scroll-driven extra twist / fold
   m.setPointer(x, y);  // -1..1, the form leans toward it
   m.kill();

   Renders only while the canvas is on screen; DPR capped at 1.5; `still` draws a single frame
   (reduced motion). Fails quietly (returns a no-op handle) without WebGL. */

import * as THREE from "three";

export type LineMeshShape = "ribbon" | "cube" | "ring" | "sheet";
export type LineMeshOpts = {
  shape: LineMeshShape;
  /** number of hairlines across the form */
  lines?: number;
  /** points per hairline */
  segments?: number;
  /** gradient stops (hex), cycled along the lines */
  palette?: string[];
  /** overall alpha of each line (dense folds add up) */
  opacity?: number;
  /** time multiplier */
  speed?: number;
  /** world scale of the form */
  scale?: number;
  /** camera distance */
  distance?: number;
  /** constant rotation [x, y, z] in radians */
  rotation?: [number, number, number];
  /** extra slow spin around Y per second */
  spin?: number;
  /** how far the form leans toward the pointer (radians) */
  lean?: number;
  /** render resolution cap */
  dpr?: number;
  /** draw one frame and stop */
  still?: boolean;
  /** horizontal offset of the form in world units */
  offsetX?: number;
  offsetY?: number;
  /** fold height multiplier (ribbon, sheet) */
  amp?: number;
  /** height of the central crest (ribbon) */
  ridge?: number;
  /** cloth width (ribbon) or band width in radians (cube) */
  width?: number;
};

export const IRIDESCENT = ["#fff7a7", "#f48445", "#ff98ff", "#5a66ee", "#91bdff", "#dc36c3", "#f48445"];

const SHAPE_ID: Record<LineMeshShape, number> = { ribbon: 0, cube: 1, ring: 2, sheet: 3 };

const VS = /* glsl */ `
attribute vec2 uv2;            // x: along the line (0..1), y: line index (0..1)
uniform float uTime, uProg, uShape, uAmp, uWidth, uDist, uRidge;
varying float vU, vV, vFade, vShade;
#define PI 3.14159265

vec3 rotY(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x+s*p.z, p.y, -s*p.x+c*p.z); }
vec3 rotX(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(p.x, c*p.y-s*p.z, s*p.y+c*p.z); }
vec3 rotZ(vec3 p, float a){ float c=cos(a), s=sin(a); return vec3(c*p.x-s*p.y, s*p.x+c*p.y, p.z); }

vec3 ribbon(float u, float v, float t){
  // a gust of silk: a centre curve with a tall ridge, the cloth swinging around it into folds
  float x = (u - .5) * 4.8;
  float y = uAmp*(.42*sin(u*4.2 + t*.5) + .22*sin(u*9.1 - t*.7) + .08*sin(u*17. + t*.9)) + uRidge*exp(-pow((u-.5)*3.4, 2.)) - .1;
  float z = .3*cos(u*3.3 - t*.4) + .12*sin(u*7.5 + t*.6);
  float ang = u*PI*(1.5 + uProg*.8) + 1.3*sin(u*3.6 + t*.45) + .5*sin(t*.3);
  float taper = smoothstep(0., .22, u) * smoothstep(1., .8, u);
  float w = (v - .5) * uWidth * (.62 + .38*sin(u*5.2 + t*.4)) * (.25 + .75*taper);
  vec3 side = vec3(.15*sin(u*6. + t*.3), cos(ang), sin(ang));
  vec3 p = vec3(x, y, z) + side*w;
  p.y += .1*sin(v*5.0 + u*8.0 + t*1.1) * abs(w);
  return p;
}

vec3 cube(float u, float v, float t){
  // a wide band of hairlines wrapped round a soft cube along a tennis-ball seam
  float th = u*2.*PI;
  float ph = PI*.5 + .62*sin(2.*th + t*.15) + (v - .5)*uWidth;
  ph = clamp(ph, .05, PI - .05);
  vec3 d = vec3(sin(ph)*cos(th), cos(ph), sin(ph)*sin(th));
  float n = 3.4;
  float r = pow(pow(abs(d.x),n)+pow(abs(d.y),n)+pow(abs(d.z),n), -1./n);
  vec3 p = d*r*(1. + .05*sin(th*3. + t*.5 + v*4.));
  p = rotY(p, p.y*(.35 + .2*sin(t*.25) + uProg*.6));
  p = rotX(p, .55); p = rotZ(p, .4);
  return p*.95;
}

vec3 ring(float u, float v, float t){
  // flattened torus seen from the side, the inner rim pulled into a lens
  float a = u*2.*PI + t*.25, b = v*2.*PI;
  float R = 1.05, rr = .28 + .06*sin(a*3. + t);
  vec3 p = vec3((R + rr*cos(b))*cos(a), rr*sin(b)*.35, (R + rr*cos(b))*sin(a));
  p.y += .08*sin(a*2. + t*.7);
  return p;
}

vec3 sheet(float u, float v, float t){
  float x = (u - .5)*4.0, z = (v - .5)*2.2;
  float y = .35*sin(x*1.3 + t*.5) * cos(z*1.7 - t*.3) + .2*sin(x*2.7 - z*1.2 + t*.7);
  return vec3(x, y, z);
}

void main(){
  float u = uv2.x, v = uv2.y, t = uTime;
  vec3 p;
  if (uShape < .5) p = ribbon(u, v, t);
  else if (uShape < 1.5) p = cube(u, v, t);
  else if (uShape < 2.5) p = ring(u, v, t);
  else p = sheet(u, v, t);
  vU = u; vV = v;
  vFade = uShape < .5 ? smoothstep(0., .1, u) * smoothstep(1., .88, u) : 1.;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  vShade = clamp(1.05 - (-mv.z - uDist)*.4, .45, 1.5);   // nearer lines brighter
  gl_Position = projectionMatrix * mv;
}`;

const FS = /* glsl */ `
uniform vec3 uPal[8];
uniform float uCount, uTime, uAlpha;
varying float vU, vV, vFade, vShade;
vec3 pal(float x){
  x = fract(x) * (uCount - 1.);
  float i = floor(x), f = smoothstep(0., 1., fract(x));
  vec3 a = uPal[0], b = uPal[1];
  for (int k = 0; k < 7; k++) { if (float(k) == i) { a = uPal[k]; b = uPal[k+1]; } }
  return mix(a, b, f);
}
void main(){
  vec3 c = pal(vU*.9 + vV*.35 + uTime*.025);
  float shimmer = .65 + .35*sin(vV*40. + vU*6. - uTime*1.3);
  gl_FragColor = vec4(c * vShade, uAlpha * vFade * shimmer);
}`;

export type LineMesh = {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  resize: () => void;
  render: () => void;
  kill: () => void;
};

export function makeLineMesh(canvas: HTMLCanvasElement, o: LineMeshOpts): LineMesh {
  const noop: LineMesh = { setProgress() {}, setPointer() {}, resize() {}, render() {}, kill() {} };
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return noop;
  }
  const L = o.lines ?? 100, S = o.segments ?? 200;
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 0, o.distance ?? 7);

  // geometry: L polylines of S points as LINE segment pairs
  const uv = new Float32Array(L * S * 2);
  for (let l = 0; l < L; l++) for (let s = 0; s < S; s++) {
    const k = (l * S + s) * 2;
    uv[k] = s / (S - 1); uv[k + 1] = l / Math.max(1, L - 1);
  }
  const idx: number[] = [];
  for (let l = 0; l < L; l++) for (let s = 0; s < S - 1; s++) { const a = l * S + s; idx.push(a, a + 1); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(L * S * 3), 3));
  geo.setAttribute("uv2", new THREE.BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);

  const palHex = (o.palette ?? IRIDESCENT).slice(0, 8);
  const pal = Array.from({ length: 8 }, (_, i) => new THREE.Color(palHex[Math.min(i, palHex.length - 1)]));
  const uniforms = {
    uTime: { value: 0 }, uProg: { value: 0 }, uShape: { value: SHAPE_ID[o.shape] },
    uAmp: { value: o.amp ?? 1 }, uRidge: { value: o.ridge ?? 0.35 }, uDist: { value: o.distance ?? 7 }, uWidth: { value: o.width ?? (o.shape === "cube" ? 1.4 : 2.6) },
    uPal: { value: pal }, uCount: { value: palHex.length }, uAlpha: { value: o.opacity ?? 0.35 },
  };
  const mat = new THREE.ShaderMaterial({
    vertexShader: VS, fragmentShader: FS, uniforms, transparent: true, depthWrite: false, depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.LineSegments(geo, mat);
  mesh.frustumCulled = false;
  const group = new THREE.Group();
  group.add(mesh);
  const sc = o.scale ?? 1;
  group.scale.setScalar(sc);
  group.position.set(o.offsetX ?? 0, o.offsetY ?? 0, 0);
  const rot = o.rotation ?? [0, 0, 0];
  scene.add(group);

  let px = 0, py = 0, ex = 0, ey = 0, prog = 0, eprog = 0;
  const lean = o.lean ?? 0.18, speed = o.speed ?? 1, spin = o.spin ?? 0;

  const resize = () => {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, o.dpr ?? 1.5));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();

  let t0 = performance.now(), time = 3, raf = 0, visible = false, dead = false;
  const frame = () => {
    raf = 0;
    if (dead) return;
    const now = performance.now(), dt = Math.min(0.05, (now - t0) / 1000);
    t0 = now;
    time += dt * speed;
    ex += (px - ex) * 0.05; ey += (py - ey) * 0.05; eprog += (prog - eprog) * 0.08;
    uniforms.uTime.value = time; uniforms.uProg.value = eprog;
    group.rotation.set(rot[0] - ey * lean, rot[1] + ex * lean + time * spin, rot[2]);
    renderer.render(scene, camera);
    if (visible && !o.still) raf = requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) { t0 = performance.now(); raf = requestAnimationFrame(frame); }
  }, { rootMargin: "80px" });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { resize(); if (!raf) frame(); });
  ro.observe(canvas);
  frame();

  return {
    setProgress: (p) => { prog = p; },
    setPointer: (x, y) => { px = x; py = y; },
    resize,
    render: () => { if (!raf) frame(); },
    kill: () => {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      geo.dispose(); mat.dispose(); renderer.dispose();
    },
  };
}
