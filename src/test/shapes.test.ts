import { describe, expect, it } from "vitest";
import { SHAPES } from "@/components/swarm/shapes";

describe("swarm shapes", () => {
  // The @ shape is drawn with a 2D canvas, which jsdom does not have
  it.each(SHAPES.slice(0, 4).map((s) => [s.section, s] as const))("%s fills every particle", (_, shape) => {
    const points = shape.build(2000);
    expect(points).toHaveLength(8000);
    expect(points.every(Number.isFinite)).toBe(true);
    expect(shape.build(2000)).toEqual(points);
  });
});
