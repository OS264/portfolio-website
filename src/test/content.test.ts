import { describe, expect, it } from "vitest";
import { SKILL_LENSES, SKILLS } from "@/content";
import { countText } from "@/lib/count";

describe("content", () => {
  it("only highlights skills that are listed", () => {
    const listed = new Set(SKILLS.flatMap((g) => g.skills));
    for (const lens of SKILL_LENSES) expect(lens.skills.filter((s) => !listed.has(s))).toEqual([]);
  });
});

describe("countText", () => {
  it("counts words, characters and estimated tokens", () => {
    expect(countText("")).toEqual({ words: 0, characters: 0, tokens: 0 });
    expect(countText("  two  words ")).toEqual({ words: 2, characters: 13, tokens: 4 });
  });
});
