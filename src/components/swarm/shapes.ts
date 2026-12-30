import { seeded } from "@/lib/random";

/*
  Every shape returns x, y, z, phase per particle.
  The fraction of phase is where the particle sits along the signal's route,
  the whole part is its group (used to pull one research paper forward).
*/
export type Shape = {
  /** Id of the page section that shows this shape */
  section: string;
  build: (count: number) => Float32Array;
  /** Screen offset of the shape's center, -1 to 1, on wide screens */
  at: [x: number, y: number];
  scale: number;
  yaw: number;
  pitch: number;
  /** Brightness on wide and on narrow screens, where text sits on top */
  glow: [wide: number, narrow: number];
};

type Put = (x: number, y: number, z: number, phase: number) => void;

function fill(count: number, seed: number, particle: (rand: () => number, i: number, put: Put) => void) {
  const out = new Float32Array(count * 4);
  const rand = seeded(seed);
  for (let i = 0; i < count; i++) particle(rand, i, (...v) => out.set(v, i * 4));
  return out;
}

function onSphere(rand: () => number, r: number): [number, number, number] {
  const z = rand() * 2 - 1;
  const a = rand() * Math.PI * 2;
  const s = Math.sqrt(1 - z * z);
  return [Math.cos(a) * s * r, Math.sin(a) * s * r, z * r];
}

/** Layered neural network: dense nodes joined by curved links */
function network(count: number) {
  const layers = [5, 9, 12, 9, 4].map((n, l) =>
    Array.from({ length: n }, (_, i) => {
      const r = 1.2 * Math.sqrt((i + 0.5) / n);
      const a = i * 2.39996 + l;
      return [(l - 2) * 1.15, Math.sin(a) * r, Math.cos(a) * r] as const;
    }),
  );
  const nodes = layers.flat();
  return fill(count, 11, (rand, i, put) => {
    if (i % 10 < 3) {
      const n = nodes[Math.floor(rand() * nodes.length)];
      const [x, y, z] = onSphere(rand, 0.075 * Math.cbrt(rand()));
      return put(n[0] + x, n[1] + y, n[2] + z, (n[0] + 2.3) / 4.61);
    }
    const l = Math.floor(rand() * 4);
    const from = Math.floor(rand() * layers[l].length);
    const next = layers[l + 1];
    const a = layers[l][from];
    const b = next[(from * 5 + Math.floor(rand() * 4) * 3) % next.length];
    const t = rand();
    const e = t * t * (3 - 2 * t);
    const x = a[0] + (b[0] - a[0]) * t;
    put(x, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, (x + 2.3) / 4.61);
  });
}

const bump = (x: number, at: number, w: number) => Math.exp(-(((x - at) / w) ** 2));
/** One heartbeat for x from 0 to 1: P wave, QRS spike, T wave */
const beat = (x: number) =>
  0.13 * bump(x, 0.22, 0.045) - 0.16 * bump(x, 0.375, 0.014) + bump(x, 0.41, 0.017) - 0.26 * bump(x, 0.45, 0.016) + 0.24 * bump(x, 0.68, 0.06);

/** Heartbeat traces stacked into a landscape */
function heartbeat(count: number) {
  const rows = 26;
  return fill(count, 22, (rand, i, put) => {
    const row = i % rows;
    const u = rand();
    const x = (u - 0.5) * 7;
    const z = (row / (rows - 1) - 0.5) * 4;
    const beatX = (((u * 3 + row * 0.018) % 1) + 1) % 1;
    const height = 0.5 + 0.9 * bump(z, 0.2, 1.1);
    put(x, beat(beatX) * height + (rand() - 0.5) * 0.012, z, u * 0.999);
  });
}

/** Three papers, one per publication, set in lines of text */
function papers(count: number) {
  const W = 1.5;
  const H = 2.05;
  const LINES = 22;
  return fill(count, 33, (rand, i, put) => {
    const g = i % 3;
    let x = (rand() - 0.5) * W;
    let y = (rand() - 0.5) * H;
    if (rand() < 0.24) {
      if (rand() < W / (W + H)) y = (Math.sign(y) * H) / 2;
      else x = (Math.sign(x) * W) / 2;
    } else {
      const line = Math.floor(rand() * LINES);
      const title = line < 2;
      const last = line % 6 === 1;
      const width = W * 0.8 * (title ? 0.72 : last ? 0.5 : 1);
      x = -W * 0.4 + rand() * width;
      y = H * 0.42 - (line / LINES) * H * 0.88 + (rand() - 0.5) * (title ? 0.05 : 0.016);
    }
    put(x + (g - 1) * 0.55, y + (1 - g) * 0.12, (1 - g) * 0.75, g + ((H / 2 - y) / H) * 0.98 + 0.01);
  });
}

/** Four orbits, one per skill group, around a core */
function orbits(count: number) {
  return fill(count, 44, (rand, i, put) => {
    if (i % 5 === 0) {
      const [x, y, z] = onSphere(rand, 0.42);
      return put(x, y, z, rand() * 0.999);
    }
    const g = i % 4;
    const a = rand() * Math.PI * 2;
    const r = 0.8 + g * 0.27 + (rand() - 0.5) * 0.035;
    const tilt = 0.5 + g * 0.72;
    const x = Math.cos(a) * r;
    const flat = Math.sin(a) * r;
    put(x, flat * Math.sin(tilt), flat * Math.cos(tilt), (a / (Math.PI * 2)) * 0.999);
  });
}

/** The @ of an email address, sampled from type */
function at(count: number) {
  const size = 220;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const ink: number[] = [];
  if (ctx) {
    ctx.font = `600 ${size * 0.86}px "Sofia Sans", Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("@", size / 2, size / 2);
    const { data } = ctx.getImageData(0, 0, size, size);
    for (let p = 0; p < size * size; p++) if (data[p * 4 + 3] > 128) ink.push(p);
  }
  return fill(count, 55, (rand, _, put) => {
    const p = ink.length ? ink[Math.floor(rand() * ink.length)] : Math.floor(rand() * size * size);
    const x = ((p % size) + rand()) / size - 0.5;
    const y = 0.5 - (Math.floor(p / size) + rand()) / size;
    const turn = Math.atan2(y, x) / (Math.PI * 2) + 0.5;
    put(x * 2.9, y * 2.9, (rand() - 0.5) * 0.34, turn * 0.999);
  });
}

export const SHAPES: Shape[] = [
  { section: "intro", build: network, at: [0.12, 0.2], scale: 1.05, yaw: -0.5, pitch: 0.16, glow: [1.4, 1.2] },
  { section: "work", build: heartbeat, at: [0, -0.3], scale: 1.05, yaw: 0.35, pitch: 0.42, glow: [0.5, 0.35] },
  { section: "research", build: papers, at: [0.56, -0.05], scale: 1, yaw: -0.55, pitch: 0.1, glow: [0.95, 0.22] },
  { section: "credentials", build: orbits, at: [0.55, 0.3], scale: 1.1, yaw: 0.4, pitch: 0.3, glow: [0.38, 0.22] },
  { section: "contact", build: at, at: [0.52, 0], scale: 1, yaw: -0.35, pitch: 0.06, glow: [1, 0.4] },
];
