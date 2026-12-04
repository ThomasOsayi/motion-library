/* Pattern: block-dither (see PATTERNS.md). No dependencies (WebGL2).
   A pixel-grid backdrop: the screen is cut into square cells (8px by default), each split into 4x4
   sub-blocks that light up in a fixed order, so any value from 0 to 1 becomes a little bitmap. The first
   blocks of that order can spell a brand mark, so faint values draw tiny logos.
   - Layers: each layer is tied to a DOM element (a section). Its content (a canvas, image or video)
     is drawn screen-fixed and cover-fitted, in full colour ("color") or as a halftone of blocks in one
     ink ("dither"). The layer only shows while its element is on screen, and its top and bottom edges
     dissolve in blocks as the element scrolls in and out.
   - Cursor: pointer motion is splatted into a coarse velocity field (CPU, ~1/36 of the screen) that
     decays over time; its strength is drawn as blocks of the mark in the cursor colour and it nudges
     the content under it.
   - Intro: setIntro({ scale, grid }) zooms a layer from 2x and dissolves it from the block halftone
     into full colour.

   const bd = makeBlockDither(canvas, { bg: [26,28,28], ink: [70,70,70], cursor: [249,244,235] });
   const hero = bd.addLayer({ el: heroSection, source: filmCanvas, mode: "color", live: true });
   bd.addLayer({ el: servicesSection, source: img, mode: "dither", gain: 1.1 });
   hero.setIntro({ scale: 2, grid: 0 });  // later tween to { scale: 1, grid: 1 }
   bd.start(); ... bd.kill(); */

export type RGB = [number, number, number];
type Cell = [number, number];

/** 4x4 block order. `mark` cells light last (so full value draws the mark over a filled cell) and are
 *  also used alone in "mark mode" (cursor trails, intro logos). */
export function blockOrder(mark: Cell[], rest: Cell[]) {
  const rank = new Array(16).fill(-1), mrank = new Array(16).fill(-1);
  [...rest, ...mark].forEach(([x, y], i) => (rank[y * 4 + x] = i));
  mark.forEach(([x, y], i) => (mrank[y * 4 + x] = i));
  return { rank, mrank, markN: mark.length };
}

/** A small default mark: a lowercase "b" in a 4x4 grid. */
export const MARK_B: Cell[] = [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3], [2, 3], [3, 2], [2, 1], [1, 1]];
export const REST_B: Cell[] = [[3, 3], [1, 2], [3, 0], [2, 2], [1, 0], [3, 1], [2, 0]];

/** GLSL shared by the backdrop and intro shaders. p is in cell units, y down. */
export const BLOCK_GLSL = /* glsl */ `
uniform float u_rank[16];
uniform float u_mrank[16];
uniform float u_markN;
float blocks(vec2 p, float op, float full) {
  vec2 s = floor(fract(p) * 4.0);
  int i = int(s.y) * 4 + int(s.x);
  float r = full > 0.5 ? u_rank[i] : u_mrank[i];
  float n = full > 0.5 ? 16.0 : u_markN;
  return r < 0.0 ? 0.0 : step((r + 1.0) / n, op + 0.0001);
}
float hash(vec2 n) { return fract(sin(dot(n, vec2(12.9898, 4.1414))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), u = fract(p); u = u * u * (3.0 - 2.0 * u);
  float r = mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  return r * r;
}
// noisy 0..1 dissolve: 0 = nothing, 1 = everything, ragged in between
float dissolve(float p, float n) { return 1.0 - smoothstep(0.0, 1.0, 1.0 - p + n * (1.0 - p)); }
`;

const VERT = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0.0, 1.0); }`;

const FRAG = `#version 300 es
precision highp float;
uniform vec2 u_res;        // css px
uniform float u_dpr;
uniform float u_cell;
uniform float u_pass;      // 0 bg, 1 layer, 2 cursor
uniform vec3 u_bg, u_ink, u_cur;
uniform sampler2D u_tex, u_field;
uniform vec2 u_texSize;
uniform float u_mode;      // 0 color, 1 dither
uniform float u_gain;
uniform float u_top, u_bottom, u_edges;
uniform float u_scale, u_grid, u_reveal, u_time;
${BLOCK_GLSL}
out vec4 o;
void main() {
  vec2 px = vec2(gl_FragCoord.x, u_res.y * u_dpr - gl_FragCoord.y) / u_dpr; // css px, y down
  vec2 uv = px / u_res;
  vec2 cellP = px / u_cell;
  vec2 cellC = (floor(cellP) + 0.5) * u_cell / u_res;          // cell centre in uv
  vec2 fv = texture(u_field, vec2(cellC.x, 1.0 - cellC.y)).rg;   // field stored y up
  float fl = length(fv);
  if (u_pass < 0.5) { o = vec4(u_bg / 255.0, 1.0); return; }
  if (u_pass > 1.5) {
    float c = blocks(cellP, min(1.0, fl), 0.0);
    o = vec4(u_cur / 255.0, c);
    return;
  }
  // ---- layer: edges dissolve with scroll (uv.y up from the bottom of the screen) ----
  float gap = 0.2;
  vec2 sub = (floor(px / (u_cell / 4.0)) + 0.5) * (u_cell / 4.0) / u_res;
  float Y = 1.0 - sub.y;
  float n = 0.5 * vnoise(sub * vec2(u_res.x / u_res.y, 1.0) * 8.0);
  Y = Y * (1.0 - 0.3) + 0.15 + 0.15 * n;
  float vis = smoothstep(Y * (1.0 - gap) - gap, Y * (1.0 - gap), u_top - gap)
            - smoothstep(Y * (1.0 - gap) - gap, Y * (1.0 - gap), u_bottom - gap);
  vis = mix(1.0, vis, u_edges);
  float mask = blocks(cellP, clamp(vis, 0.0, 1.0), 1.0);
  if (mask < 0.5) discard;
  // ---- content: cover fit, intro zoom, cursor nudge ----
  float ca = u_res.x / u_res.y, ia = u_texSize.x / u_texSize.y;
  vec2 st = uv - 0.5;
  st /= u_scale;
  if (ca > ia) st.y *= ia / ca; else st.x *= ca / ia;
  st += 0.5;
  vec2 grid = u_mode > 0.5 ? (floor(st * u_res * u_scale / (u_cell / 4.0)) + 0.5) / (u_res * u_scale / (u_cell / 4.0)) : st;
  vec2 tuv = mix(grid, st, u_grid) - vec2(fv.x, -fv.y) * 0.02;
  vec3 tex = texture(u_tex, tuv).rgb * u_reveal + (1.0 - u_reveal) * 0.4;
  float lum = dot(tex, vec3(0.333)) * u_gain;
  float cut = blocks(cellP, min(1.0, fl), 0.0);
  vec3 col;
  if (u_mode > 0.5) {
    float f = blocks(cellP, lum, 1.0);
    col = mix(u_bg / 255.0, u_ink / 255.0, f);
  } else {
    // halftone -> colour, through a ragged noise dissolve
    float nn = 0.1 * vnoise(cellC * vec2(ca, 1.0) * 8.0 + u_time * 0.00005);
    float g = blocks(cellP, dissolve(u_grid, nn), 1.0);
    float f = blocks(cellP, lum, 1.0);
    col = mix(mix(u_bg / 255.0, u_ink / 255.0 * 1.6, f), tex, g);
  }
  col = mix(col, u_bg / 255.0, cut);
  o = vec4(col, 1.0);
}`;

export type LayerOpts = {
  el: HTMLElement;
  source: HTMLCanvasElement | HTMLImageElement | HTMLVideoElement;
  mode?: "color" | "dither";
  live?: boolean;       // re-upload every frame (canvas / video)
  gain?: number;        // dither brightness
  edges?: boolean;      // dissolve with scroll (default true)
};
export type Layer = { setIntro: (v: { scale?: number; grid?: number; reveal?: number }) => void; remove: () => void };

export type BlockDitherOpts = {
  bg?: RGB; ink?: RGB; cursor?: RGB;
  cell?: number;
  order?: ReturnType<typeof blockOrder>;
  dprMax?: number;
  cursorOn?: boolean;
  fieldScale?: number;  // css px per field cell
};

export function makeBlockDither(canvas: HTMLCanvasElement, o: BlockDitherOpts = {}) {
  const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: false, alpha: false });
  const noop = { addLayer: (_: LayerOpts): Layer => ({ setIntro: () => {}, remove: () => {} }), start: () => {}, stop: () => {}, kill: () => {}, ok: false, splat: (_x: number, _y: number, _dx: number, _dy: number) => {} };
  if (!gl) return noop;
  const order = o.order ?? blockOrder(MARK_B, REST_B);
  const bg = o.bg ?? [26, 28, 28], ink = o.ink ?? [70, 70, 70], cur = o.cursor ?? [249, 244, 235];
  const cell = o.cell ?? 8, FS = o.fieldScale ?? 36;

  const sh = (t: number, s: string) => { const x = gl.createShader(t)!; gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(x)); return x; };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(prog, 0, "a"); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); return noop; }
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U: Record<string, WebGLUniformLocation | null> = {};
  const u = (n: string) => (U[n] ??= gl.getUniformLocation(prog, n));
  gl.uniform1fv(u("u_rank"), order.rank); gl.uniform1fv(u("u_mrank"), order.mrank); gl.uniform1f(u("u_markN"), order.markN);
  gl.uniform3fv(u("u_bg"), bg); gl.uniform3fv(u("u_ink"), ink); gl.uniform3fv(u("u_cur"), cur);
  gl.uniform1f(u("u_cell"), cell);
  gl.uniform1i(u("u_tex"), 0); gl.uniform1i(u("u_field"), 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  // ---- velocity field (CPU) ----
  let fw = 2, fh = 2, field = new Float32Array(fw * fh * 2), fieldDirty = true, lastSplat = -1e9;
  const ftex = gl.createTexture()!;
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, ftex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  let W = 0, H = 0, dpr = 1;
  const resize = () => {
    W = innerWidth; H = innerHeight; dpr = Math.min(devicePixelRatio || 1, o.dprMax ?? 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    fw = Math.max(2, Math.ceil(W / FS)); fh = Math.max(2, Math.ceil(H / FS));
    field = new Float32Array(fw * fh * 2); fieldDirty = true; dirty = true;
  };
  /** x, y in css px (y down); dx, dy pixel motion */
  const splat = (x: number, y: number, dx: number, dy: number) => {
    const cx = x / W, cy = 1 - y / H, r = 0.04, a = W / H, k = 0.04;
    const vx = dx, vy = -dy;
    const x0 = Math.max(0, Math.floor((cx - r * 3 / a) * fw)), x1 = Math.min(fw - 1, Math.ceil((cx + r * 3 / a) * fw));
    const y0 = Math.max(0, Math.floor((cy - r * 3) * fh)), y1 = Math.min(fh - 1, Math.ceil((cy + r * 3) * fh));
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const ux = (i + 0.5) / fw, uy = (j + 0.5) / fh, ddx = (cx - ux) * a, ddy = cy - uy;
      const inf = Math.exp(-(ddx * ddx + ddy * ddy) / (r * r));
      const q = (j * fw + i) * 2;
      field[q] += inf * vx * k; field[q + 1] += inf * vy * k;
    }
    fieldDirty = true; lastSplat = performance.now();
  };

  // ---- layers ----
  type L = { o: LayerOpts; tex: WebGLTexture; w: number; h: number; uploaded: boolean; scale: number; grid: number; reveal: number };
  const layers: L[] = [];
  const upload = (l: L) => {
    const s = l.o.source as HTMLVideoElement & HTMLImageElement & HTMLCanvasElement;
    const w = s.videoWidth || s.naturalWidth || s.width, h = s.videoHeight || s.naturalHeight || s.height;
    if (!w || !h) return;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, l.tex);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, s); l.w = w; l.h = h; l.uploaded = true; } catch { /* not ready */ }
  };
  const addLayer = (lo: LayerOpts): Layer => {
    const tex = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([100, 100, 100]));
    const l: L = { o: lo, tex, w: 1, h: 1, uploaded: false, scale: 1, grid: 1, reveal: 1 };
    layers.push(l);
    const s = lo.source as HTMLImageElement;
    if (s instanceof HTMLImageElement && !s.complete) s.addEventListener("load", () => { upload(l); dirty = true; }, { once: true });
    else upload(l);
    return {
      setIntro: (v) => { if (v.scale != null) l.scale = v.scale; if (v.grid != null) l.grid = v.grid; if (v.reveal != null) l.reveal = v.reveal; dirty = true; },
      remove: () => { const i = layers.indexOf(l); if (i >= 0) layers.splice(i, 1); gl.deleteTexture(tex); },
    };
  };

  let raf = 0, last = performance.now(), dirty = true, running = false;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(100, now - last); last = now;
    // decay the field while it is alive
    if (now - lastSplat < 1500) {
      const f = 1 - Math.min(0.5, dt / 250);
      for (let i = 0; i < field.length; i++) field[i] *= f;
      fieldDirty = true;
    }
    const vis = layers.map((l) => {
      const r = l.o.el.getBoundingClientRect();
      const on = r.bottom > -0.1 * H && r.top < H;
      return { l, on, top: Math.min(1, Math.max(0, 1 - r.top / H)), bottom: Math.min(1, Math.max(0, (H - r.bottom) / (1.1 * H))) };
    });
    const anyLive = vis.some((v) => v.on && v.l.o.live);
    if (!dirty && !fieldDirty && !anyLive && !scrolled) return;
    scrolled = false; dirty = false;
    if (fieldDirty) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, ftex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, fw, fh, 0, gl.RG, gl.FLOAT, field); fieldDirty = false; }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u("u_res"), W, H); gl.uniform1f(u("u_dpr"), dpr); gl.uniform1f(u("u_time"), now);
    gl.uniform1f(u("u_pass"), 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    for (const v of vis) {
      if (!v.on) continue;
      const l = v.l;
      if (l.o.live || !l.uploaded) upload(l);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, l.tex);
      gl.uniform1f(u("u_pass"), 1);
      gl.uniform1f(u("u_mode"), l.o.mode === "dither" ? 1 : 0);
      gl.uniform1f(u("u_gain"), l.o.gain ?? 1);
      gl.uniform2f(u("u_texSize"), l.w, l.h);
      gl.uniform1f(u("u_top"), v.top); gl.uniform1f(u("u_bottom"), v.bottom); gl.uniform1f(u("u_edges"), l.o.edges === false ? 0 : 1);
      gl.uniform1f(u("u_scale"), l.scale); gl.uniform1f(u("u_grid"), l.grid); gl.uniform1f(u("u_reveal"), l.uploaded ? l.reveal : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (o.cursorOn !== false) { gl.uniform1f(u("u_pass"), 2); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  };
  let scrolled = true;
  const onScroll = () => { scrolled = true; };
  let lx = -1, ly = -1;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || o.cursorOn === false) return;
    if (lx >= 0) splat(e.clientX, e.clientY, e.clientX - lx, e.clientY - ly);
    lx = e.clientX; ly = e.clientY;
  };
  resize();
  addEventListener("resize", resize);
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("pointermove", onMove);
  return {
    ok: true,
    addLayer,
    splat,
    start: () => { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop: () => { running = false; cancelAnimationFrame(raf); },
    kill: () => {
      cancelAnimationFrame(raf); running = false;
      removeEventListener("resize", resize); removeEventListener("scroll", onScroll); removeEventListener("pointermove", onMove);
      layers.forEach((l) => gl.deleteTexture(l.tex)); gl.deleteTexture(ftex); gl.deleteProgram(prog);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
