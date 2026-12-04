/* Stage 1: a green clay hand blooms out of a white glow, reaches up through an orbit of company
   coins under god rays, then the garden opens behind it and a human hand reaches back. The hold
   checkpoint sits in the gap between the two finger tips. */
import * as THREE from "three";
import { makeHand, handMaterial, HAND_POSES, mixPose } from "@/lib/patterns/stylized-hand";
import { Ctx, NOISE, fsQuad, fitCam, sr, mix, rng, toScreen, orthoCam } from "./gl";
import { coinFaces } from "./tex";

const BG_FS = `precision highp float;varying vec2 vUv;
uniform sampler2D uPhoto;uniform float uGarden,uAspect,uPhotoAspect,uBlob,uRays,uTime;uniform vec2 uBlobC;
${NOISE}
void main(){
  vec2 d=vUv-vec2(.5,.55);d.x*=uAspect;
  float r=length(d);
  vec3 base=mix(vec3(.995,1.,.998),vec3(.6,.82,.75),smoothstep(.3,1.25,r));
  base=mix(base,vec3(.80,.92,.95),smoothstep(.2,1.,vUv.y)*.18*uGarden);
  // garden photo, cover-fitted, graded to a pastel haze, blurred towards the edges
  vec2 uv=vUv-.5; float sa=uAspect/uPhotoAspect; if(sa>1.)uv.y/=sa; else uv.x*=sa; uv=uv*.92+.5+vec2(0.,.04);
  float e=length((vUv-.5)*vec2(1.,1.25));
  vec3 ph=texture2D(uPhoto,uv,e*e*9.).rgb;
  float l=dot(ph,vec3(.3,.59,.11));
  float sky=smoothstep(.0,.18,ph.b-ph.r)*smoothstep(.38,.6,vUv.y);
  ph=mix(ph,vec3(l),.45);
  ph=mix(ph,vec3(.86,.95,.98)+fbm(vUv*vec2(3.,6.)+uTime*.01)*.12,sky*.85);
  ph=mix(ph,vec3(.93,.99,.96),.36+e*.5);
  ph*=vec3(.98,1.03,1.0);
  vec3 c=mix(base,ph,uGarden);
  // god rays from the top right
  vec2 rp=vUv-vec2(1.05,1.1);float ang=atan(rp.y,rp.x);
  float ray=pow(max(0.,sin(ang*26.+fbm(vec2(ang*4.,uTime*.05))*3.)),3.)*smoothstep(1.3,.1,length(rp));
  c+=ray*uRays*.1;
  // white bloom the hand grows out of
  vec2 bd=vUv-uBlobC;bd.x*=uAspect;float bn=fbm(bd*3.+uTime*.15)*.25;
  float blob=1.-smoothstep(uBlob*.55-.1,uBlob*.55+.25,length(bd)+bn-.1);
  c=mix(c,vec3(1.),blob*min(1.,uBlob*1.6));
  gl_FragColor=vec4(c,1.);
}`;

export function makeStage1(ctx: Ctx) {
  const { renderer } = ctx;
  const photo = new THREE.TextureLoader().load("/nullpoint/garden.jpg");
  photo.generateMipmaps = true; photo.minFilter = THREE.LinearMipmapLinearFilter;
  const bg = fsQuad(BG_FS, {
    uPhoto: { value: photo }, uGarden: { value: 0 }, uAspect: { value: ctx.aspect }, uPhotoAspect: { value: 1.5 },
    uBlob: { value: 0 }, uRays: { value: 0 }, uTime: { value: 0 }, uBlobC: { value: new THREE.Vector2(0.5, 0.5) },
  });

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, ctx.aspect, 0.1, 100);
  cam.position.set(0, 0, 12);

  const gMat = handMaterial({ color: 0x55e05f, deep: 0x17944a, rim: 0xc9fbff, sss: 0.45, fadeArm: 0.6 });
  const green = makeHand({ material: gMat, armLength: 4.5 });
  scene.add(green.group);
  const sMat = handMaterial({ color: 0xf0b394, deep: 0xa65a42, rim: 0xfff0e6, sss: 0.7, fadeArm: 0.55 });
  const human = makeHand({ material: sMat, left: true, armLength: 4.5 });
  scene.add(human.group);

  // coin orbit
  const faces = coinFaces();
  const coinGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.09, 40, 1);
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0xe9e6e1, transparent: true });
  const coins = faces.map((f) => {
    const face = new THREE.MeshBasicMaterial({ map: f, transparent: true });
    const m = new THREE.Mesh(coinGeo, [edgeMat, face, face]);
    scene.add(m); return m;
  });
  const orbit = new THREE.Group(); scene.add(orbit);

  // petals
  const R = rng(11);
  const PN = ctx.mobile ? 34 : 60;
  const petalGeo = new THREE.PlaneGeometry(0.6, 0.38, 4, 2);
  { const pa = petalGeo.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i); pa.setZ(i, x * x * 0.8); } }
  const petalMat = new THREE.ShaderMaterial({
    transparent: true, side: THREE.DoubleSide, depthWrite: false,
    uniforms: { uOp: { value: 0 } },
    vertexShader: `varying vec2 vUv;varying float vD;void main(){vUv=uv;vec4 mv=modelViewMatrix*instanceMatrix*vec4(position,1.);vD=-mv.z;gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec2 vUv;varying float vD;uniform float uOp;void main(){vec2 p=vUv-.5;p.x*=1.;float r=length(p*vec2(1.,1.5));float a=1.-smoothstep(.36,.5,r);
      vec3 c=mix(vec3(.98,.55,.75),vec3(1.,.82,.9),vUv.y);float blur=smoothstep(4.,1.,vD)+smoothstep(14.,22.,vD);gl_FragColor=vec4(c,a*uOp*(1.-blur*.55));}`,
  });
  const petals = new THREE.InstancedMesh(petalGeo, petalMat, PN);
  const pData = Array.from({ length: PN }, () => ({ x: (R() - 0.5) * 16, y: (R() - 0.5) * 10, z: -4 + R() * 12, s: 0.5 + R() * 1.4, sp: 0.2 + R() * 0.5, ph: R() * 6.28, rx: R() * 6, ry: R() * 6 }));
  scene.add(petals);

  const dummy = new THREE.Object3D();
  const v3 = new THREE.Vector3(), v4 = new THREE.Vector3();
  let holdPt: { x: number; y: number } | null = null;
  const phone = () => ctx.aspect < 1;

  function layout() { fitCam(cam, ctx, 35); bg.u.uAspect.value = ctx.aspect; }
  layout();
  photo.addEventListener?.("load" as never, () => {});
  const img = photo.image as HTMLImageElement | undefined;
  if (img && img.width) bg.u.uPhotoAspect.value = img.width / img.height;

  return {
    render(target: THREE.WebGLRenderTarget, p: number, dt: number) {
      const t = ctx.time;
      if (photo.image && (photo.image as HTMLImageElement).width) bg.u.uPhotoAspect.value = (photo.image as HTMLImageElement).width / (photo.image as HTMLImageElement).height;
      bg.u.uTime.value = t;
      const ph = phone();
      const bloom = sr(p, 0.08, 0.16) * (1 - sr(p, 0.2, 0.3));
      const garden = sr(p, 0.48, 0.62);
      bg.u.uBlob.value = bloom * 1.25 + sr(p, 0.5, 0.56) * (1 - sr(p, 0.56, 0.64)) * 1.4;
      bg.u.uRays.value = sr(p, 0.25, 0.4) + garden * 0.6;
      bg.u.uGarden.value = garden;

      /* green hand */
      const a = sr(p, 0.1, 0.26);           // emerge
      const adam = sr(p, 0.5, 0.66);        // move into the creation pose
      green.setPose(mixPose(mixPose(HAND_POSES.relaxed, HAND_POSES.claw, a * (1 - adam) * 0.45 + 0.1), { ...HAND_POSES.reach, spread: 0.2 }, adam));
      const reachPos = new THREE.Vector3(ph ? 0.1 : -0.1, (ph ? -1.4 : -2.4) + sr(p, 0.2, 0.5) * 0.5, 0);
      const adamPos = new THREE.Vector3(ph ? -1.5 : -3.3, ph ? 1.4 : 1.25, 0);
      const s1 = mix(0.4, ph ? 1.6 : 2.15, a);
      green.group.scale.setScalar(mix(s1, ph ? 1.15 : 1.65, adam));
      v3.set(mix(0, reachPos.x, a), mix(-0.2, reachPos.y, a), mix(-2, 0, a)).lerp(adamPos, adam);
      v3.x += Math.sin(t * 0.7) * 0.05 + ctx.pointer.x * 0.15; v3.y += Math.sin(t * 0.9) * 0.06 + ctx.pointer.y * 0.1;
      green.group.position.copy(v3);
      const reachRot = new THREE.Euler(-0.3, 0.2, -0.6);
      const adamRot = new THREE.Euler(1.1, 0.1, -1.9);
      green.group.rotation.set(mix(reachRot.x, adamRot.x, adam) - ctx.pointer.y * 0.08, mix(reachRot.y, adamRot.y, adam) + ctx.pointer.x * 0.1 + Math.sin(t * 0.4) * 0.04, mix(reachRot.z, adamRot.z, adam));
      gMat.uniforms.uOpacity.value = sr(p, 0.1, 0.18);
      gMat.uniforms.uGlow.value = (1 - a) * 0.6;
      gMat.uniforms.uFade.value = mix(0.6, 0.75, adam);

      /* human hand from the right */
      const hIn = sr(p, 0.6, 0.78);
      const close = sr(p, 0.78, 1);
      human.setPose(mixPose(HAND_POSES.relaxed, { ...HAND_POSES.reach, spread: 0.15 }, 0.75));
      human.group.scale.setScalar(ph ? 1.15 : 1.65);
      human.group.position.set(mix(ph ? 5 : 9, ph ? 1.5 : 3.4, hIn) - close * (ph ? 0.15 : 0.35) + Math.sin(t * 0.8) * 0.04, mix(-5, ph ? -1.6 : -2.1, hIn) + close * 0.15, 0.4);
      human.group.rotation.set(-0.7, 0.2, 1.15 - close * 0.05);
      human.group.visible = hIn > 0;
      sMat.uniforms.uOpacity.value = hIn;

      /* coins orbit the wrist */
      const cOp = sr(p, 0.2, 0.3) * (1 - sr(p, 0.5, 0.58));
      green.root.localToWorld(v4.set(0, -0.6, 0));
      orbit.position.copy(v4);
      orbit.rotation.set(1.2, 0.3, -0.5);
      coins.forEach((c, i) => {
        const ang = (i / coins.length) * Math.PI * 2 + t * 0.35 + p * 4;
        const rad = mix(1.2, ph ? 2.2 : 2.9, sr(p, 0.18, 0.3));
        v3.set(Math.cos(ang) * rad, Math.sin(ang * 2) * 0.12, Math.sin(ang) * rad);
        v3.applyEuler(orbit.rotation).add(orbit.position);
        c.position.copy(v3);
        c.rotation.set(Math.PI / 2 + Math.sin(ang) * 0.5, ang * 0.5, Math.cos(ang) * 0.6);
        c.scale.setScalar(ph ? 0.75 : 1);
        c.visible = cOp > 0.01;
        const mats = c.material as THREE.MeshBasicMaterial[];
        mats[1].opacity = cOp;
      });
      edgeMat.opacity = cOp;

      /* petals */
      petalMat.uniforms.uOp.value = sr(p, 0.5, 0.62);
      pData.forEach((d, i) => {
        const yy = ((d.y - t * d.sp * 0.6 + 50) % 10) - 5;
        dummy.position.set(d.x + Math.sin(t * 0.5 + d.ph) * 0.6, yy, d.z - 6);
        dummy.rotation.set(d.rx + t * d.sp, d.ry + t * 0.3, t * 0.2 + d.ph);
        dummy.scale.setScalar(d.s);
        dummy.updateMatrix(); petals.setMatrixAt(i, dummy.matrix);
      });
      petals.instanceMatrix.needsUpdate = true;
      petals.visible = garden > 0.01;

      cam.position.set(ctx.pointer.x * 0.25, ctx.pointer.y * 0.15, 12 - sr(p, 0, 0.5) * 0.6 + adam * 0.6);
      cam.lookAt(0, 0, 0);

      // hold point: between the finger tips
      const tA = green.tipWorld(1), tB = human.tipWorld(1);
      const mid = tA.clone().lerp(tB, 0.5);
      holdPt = toScreen(mid, cam, ctx);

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
      green.dispose(); human.dispose(); gMat.dispose(); sMat.dispose(); bg.m.dispose(); photo.dispose();
      faces.forEach((f) => f.dispose()); coinGeo.dispose(); petalGeo.dispose(); petalMat.dispose(); edgeMat.dispose();
    },
  };
}
