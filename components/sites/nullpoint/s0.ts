/* Loader scene: deep green radial field, rolling counter bottom left (drawn into the scene so the
   ice freezes over it), the wordmark that replaces it, and a pointing hand painted like a relief
   map that rises into frame. Rendered under the frost-draw pane by the engine. */
import * as THREE from "three";
import { makeHand, HAND_POSES } from "@/lib/patterns/stylized-hand";
import { Ctx, NOISE, fsQuad, fitCam, easeOut, sr } from "./gl";
import { makeCounter } from "./tex";

const BG_FS = `precision highp float;varying vec2 vUv;uniform float uAspect,uLift;
vec3 g(float t){
  vec3 c0=vec3(212.,246.,235.)/255.,c1=vec3(179.,222.,209.)/255.,c2=vec3(145.,199.,183.)/255.,c3=vec3(112.,175.,156.)/255.,c4=vec3(78.,151.,130.)/255.,c5=vec3(53.,111.,94.)/255.,c6=vec3(28.,72.,57.)/255.;
  if(t<.15855)return c0;if(t<.26169)return mix(c0,c1,(t-.15855)/.10314);if(t<.36483)return mix(c1,c2,(t-.26169)/.10314);
  if(t<.46797)return mix(c2,c3,(t-.36483)/.10314);if(t<.57111)return mix(c3,c4,(t-.46797)/.10314);if(t<.78555)return mix(c4,c5,(t-.57111)/.21444);return mix(c5,c6,clamp((t-.78555)/.21445,0.,1.));}
void main(){vec2 d=vec2((vUv.x-.5)/1.267,(vUv.y+.3)/1.434);float t=length(d)-uLift*.25;gl_FragColor=vec4(g(t),1.);}`;

export function topoMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uOpacity: { value: 1 }, uTime: { value: 0 }, uLightDir: { value: new THREE.Vector3(0.3, 0.7, 0.8).normalize() } },
    vertexShader: `attribute float aAlong;varying vec3 vN,vV,vP;varying float vA;void main(){vA=aAlong;vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `precision highp float;uniform float uOpacity,uTime;uniform vec3 uLightDir;varying vec3 vN,vV,vP;varying float vA;
      ${NOISE}
      void main(){vec3 n=normalize(vN);float w=clamp((dot(n,normalize((viewMatrix*vec4(uLightDir,0.)).xyz))+.4)/1.4,0.,1.);
        float e=fbm(vP.xy*2.4+vP.z*1.3+3.)*1.1+fbm(vP.yz*5.)*.25;
        float band=fract(e*7.);float line=smoothstep(.0,.06,band)*smoothstep(1.,.94,band);
        vec3 water=vec3(.36,.66,.86),low=vec3(.29,.62,.22),mid=vec3(.55,.83,.27),high=vec3(.86,.93,.44);
        vec3 c=e<.52?mix(water*.8,water,e/.52):e<.72?mix(low,mid,(e-.52)/.2):mix(mid,high,clamp((e-.72)/.3,0.,1.));
        c*=.82+.18*line;c*=.55+.6*w;
        float fr=pow(1.-max(dot(n,vV),0.),2.5);c+=vec3(.7,.95,1.)*fr*.35;
        gl_FragColor=vec4(c,uOpacity*smoothstep(0.,.55,vA));}`,
  });
}

export function makeLoader(ctx: Ctx) {
  const { renderer } = ctx;
  const bg = fsQuad(BG_FS, { uAspect: { value: ctx.aspect }, uLift: { value: 0 } });

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, ctx.aspect, 0.1, 100);
  cam.position.set(0, 0, 11);
  const mat = topoMaterial();
  const hand = makeHand({ material: mat, armLength: 4 });
  hand.setPose(HAND_POSES.point);
  hand.group.scale.setScalar(1.6);
  scene.add(hand.group);
  scene.add(new THREE.AmbientLight(0xffffff, 1));

  // counter overlay in px space
  const ui = new THREE.Scene();
  const uiCam = new THREE.OrthographicCamera(0, ctx.w, ctx.h, 0, -1, 1);
  const counter = makeCounter();
  const cMat = new THREE.MeshBasicMaterial({ map: counter.tex, transparent: true, depthTest: false });
  const cMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cMat);
  ui.add(cMesh);

  function layout() {
    uiCam.right = ctx.w; uiCam.top = ctx.h; uiCam.updateProjectionMatrix();
    const phone = ctx.w < 768;
    const fs = ctx.h * (phone ? 0.10185 : 0.16667);
    const hh = fs * (256 / 210), ww = hh * counter.aspect;
    cMesh.scale.set(ww, hh, 1);
    cMesh.position.set(ctx.w * (phone ? 0.041667 : 0.020833) + ww / 2, ctx.h * 0.037 + hh / 2 - fs * 0.13, 0);
    fitCam(cam, ctx, 35);
    bg.u.uAspect.value = ctx.aspect;
  }
  layout();

  let logoX = 0;
  return {
    render(target: THREE.WebGLRenderTarget, load: number, dt: number, s: { logo: number; logoOut: number; melt: number }) {
      const value = 99 * (1 - load);
      counter.draw(value, s.logo);
      logoX = -s.logoOut * 750 * (ctx.w / 1920);
      cMesh.position.x = (ctx.w < 768 ? ctx.w * 0.041667 : ctx.w * 0.020833) + cMesh.scale.x / 2 + logoX;
      cMat.opacity = 1 - s.logoOut;
      bg.u.uLift.value = s.melt;
      // the hand rises with the logo, then idles
      const rise = easeOut(Math.min(1, s.logo * 1.0));
      const phone = ctx.aspect < 1;
      hand.group.position.set(0.15 + ctx.pointer.x * 0.12, -9 + rise * (phone ? 6.2 : 6.6) + Math.sin(ctx.time * 0.9) * 0.05, 0);
      hand.group.rotation.set(-0.12 + ctx.pointer.y * 0.06, -0.35 + ctx.pointer.x * 0.15 + Math.sin(ctx.time * 0.5) * 0.05, -0.04);
      hand.group.visible = s.logo > 0;
      mat.uniforms.uTime.value = ctx.time;
      mat.uniforms.uOpacity.value = 1 - sr(s.melt, 0.7, 1);
      renderer.setRenderTarget(target);
      renderer.autoClear = false; renderer.clear();
      renderer.render(bg.scene, uiCam);
      renderer.render(scene, cam);
      renderer.clearDepth();
      renderer.render(ui, uiCam);
      renderer.autoClear = true;
      void dt;
    },
    resize: layout,
    dispose() { hand.dispose(); mat.dispose(); bg.m.dispose(); cMat.dispose(); counter.tex.dispose(); },
  };
}
