import { ChapterSchema, type Chapter } from "@/lib/schemas/game";
import { PROLOGUE } from "./prologue";
import { CHAPTER_1 } from "./chapter-1";

/** Chapters in play order, validated at load. */
export const CHAPTERS: readonly Chapter[] = [PROLOGUE, CHAPTER_1].map((c) =>
  ChapterSchema.parse(c)
);

export function getChapter(id: string): Chapter | undefined {
  return CHAPTERS.find((c) => c.id === id);
}
