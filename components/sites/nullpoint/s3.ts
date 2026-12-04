/* Stage 3: dark chalkboard green. Banknotes drift and burn away from their edges with glowing
   rims and embers, then the camera flies through a storm of curled paper shreds and newspaper
   clippings, out into a dark field where a glowing portal waits for the hold. */
import * as THREE from "three";
import { Ctx, NOISE, fsQuad, fitCam, sr, range, mix, rng, orthoCam, canvasTex } from "./gl";
import { banknote, clipping, fam, FONTS } from "./tex";

const BG_FS = `precision highp float;varying vec2 vUv;uniform float uAspect,uChalk,uTime,uStars;uniform sampler2D uBoard;
${NOISE}
void main(){vec2 d=vUv-vec2(.5,1.05);d.x*=uAspect*.7;float r=length(d);
  vec3 c=mix(vec3(.12,.27,.18),vec3(.018,.03,.024),smoothstep(.0,.85,r));
  vec2 bu=(vUv-.5)*vec2(uAspect,1.)*.9+.5;
  c+=texture2D(uBoard,bu).r*uChalk*vec3(.35,.5,.42)*.22;
  c*=.9+fbm(vUv*3.+uTime*.02)*.2;
  float st=step(.9975,h21(floor(vUv*vec2(uAspect,1.)*240.)))*uStars;c+=st*.5;
  gl_FragColor=vec4(c,1.);}`;

const NOTE_VS = `uniform float uTime,uBend;varying vec2 vUv;varying vec3 vN;
void main(){vUv=uv;vec3 p=position;float w=sin(p.x*1.4+uTime*.8)*.18*uBend+sin(p.y*2.+p.x)*.06;p.z+=w;
  vN=normalize(normalMatrix*vec3(-cos(p.x*1.4)*.25*uBend,0.,1.));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const NOTE_FS = `precision highp float;uniform sampler2D uMap;uniform float uBurn,uSeed,uOp,uDim;varying vec2 vUv;varying vec3 vN;
${NOISE}
void main(){vec4 t=texture2D(uMap,vUv);
  float edge=min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));
  float n=fbm(vUv*vec2(5.,2.5)+uSeed)*.55+(.5-edge)*.9;
  float th=1.25-uBurn*1.6;
  float burnt=step(th,n);
  if(burnt>.5&&n>th+.06)discard;
  vec3 c=t.rgb*(.55+.45*abs(normalize(vN).z))*uDim;
  float char=smoothstep(th-.16,th,n);
  c=mix(c,vec3(.08,.06,.03),char*.9);
  float rim=smoothstep(th-.015,th+.01,n)*(1.-smoothstep(th+.01,th+.06,n));
  c=mix(c,vec3(1.,.72,.18)*2.2,rim);
  gl_FragColor=vec4(c,uOp);}`;

const SHRED_VS = `attribute vec4 aR;uniform float uTime;varying vec2 vUv;varying float vFog;varying float vShade;
void main(){vUv=uv;vec3 p=position;
  float curl=(aR.x-.5)*3.2;float tw=(aR.y-.5)*4.;
  float a=p.y*curl;vec3 q=vec3(p.x*cos(p.y*tw)+sin(a)*.6*aR.z,p.y,p.x*sin(p.y*tw)+(1.-cos(a))*.6*aR.z);
  q.x+=sin(uTime*.6+aR.w*6.+p.y)*.08;
  vec4 mv=modelViewMatrix*instanceMatrix*vec4(q,1.);vFog=smoothstep(4.,34.,-mv.z);
  vShade=.55+.45*abs(sin(p.y*tw+aR.w*3.));gl_Position=projectionMatrix*mv;}`;
const SHRED_FS = `precision highp float;varying vec2 vUv;varying float vFog;varying float vShade;uniform float uOp;
void main(){float e=step(.04,vUv.x)*step(vUv.x,.96);vec3 c=vec3(.78,.83,.74)*vShade;
  float lines=step(.5,fract(vUv.y*40.))*.04;c-=lines;
  c=mix(c,vec3(.04,.07,.05),vFog);gl_FragColor=vec4(c,uOp*(1.-vFog*.2));}`;

const PORTAL_FS = `precision highp float;varying vec2 vUv;uniform float uTime,uOp,uHold;
${NOISE}
void main(){vec2 d=vUv-.5;float r=length(d)*2.;float a=atan(d.y,d.x);
  float core=1.-smoothstep(.12,.2,r);
  float halo=exp(-r*3.)*.9;
  float rings=0.;for(int i=0;i<4;i++){float fi=float(i);float rr=.32+fi*.13;float wob=fbm(vec2(a*2.+fi,uTime*.4+fi))*.06;
    float ln=1.-smoothstep(0.,.012,abs(r-rr-wob));rings+=ln*(.5-fi*.08);}
  float dash=step(.55,fract(a*7./6.2831-uTime*.15))*(1.-smoothstep(.0,.03,abs(r-.86)));
  float disc=(1.-smoothstep(.86,.9,r))*.35;
  vec3 c=vec3(.5,.52,.5)*disc+vec3(.42,.9,.6)*rings*.6+vec3(.2,.75,.45)*dash*.9+vec3(1.)*(halo*.6+core);
  float hole=1.-smoothstep(.05,.09,r);c=mix(c,vec3(0.),hole*.9*(1.-uHold));
  float al=clamp(disc+rings+dash+halo+core,0.,1.)*uOp;
  gl_FragColor=vec4(c,al);}`;

export function makeStage3(ctx: Ctx) {
  const { renderer } = ctx;
  const R = rng(9);
  const board = canvasTex(1024, 640, (g, w, h) => {
    g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.strokeStyle = "#fff"; g.fillStyle = "#fff"; g.lineWidth = 3;
    g.font = `italic 46px ${fam(FONTS.serif)}`;
    const eq = ["f(x) = ax² + bx + c", "∑ n = n(n+1)/2", "∫ eˣ dx", "(a + b)²", "lim x→0", "πr²", "Δv = at", "log₂ 8 = 3"];
    eq.forEach((s, i) => g.fillText(s, 60 + (i % 3) * 330 + R() * 40, 90 + Math.floor(i / 3) * 190 + R() * 40));
    for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(R() * w, R() * h, 30 + R() * 50, 0, Math.PI * (1 + R())); g.stroke(); }
    g.strokeRect(w * 0.55, h * 0.45, 230, 90);
  });
  const bg = fsQuad(BG_FS, { uAspect: { value: ctx.aspect }, uChalk: { value: 1 }, uTime: { value: 0 }, uStars: { value: 0 }, uBoard: { value: board } });

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(40, ctx.aspect, 0.1, 120);

  /* banknotes */
  const noteGeo = new THREE.PlaneGeometry(4.2, 1.8, 40, 16);
  const notes = Array.from({ length: 9 }, (_, i) => {
    const map = banknote(i + 1);
    const m = new THREE.ShaderMaterial({ vertexShader: NOTE_VS, fragmentShader: NOTE_FS, side: THREE.DoubleSide, transparent: true,
      uniforms: { uMap: { value: map }, uTime: { value: 0 }, uBend: { value: 1 }, uBurn: { value: 0 }, uSeed: { value: i * 3.1 }, uOp: { value: 1 }, uDim: { value: i === 0 ? 0.78 : 0.5 } } });
    const mesh = new THREE.Mesh(noteGeo, m);
    scene.add(mesh);
    const near = i === 0;
    return { mesh, m, map, x: near ? 0.3 : (R() - 0.5) * 12, y: near ? 0.4 : (R() - 0.5) * 6, z: near ? 2.5 : -2 - R() * 6, rz: near ? -0.5 : (R() - 0.5) * 2, rx: (R() - 0.5) * 0.8, burnAt: near ? 0.1 : 0.0 + R() * 0.14, sp: 0.3 + R() * 0.5 };
  });

  /* embers */
  const EN = ctx.mobile ? 120 : 260;
  const eg = new THREE.BufferGeometry();
  const ep = new Float32Array(EN * 3), er = new Float32Array(EN);
  for (let i = 0; i < EN; i++) { ep[i * 3] = (R() - 0.5) * 12; ep[i * 3 + 1] = (R() - 0.5) * 8; ep[i * 3 + 2] = -4 + R() * 7; er[i] = R(); }
  eg.setAttribute("position", new THREE.BufferAttribute(ep, 3)); eg.setAttribute("aR", new THREE.BufferAttribute(er, 1));
  const em = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uOp: { value: 0 }, uPx: { value: renderer.getPixelRatio() } },
    vertexShader: `attribute float aR;uniform float uTime,uPx;varying float vA;void main(){vec3 p=position;p.y=mod(p.y+uTime*(.3+aR*.5)+4.,8.)-4.;p.x+=sin(uTime+aR*20.)*.3;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=(3.+aR*5.)*uPx*(6./-mv.z);vA=.4+.6*sin(uTime*3.+aR*30.)*.5+.3;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform float uOp;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vec3(1.,.6,.2)*a*vA*uOp,a*vA*uOp);}` });
  const embers = new THREE.Points(eg, em); scene.add(embers);

  /* shreds tunnel */
  const SN = ctx.mobile ? 160 : 320;
  const shredGeo = new THREE.PlaneGeometry(0.16, 2.6, 1, 24);
  const shredR = new Float32Array(SN * 4); for (let i = 0; i < SN * 4; i++) shredR[i] = R();
  shredGeo.setAttribute("aR", new THREE.InstancedBufferAttribute(shredR, 4));
  const sm = new THREE.ShaderMaterial({ vertexShader: SHRED_VS, fragmentShader: SHRED_FS, side: THREE.DoubleSide, transparent: true, uniforms: { uTime: { value: 0 }, uOp: { value: 0 } } });
  const shreds = new THREE.InstancedMesh(shredGeo, sm, SN);
  const TUN = 70;
  const sData = Array.from({ length: SN }, () => { const a = R() * Math.PI * 2, r = 1.2 + Math.pow(R(), 0.7) * 6; return { a, r, z: -R() * TUN, s: 0.6 + R() * 1.2, rx: R() * 6, ry: R() * 6, sp: (R() - 0.5) * 0.6 }; });
  scene.add(shreds);
  const dummy = new THREE.Object3D();

  const clipGeo = new THREE.PlaneGeometry(1.6, 2);
  const clips = Array.from({ length: 8 }, (_, i) => {
    const map = clipping(i);
    const m = new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, opacity: 0, depthWrite: false });
    const mesh = new THREE.Mesh(clipGeo, m); scene.add(mesh);
    const side = i % 2 ? 1 : -1;
    return { mesh, m, map, x: side * (1.3 + R() * 1.2), y: (R() - 0.5) * 2.2, z: -8 - i * 7, rz: (R() - 0.5) * 0.5, ry: -side * 0.35 };
  });

  /* portal */
  const portalM = new THREE.ShaderMaterial({ vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: PORTAL_FS,
    transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uOp: { value: 0 }, uHold: { value: 0 } } });
  const portal = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), portalM);
  scene.add(portal);

  function layout() { fitCam(cam, ctx, 40); bg.u.uAspect.value = ctx.aspect; }
  layout();
  let holdPt = { x: ctx.w / 2, y: ctx.h / 2 };

  return {
    render(target: THREE.WebGLRenderTarget, pIn: number, dt: number) {
      const t = ctx.time;
      const ph = ctx.aspect < 1;
      const tun = Math.max(0, pIn - 1);   // gate 3 -> 4: dive into the portal
      const p = Math.min(1, pIn);
      bg.u.uTime.value = t;
      bg.u.uChalk.value = 1 - sr(p, 0.25, 0.4);
      bg.u.uStars.value = sr(p, 0.35, 0.5);
      // notes
      notes.forEach((n, i) => {
        const burn = range(p, n.burnAt, n.burnAt + (i === 0 ? 0.16 : 0.12));
        n.m.uniforms.uBurn.value = burn; n.m.uniforms.uTime.value = t;
        n.mesh.visible = burn < 1;
        n.mesh.position.set(n.x + Math.sin(t * n.sp + i) * 0.2, n.y + Math.cos(t * n.sp * 0.8 + i) * 0.15 + p * 2, n.z);
        n.mesh.rotation.set(n.rx + Math.sin(t * 0.3 + i) * 0.1, Math.sin(t * 0.25 + i) * 0.35, n.rz + p * 0.6);
        if (i === 0) n.mesh.scale.setScalar(ph ? 0.7 : 1);
      });
      em.uniforms.uTime.value = t; em.uniforms.uOp.value = sr(p, 0.05, 0.12) * (1 - sr(p, 0.3, 0.4));
      // tunnel flight
      const fly = sr(p, 0.36, 0.92);
      const camZ = 8 - fly * (TUN - 6);
      cam.position.set(ctx.pointer.x * 0.35, ctx.pointer.y * 0.25, camZ);
      cam.lookAt(ctx.pointer.x * 0.1, 0, camZ - 10);
      sm.uniforms.uTime.value = t; sm.uniforms.uOp.value = sr(p, 0.36, 0.44) * (1 - sr(p, 0.88, 0.93));
      shreds.visible = sm.uniforms.uOp.value > 0.001;
      if (shreds.visible) {
        sData.forEach((d, i) => {
          const a = d.a + t * d.sp * 0.3;
          dummy.position.set(Math.cos(a) * d.r * (ph ? 0.7 : 1), Math.sin(a) * d.r * 0.75, d.z);
          dummy.rotation.set(d.rx + t * d.sp, d.ry, a);
          dummy.scale.setScalar(d.s);
          dummy.updateMatrix(); shreds.setMatrixAt(i, dummy.matrix);
        });
        shreds.instanceMatrix.needsUpdate = true;
      }
      clips.forEach((c, i) => {
        c.mesh.position.set(c.x * (ph ? 0.6 : 1), c.y, c.z);
        c.mesh.rotation.set(0, c.ry + Math.sin(t * 0.4 + i) * 0.1, c.rz + Math.sin(t * 0.5 + i) * 0.05);
        const dz = camZ - c.z;
        c.m.opacity = sm.uniforms.uOp.value * sr(dz, 26, 14) * (1 - sr(dz, 1.5, 0.2));
        c.mesh.visible = c.m.opacity > 0.01;
      });
      // portal at the end
      const pe = sr(p, 0.94, 1);
      portalM.uniforms.uTime.value = t; portalM.uniforms.uOp.value = pe;
      const pd = 8;
      portal.position.set(cam.position.x * 0.7, cam.position.y * 0.7, camZ - pd);
      const vh = 2 * Math.tan((cam.fov * Math.PI) / 360) * pd;
      portal.scale.setScalar(vh * (ph ? 0.34 : 0.4) * mix(0.6, 1, pe) * (1 + Math.pow(tun, 2.2) * 9));
      portalM.uniforms.uTime.value = t + tun * tun * 6;
      portalM.uniforms.uHold.value = Math.min(1, tun * 3);
      portal.visible = pe > 0;
      const sp = portal.position.clone().project(cam);
      holdPt = { x: (sp.x * 0.5 + 0.5) * ctx.w, y: (-sp.y * 0.5 + 0.5) * ctx.h };

      renderer.setRenderTarget(target);
      renderer.autoClear = false; renderer.clear();
      renderer.render(bg.scene, orthoCam);
      renderer.render(scene, cam);
      renderer.autoClear = true;
      void dt;
    },
    holdPoint: () => holdPt,
    resize: layout,
    dispose() {
      notes.forEach((n) => { n.m.dispose(); n.map.dispose(); }); noteGeo.dispose(); board.dispose(); bg.m.dispose();
      eg.dispose(); em.dispose(); shredGeo.dispose(); sm.dispose(); clips.forEach((c) => { c.m.dispose(); c.map.dispose(); }); clipGeo.dispose(); portalM.dispose();
    },
  };
}
