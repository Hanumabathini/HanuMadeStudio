"use client";

import { useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  Color,
  Mesh,
  ShaderMaterial,
  Vector3,
  Vector4,
} from "three";
import { range, scroll } from "@/lib/scroll-store";
import { STAND } from "@/lib/shelf-layout";
import { isSmallScreen } from "@/lib/stores";

/**
 * Bespoke GLSL: the air in the room.
 *
 *  LIGHT SHAFTS — open cones whose fragment shader builds volumetric haze
 *  from 3D fbm noise. Edges fall off with view-facing (a cheap stand-in for
 *  integrating density through a cone). uTime drifts the haze upward,
 *  uProgress rolls it through a new noise field as the story advances, and
 *  uVelocity shears it and thickens it while the reader scrolls fast.
 *
 *  DUST — motes that are only visible where they sit inside a shaft. The
 *  vertex shader tests each mote against both cones analytically, so the
 *  dust "lights up" exactly in the beams and sinks back into the dark.
 */

const NOISE = /* glsl */ `
  float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vnoise(vec3 x){
    vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * vnoise(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
`;

const shaftVert = /* glsl */ `
  varying vec2 vUv; varying vec3 vWorld; varying vec3 vNormalW; varying vec3 vViewDir;
  void main(){
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const shaftFrag = /* glsl */ `
  uniform float uTime, uProgress, uVelocity, uIntensity;
  uniform vec3 uColor;
  varying vec2 vUv; varying vec3 vWorld; varying vec3 vNormalW; varying vec3 vViewDir;
  ${NOISE}
  void main(){
    float facing = abs(dot(normalize(vNormalW), normalize(vViewDir)));
    float core = pow(facing, 2.4);
    float along = vUv.y;
    float fall = smoothstep(0.0, 0.08, along) * (1.0 - smoothstep(0.62, 1.0, along)) * mix(1.0, 0.5, along);
    vec3 q = vWorld * 0.55 + vec3(uProgress * 2.4, uTime * 0.035, -uTime * 0.02);
    q.y += uVelocity * 1.2;
    float haze = fbm(q);
    float streak = smoothstep(0.35, 0.95, vnoise(vec3(vUv.x * 26.0, along * 2.0 - uTime * 0.05, uProgress * 3.0)));
    float density = (0.45 + 1.0 * haze) * (0.7 + 0.4 * streak);
    float a = core * fall * density * uIntensity * (1.0 + abs(uVelocity) * 0.6);
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`;

const dustVert = /* glsl */ `
  attribute float aSeed;
  uniform float uTime, uProgress, uVelocity, uPixelRatio, uSize;
  uniform vec3 uBoxMin, uBoxSize;
  uniform vec3 uShaftO[2]; uniform vec3 uShaftD[2]; uniform vec4 uShaftP[2];
  varying float vLight; varying float vTwinkle;

  float shaftLight(vec3 p, vec3 o, vec3 d, vec4 s){
    vec3 op = p - o;
    float t = dot(op, d);
    float r = mix(s.y, s.z, clamp(t / s.x, 0.0, 1.0));
    float dist = length(op - d * t);
    return (1.0 - smoothstep(r * 0.5, r, dist)) * step(0.0, t) * step(t, s.x) * s.w;
  }

  void main(){
    vec3 p = position;
    float t = uTime * (0.08 + 0.08 * aSeed);
    p.x += sin(t + aSeed * 40.0) * 0.4;
    p.z += cos(t * 0.8 + aSeed * 23.0) * 0.3;
    // Slow settle, wrapped in the room box; a scroll flick kicks the air.
    float drop = uTime * 0.025 * (0.3 + aSeed) + uVelocity * 0.5 * aSeed + uProgress * 1.5;
    p.y = uBoxMin.y + mod(p.y - uBoxMin.y - drop, uBoxSize.y);

    vLight = 0.035 + shaftLight(p, uShaftO[0], uShaftD[0], uShaftP[0]) + shaftLight(p, uShaftO[1], uShaftD[1], uShaftP[1]);
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 2.5) + aSeed * 50.0);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.4 + aSeed) * uPixelRatio * (1.0 + abs(uVelocity) * 0.5) / max(0.5, -mv.z);
  }
`;

const dustFrag = /* glsl */ `
  uniform vec3 uColor;
  varying float vLight; varying float vTwinkle;
  void main(){
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d) * vLight * vTwinkle;
    if (a < 0.003) discard;
    gl_FragColor = vec4(uColor * a, 1.0);
  }
`;

type ShaftSpec = { origin: Vector3; dir: Vector3; length: number; rNear: number; rFar: number; color: string };

function makeShaft(spec: ShaftSpec) {
  const geo = new CylinderGeometry(spec.rFar, spec.rNear, spec.length, 48, 24, true);
  geo.translate(0, spec.length / 2, 0);
  geo.rotateX(Math.PI / 2);
  const mat = new ShaderMaterial({
    vertexShader: shaftVert,
    fragmentShader: shaftFrag,
    uniforms: {
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uVelocity: { value: 0 },
      uIntensity: { value: 0 },
      uColor: { value: new Color(spec.color) },
    },
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const mesh = new Mesh(geo, mat);
  mesh.position.copy(spec.origin);
  mesh.lookAt(spec.origin.clone().add(spec.dir));
  mesh.renderOrder = 10;
  return mesh;
}

export function Atmosphere() {
  const gl = useThree((s) => s.gl);

  const { window: win, lamp, dust, dispose } = useMemo(() => {
    const wOrigin = new Vector3(-8.5, 8.5, 6.5);
    const wTarget = new Vector3(0.8, -0.6, 0);
    const lOrigin = new Vector3(...STAND.lamp.shade);
    const lTarget = new Vector3(...STAND.book.position).add(new Vector3(0, -0.4, 0));
    const winSpec: ShaftSpec = {
      origin: wOrigin,
      dir: wTarget.clone().sub(wOrigin).normalize(),
      length: wTarget.distanceTo(wOrigin) + 2,
      rNear: 0.9,
      rFar: 3.4,
      color: "#ffdcae",
    };
    const lampSpec: ShaftSpec = {
      origin: lOrigin,
      dir: lTarget.clone().sub(lOrigin).normalize(),
      length: lTarget.distanceTo(lOrigin) + 0.3,
      rNear: 0.1,
      rFar: 0.62,
      color: "#ffc070",
    };
    const window = makeShaft(winSpec);
    const lamp = makeShaft(lampSpec);

    const COUNT = isSmallScreen() ? 900 : 1800;
    const boxMin = new Vector3(-6.5, -2.6, -0.4);
    const boxSize = new Vector3(13.5, 7.5, 8.5);
    const pos = new Float32Array(COUNT * 3);
    const seed = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = boxMin.x + Math.random() * boxSize.x;
      pos[i * 3 + 1] = boxMin.y + Math.random() * boxSize.y;
      pos[i * 3 + 2] = boxMin.z + Math.random() * boxSize.z;
      seed[i] = Math.random();
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(pos, 3));
    g.setAttribute("aSeed", new BufferAttribute(seed, 1));
    const m = new ShaderMaterial({
      vertexShader: dustVert,
      fragmentShader: dustFrag,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
        uVelocity: { value: 0 },
        uPixelRatio: { value: 1 },
        uSize: { value: 22 },
        uBoxMin: { value: boxMin },
        uBoxSize: { value: boxSize },
        uShaftO: { value: [winSpec.origin, lampSpec.origin] },
        uShaftD: { value: [winSpec.dir, lampSpec.dir] },
        uShaftP: {
          value: [
            new Vector4(winSpec.length, winSpec.rNear, winSpec.rFar, 1),
            new Vector4(lampSpec.length, lampSpec.rNear, lampSpec.rFar, 0),
          ],
        },
        uColor: { value: new Color("#ffe2b8") },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    // Points are built imperatively so their bounding sphere covers the wrapped box.
    g.boundingSphere = null;
    g.computeBoundingSphere();
    g.boundingSphere!.radius += 4;

    return {
      window,
      lamp,
      dust: { geometry: g, material: m },
      dispose: () => {
        [window, lamp].forEach((s) => {
          s.geometry.dispose();
          (s.material as ShaderMaterial).dispose();
        });
        g.dispose();
        m.dispose();
      },
    };
  }, []);

  useEffect(() => dispose, [dispose]);

  useFrame(() => {
    const p = scroll.progress;
    // Window light: strong at the open, dims through the macro, returns for the finale.
    const wI = (0.5 + 0.3 * range(p, 0.0, 0.2)) * (1 - 0.8 * range(p, 0.38, 0.56)) + 0.32 * range(p, 0.9, 1.0);
    // Lamp: a glow at rest, full at the climax, eases off for the wide.
    const lI = 0.08 + 0.85 * range(p, 0.7, 0.8) - 0.4 * range(p, 0.9, 1.0);
    for (const [mesh, I] of [
      [win, wI],
      [lamp, lI],
    ] as const) {
      const u = (mesh.material as ShaderMaterial).uniforms;
      u.uTime.value = scroll.time;
      u.uProgress.value = p;
      u.uVelocity.value = scroll.velocity;
      u.uIntensity.value = I;
    }
    const du = dust.material.uniforms;
    du.uTime.value = scroll.time;
    du.uProgress.value = p;
    du.uVelocity.value = scroll.velocity;
    du.uPixelRatio.value = gl.getPixelRatio();
    du.uShaftP.value[0].w = wI * 1.6;
    du.uShaftP.value[1].w = lI * 2.0;
  });

  return (
    <>
      <primitive object={win} />
      <primitive object={lamp} />
      <points geometry={dust.geometry} material={dust.material} renderOrder={11} frustumCulled={false} />
    </>
  );
}
