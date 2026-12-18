import type { Panel } from "@/lib/schemas/game";

interface PanelTextProps {
  panel: Panel;
}

/** A story or teaching block. Story is set in the serif face; teaching is boxed. */
export function PanelText({ panel }: PanelTextProps) {
  const paragraphs = panel.text.split("\n\n");
  if (panel.kind === "teaching") {
    return (
      <aside className="rounded-xl border border-[var(--lo1-gold)]/30 bg-[var(--lo1-gold)]/5 p-4 text-sm leading-relaxed text-[var(--lo1-text-light)]">
        <p className="mb-1 text-xs uppercase tracking-wider text-[var(--lo1-gold)]">How it works</p>
        {paragraphs.map((p) => (
          <p key={p} className="mt-2 first:mt-0">
            {p}
          </p>
        ))}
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
