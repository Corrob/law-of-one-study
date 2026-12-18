import { PROGRESS_KEY, isUnlocked, loadProgress, markCompleted, saveProgress } from "../progress";

describe("game progress", () => {
  beforeEach(() => window.localStorage.clear());

  it("starts empty", () => {
    expect(loadProgress()).toEqual({ completed: [] });
  });

  it("round-trips through localStorage", () => {
    saveProgress(markCompleted(loadProgress(), "prologue"));
    expect(loadProgress()).toEqual({ completed: ["prologue"] });
  });

  it("does not record a chapter twice", () => {
    const once = markCompleted({ completed: [] }, "prologue");
    expect(markCompleted(once, "prologue")).toBe(once);
  });

  it("ignores corrupt or mis-shaped saved data", () => {
    window.localStorage.setItem(PROGRESS_KEY, "{not json");
    expect(loadProgress()).toEqual({ completed: [] });
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify({ completed: "all" }));
    expect(loadProgress()).toEqual({ completed: [] });
  });

  it("unlocks the first chapter always and later ones in order", () => {
    expect(isUnlocked({ completed: [] }, "prologue")).toBe(true);
    expect(isUnlocked({ completed: [] }, "chapter-1")).toBe(false);
    expect(isUnlocked({ completed: ["prologue"] }, "chapter-1")).toBe(true);
    expect(isUnlocked({ completed: ["prologue"] }, "unknown")).toBe(false);
  });
});
