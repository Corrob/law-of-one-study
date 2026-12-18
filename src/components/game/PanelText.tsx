import type { Panel } from "@/lib/schemas/game";
import { CardArt } from "./CardArt";

interface PanelTextProps {
  panel: Panel;
}

/** A story or teaching block. Story is set in the serif face; teaching is boxed, with the card when it introduces one. */
export function PanelText({ panel }: PanelTextProps) {
  const paragraphs = panel.text.split("\n\n");
  if (panel.kind === "teaching") {
    return (
      <aside className="rounded-xl border border-[var(--lo1-gold)]/30 bg-[var(--lo1-gold)]/5 p-4 text-sm leading-relaxed text-[var(--lo1-text-light)]">
        <p className="mb-1 text-xs uppercase tracking-wider text-[var(--lo1-gold)]">
          {panel.archetypeId ? "Archetype" : "How it works"}
        </p>
        <div className="flex items-start gap-4">
          {panel.archetypeId && (
            <CardArt
              archetypeId={panel.archetypeId}
              className="h-20 w-20 shrink-0 rounded-lg border border-[var(--lo1-gold)]/30 text-[var(--lo1-gold)]"
            />
          )}
          <div>
            {paragraphs.map((p) => (
              <p key={p} className="mt-2 first:mt-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      </aside>
    );
  }
  return (
    <div className="font-[family-name:var(--font-cormorant)] text-xl leading-relaxed text-[var(--lo1-starlight)]">
      {paragraphs.map((p) => (
        <p key={p} className="mt-4 first:mt-0">
          {p}
        </p>
      ))}
    </div>
  );
}
