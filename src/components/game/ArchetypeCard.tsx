import type { Archetype } from "@/lib/schemas/game";
import { CardArt } from "./CardArt";

interface ArchetypeCardProps {
  archetype: Archetype;
  onPlay: () => void;
  disabled?: boolean;
  /** Shown instead of the default action label, e.g. "Answer as yourself". */
  actionLabel?: string;
}

/** A playable archetype card: number, code-drawn art, name, verb and when to use it. */
export function ArchetypeCard({ archetype, onPlay, disabled, actionLabel }: ArchetypeCardProps) {
  const label = actionLabel ?? `Embody ${archetype.name}: ${archetype.verb}`;
  return (
    <button
      type="button"
      onClick={onPlay}
      disabled={disabled}
      aria-label={label}
      className="group flex w-full flex-col items-center rounded-xl border p-2 text-center transition-all duration-200
                 cursor-pointer bg-[var(--lo1-indigo)]/60 border-[var(--lo1-gold)]/30 text-[var(--lo1-gold)]
                 hover:border-[var(--lo1-gold)] hover:-translate-y-1
                 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
    >
      <span className="self-start text-xs text-[var(--lo1-stardust)]">{archetype.number}</span>
      <CardArt archetypeId={archetype.id} className="h-20 w-20 sm:h-24 sm:w-24" />
      <span className="mt-1 text-xs font-semibold leading-tight text-[var(--lo1-starlight)]">
        {archetype.name}
      </span>
      <span className="text-xs italic text-[var(--lo1-gold)]">{archetype.verb}</span>
      <span className="mt-1 text-[11px] leading-snug text-[var(--lo1-text-light)]">
        Use {archetype.useWhen}.
      </span>
    </button>
  );
}
