/* Pattern: block-intro (see PATTERNS.md). Needs gsap, WebGL2, ./block-dither.
   Loader exit in pixel blocks: a black screen shows the brand mark huge in the centre (cells of 160px,
   4x4 blocks each). The cells shrink towards 16px while a noise front copies the mark into every cell
   across the screen, the cells fill solid, the colour drifts from a light to a dark theme, and finally
   a second noise front removes 16px blocks to reveal the page. About 3.8 s.

   const intro = makeBlockIntro(canvas, { from: [249,244,235], to: [26,28,28] });
   await intro.play();   // resolves when the page is fully revealed; intro.kill() to clean up */

import gsap from "gsap";
import { BLOCK_GLSL, blockOrder, MARK_B, REST_B, type RGB } from "./block-dither";

const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }`;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 u_res; uniform float u_dpr;
uniform float u_logoCell, u_hideCell, u_show, u_logoP, u_fullP, u_hideP, u_colorP, u_time;
uniform vec3 u_a, u_b;
${BLOCK_GLSL}
out vec4 o;
mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
void main() {
  vec2 px = vec2(gl_FragCoord.x, u_res.y * u_dpr - gl_FragCoord.y) / u_dpr;
  vec2 lp = (px - u_res * 0.5) / u_logoCell + 0.5;
  vec2 lc = floor(lp);
  vec2 q = (lc + 0.5) * u_logoCell / u_res.y;
  float n = 0.5 * vnoise(rot(u_time / 20000.0) * q * 8.0);
  float centre = (lc.x == 0.0 && lc.y == 0.0) ? u_show : 0.0;
  float op = blocks(lp, centre, 0.0) + blocks(lp, dissolve(u_logoP, n), 0.0) + blocks(lp, dissolve(u_fullP, n), 1.0);
  vec2 hp = px / u_hideCell;
  float hn = 0.5 * vnoise(rot(u_time / 20000.0) * ((floor(hp) + 0.5) * u_hideCell / u_res.y) * 8.0);
  float hide = blocks(hp, dissolve(u_hideP, hn), 1.0);
  op = clamp(min(1.0, op) - hide, 0.0, 1.0);
  o = vec4(mix(u_a, u_b, u_colorP) / 255.0 * op, 1.0 - hide);
}`;

export type BlockIntroOpts = { from?: RGB; to?: RGB; order?: ReturnType<typeof blockOrder>; startCell?: number; endCell?: number; hideCell?: number; onStart?: () => void };

export function makeBlockIntro(canvas: HTMLCanvasElement, o: BlockIntroOpts = {}) {
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: false, antialias: false });
  const st = { show: 0, logoP: 0, fullP: 0, hideP: 0, colorP: 0, cell: o.startCell ?? 160 };
  if (!gl) return { play: () => { o.onStart?.(); return Promise.resolve(); }, kill: () => {}, ok: false, state: st };
  const order = o.order ?? blockOrder(MARK_B, REST_B);
  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(prog, 0, "a"); gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform1fv(u("u_rank"), order.rank); gl.uniform1fv(u("u_mrank"), order.mrank); gl.uniform1f(u("u_markN"), order.markN);
  gl.uniform3fv(u("u_a"), o.from ?? [249, 244, 235]); gl.uniform3fv(u("u_b"), o.to ?? [26, 28, 28]);
  gl.uniform1f(u("u_hideCell"), o.hideCell ?? 16);
  const L = { res: u("u_res"), dpr: u("u_dpr"), cell: u("u_logoCell"), show: u("u_show"), lp: u("u_logoP"), fp: u("u_fullP"), hp: u("u_hideP"), cp: u("u_colorP"), t: u("u_time") };
  let dpr = 1;
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(innerWidth * dpr); canvas.height = Math.round(innerHeight * dpr); };
  size(); addEventListener("resize", size);
  const t0 = performance.now();
  const render = () => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(L.res, innerWidth, innerHeight); gl.uniform1f(L.dpr, dpr);
    gl.uniform1f(L.cell, st.cell); gl.uniform1f(L.show, st.show); gl.uniform1f(L.lp, st.logoP); gl.uniform1f(L.fp, st.fullP);
    gl.uniform1f(L.hp, st.hideP); gl.uniform1f(L.cp, st.colorP); gl.uniform1f(L.t, performance.now() - t0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  render();
  let tl: gsap.core.Timeline | null = null;
  const play = () => new Promise<void>((res) => {
    tl = gsap.timeline({ onStart: () => o.onStart?.(), onUpdate: render, onComplete: () => { render(); res(); } });
    tl.to(st, { show: 1, ease: "none", duration: 0.35 }, 0)
      .to(st, { cell: o.endCell ?? 16, ease: "power3.in", duration: 3.75 }, 0)
      .to(st, { logoP: 1, ease: "power3.in", duration: 2.75 }, 0)
      .to(st, { colorP: 1, ease: "power4.inOut", duration: 4.25 }, 0)
      .to(st, { fullP: 1, ease: "power4.in", duration: 3.25 }, 0.5)
      .to(st, { hideP: 1, ease: "power4.in", duration: 1.45 }, 2.35);
  });
  return {
    ok: true, state: st, play,
    kill: () => { tl?.kill(); removeEventListener("resize", size); gl.deleteProgram(prog); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
