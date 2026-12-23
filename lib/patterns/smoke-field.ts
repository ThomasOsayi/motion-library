/* Pattern: smoke-field (see PATTERNS.md). No dependencies (raw WebGL1, one fragment shader).
   Procedural incense smoke for full-bleed backgrounds: domain-warped fbm folded into thin bright
   wisps and soft billows over a dark base, with a light vignette. It renders at a fraction of the
   canvas size (`scale`, default .5) and only animates while the canvas is on screen (an
   IntersectionObserver starts / stops the loop). `speed: 0` or reduced motion draws one still frame.
   Without WebGL the canvas gets a CSS gradient of the same colours.

   const smoke = makeSmokeField(canvas, { base: "#1d140f", smoke: "#cdb7a0", glow: "#f3e6d6", seed: 3 });
   smoke.dispose(); */

export type SmokeOpts = {
  base?: string;       // background colour (dark)
  smoke?: string;      // body of the smoke
  glow?: string;       // brightest wisps
  seed?: number;       // shifts the noise field
  speed?: number;      // drift speed, 0 = still (default .035)
  scale?: number;      // render resolution vs CSS size (default .5)
  zoom?: number;       // noise frequency (default 1.6, larger = finer wisps)
  density?: number;    // 0..1 how much of the frame is smoke (default .55)
  vignette?: number;   // 0..1 darkening towards the edges (default .55)
  rise?: number;       // vertical drift weight vs sideways (default 1)
  haze?: number;       // 0..1 soft glow of smoke colour in the middle of the frame (default .3)
};

const hex = (h: string) => {
  const n = parseInt(h.replace("#", "").padEnd(6, "0").slice(0, 6), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS = `precision highp float;
uniform vec2 res;uniform float t,seed,zoom,dens,vig,rise,haze;uniform vec3 cb,cs,cg;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<6;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/res;vec2 q=uv*vec2(res.x/res.y,1.)*zoom+seed*7.31;
  vec2 drift=vec2(t*.35,-t*rise);
  vec2 w=vec2(fbm(q+drift),fbm(q+vec2(5.2,1.3)-drift*.6));
  vec2 w2=vec2(fbm(q+3.*w+vec2(1.7,9.2)+t*.12),fbm(q+3.*w+vec2(8.3,2.8)-t*.1));
  float f=fbm(q+3.5*w2);
  float body=smoothstep(.62-dens*.35,.95,f);
  float rid=1.-abs(2.*fbm(q*1.7+2.6*w2-drift*.4)-1.);
  float wisp=pow(rid,7.)*smoothstep(.25,.8,f);
  vec3 col=mix(cb,cs,body*.85);
  col=mix(col,cg,clamp(wisp*.9+pow(body,3.)*.35,0.,1.));
  vec2 c=uv-.5;col=mix(col,cs,haze*smoothstep(.85,.0,length(c-vec2(-.08,.04))));
  float v=1.-vig*smoothstep(.2,.85,length(c*vec2(1.1,1.)));
  col*=v;col+=(h(gl_FragCoord.xy+t)-.5)*.025;
  gl_FragColor=vec4(col,1.);
}`;

export function makeSmokeField(canvas: HTMLCanvasElement, o: SmokeOpts = {}) {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const base = o.base ?? "#1d140f", smoke = o.smoke ?? "#cdb7a0", glow = o.glow ?? "#f3e6d6";
  const speed = RM ? 0 : o.speed ?? 0.035;
  const scale = o.scale ?? 0.5;
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: false }) as WebGLRenderingContext | null;
  if (!gl) {
    canvas.style.background = `radial-gradient(60% 70% at 40% 45%, ${smoke}, ${base})`;
    return { dispose() {} };
  }
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (k: string) => gl.getUniformLocation(prog, k);
  gl.uniform3fv(U("cb"), hex(base)); gl.uniform3fv(U("cs"), hex(smoke)); gl.uniform3fv(U("cg"), hex(glow));
  gl.uniform1f(U("seed"), o.seed ?? 1); gl.uniform1f(U("zoom"), o.zoom ?? 1.6);
  gl.uniform1f(U("dens"), o.density ?? 0.55); gl.uniform1f(U("vig"), o.vignette ?? 0.55); gl.uniform1f(U("rise"), o.rise ?? 1); gl.uniform1f(U("haze"), o.haze ?? 0.3);
  const uRes = U("res"), uT = U("t");

  let w = 0, hgt = 0;
  const size = () => {
    const r = canvas.getBoundingClientRect();
    const nw = Math.max(2, Math.round(r.width * scale)), nh = Math.max(2, Math.round(r.height * scale));
    if (nw === w && nh === hgt) return false;
    w = nw; hgt = nh; canvas.width = w; canvas.height = hgt; gl.viewport(0, 0, w, hgt); gl.uniform2f(uRes, w, hgt);
    return true;
  };
  let t0 = performance.now(), raf = 0, on = false;
  const draw = (now: number) => { gl.uniform1f(uT, 10 + ((now - t0) / 1000) * speed); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const loop = (now: number) => { draw(now); raf = requestAnimationFrame(loop); };
  size(); draw(t0);
  const io = new IntersectionObserver(([e]) => {
    if (!speed) return;
    if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(loop); }
    else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
  });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { if (size()) draw(performance.now()); });
  ro.observe(canvas);
  return {
    dispose() { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
