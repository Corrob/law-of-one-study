"use client";

import { useCallback, useMemo, useReducer } from "react";
import type { Chapter, Panel } from "@/lib/schemas/game";
import {
  answer,
  createGame,
  getMoment,
  hasPassed,
  isOver,
  spendProcess,
  type GameState,
} from "@/lib/game/engine";

export type Phase = "opening" | "moment" | "result" | "closing" | "done";

export interface PlayState {
  phase: Phase;
  /** Index into the opening or closing panels. */
  panel: number;
  game: GameState;
  /** Whether a Moment has already stayed this run (teaching shows once). */
  staySeen: boolean;
  /** True when the latest result is the first stay of the run. */
  firstStay: boolean;
}

export type PlayAction =
  | { type: "next" }
  | { type: "play"; answerId: string }
  | { type: "process"; momentId: string };

export function closingPanels(chapter: Chapter, game: GameState): Panel[] {
  const passed = hasPassed(game, chapter);
  return passed || chapter.closingFail.length === 0 ? chapter.closingPass : chapter.closingFail;
}

export function initPlay(chapter: Chapter): PlayState {
  return {
    phase: chapter.opening.length > 0 ? "opening" : "moment",
    panel: 0,
    game: createGame(chapter),
    staySeen: false,
    firstStay: false,
  };
}

export function playReducer(chapter: Chapter, state: PlayState, action: PlayAction): PlayState {
  switch (action.type) {
    case "play": {
      if (state.phase !== "moment") {
        return state;
      }
      const game = answer(state.game, chapter, action.answerId);
      const stayed = game.last?.outcome === "stays";
      return {
        ...state,
        phase: "result",
        game,
        firstStay: stayed && !state.staySeen,
        staySeen: state.staySeen || stayed,
      };
    }
    case "process": {
      if (state.phase !== "moment") {
        return state;
      }
      const game = spendProcess(state.game, action.momentId);
      return isOver(game)
        ? { ...state, game, phase: "closing", panel: 0 }
        : { ...state, game };
    }
    case "next": {
      if (state.phase === "opening") {
        return state.panel + 1 < chapter.opening.length
          ? { ...state, panel: state.panel + 1 }
          : { ...state, phase: "moment", panel: 0 };
      }
      if (state.phase === "result") {
        return isOver(state.game)
          ? { ...state, phase: "closing", panel: 0 }
          : { ...state, phase: "moment" };
      }
      if (state.phase === "closing") {
        return state.panel + 1 < closingPanels(chapter, state.game).length
          ? { ...state, panel: state.panel + 1 }
          : { ...state, phase: "done" };
      }
      return state;
    }
  }
}

/** Panels to show after an answer: Moment follow-ups, then any new teaching. */
export function resultPanels(chapter: Chapter, state: PlayState): Panel[] {
  const last = state.game.last;
  if (!last) {
    return [];
  }
  const panels: Panel[] = [...(getMoment(chapter, last.momentId).after ?? [])];
  const teach = (text: string | undefined) => {
    if (text) {
      panels.push({ kind: "teaching", text });
    }
  };
  if (state.firstStay) {
    teach(chapter.teaching.firstStay);
  }
  if (last.triggered.includes("unveil")) {
    teach(chapter.teaching.unveil);
  }
  if (last.triggered.includes("process")) {
    teach(chapter.teaching.process);
  }
  return panels;
}

export function useArchetypeGame(chapter: Chapter) {
  const [state, dispatch] = useReducer(
    (s: PlayState, a: PlayAction) => playReducer(chapter, s, a),
    chapter,
    initPlay
  );

  const next = useCallback(() => dispatch({ type: "next" }), []);
  const play = useCallback((answerId: string) => dispatch({ type: "play", answerId }), []);
  const process = useCallback((momentId: string) => dispatch({ type: "process", momentId }), []);
  const passed = useMemo(() => hasPassed(state.game, chapter), [state.game, chapter]);

  return { state, next, play, process, passed };
}
