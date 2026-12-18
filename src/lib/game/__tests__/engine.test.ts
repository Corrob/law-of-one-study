import type { Chapter } from "@/lib/schemas/game";
import { getArchetype } from "../archetypes";
import { CHAPTERS, getChapter } from "../content";
import {
  SELF,
  answer,
  canActAsSelf,
  createGame,
  getMoment,
  hasPassed,
  isOver,
  processTargets,
  resonance,
  spendProcess,
  type GameState,
} from "../engine";

const prologue = getChapter("prologue") as Chapter;
const chapter1 = getChapter("chapter-1") as Chapter;

function playAll(chapter: Chapter, answers: string[]): GameState {
  return answers.reduce((state, id) => answer(state, chapter, id), createGame(chapter));
}

describe("resonance", () => {
  const dream = getMoment(chapter1, "c1-dream");

  it("scores 3 for the primary stage in the matching cycle", () => {
    expect(resonance(getArchetype("potentiator-mind"), dream)).toBe(3);
  });

  it("scores 2 for a secondary stage in the matching cycle", () => {
    expect(resonance(getArchetype("matrix-mind"), dream)).toBe(2);
  });

  it("scores 1 for an unrelated stage in the matching cycle", () => {
    expect(resonance(getArchetype("catalyst-mind"), dream)).toBe(1);
  });

  it("scores function above cycle", () => {
    const bodyMoment = { ...dream, complex: "body" as const };
    expect(resonance(getArchetype("potentiator-mind"), bodyMoment)).toBe(2);
    expect(resonance(getArchetype("catalyst-mind"), bodyMoment)).toBe(0);
  });
});

describe("before the veil", () => {
  it("resolves every Moment whatever is played", () => {
    const state = playAll(prologue, ["matrix-mind", "potentiator-mind", SELF]);
    expect(isOver(state)).toBe(true);
    expect(state.processed).toHaveLength(3);
    expect(state.last?.outcome).toBe("resolved");
    expect(hasPassed(state, prologue)).toBe(true);
  });

  it("grants no abilities", () => {
    const state = playAll(prologue, ["matrix-mind", "potentiator-mind"]);
    expect(state.last?.triggered).toEqual([]);
    expect(state.processCharge).toBe("none");
  });
});

describe("after the veil", () => {
  it("processes deeply with the primary archetype", () => {
    const state = answer(createGame(chapter1), chapter1, "potentiator-mind");
    expect(state.last).toMatchObject({ outcome: "deep", resonance: 3, returns: false });
    expect(state.processed).toEqual(["c1-dream"]);
    expect(state.queue).toHaveLength(4);
  });

  it("processes with a secondary archetype", () => {
    const state = answer(createGame(chapter1), chapter1, "matrix-mind");
    expect(state.last?.outcome).toBe("processed");
  });

  it("returns an unmet Moment two places later, face up, with nothing processed", () => {
    const state = answer(createGame(chapter1), chapter1, "catalyst-mind");
    expect(state.last).toMatchObject({ outcome: "stays", returns: true });
    expect(state.processed).toEqual([]);
    expect(state.queue.map((q) => q.momentId)).toEqual([
      "c1-message",
      "c1-stranger",
      "c1-dream",
      "c1-meeting",
      "c1-evening",
    ]);
    expect(state.queue[2]).toMatchObject({ returning: true, faceDown: false });
  });

  it("carries a Moment out of the run when it stays a second time", () => {
    let state = answer(createGame(chapter1), chapter1, "catalyst-mind");
    state = answer(state, chapter1, "catalyst-mind"); // message, deep
    state = answer(state, chapter1, "catalyst-mind"); // stranger, deep
    state = answer(state, chapter1, "experience-mind"); // dream again, stays
    expect(state.last).toMatchObject({ momentId: "c1-dream", outcome: "stays", returns: false });
    expect(state.unprocessed).toEqual(["c1-dream"]);
    expect(state.queue.map((q) => q.momentId)).toEqual(["c1-meeting", "c1-evening"]);
  });

  it("lets the Significator answer once, at plain resonance", () => {
    const start = createGame(chapter1);
    expect(canActAsSelf(start, chapter1)).toBe(true);
    const state = answer(start, chapter1, SELF);
    expect(state.last).toMatchObject({ outcome: "processed", resonance: 2 });
    expect(state.tableau).toEqual([]);
    expect(canActAsSelf(state, chapter1)).toBe(false);
    expect(() => answer(state, chapter1, SELF)).toThrow("not available");
  });

  it("rejects a card that is not in hand", () => {
    expect(() => answer(createGame(prologue), prologue, "catalyst-mind")).toThrow("not in hand");
  });

  it("rejects an answer when no Moment remains", () => {
    const done = playAll(prologue, ["matrix-mind", "matrix-mind", "matrix-mind"]);
    expect(() => answer(done, prologue, "matrix-mind")).toThrow("No Moment");
  });
});

describe("abilities", () => {
  it("unveils every face-down Moment once Matrix and Potentiator are both played", () => {
    let state = answer(createGame(chapter1), chapter1, "potentiator-mind");
    expect(state.queue.filter((q) => q.faceDown)).toHaveLength(2);
    state = answer(state, chapter1, "matrix-mind");
    expect(state.last?.triggered).toEqual(["unveil"]);
    expect(state.queue.some((q) => q.faceDown)).toBe(false);
  });

  it("triggers each pair only once", () => {
    const state = playAll(chapter1, ["potentiator-mind", "matrix-mind", "matrix-mind"]);
    expect(state.last?.triggered).toEqual([]);
  });

  it("banks Process and spends it on a returning Moment", () => {
    // dream stays, message deep, stranger stays, dream returns and is met,
    // meeting deep with Experience: Catalyst + Experience are now both played.
    const state = playAll(chapter1, [
      "catalyst-mind",
      "catalyst-mind",
      "matrix-mind",
      "potentiator-mind",
      "experience-mind",
    ]);
    expect(state.last?.triggered).toContain("process");
    expect(state.processCharge).toBe("ready");
    expect(processTargets(state)).toEqual(["c1-stranger"]);

    const spent = spendProcess(state, "c1-stranger");
    expect(spent.processCharge).toBe("spent");
    expect(spent.processed).toContain("c1-stranger");
    expect(spent.queue.map((q) => q.momentId)).toEqual(["c1-evening"]);
    expect(processTargets(spent)).toEqual([]);
  });

  it("refuses to Process a Moment that is not returning", () => {
    expect(() => spendProcess(createGame(chapter1), "c1-dream")).toThrow("cannot resolve");
  });
});

describe("passing", () => {
  it("passes Chapter 1 with three Moments processed", () => {
    const state = playAll(chapter1, [
      "potentiator-mind",
      "catalyst-mind",
      "catalyst-mind",
      "matrix-mind", // meeting stays
      "catalyst-mind", // evening stays
      "matrix-mind", // meeting stays again
      "catalyst-mind", // evening stays again
    ]);
    expect(isOver(state)).toBe(true);
    expect(state.processed).toHaveLength(3);
    expect(hasPassed(state, chapter1)).toBe(true);
  });

  it("does not pass Chapter 1 when everything is left unmet", () => {
    let state = createGame(chapter1);
    const wrong: Record<string, string> = {
      "c1-dream": "catalyst-mind",
      "c1-message": "experience-mind",
      "c1-stranger": "matrix-mind",
      "c1-meeting": "matrix-mind",
      "c1-evening": "catalyst-mind",
    };
    while (!isOver(state)) {
      state = answer(state, chapter1, wrong[state.queue[0].momentId]);
    }
    expect(state.processed).toEqual([]);
    expect(state.unprocessed).toHaveLength(5);
    expect(hasPassed(state, chapter1)).toBe(false);
  });

  it("is not passed while Moments remain", () => {
    expect(hasPassed(createGame(prologue), prologue)).toBe(false);
  });
});

describe("content", () => {
  it.each(CHAPTERS.map((c) => [c.id, c] as const))(
    "%s has text for every possible answer",
    (_id, chapter) => {
      for (const moment of chapter.moments) {
        for (const id of [...chapter.hand, SELF]) {
          expect(moment.answers[id]?.text).toBeTruthy();
        }
      }
    }
  );

  it.each(CHAPTERS.map((c) => [c.id, c] as const))(
    "%s uses only known archetypes and unique Moment ids",
    (_id, chapter) => {
      [...chapter.hand, ...chapter.significators].forEach((id) =>
        expect(getArchetype(id).id).toBe(id)
      );
      const ids = chapter.moments.map((m) => m.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  );

  it("gives every post-veil Moment a primary stage, a hint and two answers that process it", () => {
    for (const moment of chapter1.moments) {
      expect(moment.primary).toBeDefined();
      expect(moment.hint).toBeTruthy();
      const meeting = chapter1.hand.filter((id) => resonance(getArchetype(id), moment) >= 2);
      expect(meeting).toHaveLength(2);
    }
  });

  it("throws on unknown ids", () => {
    expect(() => getArchetype("nope")).toThrow("Unknown archetype");
    expect(() => getMoment(prologue, "nope")).toThrow("Unknown moment");
    expect(getChapter("nope")).toBeUndefined();
  });
});
