export const VERTEX = `
attribute vec4 aFrom;
attribute vec4 aTo;
attribute vec4 aRand;
uniform float uTime, uMix, uGather, uBurst, uAspect, uPixel, uScale, uGlow, uFocus, uFocusOn;
uniform vec2 uOffset, uTurn;
uniform vec3 uPointer;
varying vec3 vColor;
varying float vAlpha;

const vec3 COLD = vec3(0.20, 0.42, 1.0);
const vec3 ICE = vec3(0.52, 0.86, 1.0);
const vec3 WARM = vec3(1.0, 0.66, 0.28);

void main() {
  // Each particle leaves at its own moment, so shapes dissolve instead of sliding
  float m = smoothstep(aRand.x * 0.45, 0.55 + aRand.x * 0.45, uMix);
  vec3 dir = normalize(aRand.xyz - 0.5 + 0.0001);
  vec3 p = mix(aFrom.xyz, aTo.xyz, m);
  p += dir * sin(m * 3.14159) * 0.55;

  float phase = mix(fract(aFrom.w), fract(aTo.w), m);
  float group = m < 0.5 ? floor(aFrom.w) : floor(aTo.w);
  float chosen = uFocusOn * step(abs(group - uFocus), 0.5);
  p += vec3(0.0, 0.0, 0.75) * chosen;

  p += sin(uTime * vec3(0.5, 0.6, 0.4) + aRand.yzx * 6.283) * 0.014;
  float g = smoothstep(aRand.y * 0.5, 0.5 + aRand.y * 0.5, uGather);
  p = mix(dir * (3.5 + aRand.z * 5.0), p, 1.0 - pow(1.0 - g, 3.0));
  p += dir * uBurst * (0.4 + aRand.z);

  float cy = cos(uTurn.x), sy = sin(uTurn.x), cx = cos(uTurn.y), sx = sin(uTurn.y);
  p = vec3(cy * p.x + sy * p.z, p.y, cy * p.z - sy * p.x);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);

  float depth = max(0.35, 5.2 - p.z * uScale);
  vec2 s = p.xy * uScale * 2.15 / depth;
  s.x /= uAspect;
  s += uOffset;

  vec2 away = (s - uPointer.xy) * vec2(uAspect, 1.0);
  float d = length(away);
  s += away / max(d, 0.001) * exp(-d * d * 22.0) * 0.09 * uPointer.z / vec2(uAspect, 1.0);

  // Out of focus particles grow and fade, like a fast lens
  float blur = abs(depth - 4.7);
  float size = (0.7 + aRand.w * 1.3) * (1.0 + blur * blur * 0.55);
  gl_Position = vec4(s, 0.0, 1.0);
  gl_PointSize = min(uPixel * size * 9.0 / depth, uPixel * 16.0);

  // Two signals run along every shape, each with a soft front and a long tail
  float run = fract((phase - uTime * 0.13) * 2.0);
  float signal = pow(1.0 - run, 9.0) * smoothstep(0.0, 0.07, run) * 1.5;
  vColor = mix(mix(COLD, ICE, aRand.w * aRand.w), WARM, clamp(signal * 1.3, 0.0, 1.0));
  float dim = mix(1.0, chosen > 0.5 ? 1.35 : 0.4, uFocusOn);
  vAlpha = uGlow * dim * (0.42 + signal * 0.7) / (1.0 + blur * blur * 0.9);
}`;

export const FRAGMENT = `
precision mediump float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = smoothstep(1.0, 0.0, r);
  gl_FragColor = vec4(vColor * a * vAlpha, 1.0);
}`;
