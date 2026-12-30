/** Draws screenshots along a ribbon that bends towards and away from the viewer. */

const VERTEX = `#version 300 es
in vec3 a_position; // x and y in pixels from the centre, w for perspective
in vec2 a_uv;
in float a_shade;
uniform vec2 u_half;
out vec2 v_uv;
out float v_shade;
void main() {
  v_uv = a_uv;
  v_shade = a_shade;
  gl_Position = vec4(a_position.xy / u_half, 0.0, a_position.z);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
in float v_shade;
uniform sampler2D u_image;
uniform vec2 u_card;
uniform float u_radius;
out vec4 color;
void main() {
  vec2 q = abs((v_uv - 0.5) * u_card) - u_card * 0.5 + u_radius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - u_radius;
  float alpha = clamp(-d / fwidth(d), 0.0, 1.0);
  // A thin darker rim keeps light screenshots visible on the white page
  float rim = 1.0 - 0.14 * smoothstep(-2.0, -0.5, d);
  color = vec4(texture(u_image, v_uv).rgb * v_shade * rim * alpha, alpha);
}`;

const COLUMNS = 40;
const FLOATS = 6;
const DEPTH = 0.17; // how far the ribbon swings, as a share of its wavelength
const SAMPLES = 480;

export interface Shape {
  width: number;
  height: number;
  cardWidth: number;
  cardHeight: number;
  gap: number;
}

export interface Ribbon {
  resize(shape: Shape, pixelRatio: number): void;
  setImage(index: number, image: HTMLCanvasElement): void;
  /** offset: pixels travelled. bend: -1 to 1, signed scroll speed. */
  draw(offset: number, bend: number): void;
  /** Which image is under a point measured from the centre, or -1 */
  hit(x: number, y: number): number;
  destroy(): void;
}

export const wrap = (i: number, n: number) => ((i % n) + n) % n;

export function createRibbon(canvas: HTMLCanvasElement, count: number): Ribbon | null {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const uHalf = uniform("u_half");
  const uCard = uniform("u_card");
  const uRadius = uniform("u_radius");

  const vertices = new Float32Array((COLUMNS + 1) * 2 * FLOATS);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
  [
    ["a_position", 3, 0],
    ["a_uv", 2, 3],
    ["a_shade", 1, 5],
  ].forEach(([name, size, start]) => {
    const at = gl.getAttribLocation(program, name as string);
    gl.enableVertexAttribArray(at);
    gl.vertexAttribPointer(at, size as number, gl.FLOAT, false, FLOATS * 4, (start as number) * 4);
  });
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const textures: (WebGLTexture | null)[] = Array(count).fill(null);
  const anisotropy = gl.getExtension("EXT_texture_filter_anisotropic");

  let shape: Shape = { width: 1, height: 1, cardWidth: 1, cardHeight: 1, gap: 0 };
  let wavelength = 1;
  let reach = 1; // length of ribbon covered each side of the centre
  let travelled = 0;

  // The curve, sampled at equal steps along its length so cards never stretch
  const curveX = new Float32Array(SAMPLES * 2 + 1);
  const curveZ = new Float32Array(SAMPLES * 2 + 1);

  const bendCurve = (bend: number) => {
    const k = (Math.PI * 2) / wavelength;
    const amplitude = DEPTH * wavelength * (1 + Math.abs(bend) * 0.3);
    const phase = (0.17 + bend * 0.07) * wavelength;
    const step = reach / SAMPLES;
    for (const direction of [1, -1]) {
      let x = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const at = SAMPLES + i * direction;
        curveX[at] = x;
        curveZ[at] = amplitude * Math.cos(k * (x + phase));
        const slope = -amplitude * k * Math.sin(k * (x + phase));
        x += (direction * step) / Math.hypot(1, slope);
      }
    }
  };

  const at = (s: number) => {
    const f = Math.min(Math.max((s / reach + 1) * SAMPLES, 0), SAMPLES * 2 - 0.001);
    const i = Math.floor(f);
    const t = f - i;
    return {
      x: curveX[i] + (curveX[i + 1] - curveX[i]) * t,
      w: 1 - (curveZ[i] + (curveZ[i + 1] - curveZ[i]) * t) / wavelength,
    };
  };

  return {
    resize(next, pixelRatio) {
      shape = next;
      canvas.width = Math.round(shape.width * pixelRatio);
      canvas.height = Math.round(shape.height * pixelRatio);
      wavelength = Math.max(shape.width * 1.2, shape.cardWidth * 2.6);
      reach = shape.width * 1.1;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uHalf, shape.width / 2, shape.height / 2);
      gl.uniform2f(uCard, shape.cardWidth, shape.cardHeight);
      gl.uniform1f(uRadius, Math.min(20, shape.cardWidth * 0.045));
    },

    setImage(index, image) {
      gl.deleteTexture(textures[index]);
      textures[index] = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, textures[index]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (anisotropy) gl.texParameterf(gl.TEXTURE_2D, anisotropy.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    },

    draw(offset, bend) {
      travelled = offset;
      bendCurve(bend);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      const { cardWidth, cardHeight, gap } = shape;
      const pitch = cardWidth + gap;
      const first = Math.ceil((offset - reach) / pitch);
      const last = Math.floor((offset + reach) / pitch);
      for (let card = first; card <= last; card++) {
        const texture = textures[wrap(card, count)];
        if (!texture) continue;
        const start = card * pitch - offset - cardWidth / 2;
        let n = 0;
        for (let c = 0; c <= COLUMNS; c++) {
          const u = c / COLUMNS;
          const { x, w } = at(start + u * cardWidth);
          const shade = 1 - Math.min(Math.max((w - 0.9) / 0.3, 0), 1) * 0.4;
          for (const v of [0, 1]) {
            vertices.set([x, (0.5 - v) * cardHeight, w, u, v, shade], n);
            n += FLOATS;
          }
        }
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertices);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLUMNS + 1) * 2);
      }
    },

    hit(x, y) {
      const pitch = shape.cardWidth + shape.gap;
      for (let s = -reach; s < reach; s += 4) {
        const p = at(s);
        if (p.x / p.w < x) continue;
        const card = Math.round((s + travelled) / pitch);
        const inside =
          Math.abs(s + travelled - card * pitch) <= shape.cardWidth / 2 && Math.abs(y * p.w) <= shape.cardHeight / 2;
        return inside ? wrap(card, count) : -1;
      }
      return -1;
    },

    destroy() {
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
