"use client";

import { useCallback, useEffect, useState } from "react";
import NavigationWrapper from "@/components/NavigationWrapper";
import { ChapterList, GameScreen } from "@/components/game";
import { CHAPTERS, getChapter } from "@/lib/game/content";
import { loadProgress, markCompleted, saveProgress } from "@/lib/game/progress";
import type { GameProgress } from "@/lib/schemas/game";

export default function PlayContent() {
  const [progress, setProgress] = useState<GameProgress>({ completed: [] });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const active = activeId ? getChapter(activeId) : undefined;

  const handleFinish = useCallback(
    (passed: boolean) => {
      if (passed && activeId) {
        setProgress((current) => {
          const updated = markCompleted(current, activeId);
          saveProgress(updated);
          return updated;
        });
      }
      setNote(
        passed
          ? "Chapter complete."
          : "Not yet. The day will be there when you come back to it."
      );
      setActiveId(null);
    },
    [activeId]
  );

  const handleSelect = useCallback((chapterId: string) => {
    setNote(null);
    setActiveId(chapterId);
  }, []);

  return (
    <NavigationWrapper>
      <main className="min-h-dvh flex flex-col cosmic-bg relative">
        <div className="flex-1 overflow-auto relative z-10 py-8 px-6">
          <div className="max-w-2xl mx-auto">
            {active ? (
              <>
                <div className="mb-6 flex items-baseline justify-between gap-4">
                  <h1 className="font-[family-name:var(--font-cormorant)] text-3xl text-[var(--lo1-starlight)]">
                    {active.label}: {active.title}
                  </h1>
                  <button
                    type="button"
                    onClick={() => setActiveId(null)}
                    className="cursor-pointer text-sm text-[var(--lo1-stardust)] underline hover:text-[var(--lo1-gold)]"
                  >
                    Leave
                  </button>
                </div>
                <GameScreen key={active.id} chapter={active} onFinish={handleFinish} />
              </>
            ) : (
              <>
                <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-5xl text-[var(--lo1-starlight)] text-center mb-3">
                  Catalyst
                </h1>
                <p className="text-center text-[var(--lo1-stardust)] mb-2">
                  A card game for learning the archetypes by using them.
                </p>
                <p className="text-center text-xs italic text-[var(--lo1-stardust)]/70 mb-8">
                  Early prototype. The text is a draft and the session references are unchecked.
                </p>
                {note && (
                  <p role="status" className="mb-6 text-center text-[var(--lo1-gold)]">
                    {note}
                  </p>
                )}
                <ChapterList chapters={CHAPTERS} progress={progress} onSelect={handleSelect} />
              </>
            )}
          </div>
        </div>
      </main>
    </NavigationWrapper>
  );
}
