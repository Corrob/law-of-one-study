import type { Chapter, Moment } from "@/lib/schemas/game";
import { getArchetype } from "@/lib/game/archetypes";
import { SELF } from "@/lib/game/engine";
import { ArchetypeCard } from "./ArchetypeCard";
import { PanelText } from "./PanelText";

interface MomentViewProps {
  chapter: Chapter;
  moment: Moment;
  returning: boolean;
  canActAsSelf: boolean;
  onPlay: (answerId: string) => void;
  /** Present when the Process ability can resolve this returning Moment. */
  onProcess?: () => void;
}

/** The Moment in front of the player, with the hand to answer it. */
export function MomentView({
  chapter,
  moment,
  returning,
  canActAsSelf,
  onPlay,
  onProcess,
}: MomentViewProps) {
  const showBefore = moment.teachingBefore && !returning;
  return (
    <section aria-labelledby="moment-title" className="space-y-5">
      {showBefore && <PanelText panel={{ kind: "teaching", text: moment.teachingBefore ?? "" }} />}

      <div className="rounded-2xl border border-[var(--lo1-celestial)]/30 bg-[var(--lo1-indigo)]/60 p-5">
        {moment.scene && (
          <p className="mb-1 text-xs text-[var(--lo1-stardust)]">{moment.scene}</p>
        )}
        <h2 id="moment-title" className="text-sm uppercase tracking-wider text-[var(--lo1-gold)]">
          {moment.title}
          {returning && <span className="normal-case"> · still with you</span>}
        </h2>
        <p className="mt-3 font-[family-name:var(--font-cormorant)] text-xl leading-relaxed text-[var(--lo1-starlight)]">
          {moment.text}
        </p>
        {moment.need && (
          <p className="mt-4 border-l-2 border-[var(--lo1-gold)]/50 pl-3 text-sm text-[var(--lo1-text-light)]">
            <span className="block text-xs uppercase tracking-wider text-[var(--lo1-stardust)]">
              What this moment is like
            </span>
            {moment.need}
          </p>
        )}
        {returning && moment.hint && (
          <p className="mt-3 text-sm italic text-[var(--lo1-stardust)]">{moment.hint}</p>
        )}
        {onProcess && (
          <button
            type="button"
            onClick={onProcess}
            className="mt-4 cursor-pointer rounded-lg border border-[var(--lo1-gold)]/50 px-3 py-1.5 text-sm text-[var(--lo1-gold)] hover:bg-[var(--lo1-gold)]/10"
          >
            Resolve with Process
          </button>
        )}
      </div>

      <div>
        <p className="mb-2 text-sm text-[var(--lo1-stardust)]">
          How do you meet it? Choose the archetype that fits.
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {chapter.hand.map((id) => (
            <ArchetypeCard key={id} archetype={getArchetype(id)} onPlay={() => onPlay(id)} />
          ))}
          {chapter.significators.map((id) => (
            <ArchetypeCard
              key={id}
              archetype={getArchetype(id)}
              onPlay={() => onPlay(SELF)}
              disabled={!canActAsSelf}
              actionLabel={canActAsSelf ? "Answer as yourself" : "Answer as yourself (already used)"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
