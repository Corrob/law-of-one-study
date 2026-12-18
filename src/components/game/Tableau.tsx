import { CYCLES, STAGES, getArchetype } from "@/lib/game/archetypes";

interface TableauProps {
  /** Archetype ids embodied this run. */
  played: string[];
  /** Significators on the board from the start. */
  significators: string[];
}

const STAGE_LABELS: Record<(typeof STAGES)[number], string> = {
  matrix: "Matrix",
  potentiator: "Potentiator",
  catalyst: "Catalyst",
  experience: "Experience",
  significator: "Significator",
  transformation: "Transformation",
  greatWay: "Great Way",
};

/** The 3×7 grid of archetypes, lit where one has been embodied. */
export function Tableau({ played, significators }: TableauProps) {
  const lit = new Set([...played, ...significators].map((id) => {
    const a = getArchetype(id);
    return `${a.cycle}:${a.stage}`;
  }));

  return (
    <div role="img" aria-label={`Tableau: ${lit.size} of 21 archetypes present`}>
      <div className="grid grid-cols-[auto_repeat(7,1fr)] items-center gap-1 text-[10px] text-[var(--lo1-stardust)]">
        {CYCLES.map((cycle) => (
          <div key={cycle} className="contents">
            <span className="pr-1 capitalize">{cycle}</span>
            {STAGES.map((stage) => (
              <span
                key={stage}
                title={`${STAGE_LABELS[stage]} of ${cycle}`}
                className={`h-3 rounded-sm border ${
                  lit.has(`${cycle}:${stage}`)
                    ? "border-[var(--lo1-gold)] bg-[var(--lo1-gold)]/70"
                    : "border-[var(--lo1-celestial)]/30"
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
