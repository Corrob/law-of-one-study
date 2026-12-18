"use client";

import { useEffect } from "react";
import type { Chapter } from "@/lib/schemas/game";
import { getArchetype } from "@/lib/game/archetypes";
import { SELF, canActAsSelf, getMoment, processTargets } from "@/lib/game/engine";
import { explainResult } from "@/lib/game/explain";
import { closingPanels, resultPanels, useArchetypeGame } from "@/hooks/useArchetypeGame";
import { MomentQueue } from "./MomentQueue";
import { MomentView } from "./MomentView";
import { PanelText } from "./PanelText";
import { ResultView } from "./ResultView";
import { Tableau } from "./Tableau";

interface GameScreenProps {
  chapter: Chapter;
  /** Called once when the closing panels have been read. */
  onFinish: (passed: boolean) => void;
}

const CONTINUE_CLASS =
  "cursor-pointer rounded-xl bg-[var(--lo1-gold)] px-6 py-3 font-semibold text-[var(--lo1-deep-space)] hover:bg-[var(--lo1-gold-light)]";

/** Plays one chapter from opening story to closing story. */
export function GameScreen({ chapter, onFinish }: GameScreenProps) {
  const { state, next, play, process, passed } = useArchetypeGame(chapter);
  const { phase, game } = state;

  useEffect(() => {
    if (phase === "done") {
      onFinish(passed);
    }
  }, [phase, passed, onFinish]);

  if (phase === "done") {
    return null;
  }

  if (phase === "opening" || phase === "closing") {
    const panels = phase === "opening" ? chapter.opening : closingPanels(chapter, game);
    return (
      <div className="space-y-6">
        <PanelText panel={panels[state.panel]} />
        <button type="button" onClick={next} className={CONTINUE_CLASS}>
          Continue
        </button>
      </div>
    );
  }

  const last = game.last;
  const head = game.queue[0];
  const total = chapter.moments.length;
  const targets = phase === "moment" ? processTargets(game) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="text-sm">
          <p className="text-[var(--lo1-text-light)]">Goal: {chapter.goal}</p>
          <p className="text-[var(--lo1-stardust)]">
            {chapter.preVeil ? "Resolved" : "Met"} {game.processed.length} of {total}
          </p>
        </div>
        <div className="w-48">
          <Tableau played={game.tableau} significators={chapter.significators} />
        </div>
      </div>

      {phase === "result" && last ? (
        <ResultView
          momentTitle={getMoment(chapter, last.momentId).title}
          answerName={last.answerId === SELF ? "As yourself" : getArchetype(last.answerId).name}
          answer={getMoment(chapter, last.momentId).answers[last.answerId]}
          outcome={last.outcome}
          returns={last.returns}
          why={explainResult(chapter, last)}
          panels={resultPanels(chapter, state)}
          onNext={next}
        />
      ) : (
        head && (
          <MomentView
            chapter={chapter}
            moment={getMoment(chapter, head.momentId)}
            returning={head.returning}
            canActAsSelf={canActAsSelf(game, chapter)}
            onPlay={play}
            onProcess={targets.includes(head.momentId) ? () => process(head.momentId) : undefined}
          />
        )
      )}

      <div>
        <p className="mb-2 text-xs uppercase tracking-wider text-[var(--lo1-stardust)]">Ahead</p>
        <MomentQueue
          chapter={chapter}
          upcoming={phase === "result" ? game.queue : game.queue.slice(1)}
          processTargets={targets.filter((id) => id !== head?.momentId)}
          onProcess={process}
        />
      </div>
    </div>
  );
}
