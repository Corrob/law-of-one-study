import type { Chapter } from "@/lib/schemas/game";
import { getChapter } from "../content";
import { SELF, answer, createGame } from "../engine";
import { explainResult } from "../explain";

const prologue = getChapter("prologue") as Chapter;
const chapter1 = getChapter("chapter-1") as Chapter;

function explain(chapter: Chapter, answerId: string) {
  const state = answer(createGame(chapter), chapter, answerId);
  return explainResult(chapter, state.last!);
}

describe("explainResult", () => {
  it("says nothing before the veil, where every answer works", () => {
    expect(explain(prologue, "matrix-mind")).toBeUndefined();
  });

  it("names what the card is for when it is the primary answer", () => {
    expect(explain(chapter1, "potentiator-mind")).toBe(
      "This is what the Moment asked for: Potentiator of Mind is for when the answer is not in your thoughts."
    );
  });

  it("names the deeper card when a secondary answer meets the Moment", () => {
    expect(explain(chapter1, "matrix-mind")).toBe(
      "This met the Moment. Potentiator of Mind would have gone deeper."
    );
  });

  it("says what the card is for, without giving the answer away, when it stays", () => {
    const text = explain(chapter1, "catalyst-mind");
    expect(text).toBe(
      "Catalyst of Mind is for when something has just arrived. This Moment needs something else."
    );
    expect(text).not.toContain("Potentiator");
  });

  it("explains acting as yourself", () => {
    expect(explain(chapter1, SELF)).toMatch(/once per chapter/);
  });
});
