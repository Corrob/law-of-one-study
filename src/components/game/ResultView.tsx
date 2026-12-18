import type { AnswerText, Panel } from "@/lib/schemas/game";
import type { Outcome } from "@/lib/game/engine";
import { getRaMaterialUrl } from "@/lib/quote-utils";
import { PanelText } from "./PanelText";

interface ResultViewProps {
  momentTitle: string;
  answerName: string;
  answer: AnswerText;
  outcome: Outcome;
  returns: boolean;
  /** Plain reason the answer did or did not meet the Moment. */
  why?: string;
  panels: Panel[];
  onNext: () => void;
}

const OUTCOME_LABEL: Record<Outcome, string> = {
  resolved: "Resolved",
  deep: "You met this Moment fully",
  processed: "You met this Moment",
  stays: "This stays with you",
};

function refUrl(ref: string): string {
  const [session, question] = ref.split(".");
  return getRaMaterialUrl(session, question);
}

/** What happened when the player answered a Moment. Never "wrong". */
export function ResultView({
  momentTitle,
  answerName,
  answer,
  outcome,
  returns,
  why,
  panels,
  onNext,
}: ResultViewProps) {
  const stays = outcome === "stays";
  return (
    <section aria-live="polite" className="space-y-5">
      <div className="rounded-2xl border border-[var(--lo1-celestial)]/30 bg-[var(--lo1-indigo)]/60 p-5">
        <p className="text-sm text-[var(--lo1-stardust)]">
          {momentTitle} · {answerName}
        </p>
        <p className="mt-3 font-[family-name:var(--font-cormorant)] text-xl leading-relaxed text-[var(--lo1-starlight)]">
          {answer.text}
        </p>
        <p
          className={`mt-4 text-sm font-semibold ${
            stays ? "text-[var(--lo1-stardust)]" : "text-[var(--lo1-gold)]"
          }`}
        >
          {OUTCOME_LABEL[outcome]}
          {stays && (returns ? ". It will come round again." : ". It goes with you into tomorrow.")}
        </p>
        {why && <p className="mt-1 text-sm text-[var(--lo1-text-light)]">{why}</p>}
        {answer.refs && answer.refs.length > 0 && (
          <p className="mt-2 text-xs text-[var(--lo1-stardust)]">
            Ra{" "}
            {answer.refs.map((ref, index) => (
              <span key={ref}>
                {index > 0 && ", "}
                <a
                  href={refUrl(ref)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer underline hover:text-[var(--lo1-gold)]"
                >
                  {ref}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>

      {panels.map((panel) => (
        <PanelText key={panel.text} panel={panel} />
      ))}

      <button
        type="button"
        onClick={onNext}
        className="cursor-pointer rounded-xl bg-[var(--lo1-gold)] px-6 py-3 font-semibold text-[var(--lo1-deep-space)] hover:bg-[var(--lo1-gold-light)]"
      >
        Continue
      </button>
    </section>
  );
}
