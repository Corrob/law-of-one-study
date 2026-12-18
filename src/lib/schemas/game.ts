/**
 * Zod schemas for the archetype game prototype ("Catalyst").
 *
 * Chapter content is authored as typed literals in src/lib/game/content and
 * validated through these schemas at load time, so a malformed Moment fails
 * fast in tests rather than at play time. Design: docs/archetype-game-design.md.
 */

import { z } from "zod";

export const StageSchema = z.enum([
  "matrix",
  "potentiator",
  "catalyst",
  "experience",
  "significator",
  "transformation",
  "greatWay",
]);
export type Stage = z.infer<typeof StageSchema>;

export const CycleSchema = z.enum(["mind", "body", "spirit"]);
export type Cycle = z.infer<typeof CycleSchema>;

export const ArchetypeSchema = z.object({
  id: z.string().min(1),
  /** Ra's numbering, 1–22. */
  number: z.number().int().min(1).max(22),
  name: z.string().min(1),
  stage: StageSchema,
  cycle: CycleSchema,
  /** Plain one-word verb shown on the card. */
  verb: z.string().min(1),
  /** One-line gloss of the function. */
  gloss: z.string().min(1),
});
export type Archetype = z.infer<typeof ArchetypeSchema>;

/** A block of text shown between Moments. */
export const PanelSchema = z.object({
  kind: z.enum(["story", "teaching"]),
  text: z.string().min(1),
});
export type Panel = z.infer<typeof PanelSchema>;

/** Text shown for one possible answer to a Moment. */
export const AnswerTextSchema = z.object({
  text: z.string().min(1),
  /** Ra session references, "93.11" or session-only "92". */
  refs: z.array(z.string().regex(/^\d+(\.\d+)?$/)).optional(),
});
export type AnswerText = z.infer<typeof AnswerTextSchema>;

export const MomentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  text: z.string().min(1),
  complex: CycleSchema,
  /** The stage this Moment asks for. Absent before the veil. */
  primary: StageSchema.optional(),
  secondary: z.array(StageSchema).optional(),
  faceDown: z.boolean().optional(),
  /** Keyed by archetype id, plus "self". */
  answers: z.record(z.string(), AnswerTextSchema),
  /** Shown when the Moment comes back unprocessed. */
  hint: z.string().optional(),
  /** Teaching shown above the Moment the first time it appears. */
  teachingBefore: z.string().optional(),
  /** Story and teaching shown after the Moment is answered. */
  after: z.array(PanelSchema).optional(),
});
export type Moment = z.infer<typeof MomentSchema>;

export const ChapterSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  title: z.string().min(1),
  voice: z.string().min(1),
  /** Before the veil every answer resolves and nothing is at stake. */
  preVeil: z.boolean(),
  /** Archetype ids in hand. Cards return to hand in these early chapters. */
  hand: z.array(z.string()).min(1),
  /** Significators on the board; each allows one "as yourself" answer. */
  significators: z.array(z.string()),
  /** Moments that must be processed to pass. */
  passAt: z.number().int().min(0),
  opening: z.array(PanelSchema),
  moments: z.array(MomentSchema).min(1),
  closingPass: z.array(PanelSchema),
  closingFail: z.array(PanelSchema),
  teaching: z.object({
    firstStay: z.string().optional(),
    unveil: z.string().optional(),
    process: z.string().optional(),
  }),
});
export type Chapter = z.infer<typeof ChapterSchema>;

/** Saved progress: ids of chapters the player has passed. */
export const GameProgressSchema = z.object({
  completed: z.array(z.string()),
});
export type GameProgress = z.infer<typeof GameProgressSchema>;
