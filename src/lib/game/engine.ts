/**
 * Pure rules engine for the archetype game. No React, no storage, no randomness:
 * every function takes a state and returns a new one, so the rules can be unit
 * tested and later simulated for balance. Rules: docs/archetype-game-design.md §4.
 */

import type { Archetype, Chapter, Moment } from "@/lib/schemas/game";
import { getArchetype } from "./archetypes";

/** Answer id for "acting as yourself" (the Significator, no card). */
export const SELF = "self";

/** A returning Moment lets this many other Moments pass first. */
const RETURN_GAP = 2;

/** Resonance needed to process a Moment after the veil. */
const PROCESS_AT = 2;

export type Outcome = "resolved" | "deep" | "processed" | "stays";
export type Ability = "unveil" | "process";

export interface QueueEntry {
  momentId: string;
  faceDown: boolean;
  returning: boolean;
}

export interface TurnResult {
  momentId: string;
  answerId: string;
  resonance: number;
  outcome: Outcome;
  /** True when the Moment went back into the queue. */
  returns: boolean;
  /** Abilities unlocked by this play. */
  triggered: Ability[];
}

export interface GameState {
  /** queue[0] is the Moment in front of the player. */
  queue: QueueEntry[];
  /** Archetype ids embodied so far this run. */
  tableau: string[];
  selfUsed: number;
  processed: string[];
  /** Moments that stayed twice and are carried out of the run. */
  unprocessed: string[];
  /** Moments that have already come back once. */
  returned: string[];
  processCharge: "none" | "ready" | "spent";
  last: TurnResult | null;
}

export function createGame(chapter: Chapter): GameState {
  return {
    queue: chapter.moments.map((m) => ({
      momentId: m.id,
      faceDown: Boolean(m.faceDown),
      returning: false,
    })),
    tableau: [],
    selfUsed: 0,
    processed: [],
    unprocessed: [],
    returned: [],
    processCharge: "none",
    last: null,
  };
}

export function getMoment(chapter: Chapter, momentId: string): Moment {
  const found = chapter.moments.find((m) => m.id === momentId);
  if (!found) {
    throw new Error(`Unknown moment: ${momentId}`);
  }
  return found;
}

/** Design §4.3: +1 matching cycle, +2 primary stage, +1 secondary stage. */
export function resonance(card: Archetype, moment: Moment): number {
  let total = card.cycle === moment.complex ? 1 : 0;
  if (moment.primary === card.stage) {
    total += 2;
  } else if (moment.secondary?.includes(card.stage)) {
    total += 1;
  }
  return total;
}

export function canActAsSelf(state: GameState, chapter: Chapter): boolean {
  return state.selfUsed < chapter.significators.length;
}

function outcomeFor(chapter: Chapter, score: number): Outcome {
  if (chapter.preVeil) {
    return "resolved";
  }
  if (score >= PROCESS_AT + 1) {
    return "deep";
  }
  return score >= PROCESS_AT ? "processed" : "stays";
}

function hasPair(tableau: string[], a: string, b: string): boolean {
  const stages = tableau.map((id) => getArchetype(id));
  return stages.some(
    (x) => x.stage === a && stages.some((y) => y.stage === b && y.cycle === x.cycle)
  );
}

/** Answer the Moment at the head of the queue with a card id or SELF. */
export function answer(state: GameState, chapter: Chapter, answerId: string): GameState {
  const head = state.queue[0];
  if (!head) {
    throw new Error("No Moment to answer");
  }
  const moment = getMoment(chapter, head.momentId);
  const isSelf = answerId === SELF;

  if (isSelf && !canActAsSelf(state, chapter)) {
    throw new Error("Acting as yourself is not available");
  }
  if (!isSelf && !chapter.hand.includes(answerId)) {
    throw new Error(`Card not in hand: ${answerId}`);
  }

  const score = isSelf ? PROCESS_AT : resonance(getArchetype(answerId), moment);
  const outcome = outcomeFor(chapter, score);
  const stays = outcome === "stays";
  const returns = stays && !state.returned.includes(moment.id);

  const hadUnveil = hasPair(state.tableau, "matrix", "potentiator");
  const hadProcess = hasPair(state.tableau, "catalyst", "experience");
  const tableau =
    isSelf || state.tableau.includes(answerId) ? state.tableau : [...state.tableau, answerId];

  const triggered: Ability[] = [];
  if (!chapter.preVeil) {
    if (!hadUnveil && hasPair(tableau, "matrix", "potentiator")) {
      triggered.push("unveil");
    }
    if (!hadProcess && hasPair(tableau, "catalyst", "experience")) {
      triggered.push("process");
    }
  }

  let queue = state.queue.slice(1);
  if (returns) {
    const at = Math.min(RETURN_GAP, queue.length);
    const entry: QueueEntry = { momentId: moment.id, faceDown: false, returning: true };
    queue = [...queue.slice(0, at), entry, ...queue.slice(at)];
  }
  if (triggered.includes("unveil")) {
    queue = queue.map((q) => ({ ...q, faceDown: false }));
  }

  return {
    queue,
    tableau,
    selfUsed: state.selfUsed + (isSelf ? 1 : 0),
    processed: stays ? state.processed : [...state.processed, moment.id],
    unprocessed: stays && !returns ? [...state.unprocessed, moment.id] : state.unprocessed,
    returned: returns ? [...state.returned, moment.id] : state.returned,
    processCharge: triggered.includes("process") ? "ready" : state.processCharge,
    last: { momentId: moment.id, answerId, resonance: score, outcome, returns, triggered },
  };
}

/** Returning Moments the Process ability could resolve right now. */
export function processTargets(state: GameState): string[] {
  if (state.processCharge !== "ready") {
    return [];
  }
  return state.queue.filter((q) => q.returning).map((q) => q.momentId);
}

/** Spend the Process ability on a returning Moment still in the queue. */
export function spendProcess(state: GameState, momentId: string): GameState {
  if (!processTargets(state).includes(momentId)) {
    throw new Error(`Process cannot resolve: ${momentId}`);
  }
  return {
    ...state,
    queue: state.queue.filter((q) => q.momentId !== momentId),
    processed: [...state.processed, momentId],
    processCharge: "spent",
  };
}

export function isOver(state: GameState): boolean {
  return state.queue.length === 0;
}

export function hasPassed(state: GameState, chapter: Chapter): boolean {
  return isOver(state) && state.processed.length >= chapter.passAt;
}
