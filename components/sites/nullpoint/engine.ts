/* Nullpoint engine: one WebGL renderer, a per-stage virtual scroll (wheel / touch), auto-playing
   gates between stages, hold-to-continue checkpoints and a shared post pass (grain, vignette,
   ripple, white flashes, circle reveals). Stage scenes live in s0..s5. */
import * as THREE from "three";
import { makeFrostDraw, type FrostDraw } from "@/lib/patterns/frost-draw";
import { loopGesture } from "@/lib/patterns/loop-gesture";
import { makeHand, handMaterial, HAND_POSES } from "@/lib/patterns/stylized-hand";
import { Ctx, StageScene, NOISE, fsQuad, makeRT, sizeRT, orthoCam, clamp01, range, damp, sr } from "./gl";
import { makeLoader } from "./s0";
import { makeStage1 } from "./s1";
import { makeGate12 } from "./g12";
import { makeStage2 } from "./s2";
import { makeStage3 } from "./s3";
import { makeStage4 } from "./s4";
import { makeStage5, type MapControls } from "./s5";
import { disposeCity } from "./city";

export type Seg = { id: string; vh: number; auto?: number; hold?: string; stage: number };
export const SEGS: Seg[] = [
  { id: "stage1", vh: 175, stage: 1, hold: "TAP\nHOLD" },
  { id: "gate12", vh: 50, stage: 1.5, auto: 3.6 },
  { id: "stage2", vh: 250, stage: 2 },
  { id: "stage3", vh: 325, stage: 3, hold: "TAP\nHOLD" },
  { id: "gate34", vh: 50, stage: 3.5, auto: 2.6 },
  { id: "stage4", vh: 368, stage: 4 },
  { id: "gate45", vh: 50, stage: 4.5, auto: 1.6 },
  { id: "stage5", vh: 60, stage: 5 },
];
export const TOTAL_VH = SEGS.reduce((a, s) => a + s.vh, 0);

export type Frame = {
  phase: "loading" | "logo" | "draw" | "melt" | "story";
  load: number;            // 0..1 while loading
  seg: number; p: number;  // active segment and its local progress
  global: number;          // 0..1 over the whole story (ruler)
  stage: number;           // 1, 1.5, 2 ...
  hold: { x: number; y: number; label: string } | null;
  holdProgress: number;
  drawing: boolean;
  theme: "dark" | "light";
};

export type Hooks = {
  frame: (f: Frame) => void;
  xp: (amount: number) => void;
  sfx: (name: string, opt?: number) => void;
  phase: (p: Frame["phase"]) => void;
};

const POST_FS = `precision highp float;varying vec2 vUv;
uniform sampler2D tA,tB;uniform float uMix,uMode,uTime,uGrain,uVig,uWhite,uAspect,uRipple,uRippleT,uDark,uCA,uGlow;uniform vec3 uVigCol,uGlowCol;uniform vec2 uC,uGlowP;
${NOISE}
void main(){
  vec2 uv=vUv;
  // ripple: rings travel out from uC
  if(uRipple>0.){vec2 d=uv-uC;d.x*=uAspect;float r=length(d);float w=sin(r*42.-uRippleT*9.)*exp(-r*2.6)*uRipple*smoothstep(uRippleT*.55+.05,uRippleT*.55-.2,r);uv+=normalize(d+1e-5)*w*.012;}
  vec3 a;
  if(uCA>0.){vec2 o=(uv-.5)*uCA*.012;a=vec3(texture2D(tA,uv+o).r,texture2D(tA,uv).g,texture2D(tA,uv-o).b);}else a=texture2D(tA,uv).rgb;
  if(uMix>0.){
    vec3 b=texture2D(tB,uv).rgb;
    if(uMode<.5){a=mix(a,b,uMix);}
    else{vec2 d=uv-uC;d.x*=uAspect;float r=length(d);float n=fbm(uv*6.+uTime*.1)*.08;
      float R=uMix*1.25;float m=1.-smoothstep(R-.01,R+.01,r+n);
      float rim=smoothstep(R-.06,R,r+n)*(1.-smoothstep(R,R+.012,r+n));
      a=mix(a,b,m);a+=rim*vec3(.95,.85,.55)*.6*uMix*(1.-uMix);}
  }
  vec2 vd=vUv-.5;vd.x*=uAspect*.8;float v=smoothstep(.35,1.05,length(vd));
  a=mix(a,uVigCol,v*uVig);
  if(uGlow>0.){vec2 gd=vUv-uGlowP;gd.x*=uAspect;float gl=exp(-dot(gd,gd)*38.);a+=uGlowCol*gl*uGlow;a=mix(a,vec3(1.),smoothstep(.55,1.,gl)*uGlow*.5);}
  a=mix(a,vec3(1.),uWhite);
  a=mix(a,vec3(0.),uDark);
  float g=h21(vUv*vec2(1243.,871.)+fract(uTime*7.31))-.5;
  a+=g*uGrain;
  gl_FragColor=vec4(a,1.);
}`;

export function makeEngine(canvas: HTMLCanvasElement, hooks: Hooks, opts: { mobile: boolean; startAt?: number; skipLoader?: boolean; handTest?: boolean }) {
  const cmWas = THREE.ColorManagement.enabled;
  THREE.ColorManagement.enabled = false;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(DPR);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.autoClear = true;

  const ctx: Ctx = {
    renderer, w: window.innerWidth, h: window.innerHeight, aspect: window.innerWidth / window.innerHeight,
    mobile: opts.mobile, pointer: new THREE.Vector2(), rawPointer: new THREE.Vector2(), time: 0,
  };

  const rtA = makeRT(ctx), rtB = makeRT(ctx), rtF = makeRT(ctx);
  const post = fsQuad(POST_FS, {
    tA: { value: rtA.texture }, tB: { value: rtB.texture }, uMix: { value: 0 }, uMode: { value: 0 }, uTime: { value: 0 },
    uGrain: { value: 0.035 }, uVig: { value: 0 }, uVigCol: { value: new THREE.Color(0x000000) }, uWhite: { value: 0 }, uDark: { value: 0 },
    uAspect: { value: ctx.aspect }, uRipple: { value: 0 }, uRippleT: { value: 0 }, uC: { value: new THREE.Vector2(0.5, 0.5) }, uCA: { value: 0 }, uGlow: { value: 0 }, uGlowCol: { value: new THREE.Color(1, 1, 1) }, uGlowP: { value: new THREE.Vector2(0.5, 0.5) },
  });
  const P = post.u;

  const frost: FrostDraw = makeFrostDraw(renderer, { tint: [0.77, 1, 0.8], radius: opts.mobile ? 0.085 : 0.07, fade: 0.992, headFade: 0.88 });

  // scenes are created lazily so the loader can show while the rest compiles
  const loader = makeLoader(ctx);
  const scenes: Record<string, StageScene> = {};
  const build = (id: string): StageScene => {
    if (scenes[id]) return scenes[id];
    const s = id === "stage1" ? makeStage1(ctx) : id === "gate12" ? makeGate12(ctx, () => build("stage1"), () => build("stage2"))
      : id === "stage2" ? makeStage2(ctx) : id === "stage3" ? makeStage3(ctx) : id === "stage4" ? makeStage4(ctx) : id === "stage5" ? makeStage5(ctx) : null;
    if (s) scenes[id] = s;
    return s as StageScene;
  };

  /* ---------------- state ---------------- */
  let phase: Frame["phase"] = opts.skipLoader ? "story" : "loading";
  let load = 0, loadT = 0, logoT = 0, meltT = 0;
  let seg = 0, pos = 0, target = 0, autoT = 0;
  const holdDone = new Set<number>();
  let holding = false, holdP = 0;
  let drawing = false;
  let disposed = false;
  const gesture = loopGesture({
    minRadius: Math.min(ctx.w, ctx.h) * 0.06,
    onLoop: () => { if (phase === "draw") startMelt(); },
    onNear: () => hooks.sfx("near"),
  });

  function startMelt() {
    phase = "melt"; meltT = 0; hooks.phase(phase); hooks.sfx("zero"); hooks.xp(100);
    frost.spread(3.5); build("stage1");
  }

  if (opts.skipLoader) { build("stage1"); }
  if (opts.startAt !== undefined) {
    // jump straight to a segment (debug / deep links): ?seg=3&p=.4
    seg = Math.max(0, Math.min(SEGS.length - 1, Math.floor(opts.startAt)));
    pos = target = (opts.startAt - seg) * SEGS[seg].vh;
    for (let i = 0; i < seg; i++) if (SEGS[i].hold) holdDone.add(i);
    phase = "story";
    setTimeout(() => hooks.xp(100 + holdDone.size * 100 + (seg > 2 ? 100 : 0)), 50);
    build(SEGS[seg].id);
  }

  /* ---------------- input ---------------- */
  const onWheel = (e: WheelEvent) => {
    if (phase !== "story") return;
    const d = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
    target += (d / ctx.h) * 100 * 0.42;
  };
  let lastTouchY = 0, touchActive = false;
  const onTouchStart = (e: TouchEvent) => { lastTouchY = e.touches[0].clientY; touchActive = true; };
  const onTouchMove = (e: TouchEvent) => {
    if (!touchActive) return;
    const y = e.touches[0].clientY; const d = lastTouchY - y; lastTouchY = y;
    if (phase === "story") { target += (d / ctx.h) * 100 * 1.1; if (e.cancelable) e.preventDefault(); }
  };
  const onTouchEnd = () => { touchActive = false; };
  const onKey = (e: KeyboardEvent) => {
    if (phase !== "story") return;
    if (["ArrowDown", "PageDown", " "].includes(e.key)) target += e.key === "ArrowDown" ? 10 : 35;
    if (["ArrowUp", "PageUp"].includes(e.key)) target -= e.key === "ArrowUp" ? 10 : 35;
  };
  const toUv = (x: number, y: number) => [x / ctx.w, 1 - y / ctx.h] as const;
  const onPDown = (e: PointerEvent) => {
    if (phase === "draw" || phase === "logo") {
      drawing = true; gesture.end(); gesture.push(e.clientX, e.clientY);
      const [u, v] = toUv(e.clientX, e.clientY); frost.pointer(u, v, true); hooks.sfx("drawStart");
    }
  };
  let hasPointer = false;
  const onPMove = (e: PointerEvent) => {
    if (e.pointerType === "mouse") hasPointer = true;
    ctx.rawPointer.set((e.clientX / ctx.w) * 2 - 1, -(e.clientY / ctx.h) * 2 + 1);
    if (drawing) { gesture.push(e.clientX, e.clientY); const [u, v] = toUv(e.clientX, e.clientY); frost.pointer(u, v, true); }
  };
  const onPUp = () => { if (drawing) { drawing = false; gesture.end(); frost.pointer(frost ? 0.5 : 0, 0.5, false); hooks.sfx("drawEnd"); } };
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("touchstart", onTouchStart, { passive: true });
  window.addEventListener("touchmove", onTouchMove, { passive: false });
  window.addEventListener("touchend", onTouchEnd);
  window.addEventListener("keydown", onKey);
  canvas.addEventListener("pointerdown", onPDown);
  window.addEventListener("pointermove", onPMove);
  window.addEventListener("pointerup", onPUp);
  window.addEventListener("pointercancel", onPUp);

  function resize() {
    ctx.w = window.innerWidth; ctx.h = window.innerHeight; ctx.aspect = ctx.w / ctx.h;
    renderer.setSize(ctx.w, ctx.h, false);
    [rtA, rtB, rtF].forEach((r) => sizeRT(ctx, r));
    P.uAspect.value = ctx.aspect;
    frost.resize(); loader.resize?.();
    Object.values(scenes).forEach((s) => s.resize?.());
  }
  window.addEventListener("resize", resize);

  /* ---------------- api for the UI ---------------- */
  const api = {
    ctx,
    setHolding(v: boolean) { holding = v; },
    map(): MapControls | null { const s = build("stage5") as unknown as { controls?: MapControls }; return s?.controls ?? null; },
    advance() { // hold completed
      if (!SEGS[seg].hold) return;
      holdDone.add(seg); holdP = 0; holding = false;
      hooks.xp(100); hooks.sfx("holdDone");
      nextSeg();
    },
    jumpTo(stageIndex: number) {
      const i = SEGS.findIndex((s) => s.stage === stageIndex);
      if (i < 0) return;
      for (let k = 0; k < i; k++) if (SEGS[k].hold) holdDone.add(k);
      seg = i; pos = target = 0; autoT = 0; phase = "story"; build(SEGS[i].id); scenes[SEGS[i].id]?.enter?.();
      if (SEGS[i + 1]) build(SEGS[i + 1].id);
    },
    dispose() {
      disposed = true;
      window.removeEventListener("wheel", onWheel); window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove); window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey); canvas.removeEventListener("pointerdown", onPDown);
      window.removeEventListener("pointermove", onPMove); window.removeEventListener("pointerup", onPUp);
      window.removeEventListener("pointercancel", onPUp); window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      loader.dispose(); Object.values(scenes).forEach((s) => s.dispose());
      frost.dispose(); rtA.dispose(); rtB.dispose(); rtF.dispose(); post.m.dispose();
      disposeCity(ctx); renderer.dispose(); THREE.ColorManagement.enabled = cmWas;
    },
  };

  function nextSeg() {
    if (seg >= SEGS.length - 1) return;
    if (SEGS[seg].id === "stage2" || SEGS[seg].id === "stage4") hooks.xp(100);
    seg++; pos = target = 0; autoT = 0;
    const s = build(SEGS[seg].id); s?.enter?.();
    if (SEGS[seg].auto) hooks.sfx("gate:" + SEGS[seg].id);
    // warm up the next one
    if (SEGS[seg + 1]) setTimeout(() => !disposed && build(SEGS[seg + 1]?.id ?? ""), 400);
  }

  /* ---------------- loop ---------------- */
  const clock = new THREE.Clock();
  let raf = 0;
  const present = () => { renderer.setRenderTarget(null); renderer.render(post.scene, orthoCam); };

  let testScene: THREE.Scene | null = null, testCam: THREE.PerspectiveCamera | null = null;
  if (opts.handTest) {
    testScene = new THREE.Scene(); testScene.background = new THREE.Color(0xdddddd);
    testCam = new THREE.PerspectiveCamera(30, ctx.aspect, 0.1, 100); testCam.position.set(0, 0, 16);
    const names = Object.keys(HAND_POSES);
    names.forEach((n, i) => {
      const h = makeHand({ material: handMaterial(), armLength: 1.2 });
      h.setPose(HAND_POSES[n]); h.group.position.set((i % 3 - 1) * 3.6, i < 3 ? 2.2 : -2.6, 0);
      h.group.rotation.set(0.2, i % 2 ? 0.5 : -0.5, 0); testScene!.add(h.group);
    });
  }
  function frame() {
    raf = requestAnimationFrame(frame);
    if (testScene && testCam) { testScene.children.forEach((c, i) => { c.rotation.y = Math.sin(ctx.time * 0.5 + i) * 1.2; }); ctx.time += 0.016; renderer.setRenderTarget(null); renderer.render(testScene, testCam); return; }
    const rawDt = clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    const hdt = Math.min(rawDt, 0.3);
    ctx.time += dt; P.uTime.value = ctx.time;
    ctx.pointer.x = damp(ctx.pointer.x, ctx.rawPointer.x, 4, dt);
    ctx.pointer.y = damp(ctx.pointer.y, ctx.rawPointer.y, 4, dt);
    P.uMix.value = 0; P.uWhite.value = 0; P.uDark.value = 0; P.uRipple.value = 0; P.uCA.value = 0; P.uVig.value = 0; P.uGlow.value = 0;
    P.uGlowP.value.set(ctx.pointer.x * 0.5 + 0.5, ctx.pointer.y * 0.5 + 0.5);
    P.tA.value = rtA.texture; P.tB.value = rtB.texture;

    let holdInfo: Frame["hold"] = null;

    if (phase === "loading" || phase === "logo" || phase === "draw" || phase === "melt") {
      if (phase === "loading") {
        loadT += hdt;
        // eased count: quick at first, settles into 0 over ~4.2 s
        load = clamp01(loadT / 4.2); load = 1 - Math.pow(1 - load, 1.6);
        if (loadT > 4.4) { phase = "logo"; logoT = 0; hooks.phase(phase); build("stage1"); }
      } else if (phase === "logo") {
        logoT += dt;
        if (logoT > 1.1) { phase = "draw"; hooks.phase(phase); }
      }
      if (phase === "draw" || phase === "logo") logoT += phase === "draw" ? dt : 0;
      let melt = 0, white = 0, src: "loader" | "s1" = "loader", trailWhite = 0;
      if (phase === "melt") {
        meltT += hdt;
        trailWhite = range(meltT, 0.2, 1.4);
        white = sr(meltT, 2.6, 3.5);
        if (meltT > 3.5) {
          src = "s1"; frost.stopSpread();
          melt = range(meltT, 3.5, 5.3) * 1.5;
          white = 1 - sr(meltT, 3.5, 4.6);
          trailWhite = 0;
        }
        if (meltT > 5.3) { phase = "story"; hooks.phase(phase); seg = 0; pos = target = 0; frost.clear(); }
      }
      if (phase !== "story") {
        if (src === "loader") loader.render(rtA, load, dt, { logo: phase === "loading" ? 0 : Math.min(1, logoT / 0.8), logoOut: phase === "draw" || phase === "melt" ? range(logoT, 1.6, 2.4) : 0, melt: phase === "melt" ? range(meltT, 0, 3.4) : 0 });
        else { build("stage1").render(rtA, 0, dt); }
        frost.set({ freeze: phase === "loading" ? load : 1, whiteout: white, melt, trailWhite, displace: 0.05 });
        frost.render(rtA.texture, rtF, dt, ctx.time);
        P.tA.value = rtF.texture;
        P.uGrain.value = 0.04;
        present();
        hooks.frame({ phase, load, seg: 0, p: 0, global: 0, stage: 0, hold: null, holdProgress: 0, drawing, theme: "dark" });
        return;
      }
    }

    /* story */
    const S = SEGS[seg];
    if (S.auto) {
      autoT += hdt;
      pos = target = Math.min(S.vh, (autoT / S.auto) * S.vh);
      if (autoT >= S.auto) nextSeg();
    } else {
      const max = S.vh;
      target = Math.max(0, Math.min(max + (S.hold && !holdDone.has(seg) ? 0 : 6), target));
      pos = damp(pos, target, 4.6, dt);
      if (pos > max - 0.4 && target >= max) {
        if (!S.hold) nextSeg();
      }
    }
    const S2 = SEGS[seg];
    const p = clamp01(pos / S2.vh);
    const scene = build(S2.id);
    let theme: Frame["theme"] = S2.stage === 3 || S2.stage === 3.5 ? "dark" : "light";
    P.uGrain.value = S2.stage >= 3 && S2.stage < 4 ? 0.07 : 0.03;

    if (S2.id === "stage2" && p > 0.82) {
      // stage 2 hands over to the banknote: circle opens from the stone hand
      scene.render(rtA, p, dt);
      build("stage3").render(rtB, 0, dt);
      P.uMix.value = sr(p, 0.86, 1); P.uMode.value = 1; P.uC.value.set(0.5, 0.52);
      if (p > 0.95) theme = "dark";
    } else if (S2.id === "gate34") {
      build("stage3").render(rtA, 1 + p, dt);
      P.uWhite.value = sr(p, 0.35, 0.6);
      P.uCA.value = sr(p, 0, 0.5) * 3;
      if (p > 0.6) { build("stage4").render(rtA, 0, dt); P.uWhite.value = 1 - sr(p, 0.62, 1); }
      theme = p > 0.6 ? "light" : "dark";
    } else if (S2.id === "gate45") {
      build("stage4").render(rtA, 1, dt);
      build("stage5").render(rtB, 0, dt);
      P.uMix.value = sr(p, 0.2, 0.9); P.uMode.value = 0;
    } else if (S2.id === "gate12") {
      scene.render(rtA, p, dt);
      P.uRipple.value = 1 - sr(p, 0.25, 0.4); P.uRippleT.value = p * 3.6 * 1.4;
      const hp = scenes.stage1?.holdPoint?.();
      if (hp) P.uC.value.set(hp.x / ctx.w, 1 - hp.y / ctx.h);
      P.uWhite.value = sr(p, 0.22, 0.3) * (1 - sr(p, 0.3, 0.42)) * 0.9;
    } else {
      scene.render(rtA, p, dt);
    }
    if (!ctx.mobile && hasPointer) {
      if (S2.stage === 1) { P.uGlow.value = 0.55; P.uGlowCol.value.setRGB(1, 1, 0.96); }
      else if (S2.stage === 3) { P.uGlow.value = 0.22; P.uGlowCol.value.setRGB(1, 0.85, 0.55); }
      else if (S2.stage === 2) { P.uGlow.value = 0.25; P.uGlowCol.value.setRGB(1, 1, 1); }
    }
    if (S2.stage === 2) { P.uVig.value = 0.5; P.uVigCol.value.setRGB(0.55, 0.55, 0.56); }
    else if (S2.stage === 1) { P.uVig.value = 0.18; P.uVigCol.value.setRGB(0.55, 0.78, 0.7); }
    else if (S2.stage === 3) { P.uVig.value = 0.6; P.uVigCol.value.setRGB(0.0, 0.0, 0.0); }

    if (S2.hold && !holdDone.has(seg) && p > 0.985) {
      const hp = scene.holdPoint?.();
      if (hp) holdInfo = { ...hp, label: S2.hold };
      if (holding) holdP = Math.min(1, holdP + hdt / 1.6); else holdP = Math.max(0, holdP - hdt * 1.5);
      if (holdP >= 1) api.advance();
    } else holdP = 0;

    present();
    let g = 0; for (let i = 0; i < seg; i++) g += SEGS[i].vh; g += pos;
    hooks.frame({ phase, load: 1, seg, p, global: g / TOTAL_VH, stage: S2.stage, hold: holdInfo, holdProgress: holdP, drawing: false, theme });
  }
  raf = requestAnimationFrame(frame);
  return api;
}
export type Engine = ReturnType<typeof makeEngine>;
