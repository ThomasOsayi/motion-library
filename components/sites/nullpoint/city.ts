/* Procedural miniature city (stage 4 and 5): river, roads, blocks of instanced towers, a stadium,
   a ring building, trees, and the central dome campus where the hologram stands. Plus a cloud deck. */
import * as THREE from "three";
import { Ctx, NOISE, rng, canvasTex } from "./gl";
import { fam, FONTS } from "./tex";

const cache = new WeakMap<Ctx, ReturnType<typeof build>>();
export function getCity(ctx: Ctx) { let c = cache.get(ctx); if (!c) { c = build(ctx); cache.set(ctx, c); } return c; }

function build(ctx: Ctx) {
  const R = rng(21);
  const group = new THREE.Group();
  const SIZE = 60;

  // ground with roads and the river painted into one canvas
  const ground = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = "#9fae8a"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${60 + R() * 40},${90 + R() * 50},${50 + R() * 30},${R() * 0.25})`; g.beginPath(); g.arc(R() * w, R() * h, 2 + R() * 9, 0, 7); g.fill(); }
    g.strokeStyle = "#b9b7ae"; g.lineCap = "round";
    for (let k = 0; k < 9; k++) { const x = (k + 0.5) * (w / 9); g.lineWidth = k % 3 === 1 ? 22 : 12; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); }
    g.strokeStyle = "#c9c6bc"; g.lineWidth = 46; g.beginPath(); g.arc(w / 2, h / 2, 150, 0, 7); g.stroke();
    // river
    g.strokeStyle = "#4f8fa0"; g.lineWidth = 58; g.beginPath(); g.moveTo(-20, h * 0.18);
    g.bezierCurveTo(w * 0.3, h * 0.05, w * 0.35, h * 0.42, w * 0.12, h * 0.6); g.bezierCurveTo(-10, h * 0.75, w * 0.2, h * 1.0, w * 0.3, h + 20); g.stroke();
    g.strokeStyle = "rgba(200,235,240,.35)"; g.lineWidth = 6; g.stroke();
    g.fillStyle = "#cfd8c8"; g.beginPath(); g.arc(w / 2, h / 2, 118, 0, 7); g.fill();
  });
  const groundM = new THREE.MeshLambertMaterial({ map: ground });
  const gmesh = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE), groundM);
  gmesh.rotation.x = -Math.PI / 2; group.add(gmesh);

  // towers
  const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
  const winTex = canvasTex(64, 256, (g, w, h) => {
    g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
    g.fillStyle = "rgba(40,60,80,.3)"; for (let y = 4; y < h; y += 10) for (let x = 4; x < w; x += 12) g.fillRect(x, y, 8, 6);
  });
  winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping;
  const towerM = new THREE.MeshLambertMaterial({ map: winTex, vertexColors: false });
  const N = ctx.mobile ? 220 : 380;
  const towers = new THREE.InstancedMesh(box, towerM, N);
  const pal = [0xe9edf0, 0xb9c9d6, 0x8fa9c0, 0xd9cbb8, 0xc0826a, 0x6f8193, 0xf1efe8, 0x9fb6a8, 0xd84a3a, 0x2d3e52];
  const dummy = new THREE.Object3D(); const col = new THREE.Color();
  let n = 0;
  const cell = SIZE / 9;
  for (let bx = 0; bx < 9; bx++) for (let bz = 0; bz < 9; bz++) {
    const cx = -SIZE / 2 + (bx + 0.5) * cell, cz = -SIZE / 2 + (bz + 0.5) * cell;
    if (Math.hypot(cx, cz) < 9) continue;                 // campus ring
    const river = (cx < -12 && Math.abs(cz + 4) < 30 && cx > -30 && R() < 0.35);
    if (river) continue;
    const per = 3 + Math.floor(R() * 4);
    for (let k = 0; k < per && n < N; k++) {
      const w = 0.9 + R() * 1.8, d = 0.9 + R() * 1.8;
      const centre = 1 - Math.min(1, Math.hypot(cx, cz) / 32);
      const hgt = 0.6 + Math.pow(R(), 2.6) * 6.5 * (0.35 + centre);
      dummy.position.set(cx + (R() - 0.5) * (cell - w - 1), 0, cz + (R() - 0.5) * (cell - d - 1));
      dummy.scale.set(w, hgt, d); dummy.rotation.y = R() < 0.2 ? R() * 0.6 : 0; dummy.updateMatrix();
      towers.setMatrixAt(n, dummy.matrix);
      col.setHex(pal[Math.floor(R() * (R() < 0.08 ? pal.length : 8))]);
      towers.setColorAt(n, col); n++;
    }
  }
  towers.count = n;
  group.add(towers);

  // trees
  const treeGeo = new THREE.IcosahedronGeometry(0.45, 0); treeGeo.translate(0, 0.5, 0);
  const treeM = new THREE.MeshLambertMaterial({ color: 0x4f7d43 });
  const TN = ctx.mobile ? 200 : 420;
  const trees = new THREE.InstancedMesh(treeGeo, treeM, TN);
  for (let i = 0; i < TN; i++) {
    const a = R() * Math.PI * 2, r = 9.5 + R() * 25;
    dummy.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); dummy.scale.setScalar(0.6 + R() * 0.8); dummy.rotation.set(0, R() * 3, 0); dummy.updateMatrix();
    trees.setMatrixAt(i, dummy.matrix); col.setHSL(0.27 + R() * 0.06, 0.35, 0.3 + R() * 0.12); trees.setColorAt(i, col);
  }
  group.add(trees);

  // landmarks
  const white = new THREE.MeshLambertMaterial({ color: 0xf2f3f1 });
  const glass = new THREE.MeshLambertMaterial({ color: 0x9fc7d6 });
  const stadium = new THREE.Mesh(new THREE.TorusGeometry(3, 0.9, 10, 40), white); stadium.rotation.x = -Math.PI / 2; stadium.scale.set(1.3, 1, 0.8); stadium.position.set(9, 0.6, -15);
  const pitch = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), new THREE.MeshLambertMaterial({ color: 0x5f9a4f })); pitch.rotation.x = -Math.PI / 2; pitch.scale.set(1.3, 0.8, 1); pitch.position.set(9, 0.05, -15);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.7, 8, 40), glass); ring.rotation.x = -Math.PI / 2; ring.position.set(6, 0.7, 4.5);
  const ring2 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.6, 40, 1, true), white); ring2.position.set(-7, 0.3, 12);
  // campus dome
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4.2, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0xf6f8f8 }));
  dome.scale.set(1.25, 0.55, 0.9);
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(7.6, 48), new THREE.MeshLambertMaterial({ color: 0xd8dfd3 })); plaza.rotation.x = -Math.PI / 2; plaza.position.y = 0.03;
  group.add(stadium, pitch, ring, ring2, dome, plaza);
  // a few brand-coloured block towers (invented marks)
  const accents = [0xd23b2f, 0xe6a23c, 0x2c7be5, 0x1a6e48].map((c, i) => {
    const m = new THREE.Mesh(box, new THREE.MeshLambertMaterial({ color: c }));
    const a = i * 1.7 + 0.6; m.position.set(Math.cos(a) * 12, 0, Math.sin(a) * 12); m.scale.set(1.6, 4 + i * 1.5, 1.6); group.add(m); return m;
  });

  const hemi = new THREE.HemisphereLight(0xf4fbff, 0x8a9a7a, 1.5);
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(20, 40, 15);
  group.add(hemi, sun);

  // hologram over the dome (stage 5)
  const holoTex = canvasTex(2048, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.fillStyle = "#fff"; g.font = `700 96px ${fam(FONTS.mono)}`; g.textBaseline = "middle";
    const s = "JOIN THE COHORT • ";
    let x = 0; while (x < w) { g.fillText(s, x, h / 2); x += g.measureText(s).width; }
  });
  holoTex.wrapS = THREE.RepeatWrapping;
  const holoM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uTex: { value: holoTex }, uTime: { value: 0 }, uOp: { value: 0 }, uHover: { value: 0 } },
    vertexShader: `varying vec2 vUv;varying float vY;void main(){vUv=uv;vY=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform sampler2D uTex;uniform float uTime,uOp,uHover;varying vec2 vUv;varying float vY;
      void main(){float t=texture2D(uTex,vec2(vUv.x*2.+uTime*.03,(vUv.y-.42)*3.2+.5)).a*step(.25,vUv.y)*step(vUv.y,.6)*(gl_FrontFacing?1.:0.);
        float scan=.5+.5*sin(vUv.y*120.-uTime*4.);float fade=1.-vUv.y;
        vec3 c=vec3(.35,1.,.5)*(.25*fade+.15*scan*fade)+vec3(.1,.35,.15)*t*1.2;
        float a=(.22*fade+t*.5)*uOp*(1.+uHover*.6);gl_FragColor=vec4(c*uOp*(1.+uHover*.5),a);}`,
  });
  const holo = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 7, 64, 1, true), holoM);
  holo.position.y = 3.4;
  const holoCap = new THREE.Mesh(new THREE.CircleGeometry(5.8, 64), new THREE.MeshBasicMaterial({ color: 0x55ff88, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  holoCap.rotation.x = -Math.PI / 2; holoCap.position.y = 0.2;
  group.add(holo, holoCap);

  /* cloud deck: soft fbm sprites */
  const cloudM = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uOp: { value: 1 }, uPart: { value: 0 } },
    vertexShader: `attribute vec3 aR;varying vec2 vUv;varying vec3 vR;varying float vD;void main(){vUv=uv;vR=aR;vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision highp float;varying vec2 vUv;varying vec3 vR;varying float vD;uniform float uTime,uOp,uPart;${NOISE}
      void main(){vec2 p=vUv-.5;float r=length(p)*2.;float n=fbm(vUv*3.+vR.xy*10.+uTime*.015);float n2=fbm(vUv*7.-vR.yz*5.);
        float a=smoothstep(1.,.2,r+(.5-n)*.9)*(.55+n2*.6);float near=smoothstep(.5,3.,vD);
        vec3 c=mix(vec3(.82,.85,.88),vec3(1.),smoothstep(.2,.9,n+vUv.y*.3));
        gl_FragColor=vec4(c,a*uOp*near);}`,
  });
  const CN = ctx.mobile ? 40 : 70;
  const cGeo = new THREE.PlaneGeometry(1, 1);
  const cR = new Float32Array(CN * 3); for (let i = 0; i < CN * 3; i++) cR[i] = R();
  cGeo.setAttribute("aR", new THREE.InstancedBufferAttribute(cR, 3));
  const clouds = new THREE.InstancedMesh(cGeo, cloudM, CN);
  const cData = Array.from({ length: CN }, (_, i) => ({ x: (R() - 0.5) * 70, y: 12 + R() * 40, z: (R() - 0.5) * 70, s: 14 + R() * 22, i }));
  clouds.frustumCulled = false;

  function layoutClouds(cam: THREE.Camera, part: number, t: number) {
    cData.forEach((d, i) => {
      // clouds slide outward from the centre as they "part"
      const ang = Math.atan2(d.z, d.x);
      const push = part * (20 + (i % 5) * 6);
      dummy.position.set(d.x + Math.cos(ang) * push + Math.sin(t * 0.05 + i) * 1.5, d.y, d.z + Math.sin(ang) * push);
      dummy.quaternion.copy(cam.quaternion);
      dummy.scale.set(d.s, d.s * 0.7, 1);
      dummy.updateMatrix(); clouds.setMatrixAt(i, dummy.matrix);
    });
    clouds.instanceMatrix.needsUpdate = true;
  }

  return {
    group, clouds, cloudM, holo, holoM, holoCap, dome, layoutClouds,
    dispose() {
      [ground, winTex, holoTex].forEach((t) => t.dispose());
      [groundM, towerM, treeM, white, glass, holoM, cloudM].forEach((m) => m.dispose());
      [box, treeGeo, cGeo].forEach((g) => g.dispose());
      accents.forEach((a) => (a.material as THREE.Material).dispose());
    },
  };
}
export function disposeCity(ctx: Ctx) { const c = cache.get(ctx); if (c) { c.dispose(); cache.delete(ctx); } }
