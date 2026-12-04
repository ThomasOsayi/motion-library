/* Pattern: glass-shards (see PATTERNS.md). Needs three.
   Two cheap glass effects, no transmission pass:
   1. shatterPlane: a frame (any texture, e.g. a captured render target) cut into Voronoi shards
      denser around an impact point. `crack` (0..1) lights the cracks with a white, rainbow fringed
      rim and nudges the pieces apart; `fly` (0..1) blows them toward the camera, spinning about
      their own centres. All motion is in the vertex shader; one draw call.
   2. glassShard: an irregular flat shard (random convex polygon) with a "fake transmission"
      material: refracts a background texture by screen uv, fresnel sheen, thin-film rainbow on the
      edges and an optional printed overlay (text canvas).

   const s = shatterPlane({ cells: 32 }); scene.add(s.group); s.setTexture(rt.texture);
   s.setOrigin(0, 0); s.update({ crack, fly, time });
   const g = glassShard({ seed: 3, print: tex, bg: rt.texture }); scene.add(g.mesh); */

import * as THREE from "three";

function rnd(seed: number) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
type V2 = [number, number];

function clip(poly: V2[], px: number, py: number, nx: number, ny: number): V2[] {
  // keep points with (p - P) . n <= 0
  const out: V2[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = (a[0] - px) * nx + (a[1] - py) * ny, db = (b[0] - px) * nx + (b[1] - py) * ny;
    if (da <= 0) out.push(a);
    if (da * db < 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
  }
  return out;
}

export function voronoiCells(n: number, seed = 1, bias: V2 = [0, 0], rect: [number, number, number, number] = [-1, -1, 1, 1]) {
  const R = rnd(seed);
  const pts: V2[] = [];
  for (let i = 0; i < n; i++) {
    // half the seeds cluster around the impact point
    if (i < n * 0.5) { const a = R() * Math.PI * 2, r = Math.pow(R(), 1.6) * 0.8; pts.push([bias[0] + Math.cos(a) * r, bias[1] + Math.sin(a) * r]); }
    else pts.push([rect[0] + R() * (rect[2] - rect[0]), rect[1] + R() * (rect[3] - rect[1])]);
  }
  return pts.map((p, i) => {
    let poly: V2[] = [[rect[0], rect[1]], [rect[2], rect[1]], [rect[2], rect[3]], [rect[0], rect[3]]];
    for (let j = 0; j < pts.length && poly.length; j++) {
      if (j === i) continue;
      const q = pts[j];
      poly = clip(poly, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, q[0] - p[0], q[1] - p[1]);
    }
    return poly;
  }).filter((c) => c.length >= 3);
}

const SHATTER_VS = `attribute vec2 aUv;attribute float aEdge;attribute vec3 aC;attribute vec3 aR;
uniform float uCrack,uFly;uniform vec2 uO;varying vec2 vUv;varying float vEdge;varying float vR;
mat3 rot(vec3 ax,float a){ax=normalize(ax);float s=sin(a),c=cos(a),oc=1.-c;return mat3(oc*ax.x*ax.x+c,oc*ax.x*ax.y-ax.z*s,oc*ax.z*ax.x+ax.y*s,oc*ax.x*ax.y+ax.z*s,oc*ax.y*ax.y+c,oc*ax.y*ax.z-ax.x*s,oc*ax.z*ax.x-ax.y*s,oc*ax.y*ax.z+ax.x*s,oc*ax.z*ax.z+c);}
void main(){vUv=aUv;vEdge=aEdge;vR=aR.x;
  vec3 p=position-aC;
  vec2 away=aC.xy-uO;float dist=length(away);vec2 dir=away/(dist+1e-4);
  float delay=clamp(dist*.35+aR.y*.15,0.,.6);
  float f=clamp((uFly-delay)/(1.-delay),0.,1.);f=f*f;
  p=rot(aR*2.-1.+vec3(.001),f*(3.+aR.z*6.))*p;
  vec3 c=aC+vec3(dir*uCrack*.012*(1.+aR.z),uCrack*.02*aR.x);
  c+=vec3(dir*(.6+aR.x*1.6),2.2+aR.y*3.5)*f;
  c.y-=f*f*1.2*aR.z;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(c+p,1.);}`;
const SHATTER_FS = `precision highp float;uniform sampler2D uTex;uniform float uCrack,uFly;varying vec2 vUv;varying float vEdge;varying float vR;
vec3 film(float x){return .5+.5*cos(6.2831*(x+vec3(0.,.33,.67)));}
void main(){vec3 c=texture2D(uTex,vUv).rgb;
  float e=1.-smoothstep(0.,.08+uFly*.12,vEdge);
  vec3 rim=mix(vec3(1.),film(vEdge*6.+vR),.55);
  c=mix(c,rim,e*clamp(uCrack*1.2,0.,1.)*.9);
  c+=uFly*.12*(1.-vEdge);
  gl_FragColor=vec4(c,1.);}`;

export function shatterPlane(o: { cells?: number; seed?: number } = {}) {
  const cells = voronoiCells(o.cells ?? 32, o.seed ?? 1, [0, 0]);
  const pos: number[] = [], uv: number[] = [], edge: number[] = [], cen: number[] = [], rr: number[] = [];
  const R = rnd((o.seed ?? 1) + 77);
  for (const poly of cells) {
    let cx = 0, cy = 0; poly.forEach((p) => { cx += p[0]; cy += p[1]; }); cx /= poly.length; cy /= poly.length;
    const r = [R(), R(), R()];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      for (const [x, y, e] of [[cx, cy, 1], [a[0], a[1], 0], [b[0], b[1], 0]] as [number, number, number][]) {
        pos.push(x, y, 0); uv.push(x * 0.5 + 0.5, y * 0.5 + 0.5); edge.push(e); cen.push(cx, cy, 0); rr.push(...r);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("aUv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("aEdge", new THREE.Float32BufferAttribute(edge, 1));
  g.setAttribute("aC", new THREE.Float32BufferAttribute(cen, 3));
  g.setAttribute("aR", new THREE.Float32BufferAttribute(rr, 3));
  const m = new THREE.ShaderMaterial({ vertexShader: SHATTER_VS, fragmentShader: SHATTER_FS, side: THREE.DoubleSide,
    uniforms: { uTex: { value: null }, uCrack: { value: 0 }, uFly: { value: 0 }, uO: { value: new THREE.Vector2() } } });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false;
  const group = new THREE.Group(); group.add(mesh);
  return {
    group, mesh,
    setTexture(t: THREE.Texture) { m.uniforms.uTex.value = t; },
    setOrigin(x: number, y: number) { m.uniforms.uO.value.set(x, y); },
    update(s: { crack: number; fly: number; time?: number }) { m.uniforms.uCrack.value = s.crack; m.uniforms.uFly.value = s.fly; mesh.visible = s.fly < 0.999; },
    dispose() { g.dispose(); m.dispose(); },
  };
}

/* ---------------- floating glass shard ---------------- */
const SHARD_VS = `attribute float aEdge;varying vec2 vUv;varying float vEdge;varying vec3 vN;varying vec3 vV;varying vec4 vClip;
void main(){vUv=uv;vEdge=aEdge;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*vec3(0.,0.,1.));vV=normalize(-mv.xyz);vClip=projectionMatrix*mv;gl_Position=vClip;}`;
const SHARD_FS = `precision highp float;uniform sampler2D uBg,uPrint;uniform float uHasBg,uHasPrint,uOpacity,uTime,uSeed,uTint;
varying vec2 vUv;varying float vEdge;varying vec3 vN;varying vec3 vV;varying vec4 vClip;
vec3 film(float x){return .5+.5*cos(6.2831*(x+vec3(0.,.33,.67)));}
void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float ndv=abs(dot(n,vV));
  float fr=pow(1.-ndv,3.);
  vec2 su=vClip.xy/vClip.w*.5+.5;
  vec3 bg=vec3(1.);
  if(uHasBg>.5){vec2 off=n.xy*.06+(vUv-.5)*.09;bg=vec3(texture2D(uBg,su+off*1.03).r,texture2D(uBg,su+off).g,texture2D(uBg,su+off*.97).b);}
  float e=1.-smoothstep(0.,.07,vEdge);
  vec3 iri=film(vEdge*5.+ndv*1.5+uSeed);
  vec3 c=bg*mix(vec3(1.),vec3(.86,.89,.9),uTint)+fr*.5;
  float sheen=smoothstep(.2,.9,vUv.y*.7+vUv.x*.3);c=mix(c,vec3(1.),sheen*.45);c*=1.-(1.-sheen)*.06*uTint;
  c=mix(c,mix(vec3(1.),iri,.7),e*.95);
  float a=uOpacity*(.34+sheen*.25+fr*.5+e*.82);
  if(uHasPrint>.5){vec4 pr=texture2D(uPrint,vUv);c=mix(c,vec3(1.),pr.a*.95);a=max(a,pr.a*uOpacity*.95);}
  // sparkle streak sweeping across
  float sw=smoothstep(.06,0.,abs(vUv.x+vUv.y*.6-fract(uTime*.12+uSeed)*2.2+.3));c+=sw*.35;a=max(a,sw*.3*uOpacity);
  gl_FragColor=vec4(c,a);}`;

export function glassShard(o: { seed?: number; w?: number; h?: number; print?: THREE.Texture | null; bg?: THREE.Texture | null; sides?: number } = {}) {
  const R = rnd(o.seed ?? 1);
  const w = o.w ?? 2, h = o.h ?? 1.3, sides = o.sides ?? 5 + Math.floor(R() * 3);
  // jittered convex polygon
  const pts: V2[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + (R() - 0.5) * 0.7;
    const r = 0.75 + R() * 0.3;
    pts.push([Math.cos(a) * r * w * 0.5, Math.sin(a) * r * h * 0.5]);
  }
  pts.sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
  const pos: number[] = [], uv: number[] = [], edge: number[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    for (const [x, y, e] of [[0, 0, 1], [a[0], a[1], 0], [b[0], b[1], 0]] as [number, number, number][]) {
      pos.push(x, y, 0); uv.push(x / w + 0.5, y / h + 0.5); edge.push(e);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("aEdge", new THREE.Float32BufferAttribute(edge, 1));
  const m = new THREE.ShaderMaterial({
    vertexShader: SHARD_VS, fragmentShader: SHARD_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: {
      uBg: { value: o.bg ?? null }, uPrint: { value: o.print ?? null }, uHasBg: { value: o.bg ? 1 : 0 }, uHasPrint: { value: o.print ? 1 : 0 },
      uOpacity: { value: 1 }, uTime: { value: 0 }, uSeed: { value: R() }, uTint: { value: 1 },
    },
  });
  const mesh = new THREE.Mesh(g, m);
  return { mesh, material: m, dispose() { g.dispose(); m.dispose(); } };
}
