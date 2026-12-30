import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-media-query";
import { seeded } from "@/lib/random";
import { FRAGMENT, VERTEX } from "./shaders";
import { SHAPES } from "./shapes";
import { swarm } from "./signals";

const RESEARCH = SHAPES.findIndex((s) => s.section === "research");
const VOID = [3 / 255, 6 / 255, 17 / 255] as const;
const UNIFORMS = [
  "uTime", "uMix", "uGather", "uBurst", "uAspect", "uPixel", "uScale", "uGlow", "uFocus", "uFocusOn", "uOffset", "uTurn", "uPointer",
] as const;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  console.error("Swarm shader failed to link", gl.getProgramInfoLog(program));
  return null;
}

/** How far down the list of shapes the reader has scrolled: 1.5 is halfway from the second to the third */
function scrollStage() {
  const vh = window.innerHeight;
  let stage = 0;
  for (let i = 1; i < SHAPES.length; i++) {
    const top = document.getElementById(SHAPES[i].section)?.getBoundingClientRect().top ?? Infinity;
    stage += clamp((vh * 0.95 - top) / (vh * 0.75));
  }
  return stage;
}

/** One cloud of particles behind the whole page. It takes a new shape for each section. */
export default function Swarm() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!canvas || !gl) return;
    const program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(...VOID, 1);

    const count = window.innerWidth < 768 ? 9000 : 22000;
    const upload = (data: Float32Array) => {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      return buffer;
    };
    const buffers = SHAPES.map((s) => upload(s.build(count)));
    const rand = seeded(7);
    const randoms = upload(Float32Array.from({ length: count * 4 }, rand));
    const attribute = (name: string, buffer: WebGLBuffer | null) => {
      const location = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 0, 0);
    };
    attribute("aRand", randoms);
    const u = Object.fromEntries(UNIFORMS.map((n) => [n, gl.getUniformLocation(program, n)])) as Record<
      (typeof UNIFORMS)[number],
      WebGLUniformLocation | null
    >;

    let frame = 0;
    let last = performance.now();
    let time = 0;
    let gather = reduced ? 1 : 0;
    let stage = scrollStage();
    let focus = 0;
    let focusOn = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, on: 0, seen: false };

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;
      const wide = window.innerWidth >= 1024;
      const aspect = width / height;
      const i = Math.min(Math.floor(stage), SHAPES.length - 2);
      const mix = stage - i;
      const a = SHAPES[i];
      const b = SHAPES[i + 1];
      const blend = (get: (s: (typeof SHAPES)[number]) => number) => lerp(get(a), get(b), mix);
      const fit = wide ? Math.min(1, aspect / 1.6) : Math.min(0.85, 0.36 + aspect * 0.42);

      gl.clear(gl.COLOR_BUFFER_BIT);
      attribute("aFrom", buffers[i]);
      attribute("aTo", buffers[i + 1]);
      gl.uniform1f(u.uTime, time);
      gl.uniform1f(u.uMix, mix);
      gl.uniform1f(u.uGather, gather);
      gl.uniform1f(u.uBurst, swarm.burst ** 2 * 1.6);
      gl.uniform1f(u.uAspect, aspect);
      gl.uniform1f(u.uPixel, height / Math.max(canvas.clientHeight, 1));
      gl.uniform1f(u.uScale, blend((s) => s.scale) * fit);
      gl.uniform1f(u.uGlow, blend((s) => s.glow[wide ? 0 : 1]));
      gl.uniform1f(u.uFocus, focus);
      gl.uniform1f(u.uFocusOn, focusOn * clamp(1 - Math.abs(stage - RESEARCH) * 2));
      gl.uniform2f(u.uOffset, wide ? blend((s) => s.at[0]) : 0, wide ? blend((s) => s.at[1]) : lerp(0.42, 0.1, clamp(stage)));
      gl.uniform2f(
        u.uTurn,
        blend((s) => s.yaw) + Math.sin(time * 0.17) * 0.22 + pointer.x * 0.16,
        blend((s) => s.pitch) - pointer.y * 0.1,
      );
      gl.uniform3f(u.uPointer, pointer.x, pointer.y, pointer.on);
      gl.drawArrays(gl.POINTS, 0, count);
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!pausedRef.current) time += dt;
      gather = Math.min(1, gather + dt / 2.4);
      stage = lerp(stage, scrollStage(), 1 - Math.exp(-dt * 7));
      swarm.burst = Math.max(0, swarm.burst - dt / 1.4);
      const target = swarm.paper;
      if (target !== null && target !== focus && focusOn < 0.05) focus = target;
      focusOn = lerp(focusOn, target === focus ? 1 : 0, 1 - Math.exp(-dt * 9));
      const ease = 1 - Math.exp(-dt * 5);
      pointer.x = lerp(pointer.x, pointer.tx, ease);
      pointer.y = lerp(pointer.y, pointer.ty, ease);
      pointer.on = lerp(pointer.on, pointer.seen ? 1 : 0, ease);
      draw();
      frame = requestAnimationFrame(step);
    };

    // With reduced motion the swarm holds still and only swaps shape between sections
    const still = () => {
      stage = Math.round(scrollStage());
      draw();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.seen = true;
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = 1 - (e.clientY / window.innerHeight) * 2;
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frame);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("webglcontextlost", onLost);
    if (reduced) {
      still();
      window.addEventListener("scroll", still, { passive: true });
    } else {
      window.addEventListener("pointermove", onPointer, { passive: true });
      frame = requestAnimationFrame(step);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("scroll", still);
      window.removeEventListener("pointermove", onPointer);
      [...buffers, randoms].forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(program);
    };
  }, [reduced]);

  return (
    <>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play background motion" : "Pause background motion"}
          title={paused ? "Play background motion" : "Pause background motion"}
          className="fixed right-16 top-2.5 z-[60] grid h-11 w-11 place-items-center rounded-full text-haze md:bottom-4 md:right-4 md:top-auto md:bg-panel transition-colors duration-200 hover:text-frost"
        >
          {paused ? <Play className="h-[18px] w-[18px]" aria-hidden /> : <Pause className="h-[18px] w-[18px]" aria-hidden />}
        </button>
      )}
    </>
  );
}
