/* Shared three.js helpers for the Nullpoint scenes. */
import * as THREE from "three";

export type Ctx = {
  renderer: THREE.WebGLRenderer;
  w: number; h: number; aspect: number; mobile: boolean;
  pointer: THREE.Vector2;      // smoothed, -1..1
  rawPointer: THREE.Vector2;   // -1..1
  time: number;
};

export type StageScene = {
  render: (target: THREE.WebGLRenderTarget, p: number, dt: number) => void;
  resize?: () => void;
  dispose: () => void;
  /** screen position (px) of the hold point, if the stage has one */
  holdPoint?: () => { x: number; y: number } | null;
  enter?: () => void;
};

export const FS_VS = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;

export const NOISE = `
float h21(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return r;}
`;

const quadGeo = new THREE.PlaneGeometry(2, 2);
export const orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

export function fsQuad(fs: string, uniforms: Record<string, THREE.IUniform>, opts: Partial<THREE.ShaderMaterialParameters> = {}) {
  const m = new THREE.ShaderMaterial({ vertexShader: FS_VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, ...opts });
  const mesh = new THREE.Mesh(quadGeo, m);
  mesh.frustumCulled = false;
  const scene = new THREE.Scene(); scene.add(mesh);
  return { m, mesh, scene, u: m.uniforms };
}

export function makeRT(ctx: Ctx, scale = 1, opts: THREE.RenderTargetOptions = {}) {
  const s = new THREE.Vector2(); ctx.renderer.getDrawingBufferSize(s);
  return new THREE.WebGLRenderTarget(Math.max(2, Math.floor(s.x * scale)), Math.max(2, Math.floor(s.y * scale)), { type: THREE.HalfFloatType, samples: 0, ...opts });
}
export function sizeRT(ctx: Ctx, rt: THREE.WebGLRenderTarget, scale = 1) {
  const s = new THREE.Vector2(); ctx.renderer.getDrawingBufferSize(s);
  rt.setSize(Math.max(2, Math.floor(s.x * scale)), Math.max(2, Math.floor(s.y * scale)));
}

export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const range = (x: number, a: number, b: number) => clamp01((x - a) / (b - a));
export const smooth = (x: number) => x * x * (3 - 2 * x);
export const sr = (x: number, a: number, b: number) => smooth(range(x, a, b));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
}

export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void, srgb = false) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d")!;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** project a world point to screen px */
export function toScreen(v: THREE.Vector3, cam: THREE.Camera, ctx: Ctx) {
  const p = v.clone().project(cam);
  return { x: (p.x * 0.5 + 0.5) * ctx.w, y: (-p.y * 0.5 + 0.5) * ctx.h };
}

/** fov-aware: keep a frame of `w x h` world units visible at distance d */
export function fitCam(cam: THREE.PerspectiveCamera, ctx: Ctx, baseFov = 35) {
  cam.aspect = ctx.aspect;
  // on portrait screens widen the vertical fov so the horizontal framing survives
  const a = ctx.aspect;
  if (a < 1) {
    const hf = 2 * Math.atan(Math.tan((baseFov * Math.PI) / 360) * 1.6);
    cam.fov = (2 * Math.atan(Math.tan(hf / 2) / a) * 180) / Math.PI * 0.62;
  } else cam.fov = baseFov;
  cam.updateProjectionMatrix();
}
