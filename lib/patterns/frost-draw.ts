/* Pattern: frost-draw (see PATTERNS.md). Needs three.
   A pane of frosted ice over any three.js render: the ice freezes in from the top edge while
   something loads (`freeze` 0..1), the pointer wipes a glowing trail through it like a finger on a
   frozen window (the cleared path shows the scene sharp, its rim burns white, the head is a white
   disc), and three exits: `spread` grows the trail sideways through the ice veins, `whiteout`
   floods to white and `melt` opens a hole from the centre with a white rim.
   The ice texture is generated on the GPU once (cells, cracks, scratches, grain), no assets.
   The trail lives in a quarter-res ping-pong buffer that slowly refreezes (`fade`).

   const frost = makeFrostDraw(renderer, { tint: [0.77, 1, 0.8] });
   frost.pointer(u, v, down);           // uv 0..1, y up
   frost.render(sceneRT.texture, null);  // composite to screen (or a target) each frame
   frost.set({ freeze: 1, whiteout: 0, melt: 0, trailWhite: 0 });
   frost.spread(3.5);                    // after the gesture is accepted
   frost.dispose(); */

import * as THREE from "three";

export type FrostState = { freeze: number; whiteout: number; melt: number; trailWhite: number; opacity: number; displace: number };
export type FrostOpts = {
  tint?: [number, number, number];   // colour of the freezing front
  radius?: number;                   // brush radius in screen-height units (default .07)
  fade?: number;                     // per-frame trail keep (default .985; 1 = never refreezes)
  headFade?: number;                 // per-frame white head keep (default .9)
  trailScale?: number;               // trail buffer size vs canvas (default .25)
  seed?: number;
};

const VS = `varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;

const NOISE = `
float h21(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}
vec2 h22(vec2 p){float n=h21(p);return vec2(n,h21(p+n*17.13));}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<5;i++){r+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return r;}
vec2 vor(vec2 p){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y);vec2 o=h22(i+g);vec2 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return vec2(sqrt(d1),sqrt(d2));}
`;

// one-off ice texture: r = density, g = crack lines, b = soft cells
const ICE_FS = `precision highp float;varying vec2 vUv;uniform float uSeed;${NOISE}
void main(){
  vec2 p=vUv+uSeed;
  vec2 w=vec2(fbm(p*2.5),fbm(p*2.5+5.2))-.5;
  vec2 c=vor(p*5.+w*2.2);
  float vein=1.-smoothstep(.0,.22,c.y-c.x);          // soft caustic ridges
  vec2 c2=vor(p*13.+w*4.);
  float fine=1.-smoothstep(0.,.05,c2.y-c2.x);
  float sc=0.;
  for(int i=0;i<7;i++){float fi=float(i);vec2 d=normalize(vec2(cos(fi*2.1+uSeed),sin(fi*2.1+uSeed)));
    float l=abs(dot(vUv-vec2(h21(vec2(fi,uSeed)),h21(vec2(uSeed,fi))),vec2(-d.y,d.x)));
    sc+=(1.-smoothstep(0.,.0012,l))*smoothstep(.35,.75,vn(vec2(dot(vUv,d)*5.+fi,fi)))*.7;}
  float cloud=fbm(p*1.6+w*1.5);
  float pch=smoothstep(.45,.75,fbm(p*3.3-w));
  float grain=h21(vUv*1024.);
  float dens=clamp(.22+cloud*.6+pch*.25+vein*.2*(.4+cloud)+fine*.06+sc*.35+(grain-.5)*.1,0.,1.);
  gl_FragColor=vec4(dens,clamp(vein*.5*(.3+cloud)+fine*.25+sc,0.,1.),1.-vein,1.);
}`;

const TRAIL_FS = `precision highp float;varying vec2 vUv;
uniform sampler2D uPrev,uIce;uniform vec2 uP,uLast;uniform float uR,uAspect,uDown,uFade,uHeadFade,uSpread,uStep;
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*h);}
void main(){
  vec2 prev=texture2D(uPrev,vUv).rg;
  float ice=texture2D(uIce,vUv).r;
  if(uSpread>.5){
    float s=uStep*(.4+ice*1.4);
    float m=prev.r;
    for(int i=1;i<=3;i++){float fi=float(i);float k=pow(.93,fi);
      m=max(m,texture2D(uPrev,vUv+vec2(s*fi,0.)).r*k);m=max(m,texture2D(uPrev,vUv-vec2(s*fi,0.)).r*k);
      m=max(m,texture2D(uPrev,vUv+vec2(0.,s*fi*uAspect)).r*k);m=max(m,texture2D(uPrev,vUv-vec2(0.,s*fi*uAspect)).r*k);
      vec2 dg=vec2(s,s*uAspect)*fi*.7;m=max(m,texture2D(uPrev,vUv+dg).r*k);m=max(m,texture2D(uPrev,vUv-dg).r*k);
      m=max(m,texture2D(uPrev,vUv+vec2(dg.x,-dg.y)).r*k);m=max(m,texture2D(uPrev,vUv-vec2(dg.x,-dg.y)).r*k);}
    gl_FragColor=vec4(min(m*1.01,2.),prev.g*uHeadFade,0.,1.);return;
  }
  vec2 a=vec2(vUv.x*uAspect,vUv.y),pa=vec2(uP.x*uAspect,uP.y),la=vec2(uLast.x*uAspect,uLast.y);
  float d=seg(a,la,pa);
  float disc=1.-smoothstep(uR*.55,uR,d);
  float rough=clamp(.35+(ice-.45)*3.,0.,1.6);          // veins bite into the edge of the stroke
  float c=disc*mix(1.,rough,smoothstep(uR*.3,uR,d))*uDown*1.4;
  float trail=max(prev.r*uFade,c);
  float head=max(prev.g*uHeadFade,(1.-smoothstep(uR*.3,uR*.75,length(a-pa)))*uDown);
  gl_FragColor=vec4(trail,head,0.,1.);
}`;

const COMP_FS = `precision highp float;varying vec2 vUv;
uniform sampler2D tDiffuse,uTrail,uIce;uniform vec2 uIceScale;uniform vec3 uTint;
uniform float uFreeze,uWhiteout,uMelt,uTrailWhite,uOpacity,uDisplace,uAspect,uTime;
float h21(vec2 p){p=fract(p*vec2(233.34,851.73));p+=dot(p,p+23.45);return fract(p.x*p.y);}
void main(){
  vec2 iu=(vUv-.5)*uIceScale+.5;
  vec4 ice=texture2D(uIce,iu);
  vec2 tr=texture2D(uTrail,vUv).rg;
  float cleared=tr.r,head=tr.g;
  float n=h21(vUv*vec2(1731.,977.)+fract(uTime));
  // freezing front comes down from the top, led by the veins
  float fv=(1.-vUv.y)*.62+(1.-ice.r)*.38;
  float pr=uFreeze*1.45;
  float frozen=1.-smoothstep(pr-.32,pr,fv);
  // melt hole from the centre
  vec2 md=vUv-.5;md.x*=uAspect;float mr=length(md);
  float me=uMelt-.2+(ice.r-.5)*.22;
  float keep=smoothstep(me-.05,me+.05,mr);
  float clear=clamp(1.-cleared,0.,1.);
  // refraction through the ice
  float e=.0025;
  float dx=texture2D(uIce,iu+vec2(e,0.)).r-texture2D(uIce,iu-vec2(e,0.)).r;
  float dy=texture2D(uIce,iu+vec2(0.,e)).r-texture2D(uIce,iu-vec2(0.,e)).r;
  vec2 disp=vec2(dx,dy)*uDisplace*clear*frozen*keep;
  vec4 sc=texture2D(tDiffuse,vUv+disp);
  vec3 iceCol=mix(sc.rgb,vec3(.9,.98,.95)*(.7+ice.r*.4),.38)+ice.g*.08;
  float a=uOpacity*clear*(.45+ice.r*.55);
  float edgeZ=smoothstep(.45,.7,cleared)*(1.-smoothstep(.7,.95,cleared));
  a=mix(a,a*clamp(.5+(ice.r-.5)*2.6,0.,1.),edgeZ);
  a*=.86+.14*n;
  float fe=smoothstep(0.,.5,frozen)*(1.-smoothstep(.5,1.,frozen));
  fe=clamp(fe+(n-.5)*.06,0.,1.);
  iceCol=mix(iceCol,uTint,fe);
  a*=frozen;a=max(a,fe*.9);
  float cc=min(cleared,2.);
  float glow=smoothstep(.05,.45,cc)*(1.-smoothstep(.45,1.15,cc));
  float hd=smoothstep(.15,.5,head);
  float g=max(glow,hd);
  iceCol=mix(iceCol,vec3(1.),g);a=max(a,g*uOpacity);
  iceCol=mix(iceCol,vec3(1.),uWhiteout);a=mix(a,1.,uWhiteout);
  float tw=min(cleared,1.)*uTrailWhite;iceCol=mix(iceCol,vec3(1.),tw);a=max(a,tw*uOpacity);
  a*=keep;
  float rim=4.*keep*(1.-keep);iceCol=mix(iceCol,vec3(1.),rim);a=max(a,rim*uOpacity);
  gl_FragColor=vec4(sc.rgb*(1.-a)+iceCol*a,1.);
}`;

export function makeFrostDraw(renderer: THREE.WebGLRenderer, o: FrostOpts = {}) {
  const tint = o.tint ?? [0.77, 1, 0.8];
  const tScale = o.trailScale ?? 0.25;
  const quadGeo = new THREE.PlaneGeometry(2, 2);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mk = (fs: string, uniforms: Record<string, THREE.IUniform>) => {
    const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false });
    const s = new THREE.Scene(); s.add(new THREE.Mesh(quadGeo, m));
    return { m, s };
  };
  const size = new THREE.Vector2();
  renderer.getDrawingBufferSize(size);

  // ice texture, made once
  const iceRT = new THREE.WebGLRenderTarget(1024, 1024, { type: THREE.UnsignedByteType, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  const ice = mk(ICE_FS, { uSeed: { value: o.seed ?? 3.17 } });
  const prevT = renderer.getRenderTarget();
  renderer.setRenderTarget(iceRT); renderer.render(ice.s, cam); renderer.setRenderTarget(prevT);
  ice.m.dispose();

  const rtOpts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false } as const;
  const tw = () => Math.max(2, Math.floor(size.x * tScale)), th = () => Math.max(2, Math.floor(size.y * tScale));
  let rts = [new THREE.WebGLRenderTarget(tw(), th(), rtOpts), new THREE.WebGLRenderTarget(tw(), th(), rtOpts)];
  let idx = 0;
  const p = new THREE.Vector2(.5, .5), last = new THREE.Vector2(.5, .5);
  const trail = mk(TRAIL_FS, {
    uPrev: { value: null }, uIce: { value: iceRT.texture }, uP: { value: p }, uLast: { value: last },
    uR: { value: o.radius ?? 0.07 }, uAspect: { value: size.x / size.y }, uDown: { value: 0 },
    uFade: { value: o.fade ?? 0.985 }, uHeadFade: { value: o.headFade ?? 0.9 }, uSpread: { value: 0 }, uStep: { value: 0 },
  });
  const comp = mk(COMP_FS, {
    tDiffuse: { value: null }, uTrail: { value: null }, uIce: { value: iceRT.texture }, uIceScale: { value: new THREE.Vector2(1, 1) },
    uTint: { value: new THREE.Vector3(...tint) }, uFreeze: { value: 0 }, uWhiteout: { value: 0 }, uMelt: { value: 0 },
    uTrailWhite: { value: 0 }, uOpacity: { value: 1 }, uDisplace: { value: 0.05 }, uAspect: { value: size.x / size.y }, uTime: { value: 0 },
  });
  const U = comp.m.uniforms;
  let down = false, fresh = true, spreadTween: { t: number; dur: number } | null = null;

  function resize() {
    renderer.getDrawingBufferSize(size);
    rts.forEach((r) => r.setSize(tw(), th()));
    const asp = size.x / size.y;
    trail.m.uniforms.uAspect.value = asp; U.uAspect.value = asp;
    U.uIceScale.value.set(asp > 1 ? 1 : asp, asp > 1 ? 1 / asp : 1);
  }
  resize();

  return {
    iceTexture: iceRT.texture,
    pointer(u: number, v: number, isDown: boolean) {
      if (isDown && !down) last.set(u, v); else last.copy(p);
      p.set(u, v); down = isDown;
    },
    set(s: Partial<FrostState>) {
      if (s.freeze !== undefined) U.uFreeze.value = s.freeze;
      if (s.whiteout !== undefined) U.uWhiteout.value = s.whiteout;
      if (s.melt !== undefined) U.uMelt.value = s.melt;
      if (s.trailWhite !== undefined) U.uTrailWhite.value = s.trailWhite;
      if (s.opacity !== undefined) U.uOpacity.value = s.opacity;
      if (s.displace !== undefined) U.uDisplace.value = s.displace;
    },
    get: (): FrostState => ({ freeze: U.uFreeze.value, whiteout: U.uWhiteout.value, melt: U.uMelt.value, trailWhite: U.uTrailWhite.value, opacity: U.uOpacity.value, displace: U.uDisplace.value }),
    spread(dur = 3) { spreadTween = { t: 0, dur }; trail.m.uniforms.uSpread.value = 1; },
    stopSpread() { spreadTween = null; trail.m.uniforms.uSpread.value = 0; },
    clear() { fresh = true; },
    /** advance the trail buffer, then composite `src` with the ice into `target` (null = screen) */
    render(src: THREE.Texture, target: THREE.WebGLRenderTarget | null, dt = 1 / 60, time = 0) {
      const prev = renderer.getRenderTarget();
      if (fresh) { rts.forEach((r) => { renderer.setRenderTarget(r); renderer.setClearColor(0x000000, 1); renderer.clear(); }); fresh = false; }
      if (spreadTween) { spreadTween.t = Math.min(spreadTween.dur, spreadTween.t + dt); trail.m.uniforms.uStep.value = 0.002 + 0.03 * (spreadTween.t / spreadTween.dur); }
      trail.m.uniforms.uPrev.value = rts[idx].texture;
      trail.m.uniforms.uDown.value = down ? 1 : 0;
      renderer.setRenderTarget(rts[1 - idx]); renderer.render(trail.s, cam);
      idx = 1 - idx; last.copy(p);
      U.tDiffuse.value = src; U.uTrail.value = rts[idx].texture; U.uTime.value = time;
      renderer.setRenderTarget(target); renderer.render(comp.s, cam);
      renderer.setRenderTarget(prev);
    },
    resize,
    dispose() { rts.forEach((r) => r.dispose()); iceRT.dispose(); trail.m.dispose(); comp.m.dispose(); quadGeo.dispose(); },
  };
}
export type FrostDraw = ReturnType<typeof makeFrostDraw>;
