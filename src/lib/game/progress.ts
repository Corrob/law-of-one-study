/**
 * Saved progress for the archetype game, in localStorage only.
 */

import { GameProgressSchema, type GameProgress } from "@/lib/schemas/game";
import { CHAPTERS } from "./content";

export const PROGRESS_KEY = "lo1-archetype-game-v1";

const EMPTY: GameProgress = { completed: [] };

export function loadProgress(): GameProgress {
  if (typeof window === "undefined") {
    return EMPTY;
  }
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) {
      return EMPTY;
    }
    const parsed = GameProgressSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : EMPTY;
  } catch {
    return EMPTY;
  }
}

export function markCompleted(progress: GameProgress, chapterId: string): GameProgress {
  if (progress.completed.includes(chapterId)) {
    return progress;
  }
  return { completed: [...progress.completed, chapterId] };
}

export function saveProgress(progress: GameProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Storage may be unavailable (private mode); progress is then per-visit.
  }
}

/** A chapter opens once the one before it has been passed. */
export function isUnlocked(progress: GameProgress, chapterId: string): boolean {
  const index = CHAPTERS.findIndex((c) => c.id === chapterId);
  if (index <= 0) {
    return index === 0;
  }
  return progress.completed.includes(CHAPTERS[index - 1].id);
}
