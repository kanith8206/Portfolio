"use client";

/**
 * LightTunnel — a WebGL2 fiber-optic light tunnel (from React Bits).
 *
 * The camera flies down a tunnel whose walls are woven from luminous
 * fiber-optic cables. Light pulses race along the strands toward the
 * camera, the tunnel axis curves gently with depth, cables sway and
 * wobble, and the cursor steers the flight. Clicking anywhere sends a
 * surge of extra speed and brighter pulses. The scene renders to a
 * framebuffer, then runs through a 4-level bloom pipeline before a
 * composite pass (with an ink "light mode" for light backgrounds).
 *
 * Ported to TypeScript for this portfolio. On the homepage it blooms
 * after the signature entry as the hero's black-and-white background:
 * white light cables and pulses inside a deep black void.
 *
 * @see https://reactbits.dev
 */

import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import "./LightTunnel.css";

type RGB = [number, number, number];

const MAX_RENDER_DIM = 2400;
const BLOOM_LEVELS = 4;
const INTRO_SECONDS = 2.6;
const REACH = 14;

const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const SCENE = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec2 uLook;
uniform vec2 uOffset;
uniform float uTravel;
uniform float uTime;
uniform float uCables;
uniform float uWidth;
uniform float uWaviness;
uniform float uSway;
uniform float uBend;
uniform float uReach;
uniform float uFadeNear;
uniform float uIntro;
uniform float uIntroHead;
uniform float uPulseGap;
uniform float uPulseLen;
uniform float uPulseDensity;
uniform float uPulsePhase;
uniform float uPulseAmp;
uniform float uSeed;
uniform vec3 uCableColor;
uniform vec3 uPulseColor;
uniform vec3 uTunnelColor;
uniform float uTunnelOpacity;
out vec4 outColor;

const float TAU = 6.28318530718;
const float PI = 3.14159265359;
const float RADIUS = 1.0;
const float FOCAL = 0.9;

float hash(float n) {
  return fract(sin(n * 12.9898 + uSeed * 78.233) * 43758.5453);
}

/* The tunnel axis drifts sideways with world depth — a gentle, bounded
   curve (amplitude is fixed, so the tunnel never bends away from the
   camera no matter how long it flies). */
vec2 axisAt(float wz) {
  return uBend * vec2(sin(wz * 0.061 + 1.7), cos(wz * 0.047 + 4.2)) * 0.55;
}

/* Angular position of cable k at world depth wz. */
float cableAngle(float k, float wz) {
  float h1 = hash(k * 1.37 + 0.71);
  float h2 = hash(k * 3.11 + 5.13);
  float gap = TAU / uCables;
  float wobble = uWaviness * (
    0.62 * sin(wz * (0.8 + h1 * 1.5) + h1 * TAU) +
    0.38 * sin(wz * (2.1 + h2 * 2.3) + h2 * TAU)
  ) * gap * 0.30;
  float sway = uSway * sin(uTime * (0.3 + h1 * 0.5) + h2 * TAU) * gap * 0.18;
  return k * gap + wobble + sway;
}

void main() {
  float px = 1.0 / uRes.y;
  vec2 screen = (gl_FragCoord.xy - 0.5 * uRes) * px;
  vec2 uv = screen - uLook + uOffset;
  float r0 = max(length(uv), 1e-4);

  /* Depth where the camera ray meets the tunnel wall — fixed point on
     the bent axis (four iterations converge well past visual needs). */
  float z = RADIUS * FOCAL / r0;
  vec2 rel = vec2(0.0);
  for (int i = 0; i < 4; i++) {
    rel = uv * z / FOCAL - axisAt(uTravel + z);
    float len = max(length(rel), 1e-4);
    z *= RADIUS / len;
  }
  rel = uv * z / FOCAL - axisAt(uTravel + z);
  float theta = atan(rel.y, rel.x);
  float wz = uTravel + z;
  float lz = log(max(z, 1e-3));

  /* Nearest cable and its neighbour, measured in screen pixels. */
  float gap = TAU / uCables;
  float phase = theta / gap;
  float k = floor(phase + 0.5);
  float arcPx = RADIUS * FOCAL / z;
  float d1 = abs(mod(theta - cableAngle(k, wz) + PI, TAU) - PI) * arcPx;
  float k2 = k + sign(phase - k);
  float d2 = abs(mod(theta - cableAngle(k2, wz) + PI, TAU) - PI) * arcPx;

  /* Fades: far reach, close streaks, and the intro sweep. */
  float far = 1.0 - smoothstep(uReach * 0.55, uReach, z);
  float nearFade = mix(1.0, smoothstep(0.5, 1.8, z), uFadeNear);
  float reveal = smoothstep(uIntro - 0.35, uIntro, lz);
  float hd = (lz - uIntro) / 0.14;
  float head = exp(-hd * hd) * uIntroHead;
  float vis = far * nearFade * reveal;

  /* Light pulses racing along the cables toward the camera. */
  float flow = uPulsePhase * (0.75 + 0.5 * hash(k + 17.3));
  float u = (z + flow) / max(uPulseGap, 0.5);
  float band = floor(u);
  float pulseOn = step(1.0 - clamp(uPulseDensity, 0.04, 1.0), hash(band * 3.17 + k * 7.7));
  float pd = (fract(u) - 0.5) / max(uPulseLen * 0.42, 0.04);
  float packet = exp(-pd * pd) * pulseOn;
  float lift = packet * uPulseAmp;

  /* Cable glow — soft luminous strands (nearest + neighbour covers the
     whole wall between strands). All widths live in screen units
     (1 unit = canvas height): uWidth ≈ 2.8 px, the softness floor ≈
     0.5 px, and depth-of-field softness grows toward the camera. */
  vec3 light = vec3(0.0);
  float soft = 0.0006 * max(log(uReach / max(z, 0.35)), 0.0) * FOCAL / z;
  float edge = sqrt(soft * soft + 3.0e-7);
  for (int s = 0; s < 2; s++) {
    float kk = s == 0 ? k : k2;
    float dd = s == 0 ? d1 : d2;
    float w = uWidth * (0.75 + 0.5 * hash(kk + 11.0));
    float wEff = max(w, edge * 0.5);
    float t = clamp((wEff + edge - dd) / (2.0 * edge), 0.0, 1.0);
    float body = t * t * (3.0 - 2.0 * t) * min(1.0, w / wEff);
    body *= 1.0 - 0.35 * smoothstep(0.0, wEff + edge, dd);
    float shade = 0.7 + 0.3 * hash(kk + 29.0);
    vec3 strand = uCableColor * shade * body * vis;
    strand *= 1.0 + lift * 2.2;
    strand += uPulseColor * body * vis * (lift * 1.5 + head * 2.2);
    light += strand;
  }

  /* The light at the end of the tunnel — a small intense glow pinned
     to the tunnel axis' far-end projection, exactly where the cables
     converge (bounded shimmer, safe where log(z) explodes). */
  vec2 axisEnd = axisAt(uTravel + uReach) * (FOCAL / (uTravel + uReach));
  float cd = length(uv - axisEnd) * 10.0;
  float core = exp(-cd * cd);
  light += uTunnelColor * uTunnelOpacity
    * (0.1 + 2.0 * core)
    * reveal
    * (0.92 + 0.08 * sin(uTime * 0.6 + r0 * 9.0));

  outColor = vec4(light, 1.0);
}`;

const DOWN = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uExposure;
out vec4 outColor;
vec3 pick(vec2 at) {
  vec3 c = texture(uSource, at).rgb * uExposure;
  float peak = max(max(c.r, c.g), c.b);
  return c * smoothstep(0.3, 1.4, peak);
}
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * uTexel;
  vec3 c = pick(uv + vec2(-0.5, -0.5) * uTexel);
  c += pick(uv + vec2(0.5, -0.5) * uTexel);
  c += pick(uv + vec2(-0.5, 0.5) * uTexel);
  c += pick(uv + vec2(0.5, 0.5) * uTexel);
  outColor = vec4(c * 0.25, 1.0);
}`;

const SHRINK = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uTexel;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * uTexel;
  vec3 c = texture(uSource, uv + vec2(-0.5, -0.5) * uTexel).rgb;
  c += texture(uSource, uv + vec2(0.5, -0.5) * uTexel).rgb;
  c += texture(uSource, uv + vec2(-0.5, 0.5) * uTexel).rgb;
  c += texture(uSource, uv + vec2(0.5, 0.5) * uTexel).rgb;
  outColor = vec4(c * 0.25, 1.0);
}`;

const BLUR = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
uniform vec2 uSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  vec3 c = texture(uSource, uv).rgb * 0.2270270;
  c += texture(uSource, uv + uStep * 1.3846154).rgb * 0.3162162;
  c += texture(uSource, uv - uStep * 1.3846154).rgb * 0.3162162;
  c += texture(uSource, uv + uStep * 3.2307692).rgb * 0.0702703;
  c += texture(uSource, uv - uStep * 3.2307692).rgb * 0.0702703;
  outColor = vec4(c, 1.0);
}`;

const UP = `#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform sampler2D uBase;
uniform vec2 uSize;
out vec4 outColor;
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  outColor = vec4(texture(uBase, uv).rgb + texture(uSource, uv).rgb, 1.0);
}`;

const COMPOSITE = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uBloom;
uniform vec2 uRes;
uniform float uExposure;
uniform float uGlow;
uniform float uGrain;
uniform float uFade;
uniform float uFrame;
uniform float uLightMode;
uniform float uOpacity;
out vec4 outColor;

float h31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float feather(float x, float w) {
  if (w <= 0.0) return 1.0;
  float t = clamp(min(x, 1.0 - x) / w, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec3 c = texture(uScene, uv).rgb * uExposure + texture(uBloom, uv).rgb * uGlow;
  vec3 col = 1.0 - exp(-c);
  col *= feather(uv.x, uFade * 0.34) * feather(uv.y, uFade * 0.44);
  float top = max(max(col.r, col.g), col.b);
  float noise = h31(vec3(floor(gl_FragCoord.xy), uFrame)) - 0.5;
  if (uLightMode > 0.5) {
    vec3 hue = col / max(top, 1e-3);
    float lum = dot(hue, vec3(0.2126, 0.7152, 0.0722));
    vec3 ink = clamp(hue * (0.42 / max(lum, 0.22)), 0.0, 1.0);
    ink = mix(ink, vec3(0.11, 0.12, 0.16), clamp(1.0 - (top - min(min(col.r, col.g), col.b)) * 3.0, 0.0, 1.0) * 0.85);
    float alpha = clamp(top * 1.4 - 0.05, 0.0, 1.0) * 0.95;
    alpha = clamp(alpha + noise * uGrain * alpha, 0.0, 1.0);
    outColor = vec4(ink * alpha, alpha) * uOpacity;
    return;
  }
  col = clamp(col + noise * uGrain * (0.25 + col), 0.0, 1.0);
  outColor = vec4(col, max(max(col.r, col.g), col.b)) * uOpacity;
}`;

const PROGRAMS = {
  scene: {
    source: SCENE,
    uniforms: [
      "uRes",
      "uLook",
      "uOffset",
      "uTravel",
      "uTime",
      "uCables",
      "uWidth",
      "uWaviness",
      "uSway",
      "uBend",
      "uReach",
      "uFadeNear",
      "uIntro",
      "uIntroHead",
      "uPulseGap",
      "uPulseLen",
      "uPulseDensity",
      "uPulsePhase",
      "uPulseAmp",
      "uSeed",
      "uCableColor",
      "uPulseColor",
      "uTunnelColor",
      "uTunnelOpacity",
    ],
  },
  down: { source: DOWN, uniforms: ["uSource", "uTexel", "uExposure"] },
  shrink: { source: SHRINK, uniforms: ["uSource", "uTexel"] },
  blur: { source: BLUR, uniforms: ["uSource", "uStep", "uSize"] },
  up: { source: UP, uniforms: ["uSource", "uBase", "uSize"] },
  composite: {
    source: COMPOSITE,
    uniforms: [
      "uScene",
      "uBloom",
      "uRes",
      "uExposure",
      "uGlow",
      "uGrain",
      "uFade",
      "uFrame",
      "uLightMode",
      "uOpacity",
    ],
  },
};

const NAMES = Object.keys(PROGRAMS);

interface ShaderJob {
  program: WebGLProgram;
  vertex: WebGLShader;
  fragment: WebGLShader;
}

interface LinkedProgram {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
}

interface RenderTarget {
  texture: WebGLTexture;
  framebuffer: WebGLFramebuffer;
  width: number;
  height: number;
}

interface BloomLevel {
  a: RenderTarget;
  b: RenderTarget;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const num = (value: number, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const compileShader = (
  gl: WebGL2RenderingContext,
  type: number,
  source: string
) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

const startProgram = (
  gl: WebGL2RenderingContext,
  source: string
): ShaderJob | null => {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, source);
  const program = vertex && fragment ? gl.createProgram() : null;
  if (!vertex || !fragment || !program) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  return { program, vertex, fragment };
};

const finishProgram = (
  gl: WebGL2RenderingContext,
  job: ShaderJob,
  names: string[]
): LinkedProgram | null => {
  const { program, vertex, fragment } = job;
  const linked = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (!linked && !gl.isContextLost()) {
    const brokenShaders = [vertex, fragment].filter(
      (shader) => !gl.getShaderParameter(shader, gl.COMPILE_STATUS)
    );
    if (brokenShaders.length)
      brokenShaders.forEach((shader) =>
        console.error(gl.getShaderInfoLog(shader))
      );
    else console.error(gl.getProgramInfoLog(program));
  }
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!linked) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms: Record<string, WebGLUniformLocation | null> = {};
  for (const name of names) uniforms[name] = gl.getUniformLocation(program, name);
  return { program, uniforms };
};

export interface LightTunnelProps extends HTMLAttributes<HTMLDivElement> {
  /** Color of the fiber-optic cables. */
  cableColor?: string;
  /** Color of the light pulses racing along the cables. */
  pulseColor?: string;
  /** Color of the ambient glow at the far end of the tunnel. */
  tunnelColor?: string;
  /** Strength of the ambient tunnel glow (0–1). */
  tunnelOpacity?: number;
  /** Flight speed down the tunnel. */
  speed?: number;
  /** Travel speed of the light pulses. */
  pulseSpeed?: number;
  /** Share of cable segments carrying a pulse (0–1). */
  pulseDensity?: number;
  /** Length of each pulse along the cable (0–1). */
  pulseLength?: number;
  /** Number of cables woven around the tunnel wall. */
  cableCount?: number;
  /** Cable thickness multiplier. */
  thickness?: number;
  /** Per-cable wobble along the wall (0–2). */
  waviness?: number;
  /** Slow lateral sway of the cables (0–2). */
  sway?: number;
  /** Curvature of the tunnel axis (0–2). */
  bend?: number;
  /** Shifts the vanishing point on screen; [x, y] in section-height units. */
  focusOffset?: [number, number];
  /** How strongly cables fade right before the camera (0–1). */
  fadeNear?: number;
  /** Opacity of the whole effect (0–1). */
  opacity?: number;
  /** Strength of cursor steering (0–2). */
  mouseStrength?: number;
  /** Bloom strength. */
  glow?: number;
  /** Overall exposure multiplier. */
  brightness?: number;
  /** Film grain strength (0–1). */
  grain?: number;
  /** Edge feathering (0–1). */
  fade?: number;
  /** Picks a different arrangement of cables. */
  variation?: number;
  /** Sweeps the tunnel in from the far end on mount. */
  intro?: boolean;
  /** Clicking sends a surge of speed and brighter pulses. */
  clickSurge?: boolean;
  /** Draws the tunnel as ink for light backgrounds. */
  lightMode?: boolean;
  /** Freezes all motion. */
  paused?: boolean;
  /** Maximum device pixel ratio, capped at 2. */
  dpr?: number;
}

const LightTunnel = ({
  cableColor = "#ffffff",
  pulseColor = "#ffffff",
  tunnelColor = "#d4d4d4",
  tunnelOpacity = 0.1,
  speed = 0.5,
  pulseSpeed = 1.2,
  pulseDensity = 0.5,
  pulseLength = 0.3,
  cableCount = 64,
  thickness = 1,
  waviness = 0.5,
  sway = 0.5,
  bend = 0.35,
  focusOffset = [0, 0],
  fadeNear = 0.5,
  opacity = 1,
  mouseStrength = 0.7,
  glow = 0.8,
  brightness = 1,
  grain = 0,
  fade = 0.1,
  variation = 0,
  intro = true,
  clickSurge = true,
  lightMode = false,
  paused = false,
  dpr,
  className = "",
  ...rest
}: LightTunnelProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);
  const releaseRef = useRef(0);
  const [generation, setGeneration] = useState(0);

  const settings = {
    cableColor: String(cableColor || "#ffffff"),
    pulseColor: String(pulseColor || "#ffffff"),
    tunnelColor: String(tunnelColor || "#d4d4d4"),
    tunnelOpacity: clamp(num(tunnelOpacity, 0.1), 0, 1),
    speed: clamp(num(speed, 0.5), 0, 3),
    pulseSpeed: clamp(num(pulseSpeed, 1.2), 0, 4),
    pulseDensity: clamp(num(pulseDensity, 0.5), 0.04, 1),
    pulseLength: clamp(num(pulseLength, 0.3), 0.05, 1),
    cableCount: Math.round(clamp(num(cableCount, 64), 4, 160)),
    thickness: clamp(num(thickness, 1), 0.2, 4),
    waviness: clamp(num(waviness, 0.5), 0, 2),
    sway: clamp(num(sway, 0.5), 0, 2),
    bend: clamp(num(bend, 0.35), 0, 2),
    focusOffset: [
      clamp(num(focusOffset[0], 0), -0.6, 0.6),
      clamp(num(focusOffset[1], 0), -0.6, 0.6),
    ] as [number, number],
    fadeNear: clamp(num(fadeNear, 0.5), 0, 1),
    opacity: clamp(num(opacity, 1), 0, 1),
    mouseStrength: clamp(num(mouseStrength, 0.7), 0, 2),
    glow: clamp(num(glow, 0.8), 0, 3),
    brightness: Math.max(0, num(brightness, 1)),
    grain: clamp(num(grain, 0), 0, 1),
    fade: clamp(num(fade, 0.1), 0, 1),
    variation: num(variation, 0),
    intro,
    clickSurge,
    lightMode,
    paused,
    dpr,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  useEffect(() => {
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;
    cancelAnimationFrame(releaseRef.current);
    releaseRef.current = 0;
    const gl = canvas.getContext("webgl2", {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "default",
    });
    if (!gl) return undefined;
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    const floatTargets = Boolean(gl.getExtension("EXT_color_buffer_float"));
    const jobs: Record<string, ShaderJob> = {};
    const programs: Record<string, LinkedProgram> = {};
    let broken = false;
    for (const name of NAMES) {
      const job = startProgram(gl, PROGRAMS[name].source);
      if (!job) broken = true;
      else jobs[name] = job;
    }
    const finishAll = () => {
      for (const name of NAMES) {
        const job = jobs[name];
        if (!job) continue;
        delete jobs[name];
        const done = finishProgram(gl, job, PROGRAMS[name].uniforms);
        if (done) programs[name] = done;
        else broken = true;
      }
      return !broken;
    };
    if (!parallel) finishAll();
    const vao = gl.createVertexArray();
    const probe = document.createElement("canvas");
    probe.width = 1;
    probe.height = 1;
    const probeContext = probe.getContext("2d", {
      willReadFrequently: true,
    });
    const reduce =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const state = {
      travel: 2,
      pulsePhase: 0,
      clock: 0,
      frame: 0,
      intro:
        settingsRef.current.intro && !reduce && !settingsRef.current.paused
          ? 0
          : INTRO_SECONDS + 2,
      surge: 0,
      width: 1,
      height: 1,
      colorKey: "",
      cable: [1, 1, 1] as RGB,
      pulse: [1, 1, 1] as RGB,
      tunnel: [0.83, 0.83, 0.83] as RGB,
      targets: null as {
        key: string;
        scene: RenderTarget;
        levels: BloomLevel[];
      } | null,
      pointer: { x: 0, y: 0, inside: false, placed: false },
      look: { x: 0, y: 0, vx: 0, vy: 0 },
      cursorGlow: 0,
    };
    let raf = 0;
    let last = 0;
    let visible = true;
    let alive = true;
    let lost = false;

    const toRgb = (value: string): RGB => {
      if (!probeContext || !value) return [1, 1, 1];
      const css = /^[0-9a-f]{3,8}$/i.test(value) ? `#${value}` : value;
      probeContext.clearRect(0, 0, 1, 1);
      probeContext.fillStyle = "#000000";
      probeContext.fillStyle = css;
      probeContext.fillRect(0, 0, 1, 1);
      const [r, g, b] = probeContext.getImageData(0, 0, 1, 1).data;
      return [r / 255, g / 255, b / 255];
    };

    const syncColors = (s: {
      cableColor: string;
      pulseColor: string;
      tunnelColor: string;
    }) => {
      const key = `${s.cableColor}|${s.pulseColor}|${s.tunnelColor}`;
      if (key === state.colorKey) return;
      state.colorKey = key;
      state.cable = toRgb(s.cableColor);
      state.pulse = toRgb(s.pulseColor);
      state.tunnel = toRgb(s.tunnelColor);
    };

    const makeTarget = (width: number, height: number): RenderTarget => {
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        floatTargets ? gl.RGBA16F : gl.RGBA8,
        width,
        height,
        0,
        gl.RGBA,
        floatTargets ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE,
        null
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const framebuffer = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return { texture, framebuffer, width, height };
    };

    const freeTarget = (target: RenderTarget) => {
      gl.deleteTexture(target.texture);
      gl.deleteFramebuffer(target.framebuffer);
    };

    const freeTargets = () => {
      if (!state.targets) return;
      freeTarget(state.targets.scene);
      state.targets.levels.forEach((level) => {
        freeTarget(level.a);
        freeTarget(level.b);
      });
      state.targets = null;
    };

    const syncTargets = () => {
      const w = canvas.width;
      const h = canvas.height;
      const key = `${w}x${h}`;
      if (state.targets && state.targets.key === key) return;
      freeTargets();
      const levels: BloomLevel[] = [];
      let lw = w;
      let lh = h;
      for (let i = 0; i < BLOOM_LEVELS; i++) {
        lw = Math.max(1, Math.round(lw / 2));
        lh = Math.max(1, Math.round(lh / 2));
        levels.push({ a: makeTarget(lw, lh), b: makeTarget(lw, lh) });
      }
      state.targets = { key, scene: makeTarget(w, h), levels };
    };

    const draw = (
      program: LinkedProgram,
      target: RenderTarget | null,
      width: number,
      height: number
    ) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.framebuffer : null);
      gl.viewport(0, 0, width, height);
      gl.useProgram(program.program);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const bind = (unit: number, texture: WebGLTexture) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, texture);
    };

    const render = () => {
      const { scene, down, shrink, blur: blurProgram, up, composite } = programs;
      if (
        !scene ||
        !down ||
        !shrink ||
        !blurProgram ||
        !up ||
        !composite ||
        broken ||
        lost
      )
        return;
      const s = settingsRef.current;
      syncColors(s);
      syncTargets();
      if (!state.targets) return;
      const targets = state.targets;
      const w = canvas.width;
      const h = canvas.height;
      gl.disable(gl.BLEND);
      gl.bindVertexArray(vao);

      const seed = Math.abs(Math.round(s.variation));
      const u = scene.uniforms;
      gl.useProgram(scene.program);
      gl.uniform2f(u.uRes, w, h);
      gl.uniform2f(u.uLook, state.look.x, state.look.y);
      gl.uniform2f(u.uOffset, s.focusOffset[0], s.focusOffset[1]);
      gl.uniform1f(u.uTravel, state.travel + (seed % 37) * 1.7);
      gl.uniform1f(u.uTime, state.clock);
      gl.uniform1f(u.uCables, s.cableCount);
      gl.uniform1f(u.uWidth, 0.0032 * s.thickness);
      gl.uniform1f(u.uWaviness, s.waviness);
      gl.uniform1f(u.uSway, s.sway);
      gl.uniform1f(u.uBend, s.bend);
      gl.uniform1f(u.uReach, REACH);
      gl.uniform1f(u.uFadeNear, s.fadeNear);
      const ramp = clamp(state.intro / INTRO_SECONDS, 0, 1);
      const eased = 1 - Math.pow(1 - ramp, 3);
      const introDone = ramp >= 1;
      gl.uniform1f(
        u.uIntro,
        introDone
          ? -20
          : Math.log(REACH) + 0.4 - eased * (Math.log(REACH) + 1.6)
      );
      gl.uniform1f(u.uIntroHead, introDone ? 0 : 1 - eased);
      gl.uniform1f(u.uPulseGap, 4.6);
      gl.uniform1f(u.uPulseLen, s.pulseLength);
      gl.uniform1f(u.uPulseDensity, s.pulseDensity);
      gl.uniform1f(u.uPulsePhase, state.pulsePhase + (seed % 19) * 1.3);
      gl.uniform1f(
        u.uPulseAmp,
        0.95 +
          state.surge * 1.7 +
          state.cursorGlow * s.mouseStrength * 0.35
      );
      gl.uniform1f(u.uSeed, (seed % 29) * 0.173);
      gl.uniform3f(
        u.uCableColor,
        state.cable[0],
        state.cable[1],
        state.cable[2]
      );
      gl.uniform3f(
        u.uPulseColor,
        state.pulse[0],
        state.pulse[1],
        state.pulse[2]
      );
      gl.uniform3f(
        u.uTunnelColor,
        state.tunnel[0],
        state.tunnel[1],
        state.tunnel[2]
      );
      gl.uniform1f(u.uTunnelOpacity, s.tunnelOpacity);
      draw(scene, targets.scene, w, h);

      const exposure = 2.6 * s.brightness;
      let source = targets.scene;
      targets.levels.forEach((level, index) => {
        const pass = index === 0 ? down : shrink;
        gl.useProgram(pass.program);
        bind(0, source.texture);
        gl.uniform1i(pass.uniforms.uSource, 0);
        gl.uniform2f(pass.uniforms.uTexel, 1 / source.width, 1 / source.height);
        if (index === 0) gl.uniform1f(pass.uniforms.uExposure, exposure);
        draw(pass, level.a, level.a.width, level.a.height);
        gl.useProgram(blurProgram.program);
        gl.uniform1i(blurProgram.uniforms.uSource, 0);
        gl.uniform2f(blurProgram.uniforms.uSize, level.a.width, level.a.height);
        bind(0, level.a.texture);
        gl.uniform2f(blurProgram.uniforms.uStep, 1 / level.a.width, 0);
        draw(blurProgram, level.b, level.a.width, level.a.height);
        bind(0, level.b.texture);
        gl.uniform2f(blurProgram.uniforms.uStep, 0, 1 / level.a.height);
        draw(blurProgram, level.a, level.a.width, level.a.height);
        source = level.a;
      });
      for (let i = targets.levels.length - 2; i >= 0; i--) {
        const level = targets.levels[i];
        gl.useProgram(up.program);
        bind(0, targets.levels[i + 1].a.texture);
        bind(1, level.a.texture);
        gl.uniform1i(up.uniforms.uSource, 0);
        gl.uniform1i(up.uniforms.uBase, 1);
        gl.uniform2f(up.uniforms.uSize, level.b.width, level.b.height);
        draw(up, level.b, level.b.width, level.b.height);
        const swap = level.a;
        level.a = level.b;
        level.b = swap;
      }

      const cu = composite.uniforms;
      gl.useProgram(composite.program);
      bind(0, targets.scene.texture);
      bind(1, targets.levels[0].a.texture);
      gl.uniform1i(cu.uScene, 0);
      gl.uniform1i(cu.uBloom, 1);
      gl.uniform2f(cu.uRes, w, h);
      gl.uniform1f(cu.uExposure, exposure);
      gl.uniform1f(cu.uGlow, s.glow * (s.lightMode ? 0.06 : 0.6));
      gl.uniform1f(cu.uGrain, s.grain);
      gl.uniform1f(cu.uFade, s.fade);
      gl.uniform1f(cu.uFrame, state.frame % 977);
      gl.uniform1f(cu.uLightMode, s.lightMode ? 1 : 0);
      gl.uniform1f(cu.uOpacity, s.opacity);
      draw(composite, null, w, h);
      gl.bindVertexArray(null);
    };

    const resize = () => {
      const s = settingsRef.current;
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      const base = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
      const longest = Math.max(width, height) * base;
      const ratio =
        longest > MAX_RENDER_DIM ? (base * MAX_RENDER_DIM) / longest : base;
      const pixelWidth = Math.max(1, Math.round(width * ratio));
      const pixelHeight = Math.max(1, Math.round(height * ratio));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      state.width = width;
      state.height = height;
      render();
    };

    const pending = () => NAMES.filter((name) => jobs[name]);

    const compiling = () =>
      NAMES.some((name) => {
        const job = jobs[name];
        return Boolean(
          job &&
            parallel &&
            !gl.getProgramParameter(
              job.program,
              parallel.COMPLETION_STATUS_KHR
            )
        );
      });

    const ready = () => {
      if (broken) return false;
      if (!pending().length) return true;
      if (!parallel || compiling()) return false;
      return finishAll();
    };

    const frame = (now: number) => {
      raf = 0;
      if (!alive || !visible || document.hidden || lost) return;
      if (!ready()) {
        if (!broken && pending().length) raf = requestAnimationFrame(frame);
        return;
      }
      const s = settingsRef.current;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const moving = !s.paused && !reduce;
      const { look } = state;
      if (moving) {
        state.clock += dt;
        state.frame += 1;
        state.intro += dt;
        state.surge *= Math.exp(-dt / 0.5);
        const ramp = clamp(state.intro / INTRO_SECONDS, 0, 1);
        const pace = s.speed * (0.4 + 0.6 * ramp * ramp) * (1 + state.surge * 2.5);
        state.travel += dt * pace * 2.0;
        state.pulsePhase += dt * s.pulseSpeed * (1 + state.surge * 2.0);
      } else if (state.intro < INTRO_SECONDS) {
        state.intro = INTRO_SECONDS + 2;
      }
      const aspect = state.width / Math.max(state.height, 1);
      const active =
        s.mouseStrength > 0 && state.pointer.inside && !reduce && moving;
      const pxA = (state.pointer.x / Math.max(state.width, 1) - 0.5) * aspect;
      const py = 0.5 - state.pointer.y / Math.max(state.height, 1);
      const drift = moving ? 0.008 : 0;
      const goalX =
        (active ? pxA : 0) * 0.11 * s.mouseStrength +
        Math.sin(state.clock * 0.21) * drift * aspect;
      const goalY =
        (active ? py : 0) * 0.11 * s.mouseStrength +
        Math.sin(state.clock * 0.17 + 1.3) * drift;
      const glowGoal = active ? 1 : 0;
      if (dt > 0) {
        look.vx += (24 * (goalX - look.x) - 9 * look.vx) * dt;
        look.vy += (24 * (goalY - look.y) - 9 * look.vy) * dt;
        look.x += look.vx * dt;
        look.y += look.vy * dt;
        state.cursorGlow +=
          (glowGoal - state.cursorGlow) * (1 - Math.exp(-dt / 0.3));
      }
      render();
      const settling =
        Math.hypot(look.vx, look.vy) > 0.0005 ||
        Math.hypot(goalX - look.x, goalY - look.y) > 0.0005 ||
        Math.abs(glowGoal - state.cursorGlow) > 0.002;
      if (moving || settling) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (!raf && alive && visible && !document.hidden && !lost)
        raf = requestAnimationFrame(frame);
    };

    const locate = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      return {
        x,
        y,
        inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height,
      };
    };

    const onPointerMove = (event: PointerEvent) => {
      const spot = locate(event);
      state.pointer.x = spot.x;
      state.pointer.y = spot.y;
      state.pointer.inside = spot.inside;
      state.pointer.placed = spot.inside;
      wake();
    };

    const onPointerDown = (event: PointerEvent) => {
      const s = settingsRef.current;
      if (
        !s.clickSurge ||
        event.button !== 0 ||
        reduce ||
        s.paused
      )
        return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          'a, button, input, textarea, select, label, [role="button"]'
        )
      )
        return;
      const spot = locate(event);
      if (!spot.inside) return;
      state.surge = Math.min(1.5, state.surge + 1);
      wake();
    };

    const onPointerLeave = () => {
      state.pointer.inside = false;
      state.pointer.placed = false;
      wake();
    };

    const onVisibility = () => {
      last = 0;
      wake();
    };

    const onLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onRestored = () => setGeneration((value) => value + 1);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      }
    });
    intersection.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    resize();
    wake();
    wakeRef.current = () => {
      if (!raf) render();
      wake();
    };

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      wakeRef.current = null;
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      );
      document.removeEventListener("visibilitychange", onVisibility);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      if (!gl.isContextLost()) {
        gl.deleteVertexArray(vao);
        freeTargets();
        NAMES.forEach((name) => {
          const program = programs[name];
          if (program) gl.deleteProgram(program.program);
        });
        const release = () => {
          const waiting = pending();
          if (!waiting.length || gl.isContextLost()) return;
          if (compiling()) {
            requestAnimationFrame(release);
            return;
          }
          waiting.forEach((name) => {
            const job = jobs[name];
            if (!job) return;
            gl.deleteShader(job.vertex);
            gl.deleteShader(job.fragment);
            gl.deleteProgram(job.program);
            delete jobs[name];
          });
        };
        release();
      }
      const free = () => {
        releaseRef.current = 0;
        if (!canvas.isConnected && !gl.isContextLost())
          gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
      if (canvas.isConnected) releaseRef.current = requestAnimationFrame(free);
      else free();
    };
  }, [generation]);

  return (
    <div
      ref={containerRef}
      className={`light-tunnel-container${className ? ` ${className}` : ""}`}
      {...rest}
    >
      <canvas ref={canvasRef} className="light-tunnel-canvas" aria-hidden="true" />
    </div>
  );
};

export default LightTunnel;
