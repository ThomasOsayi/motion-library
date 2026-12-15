/* Pattern: bg-led-wall. No dependencies (raw WebGL1, one full-screen quad).
   A giant LED video wall. Any image is shown as a grid of glowing cells: round dots when the cells are
   small, round lamps with a hot core and a faint red / green / blue split when they are large, the way
   a stadium screen looks from the front row. The cell size is a live number, so "resolution" can be driven by scroll: start as
   a dozen abstract dots of colour and shrink the cells until the picture is sharp. Extras:
     - images swap cell by cell in random order, each cell flashing as it flips
     - a lens (the cursor) that shows the full-resolution picture underneath
     - ticker mode: a wide strip (painted text) repeats sideways and scrolls like a news ticker
   Everything eases toward targets, and the wall only draws while something is changing.

   const wall = makeLedWall(canvas);
   wall.setImage(img);            // HTMLImageElement or canvas; { ticker: true } for a scrolling strip
   wall.set({ cell: 64, dim: 1 }) // css px per cell, brightness; eased. live: false stops the idle shimmer
   wall.lens(x, y, true);         // css px in the canvas
   wall.kill();
   Returns null when WebGL is not available. */

export type LedWall = NonNullable<ReturnType<typeof makeLedWall>>;
type Src = HTMLImageElement | HTMLCanvasElement;

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FRAG = `precision highp float;
uniform sampler2D uA, uB;
uniform vec2 uRes, uLens;
uniform float uAspA, uAspB, uModeA, uModeB, uMix, uCell, uDim, uTime, uLensR, uLensOn, uTick, uFocus;
float hash(vec2 v){ return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
// p: px from the top left. mode 0 = cover, anchored to the top like a screenshot. mode 1 = ticker strip.
vec2 uvOf(vec2 p, float asp, float mode){
  vec2 uv = p / uRes; float sa = uRes.x / uRes.y;
  if (mode > 0.5) { return vec2(fract(p.x / (uRes.y * asp) + uTick), uv.y); }
  if (sa > asp) uv.y = uv.y * (asp / sa);
  else uv.x = (uv.x - 0.5) * (sa / asp) + 0.5;
  return uv;
}
vec3 pic(vec2 p, float w){
  vec3 a = texture2D(uA, uvOf(p, uAspA, uModeA)).rgb;
  vec3 b = texture2D(uB, uvOf(p, uAspB, uModeB)).rgb;
  return mix(a, b, w);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 g = floor(p / uCell), c = (g + 0.5) * uCell, l = fract(p / uCell);
  float r = hash(g);
  float w = smoothstep(r * 0.78, r * 0.78 + 0.22, uMix);       // each cell flips at its own moment
  vec3 col = pic(c, w);
  col *= 1.0 + 0.4 * w * (1.0 - w) * 4.0 * step(0.001, uMix) * step(uMix, 0.999); // flash mid-flip
  col *= 0.93 + 0.07 * sin(uTime * 2.3 + r * 40.0);            // each diode breathes a little
  // each diode: a round lamp with a hot core and a soft halo
  float d = length(l - 0.5);
  float dotm = smoothstep(0.5, 0.3, d);
  float big = smoothstep(18.0, 56.0, uCell);
  float lamp = smoothstep(0.47, 0.34, d) * (0.82 + 0.5 * smoothstep(0.3, 0.0, d));
  // seen close, a diode is three emitters: a faint red / green / blue split, never a test pattern
  float sx = l.x * 3.0, fi = floor(sx);
  vec3 tri = vec3(step(fi, 0.5), step(0.5, fi) * step(fi, 1.5), step(1.5, fi)) * 3.0;
  vec3 near = (pow(col, vec3(0.82)) * 1.25 + 0.012) * lamp * mix(vec3(1.0), tri, 0.16); // lifted: lamps, not ink
  vec3 o = mix(col * dotm * 1.3, near, big) + col * (0.09 + 0.05 * big);  // plus a little spill between diodes
  // very small cells stop being a grid: the picture is simply sharp
  float fine = max(smoothstep(8.0, 3.2, uCell), uFocus);
  vec3 sharp = pic(p, smoothstep(0.0, 1.0, uMix));
  o = mix(o, sharp, fine);
  // the lens
  float ld = distance(p, uLens);
  float lm = smoothstep(uLensR, uLensR * 0.9, ld) * uLensOn * (1.0 - fine);
  o = mix(o, pic(uLens + (p - uLens) * 0.86, smoothstep(0.0, 1.0, uMix)), lm);
  o += smoothstep(2.5, 0.0, abs(ld - uLensR)) * 0.55 * uLensOn * (1.0 - fine);
  vec2 q = p / uRes - 0.5;
  o *= uDim * (1.0 - dot(q, q) * 0.55);
  gl_FragColor = vec4(o, 1.0);
}`;

export function makeLedWall(canvas: HTMLCanvasElement, o: { maxDpr?: number } = {}) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!gl) return null;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(prog, n);
  const u = { A: U("uA"), B: U("uB"), res: U("uRes"), lens: U("uLens"), aspA: U("uAspA"), aspB: U("uAspB"), modeA: U("uModeA"), modeB: U("uModeB"), mix: U("uMix"), cell: U("uCell"), dim: U("uDim"), time: U("uTime"), lensR: U("uLensR"), lensOn: U("uLensOn"), tick: U("uTick"), focus: U("uFocus") };
  const mkTex = () => {
    const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([4, 4, 6, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  // two slots: "from" and "to". After a transition the roles swap.
  const tex = [mkTex(), mkTex()], asp = [1.6, 1.6], mode = [0, 0];
  let from = 0, mix = 1, mixing = false, pending: { src: Src; ticker: boolean; dur: number } | null = null, mixDur = 1.1;
  const upload = (slot: number, src: Src, ticker: boolean) => {
    gl.bindTexture(gl.TEXTURE_2D, tex[slot]);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); } catch { return; }
    const w = (src as HTMLImageElement).naturalWidth || src.width, h = (src as HTMLImageElement).naturalHeight || src.height;
    asp[slot] = w / Math.max(1, h); mode[slot] = ticker ? 1 : 0;
  };

  const cur = { cell: 64, dim: 0, focus: 0, lensOn: 0, lx: -999, ly: -999 };
  const tgt = { cell: 64, dim: 1, focus: 0, lensOn: 0, lx: -999, ly: -999, lensR: 150 };
  let live = true, tickSpeed = 0, tick = 0, dpr = 1, W = 1, H = 1, raf = 0, last = 0, time = 0, visible = true, dead = false, dirty = true, shown = false;
  const fit = () => {
    dpr = Math.min(devicePixelRatio || 1, o.maxDpr ?? 1.5);
    W = Math.max(1, Math.round(canvas.clientWidth * dpr)); H = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; gl.viewport(0, 0, W, H); }
    dirty = true;
  };
  const begin = (src: Src, ticker: boolean, dur: number) => {
    const to = 1 - from; upload(to, src, ticker); mix = 0; mixing = true; mixDur = dur; dirty = true;
  };
  const frame = (now: number) => {
    raf = 0; if (dead) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; time += dt;
    const k = 1 - Math.exp(-dt * 7);
    let moving = dirty; dirty = false;
    const ease = (key: "cell" | "dim" | "focus" | "lensOn" | "lx" | "ly", eps: number, kk = k) => {
      const d = tgt[key] - cur[key]; if (Math.abs(d) > eps) { cur[key] += d * kk; moving = true; } else cur[key] = tgt[key];
    };
    // cell size eases in log space so zooming feels even
    const lc = Math.log(cur.cell), lt = Math.log(tgt.cell);
    if (Math.abs(lt - lc) > 0.004) { cur.cell = Math.exp(lc + (lt - lc) * k); moving = true; } else cur.cell = tgt.cell;
    ease("dim", 0.003); ease("focus", 0.004); ease("lensOn", 0.01); ease("lx", 0.3, 1 - Math.exp(-dt * 14)); ease("ly", 0.3, 1 - Math.exp(-dt * 14));
    if (mixing) {
      mix = Math.min(1, mix + dt / mixDur); moving = true;
      if (mix >= 1) { mixing = false; from = 1 - from; mix = 1; if (pending) { const q = pending; pending = null; begin(q.src, q.ticker, q.dur); } }
    }
    if (tickSpeed) { tick = (tick + tickSpeed * dt) % 1; moving = true; }
    if (live && cur.dim > 0.02 && cur.cell > 9 && cur.focus < 0.98) moving = true; // diodes breathe while the wall is the subject
    if (!moving && shown) return; // nothing changed: leave the last frame up and stop until something kicks
    const a = from, b = mixing ? 1 - from : from;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[a]); gl.uniform1i(u.A, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[b]); gl.uniform1i(u.B, 1);
    gl.uniform1f(u.aspA, asp[a]); gl.uniform1f(u.aspB, asp[b]); gl.uniform1f(u.modeA, mode[a]); gl.uniform1f(u.modeB, mode[b]);
    gl.uniform1f(u.mix, mixing ? mix : 1); gl.uniform2f(u.res, W, H);
    gl.uniform1f(u.cell, Math.max(2, cur.cell * dpr)); gl.uniform1f(u.dim, cur.dim); gl.uniform1f(u.time, time);
    gl.uniform2f(u.lens, cur.lx * dpr, cur.ly * dpr); gl.uniform1f(u.lensR, tgt.lensR * dpr); gl.uniform1f(u.lensOn, cur.lensOn);
    gl.uniform1f(u.tick, tick); gl.uniform1f(u.focus, cur.focus);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!shown) { shown = true; canvas.classList.add("is-on"); }
    if (visible) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf && visible && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => { fit(); kick(); }); ro.observe(canvas);
  const onVis = () => { visible = !document.hidden; kick(); };
  document.addEventListener("visibilitychange", onVis);
  fit(); kick();

  return {
    /** show a new picture; cells flip to it in random order. A change asked for mid-flip waits its turn. */
    setImage(src: Src, opts: { ticker?: boolean; instant?: boolean; duration?: number } = {}) {
      const dur = opts.duration ?? 1.1;
      if (opts.instant) { upload(from, src, !!opts.ticker); mixing = false; mix = 1; pending = null; dirty = true; }
      else if (mixing) pending = { src, ticker: !!opts.ticker, dur };
      else begin(src, !!opts.ticker, dur);
      kick();
    },
    /** cell: css px per diode. dim: 0..1 brightness. focus: 1 forces the sharp picture. All eased. */
    set(v: { cell?: number; dim?: number; focus?: number; ticker?: number; live?: boolean }) {
      if (v.live !== undefined) live = v.live;
      if (v.cell !== undefined) tgt.cell = Math.max(2, v.cell);
      if (v.dim !== undefined) tgt.dim = v.dim;
      if (v.focus !== undefined) tgt.focus = v.focus;
      if (v.ticker !== undefined) tickSpeed = v.ticker;
      kick();
    },
    lens(x: number, y: number, on: boolean, radius = 150) {
      if (on && cur.lensOn < 0.02) { cur.lx = x; cur.ly = y; }
      tgt.lx = x; tgt.ly = y; tgt.lensOn = on ? 1 : 0; tgt.lensR = radius; kick();
    },
    get cell() { return cur.cell; },
    kill() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); document.removeEventListener("visibilitychange", onVis);
      tex.forEach((t) => gl.deleteTexture(t)); gl.deleteProgram(prog); gl.deleteBuffer(buf);
    },
  };
}
