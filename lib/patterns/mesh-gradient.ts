/* Pattern: mesh-gradient (see PATTERNS.md). No dependencies (raw WebGL1).
   A slow, living gradient of up to four colours (soft blobs that drift and fold into each other with
   value noise), drawn into a canvas at reduced resolution. Renders only while on screen; one static
   frame with { still: true } (reduced motion) or when WebGL is missing (falls back to a CSS gradient).

   const g = makeMeshGradient(canvas, { colors: ["#0c1d44", "#000", "#05215c", "#000"], speed: 1 });
   g.kill(); */

export type MeshGradientOpts = {
  colors: string[];
  /** time multiplier */
  speed?: number;
  /** render resolution as a fraction of CSS pixels (cheap: 0.35 to 0.6) */
  res?: number;
  /** draw one frame and stop */
  still?: boolean;
  /** 0 to 1: where the colour sits vertically (1 = glow rises from the bottom) */
  rise?: number;
};

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;uniform float rise;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.02;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.)*1.6;
float w1=fbm(q+vec2(t*.05,-t*.03));float w2=fbm(q*1.3+vec2(-t*.04,t*.06)+w1*1.5);
vec3 col=mix(c0,c1,smoothstep(.25,.75,w1));col=mix(col,c2,smoothstep(.35,.8,w2)*.85);
col=mix(col,c3,smoothstep(.55,.95,fbm(q*.8-t*.02)));
float v=mix(1.,smoothstep(1.05,.05,uv.y),rise);
gl_FragColor=vec4(col*v,1.);}`;

function rgb(c: string): [number, number, number] {
  const ctx = document.createElement("canvas").getContext("2d")!;
  ctx.fillStyle = c; const s = ctx.fillStyle as string;
  if (s.startsWith("#")) { const v = parseInt(s.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; }
  const m = s.match(/[\d.]+/g)!.map(Number); return [m[0] / 255, m[1] / 255, m[2] / 255];
}

export function makeMeshGradient(canvas: HTMLCanvasElement, o: MeshGradientOpts) {
  const cols = [0, 1, 2, 3].map((i) => rgb(o.colors[i] ?? o.colors[o.colors.length - 1]));
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
  if (!gl) {
    canvas.style.background = `linear-gradient(to top, ${o.colors[0]}, ${o.colors[1] ?? "#000"})`;
    return { kill() {} };
  }
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (k: string) => gl.getUniformLocation(pr, k);
  ["c0", "c1", "c2", "c3"].forEach((k, i) => gl.uniform3fv(U(k), cols[i]));
  gl.uniform1f(U("rise"), o.rise ?? 0.8);
  const uR = U("r"), uT = U("t");
  const res = o.res ?? 0.45, speed = o.speed ?? 1;
  const size = () => {
    const w = Math.max(2, Math.round(canvas.clientWidth * res)), h = Math.max(2, Math.round(canvas.clientHeight * res));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); gl.uniform2f(uR, w, h);
  };
  let raf = 0, vis = false, t0 = performance.now();
  const draw = (now: number) => { size(); gl.uniform1f(uT, ((now - t0) / 1000) * speed + 20); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = (now: number) => { draw(now); raf = vis ? requestAnimationFrame(loop) : 0; };
  if (o.still) { draw(performance.now()); return { kill() {} }; }
  const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { if (!vis) draw(performance.now()); });
  ro.observe(canvas);
  return { kill() { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); raf = 0; vis = false; } };
}
