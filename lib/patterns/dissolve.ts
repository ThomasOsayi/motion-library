/* Pattern: bg-organic-dissolve (see PATTERNS.md). Self-contained WebGL, no deps.
   One canvas dissolves from one frame (a colour or an image) into the next along a direction,
   with an fbm-noise front so the edge reads like paint soaking into paper. You drive progress
   (usually from scroll). Renders only when progress changes. */

export type Frame = { color: string } | { image: string };
export type DissolveDir = "up" | "down" | "left" | "right" | "out" | "in" | "fade";
export type DissolveOpts = {
  frames: Frame[];
  dir?: DissolveDir;
  /** noise frequency (bigger = finer blobs) */
  scale?: number;
  /** how far the noise pushes the front around, 0..1 */
  spread?: number;
  /** edge softness in px */
  edge?: number;
  maxDpr?: number;
};
export type Dissolve = { set: (v: number) => void; resize: () => void; destroy: () => void; readonly segments: number };

const DIRS: Record<DissolveDir, number> = { up: 0, down: 1, left: 2, right: 3, out: 4, in: 5, fade: 6 };

const FRAG = `precision highp float;
uniform sampler2D A, B; uniform vec2 res, imA, imB; uniform float p, sc, sp, ed; uniform int dir;
varying vec2 uv;
float h(vec2 q){ q = fract(q * vec2(.1031, .1030)); q += dot(q, q.yx + 33.33); return fract((q.x + q.y) * q.x); }
float n(vec2 x){ vec2 i = floor(x), f = fract(x); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 x){ return n(x)*.5 + n(x*2.03)*.25 + n(x*4.01)*.125; }
vec2 cover(vec2 u, vec2 im){ float ra = res.x/res.y, ia = im.x/im.y; vec2 s = vec2(1.);
  if (ra > ia) s.y = ia/ra; else s.x = ra/ia; return (u - .5) * s + .5; }
void main(){
  float asp = res.x/res.y; vec2 c = (uv - .5) * vec2(asp, 1.);
  float g = dir==0 ? uv.y : dir==1 ? 1.-uv.y : dir==2 ? uv.x : dir==3 ? 1.-uv.x
          : dir==4 ? clamp(length(c)/.75, 0., 1.) : dir==5 ? 1.-clamp(length(c)/.75, 0., 1.) : 0.;
  float r;
  if (dir == 6) r = smoothstep(0., 1., p);
  else { float nz = fbm((c + .5) * sc); float front = p * (1. + sp + .03);
    float d = front - (g + nz * sp) + .03; float e = max(ed, .5) / res.y; r = smoothstep(-e, e, d); }
  vec4 a = texture2D(A, cover(uv, imA)), b = texture2D(B, cover(uv, imB));
  gl_FragColor = vec4(mix(a, b, r).rgb, 1.);
}`;

function hex(c: string): number[] {
  const m = c.replace("#", "");
  const v = m.length === 3 ? m.split("").map((x) => x + x).join("") : m;
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)).concat(255);
}

export function makeDissolve(canvas: HTMLCanvasElement, o: DissolveOpts): Dissolve | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); return x; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 a;varying vec2 uv;void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr); gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const al = gl.getAttribLocation(pr, "a"); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
  const U = (k: string) => gl.getUniformLocation(pr, k);
  const u = { A: U("A"), B: U("B"), res: U("res"), imA: U("imA"), imB: U("imB"), p: U("p"), sc: U("sc"), sp: U("sp"), ed: U("ed"), dir: U("dir") };

  type Tex = { t: WebGLTexture; w: number; h: number };
  const tex = (): WebGLTexture => {
    const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    return t;
  };
  let raf = 0, v = 0, dead = false;
  const frames: Tex[] = o.frames.map((f) => {
    const t = tex();
    const T: Tex = { t, w: 1, h: 1 };
    if ("color" in f) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(hex(f.color)));
    else {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
      const im = new Image(); im.crossOrigin = "anonymous";
      im.onload = () => { if (dead) return; gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); T.w = im.naturalWidth; T.h = im.naturalHeight; draw(); };
      im.src = f.image;
    }
    return T;
  });
  const segments = Math.max(0, frames.length - 1);
  const dpr = Math.min(devicePixelRatio || 1, o.maxDpr ?? 1);

  function render() {
    raf = 0; if (dead || segments < 1) return;
    const k = Math.min(Math.floor(v), segments - 1), p = v - k;
    const a = frames[k], b = frames[k + 1];
    const W = canvas.width, H = canvas.height;
    const ia = a.w > 1 ? a : b.w > 1 ? b : { w: W, h: H }, ib = b.w > 1 ? b : ia;
    gl!.viewport(0, 0, W, H);
    gl!.uniform2f(u.res, W, H); gl!.uniform2f(u.imA, ia.w, ia.h); gl!.uniform2f(u.imB, ib.w, ib.h);
    gl!.uniform1f(u.p, p); gl!.uniform1f(u.sc, o.scale ?? 15); gl!.uniform1f(u.sp, o.spread ?? 0.5); gl!.uniform1f(u.ed, (o.edge ?? 1.5) * dpr);
    gl!.uniform1i(u.dir, DIRS[o.dir ?? "up"]);
    gl!.activeTexture(gl!.TEXTURE0); gl!.bindTexture(gl!.TEXTURE_2D, a.t); gl!.uniform1i(u.A, 0);
    gl!.activeTexture(gl!.TEXTURE1); gl!.bindTexture(gl!.TEXTURE_2D, b.t); gl!.uniform1i(u.B, 1);
    gl!.drawArrays(gl!.TRIANGLES, 0, 6);
  }
  function draw() { if (!raf && !dead) raf = requestAnimationFrame(render); }
  function resize() {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    draw();
  }
  resize();
  return {
    segments,
    set(n) { const c = Math.max(0, Math.min(segments, n)); if (Math.abs(c - v) < 1e-5) return; v = c; draw(); },
    resize,
    destroy() { dead = true; cancelAnimationFrame(raf); frames.forEach((f) => gl.deleteTexture(f.t)); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
