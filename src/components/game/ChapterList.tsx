import type { Chapter, GameProgress } from "@/lib/schemas/game";
import { isUnlocked } from "@/lib/game/progress";

interface ChapterListProps {
  chapters: readonly Chapter[];
  progress: GameProgress;
  onSelect: (chapterId: string) => void;
}

/** Chapter picker. A chapter opens once the one before it has been passed. */
export function ChapterList({ chapters, progress, onSelect }: ChapterListProps) {
  return (
    <ul className="space-y-3">
      {chapters.map((chapter) => {
        const unlocked = isUnlocked(progress, chapter.id);
        const done = progress.completed.includes(chapter.id);
        return (
          <li key={chapter.id}>
            <button
              type="button"
              onClick={() => onSelect(chapter.id)}
              disabled={!unlocked}
              className="w-full cursor-pointer rounded-2xl border border-[var(--lo1-celestial)]/30 bg-[var(--lo1-indigo)]/60 p-5 text-left transition-all
                         hover:border-[var(--lo1-gold)]/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="text-xs uppercase tracking-wider text-[var(--lo1-stardust)]">
                {chapter.label}
                {done && " · complete"}
                {!unlocked && " · locked"}
              </span>
              <span className="mt-1 block font-[family-name:var(--font-cormorant)] text-2xl text-[var(--lo1-gold)]">
                {chapter.title}
              </span>
              <span className="mt-1 block text-sm text-[var(--lo1-stardust)]">
                {chapter.voice} · {chapter.moments.length} Moments
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
