/* Pattern: caustic-water (see PATTERNS.md). No dependencies (raw WebGL 1).
   Pool-floor light for a colour card: two layers of animated cellular noise (moving Voronoi seeds) whose
   cell edges (F2 - F1) are sharpened into thin bright threads, domain-warped by slow sines so the web wobbles
   like light through ripples, over a deep-to-mid two-tone ground that drifts. Rendered at `res` of the CSS size
   (default .5), only while the canvas is on screen; reduced motion draws one still frame; returns null when
   WebGL is missing so the CSS fallback (a gradient on the parent) stays. Colours are hex strings.

   const water = makeCausticWater(canvas, { deep: "#0a2cff", mid: "#2457ff", light: "#a9c6ff", scale: 3.2 });
   water?.destroy(); */

export type CausticOpts = { deep?: string; mid?: string; light?: string; scale?: number; speed?: number; res?: number; glow?: number };

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision mediump float;
uniform vec2 uRes;uniform float uT,uScale,uGlow;uniform vec3 uDeep,uMid,uLight;
vec2 h2(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float edge(vec2 p,float t){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;
for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 o=h2(i+g);o=.5+.42*sin(t+6.2831*o);vec2 r=g+o-f;float d=dot(r,r);
if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}}
return sqrt(d2)-sqrt(d1);}
void main(){vec2 uv=gl_FragCoord.xy/uRes.y*uScale;float t=uT;
vec2 w=uv+.55*vec2(sin(uv.y*1.1+t*.31+sin(uv.x*.7)),cos(uv.x*.9-t*.27+sin(uv.y*.6)));
float e1=edge(w,t*.45);float e2=edge(w*2.1+vec2(3.7,1.3),t*.6+1.);
float core=pow(1.-smoothstep(0.,.11*uGlow,e1),3.)*.6+pow(1.-smoothstep(0.,.07*uGlow,e2),3.)*.18;
float halo=exp(-e1*7.)*.3+exp(-e2*12.)*.08;
float g=.5+.5*sin(uv.x*.45+t*.13)*sin(uv.y*.4-t*.11);
vec3 col=mix(uDeep,uMid,g*.75+.1);
col=mix(col,uLight,clamp(core+halo*(.6+.4*g),0.,1.));
gl_FragColor=vec4(col,1.);}`;

const rgb = (h: string) => { const n = parseInt(h.replace("#", ""), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

export function makeCausticWater(canvas: HTMLCanvasElement, o: CausticOpts = {}) {
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const uRes = U("uRes"), uT = U("uT");
  gl.uniform1f(U("uScale"), o.scale ?? 3.2); gl.uniform1f(U("uGlow"), o.glow ?? 1);
  gl.uniform3fv(U("uDeep"), rgb(o.deep ?? "#0a2cff")); gl.uniform3fv(U("uMid"), rgb(o.mid ?? "#2457ff")); gl.uniform3fv(U("uLight"), rgb(o.light ?? "#a9c6ff"));
  const res = o.res ?? 0.5, speed = o.speed ?? 1;
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, on = false, t0 = performance.now();
  const size = () => {
    const w = Math.max(1, Math.round(canvas.clientWidth * res)), h = Math.max(1, Math.round(canvas.clientHeight * res));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(uRes, w, h); }
  };
  const draw = (t: number) => { size(); gl.uniform1f(uT, t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = (now: number) => { draw(((now - t0) / 1000) * speed + 4); if (on) raf = requestAnimationFrame(loop); };
  const io = new IntersectionObserver(([e]) => {
    if (RM) { draw(6); return; }
    if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(loop); } else if (!e.isIntersecting) { on = false; cancelAnimationFrame(raf); }
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { if (!on) draw(RM ? 6 : ((performance.now() - t0) / 1000) * speed + 4); });
  ro.observe(canvas);
  draw(4);
  return { destroy: () => { on = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); } };
}
