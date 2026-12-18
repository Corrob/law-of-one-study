import type { Chapter } from "@/lib/schemas/game";
import { getMoment, type QueueEntry } from "@/lib/game/engine";

interface MomentQueueProps {
  chapter: Chapter;
  /** Entries after the current Moment. */
  upcoming: QueueEntry[];
  /** Returning Moments the Process ability may resolve now. */
  processTargets: string[];
  onProcess: (momentId: string) => void;
}

/** The Moments still ahead. Face-down ones show only the veil. */
export function MomentQueue({ chapter, upcoming, processTargets, onProcess }: MomentQueueProps) {
  if (upcoming.length === 0) {
    return <p className="text-xs text-[var(--lo1-stardust)]">Nothing further ahead.</p>;
  }
  return (
    <ol className="flex flex-wrap gap-2" aria-label="Moments ahead">
      {upcoming.map((entry, index) => {
        const title = entry.faceDown ? "Veiled" : getMoment(chapter, entry.momentId).title;
        const canProcess = processTargets.includes(entry.momentId);
        return (
          <li
            key={`${entry.momentId}-${index}`}
            className={`rounded-lg border px-3 py-1.5 text-xs ${
              entry.faceDown
                ? "border-dashed border-[var(--lo1-celestial)]/50 text-[var(--lo1-stardust)] italic"
                : "border-[var(--lo1-celestial)]/30 text-[var(--lo1-text-light)]"
            }`}
          >
            {entry.returning && <span aria-hidden="true">↻ </span>}
            {title}
            {entry.returning && <span className="sr-only"> (returning)</span>}
            {canProcess && (
              <button
                type="button"
                onClick={() => onProcess(entry.momentId)}
                className="ml-2 cursor-pointer rounded border border-[var(--lo1-gold)]/50 px-1.5 text-[var(--lo1-gold)] hover:bg-[var(--lo1-gold)]/10"
              >
                Process
              </button>
            )}
          </li>
        );
      })}
    </ol>
  );
}
