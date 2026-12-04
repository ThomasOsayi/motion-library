/* Pattern: layer-dissolve (see PATTERNS.md). No deps, raw WebGL 1.
   A stack of image layers (a painted collage) drawn into one canvas, each with its own pointer
   parallax depth and per-frame transform, that can burn away from a point: a noisy circular hole
   grows from `center`, its rim glows white hot, glitter twinkles inside the hole and everything
   still standing turns into a white-on-dark edge sketch (Sobel on each layer). What is behind the
   canvas (any DOM) shows through the hole. DPR is capped, the loop stops when `active` is false.

   const fx = layerDissolve(canvas, [
     { src: "/sky.jpg", get: (w, h) => ({ x: 0, y: 0, w, h }), depth: 6 },
     { src: "/figure.webp", get: (w, h, t) => ({ x: w * 0.1, y: h * 0.2, w: 400, h: 380, rot: 0 }), depth: 30 },
   ], { dpr: 1.5 });
   fx.set({ radius: 0, sketch: 0, flash: 0, cx: 640, cy: 400 }); fx.pointer(-1..1, -1..1); fx.kill(); */

export type LayerBox = { x: number; y: number; w: number; h: number; rot?: number; sx?: number; sy?: number; alpha?: number };
export type DissolveLayer = {
  src: string | HTMLCanvasElement | HTMLImageElement;
  get: (vw: number, vh: number, t: number) => LayerBox | null;
  depth?: number; // px of parallax at full pointer deflection
};
export type DissolveState = { radius: number; sketch: number; flash: number; dark: number; cx: number; cy: number; glitter: number };
export type DissolveOpts = { dpr?: number; ease?: number; onReady?: () => void };

const VS = `attribute vec2 p;uniform vec2 uRes;uniform vec4 uBox;uniform vec3 uRot;varying vec2 vUv;
void main(){vUv=vec2(p.x,p.y);vec2 c=uBox.xy+uBox.zw*.5;vec2 q=(p-.5)*uBox.zw*vec2(uRot.y,uRot.z);
float s=sin(uRot.x),k=cos(uRot.x);q=vec2(q.x*k-q.y*s,q.x*s+q.y*k)+c;vec2 n=q/uRes*2.-1.;gl_Position=vec4(n.x,-n.y,0.,1.);}`;

const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*vn(p);p*=2.03;a*=.5;}return r;}`;

const FS = `precision mediump float;varying vec2 vUv;uniform sampler2D tex;uniform vec2 uTexel;uniform float uAlpha,uSketch,uRadius,uDark,uTime,uDpr,uH;uniform vec2 uC;
${NOISE}
float lum(vec4 c){return dot(c.rgb,vec3(.299,.587,.114))*c.a;}
void main(){vec4 c=texture2D(tex,vUv);if(c.a<.01)discard;
vec2 px=vec2(gl_FragCoord.x,uH-gl_FragCoord.y)/uDpr;
float d=length(px-uC);float n=fbm(px*.012+uTime*.05)*2.-1.;float th=uRadius*(1.+n*.38)+n*24.;
if(uRadius>0.&&d<th)discard;
vec3 col=c.rgb/max(c.a,.001);
if(uSketch>0.){float l=lum(texture2D(tex,vUv-vec2(uTexel.x,0.))),r=lum(texture2D(tex,vUv+vec2(uTexel.x,0.))),t=lum(texture2D(tex,vUv-vec2(0.,uTexel.y))),b=lum(texture2D(tex,vUv+vec2(0.,uTexel.y)));
float al=texture2D(tex,vUv-vec2(uTexel.x,0.)).a,ar=texture2D(tex,vUv+vec2(uTexel.x,0.)).a,at=texture2D(tex,vUv-vec2(0.,uTexel.y)).a,ab=texture2D(tex,vUv+vec2(0.,uTexel.y)).a;
float e=clamp(length(vec2(r-l,b-t))*5.+length(vec2(ar-al,ab-at))*1.2,0.,1.);
vec3 sk=vec3(.06,.06,.07)+col*.08+vec3(.95,.95,1.)*pow(e,.75);col=mix(col,sk,uSketch);}
col*=1.-uDark;
if(uRadius>0.){float rim=1.-smoothstep(0.,22.,d-th);float sp=step(.55,h21(floor(px/2.)+floor(uTime*8.)));col=mix(col,col*3.+vec3(.9,.88,.85)*sp,rim*.85);}
gl_FragColor=vec4(col*c.a*uAlpha,c.a*uAlpha);}`;

const FS_FX = `precision mediump float;uniform vec2 uRes;uniform float uRadius,uFlash,uTime,uDpr,uGlitter;uniform vec2 uC;
${NOISE}
void main(){vec2 px=vec2(gl_FragCoord.x,uRes.y*uDpr-gl_FragCoord.y)/uDpr;vec2 q=px-uC;float d=length(q);
float n=fbm(px*.012+uTime*.05)*2.-1.;float th=uRadius*(1.+n*.38)+n*24.;
vec3 col=vec3(0.);float a=0.;
if(uRadius>0.){float inside=1.-smoothstep(th-60.,th+4.,d);float band=exp(-pow((d-th)/(40.+uRadius*.08),2.));
vec2 cell=floor(px/3.);float h=h21(cell+floor(uTime*6.)*.37);float tw=step(.985-band*.06-inside*.006,h)*(.4+.6*h21(cell*1.7));
float g=tw*(band*1.3+inside*.5)*uGlitter;col+=vec3(1.)*g;a+=g;
vec2 c2=floor(px/42.);float h2=h21(c2+3.1);vec2 o=(vec2(h21(c2+.5),h21(c2+.9))-.5)*30.;vec2 lp=px-(c2*42.+21.+o);
float spark=step(.93,h2)*(band+inside*.35);float sp=spark*(pow(max(0.,1.-abs(lp.x)/14.),6.)*pow(max(0.,1.-abs(lp.y)/1.4),2.)+pow(max(0.,1.-abs(lp.y)/14.),6.)*pow(max(0.,1.-abs(lp.x)/1.4),2.))*(.6+.4*sin(uTime*5.+h2*30.));
col+=vec3(1.)*sp*uGlitter;a+=sp*uGlitter;}
float f=uFlash*exp(-d*d/(900.+uFlash*7000.));col+=vec3(1.,.98,.94)*f*1.5;a+=f;
gl_FragColor=vec4(col,clamp(a,0.,1.));}`;

function sh(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
  return s;
}
function prog(gl: WebGLRenderingContext, vs: string, fs: string) {
  const p = gl.createProgram()!; gl.attachShader(p, sh(gl, gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl, gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  return p;
}

export function layerDissolve(canvas: HTMLCanvasElement, layers: DissolveLayer[], o: DissolveOpts = {}) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const P = prog(gl, VS, FS);
  const PX = prog(gl, `attribute vec2 p;void main(){gl_Position=vec4(p*2.-1.,0.,1.);}`, FS_FX);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const U = (p: WebGLProgram, n: string) => gl.getUniformLocation(p, n);
  const u = { res: U(P, "uRes"), box: U(P, "uBox"), rot: U(P, "uRot"), texel: U(P, "uTexel"), alpha: U(P, "uAlpha"), sketch: U(P, "uSketch"), radius: U(P, "uRadius"), dark: U(P, "uDark"), time: U(P, "uTime"), dpr: U(P, "uDpr"), h: U(P, "uH"), c: U(P, "uC") };
  const ux = { res: U(PX, "uRes"), radius: U(PX, "uRadius"), flash: U(PX, "uFlash"), time: U(PX, "uTime"), dpr: U(PX, "uDpr"), c: U(PX, "uC"), glitter: U(PX, "uGlitter") };
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  type T = { tex: WebGLTexture; w: number; h: number; ok: boolean };
  const tex: T[] = layers.map(() => ({ tex: gl.createTexture()!, w: 1, h: 1, ok: false }));
  let pending = layers.length;
  const upload = (i: number, el: TexImageSource & { width: number; height: number }) => {
    const t = tex[i]; gl.bindTexture(gl.TEXTURE_2D, t.tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, el);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    t.w = el.width; t.h = el.height; t.ok = true;
    if (--pending === 0) { o.onReady?.(); draw(); }
  };
  layers.forEach((l, i) => {
    if (typeof l.src === "string") {
      const im = new Image(); im.decoding = "async"; im.onload = () => upload(i, im); im.onerror = () => { if (--pending === 0) o.onReady?.(); }; im.src = l.src;
    } else if (l.src instanceof HTMLImageElement && !l.src.complete) l.src.addEventListener("load", () => upload(i, l.src as HTMLImageElement), { once: true });
    else upload(i, l.src as HTMLCanvasElement);
  });

  const S: DissolveState = { radius: 0, sketch: 0, flash: 0, dark: 0, cx: 0, cy: 0, glitter: 1 };
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const dpr = Math.min(devicePixelRatio || 1, o.dpr ?? 1.5);
  let W = 0, H = 0, raf = 0, running = false, t0 = performance.now(), dirty = true;
  const size = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); dirty = true;
  };
  size();
  const ro = new ResizeObserver(size); ro.observe(canvas);

  function draw() {
    const t = (performance.now() - t0) / 1000;
    gl!.viewport(0, 0, canvas.width, canvas.height); gl!.clearColor(0, 0, 0, 0); gl!.clear(gl!.COLOR_BUFFER_BIT);
    gl!.useProgram(P); gl!.bindBuffer(gl!.ARRAY_BUFFER, buf);
    const loc = gl!.getAttribLocation(P, "p"); gl!.enableVertexAttribArray(loc); gl!.vertexAttribPointer(loc, 2, gl!.FLOAT, false, 0, 0);
    gl!.uniform2f(u.res, W, H); gl!.uniform1f(u.sketch, S.sketch); gl!.uniform1f(u.radius, S.radius); gl!.uniform1f(u.dark, S.dark);
    gl!.uniform1f(u.time, t); gl!.uniform1f(u.dpr, dpr); gl!.uniform1f(u.h, canvas.height); gl!.uniform2f(u.c, S.cx, S.cy);
    layers.forEach((l, i) => {
      const T = tex[i]; if (!T.ok) return;
      const b = l.get(W, H, t); if (!b || (b.alpha ?? 1) <= 0) return;
      const d = l.depth ?? 0;
      gl!.bindTexture(gl!.TEXTURE_2D, T.tex);
      gl!.uniform4f(u.box, b.x + ptr.x * d, b.y + ptr.y * d * 0.6, b.w, b.h);
      gl!.uniform3f(u.rot, b.rot ?? 0, b.sx ?? 1, b.sy ?? 1);
      gl!.uniform2f(u.texel, 1.4 / Math.max(1, b.w), 1.4 / Math.max(1, b.h));
      gl!.uniform1f(u.alpha, b.alpha ?? 1);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    });
    if (S.radius > 0 || S.flash > 0) {
      gl!.useProgram(PX); const l2 = gl!.getAttribLocation(PX, "p"); gl!.enableVertexAttribArray(l2); gl!.vertexAttribPointer(l2, 2, gl!.FLOAT, false, 0, 0);
      gl!.uniform2f(ux.res, W, H); gl!.uniform1f(ux.radius, S.radius); gl!.uniform1f(ux.flash, S.flash); gl!.uniform1f(ux.time, t);
      gl!.uniform1f(ux.dpr, dpr); gl!.uniform2f(ux.c, S.cx, S.cy); gl!.uniform1f(ux.glitter, S.glitter);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }
    dirty = false;
  }
  const ease = o.ease ?? 0.06;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    ptr.x += (ptr.tx - ptr.x) * ease; ptr.y += (ptr.ty - ptr.y) * ease;
    draw();
  };
  return {
    state: S,
    set(p: Partial<DissolveState>) { Object.assign(S, p); dirty = true; },
    pointer(x: number, y: number) { ptr.tx = x; ptr.ty = y; },
    start() { if (!running) { running = true; loop(); } },
    stop() { running = false; cancelAnimationFrame(raf); },
    render() { if (dirty) draw(); },
    get running() { return running; },
    kill() { running = false; cancelAnimationFrame(raf); ro.disconnect(); tex.forEach((t) => gl.deleteTexture(t.tex)); },
  };
}
