/**
 * Plain-language reason shown after an answer, built from the rules rather
 * than authored per answer, so the player learns why a card did or did not
 * meet a Moment.
 */

import type { Chapter } from "@/lib/schemas/game";
import { getArchetype } from "./archetypes";
import { SELF, getMoment, type TurnResult } from "./engine";

export function explainResult(chapter: Chapter, result: TurnResult): string | undefined {
  if (chapter.preVeil) {
    return undefined;
  }
  if (result.answerId === SELF) {
    return "Acting as yourself always meets a Moment, once per chapter.";
  }
  const card = getArchetype(result.answerId);
  const moment = getMoment(chapter, result.momentId);

  if (result.outcome === "deep") {
    return `This is what the Moment asked for: ${card.name} is for ${card.useWhen}.`;
  }
  if (result.outcome === "processed") {
    const deeper = chapter.hand
      .map(getArchetype)
      .find((a) => a.stage === moment.primary && a.cycle === moment.complex);
    return deeper
      ? `This met the Moment. ${deeper.name} would have gone deeper.`
      : "This met the Moment.";
  }
  return `${card.name} is for ${card.useWhen}. This Moment needs something else.`;
}
