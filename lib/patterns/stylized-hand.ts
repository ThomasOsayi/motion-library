/* Pattern: stylized-hand (see PATTERNS.md). Needs three.
   A posable hand and forearm generated from code: an ellipsoid palm with a thenar pad, five
   tapered finger tubes driven by forward kinematics (spread + three flex joints each) and a forearm
   tube. Finger tubes are rebuilt only when the pose changes (a few thousand vertices), so poses can
   be tweened every frame. Every vertex carries `aAlong` (0 at the elbow, 1 at the finger tips) for
   fading the arm out, and the default material is a soft "clay / matcap" shader with rim light,
   wrap lighting, subsurface warmth and an optional stone mix.

   const hand = makeHand({ left: false, material: handMaterial({ color: 0x3fd35a, rim: 0x9fe8ff }) });
   scene.add(hand.group);
   hand.setPose(HAND_POSES.point);                 // or mixPose(a, b, t)
   hand.material.uniforms.uStone.value = 1;        // turn to stone */

import * as THREE from "three";

export type HandPose = {
  curl: [number, number, number, number, number]; // thumb, index, middle, ring, pinky (0 straight, 1 fist)
  spread: number;                                  // 0 closed, 1 fanned
  thumb: number;                                   // 0 alongside, 1 across the palm
  tip?: [number, number, number, number, number];  // extra bend of the last joints (-1..1)
};

export const HAND_POSES: Record<string, HandPose> = {
  open: { curl: [0.05, 0.05, 0.04, 0.06, 0.08], spread: 0.7, thumb: 0.1 },
  relaxed: { curl: [0.15, 0.22, 0.28, 0.34, 0.4], spread: 0.45, thumb: 0.25 },
  reach: { curl: [0.1, 0.12, 0.3, 0.42, 0.5], spread: 0.35, thumb: 0.15, tip: [0, -0.1, 0.1, 0.15, 0.2] },
  point: { curl: [0.75, 0, 0.95, 0.95, 0.95], spread: 0.1, thumb: 0.85 },
  fist: { curl: [0.8, 0.95, 0.95, 0.95, 0.95], spread: 0.05, thumb: 0.9 },
  claw: { curl: [0.25, 0.45, 0.5, 0.55, 0.6], spread: 0.85, thumb: 0.35, tip: [0.2, 0.4, 0.4, 0.4, 0.4] },
};

export function mixPose(a: HandPose, b: HandPose, t: number): HandPose {
  const m = (x: number, y: number) => x + (y - x) * t;
  const at = a.tip ?? [0, 0, 0, 0, 0], bt = b.tip ?? [0, 0, 0, 0, 0];
  return {
    curl: a.curl.map((v, i) => m(v, b.curl[i])) as HandPose["curl"],
    spread: m(a.spread, b.spread), thumb: m(a.thumb, b.thumb),
    tip: at.map((v, i) => m(v, bt[i])) as HandPose["curl"],
  };
}

export type HandMatOpts = { color?: THREE.ColorRepresentation; deep?: THREE.ColorRepresentation; rim?: THREE.ColorRepresentation; sss?: number; opacity?: number; fadeArm?: number };

export function handMaterial(o: HandMatOpts = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uColor: { value: new THREE.Color(o.color ?? 0x46d45c) },
      uDeep: { value: new THREE.Color(o.deep ?? 0x0f6b3a) },
      uRim: { value: new THREE.Color(o.rim ?? 0xb8f3ff) },
      uSss: { value: o.sss ?? 0.35 },
      uOpacity: { value: o.opacity ?? 1 },
      uFade: { value: o.fadeArm ?? 0.55 },
      uStone: { value: 0 },
      uGlow: { value: 0 },
      uLightDir: { value: new THREE.Vector3(0.4, 0.8, 0.6).normalize() },
      uTime: { value: 0 },
    },
    vertexShader: `attribute float aAlong;varying vec3 vN;varying vec3 vV;varying float vA;varying vec3 vP;
      void main(){vA=aAlong;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `uniform vec3 uColor,uDeep,uRim,uLightDir;uniform float uSss,uOpacity,uFade,uStone,uGlow,uTime;
      varying vec3 vN;varying vec3 vV;varying float vA;varying vec3 vP;
      float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;
        vec3 L=normalize((viewMatrix*vec4(uLightDir,0.)).xyz);
        float wrap=clamp((dot(n,L)+.35)/1.35,0.,1.);
        float fr=pow(1.-max(dot(n,vV),0.),2.4);
        vec3 col=mix(uDeep,uColor,smoothstep(.0,.9,wrap));
        col+=uColor*uSss*pow(1.-wrap,2.)*.6;
        vec3 Hh=normalize(L+vV);col+=pow(max(dot(n,Hh),0.),36.)*.28;
        col=mix(col,uRim,fr*.75);
        if(uStone>0.){float s=n3(vP*9.)*.6+n3(vP*23.)*.4;vec3 st=mix(vec3(.42,.43,.4),vec3(.86,.85,.8),wrap*.8+s*.3);st+=fr*.25;col=mix(col,st,uStone);}
        col+=uGlow*vec3(1.,.96,.85)*(.4+fr);
        float a=uOpacity*smoothstep(0.,uFade,vA);
        gl_FragColor=vec4(col,a);}`,
  });
}

type FingerDef = { base: THREE.Vector3; dir: number; lens: [number, number, number]; r: number; spreadK: number };

const FINGERS: FingerDef[] = [
  { base: new THREE.Vector3(0.34, -0.26, 0.1), dir: -0.62, lens: [0.42, 0.32, 0.27], r: 0.15, spreadK: 0.55 }, // thumb
  { base: new THREE.Vector3(0.29, 0.5, 0.01), dir: -0.06, lens: [0.44, 0.28, 0.23], r: 0.128, spreadK: 0.14 },
  { base: new THREE.Vector3(0.095, 0.55, 0.01), dir: 0, lens: [0.48, 0.31, 0.24], r: 0.132, spreadK: 0.02 },
  { base: new THREE.Vector3(-0.1, 0.53, 0.01), dir: 0.05, lens: [0.45, 0.29, 0.23], r: 0.125, spreadK: -0.12 },
  { base: new THREE.Vector3(-0.29, 0.45, 0.01), dir: 0.12, lens: [0.35, 0.23, 0.2], r: 0.108, spreadK: -0.28 },
];

/** tapered tube along points; radius(t), elliptical section scale, round end cap */
function tube(pts: THREE.Vector3[], rad: (t: number) => number, radial: number, rings: number, along: [number, number], cap: boolean, ell = 1, geo?: THREE.BufferGeometry) {
  const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
  const frames = curve.computeFrenetFrames(rings, false);
  const count = (rings + 1) * (radial + 1);
  let g = geo;
  if (!g) {
    g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    g.setAttribute("aAlong", new THREE.BufferAttribute(new Float32Array(count), 1));
    const idx: number[] = [];
    for (let i = 0; i < rings; i++) for (let j = 0; j < radial; j++) {
      const a = i * (radial + 1) + j, b = a + radial + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    g.setIndex(idx);
  }
  const P = g.getAttribute("position") as THREE.BufferAttribute, N = g.getAttribute("normal") as THREE.BufferAttribute, A = g.getAttribute("aAlong") as THREE.BufferAttribute;
  const c = new THREE.Vector3(), nv = new THREE.Vector3();
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    curve.getPointAt(t, c);
    let r = rad(t);
    if (cap && t > 0.82) r *= Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.82) / 0.18, 2)));
    const Nn = frames.normals[i], B = frames.binormals[i];
    for (let j = 0; j <= radial; j++) {
      const v = (j / radial) * Math.PI * 2, s = Math.sin(v), k = -Math.cos(v);
      nv.set(k * Nn.x + s * B.x * ell, k * Nn.y + s * B.y * ell, k * Nn.z + s * B.z * ell);
      const id = i * (radial + 1) + j;
      P.setXYZ(id, c.x + nv.x * r, c.y + nv.y * r, c.z + nv.z * r);
      nv.normalize();
      if (cap && t > 0.82) { const T = frames.tangents[i]; const q = (t - 0.82) / 0.18; nv.lerp(T, q * q).normalize(); }
      N.setXYZ(id, nv.x, nv.y, nv.z);
      A.setX(id, along[0] + (along[1] - along[0]) * t);
    }
  }
  P.needsUpdate = true; N.needsUpdate = true; A.needsUpdate = true;
  g.computeBoundingSphere();
  return g;
}

function ellipsoid(sx: number, sy: number, sz: number, along: number) {
  const g = new THREE.SphereGeometry(1, 28, 20);
  g.scale(sx, sy, sz);
  const n = g.getAttribute("position").count;
  g.setAttribute("aAlong", new THREE.BufferAttribute(new Float32Array(n).fill(along), 1));
  return g;
}

export type HandOpts = { left?: boolean; material?: THREE.ShaderMaterial; armLength?: number; detail?: number };

export function makeHand(o: HandOpts = {}) {
  const material = o.material ?? handMaterial();
  const group = new THREE.Group();
  const root = new THREE.Group();
  group.add(root);
  if (o.left) root.scale.x = -1;
  const det = o.detail ?? 1;
  const RAD = Math.round(14 * det), RING = Math.round(26 * det);

  const palm = new THREE.Mesh(ellipsoid(0.5, 0.6, 0.2, 0.82), material);
  palm.position.set(0, 0.02, 0);
  const pad = new THREE.Mesh(ellipsoid(0.22, 0.34, 0.17, 0.8), material);
  pad.position.set(0.25, -0.2, 0.06); pad.rotation.z = -0.45;
  const heel = new THREE.Mesh(ellipsoid(0.36, 0.22, 0.15, 0.74), material);
  heel.position.set(-0.04, -0.38, 0.02);
  const knuckles = new THREE.Mesh(ellipsoid(0.46, 0.16, 0.17, 0.85), material);
  knuckles.position.set(0.0, 0.4, -0.015);
  root.add(palm, pad, heel, knuckles);

  const armLen = o.armLength ?? 3.2;
  const armPts = [new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(0, -0.6, -0.01), new THREE.Vector3(0, -0.6 - armLen * 0.5, -0.04), new THREE.Vector3(0, -0.6 - armLen, -0.08)];
  const armGeo = tube(armPts.slice().reverse(), (t) => 0.27 + (1 - t) * 0.12 - Math.sin(t * Math.PI) * 0.01, RAD + 4, Math.round(18 * det), [0, 0.74], false, 0.62);
  const arm = new THREE.Mesh(armGeo, material);
  root.add(arm);

  const fingerGeos: THREE.BufferGeometry[] = [];
  const fingerMeshes = FINGERS.map(() => { const m = new THREE.Mesh(new THREE.BufferGeometry(), material); root.add(m); return m; });
  const tips: THREE.Vector3[] = FINGERS.map(() => new THREE.Vector3());

  const tmpQ = new THREE.Quaternion(), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
  let pose: HandPose = HAND_POSES.relaxed;

  function build() {
    FINGERS.forEach((f, i) => {
      const curl = pose.curl[i], tipB = (pose.tip ?? [0, 0, 0, 0, 0])[i];
      const pts: THREE.Vector3[] = [];
      let dir = new THREE.Vector3(0, 1, 0);
      let pos = f.base.clone();
      if (i === 0) {
        // thumb: swings from beside the palm toward the palm centre
        const sw = f.dir * (1 - pose.thumb * 0.55) + pose.spread * 0.3;
        dir.applyAxisAngle(Z, sw);
        tmpQ.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -pose.thumb * 1.2); dir.applyQuaternion(tmpQ);
        pts.push(pos.clone().addScaledVector(dir, -0.22), pos.clone());
        const axis = new THREE.Vector3().crossVectors(dir, Z).normalize();
        const angs = [curl * 0.3 + pose.thumb * 0.25, curl * 0.75, curl * 0.65 + tipB * 0.6];
        f.lens.forEach((l, k) => { dir.applyAxisAngle(axis, angs[k]); pos = pos.clone().addScaledVector(dir, l); pts.push(pos); });
      } else {
        dir.applyAxisAngle(Z, f.dir + f.spreadK * pose.spread * 1.2);
        pts.push(pos.clone().addScaledVector(dir, -0.42), pos.clone().addScaledVector(dir, -0.05));
        const angs = [curl * 1.45, curl * 1.7, curl * 1.15 + tipB * 0.7];
        f.lens.forEach((l, k) => { dir.applyAxisAngle(X, angs[k]); pos = pos.clone().addScaledVector(dir, l); pts.push(pos); });
      }
      tips[i].copy(pos);
      const r0 = f.r;
      fingerGeos[i] = tube(pts, (t) => r0 * (1.02 - t * 0.24) * (1 + Math.sin(t * 9.4) * 0.025), RAD, RING, [0.84, 1], true, i === 0 ? 0.9 : 0.86, fingerGeos[i]);
      fingerMeshes[i].geometry = fingerGeos[i];
    });
  }
  build();

  return {
    group, root, material,
    tips,
    getPose: () => pose,
    setPose(p: HandPose) { pose = p; build(); },
    /** world position of a finger tip (0 thumb .. 4 pinky) */
    tipWorld(i: number, out = new THREE.Vector3()) { return root.localToWorld(out.copy(tips[i])); },
    dispose() {
      fingerGeos.forEach((g) => g.dispose()); armGeo.dispose();
      [palm, pad, heel, knuckles].forEach((m) => m.geometry.dispose());
    },
  };
}
export type Hand = ReturnType<typeof makeHand>;
