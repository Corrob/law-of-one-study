/**
 * The archetypes available in the prototype: the Mind cycle cards used by the
 * Prologue and Chapter 1. The remaining seventeen are added as chapters are built.
 */

import { ArchetypeSchema, type Archetype, type Stage } from "@/lib/schemas/game";

/** Column order of the tableau. */
export const STAGES: readonly Stage[] = [
  "matrix",
  "potentiator",
  "catalyst",
  "experience",
  "significator",
  "transformation",
  "greatWay",
];

export const CYCLES = ["mind", "body", "spirit"] as const;

const RAW: Archetype[] = [
  {
    id: "matrix-mind",
    number: 1,
    name: "Matrix of Mind",
    stage: "matrix",
    cycle: "mind",
    verb: "reach",
    gloss: "The waking mind, turning toward something.",
  },
  {
    id: "potentiator-mind",
    number: 2,
    name: "Potentiator of Mind",
    stage: "potentiator",
    cycle: "mind",
    verb: "listen",
    gloss: "The deep mind, where everything is kept.",
  },
  {
    id: "catalyst-mind",
    number: 3,
    name: "Catalyst of Mind",
    stage: "catalyst",
    cycle: "mind",
    verb: "receive",
    gloss: "What arrives, before you have made anything of it.",
  },
  {
    id: "experience-mind",
    number: 4,
    name: "Experience of Mind",
    stage: "experience",
    cycle: "mind",
    verb: "digest",
    gloss: "What you make of what arrived, and keep.",
  },
  {
    id: "significator-mind",
    number: 5,
    name: "Significator of Mind",
    stage: "significator",
    cycle: "mind",
    verb: "be",
    gloss: "The self: the one who meets the moment.",
  },
];

export const ARCHETYPES: readonly Archetype[] = RAW.map((a) => ArchetypeSchema.parse(a));

const BY_ID = new Map(ARCHETYPES.map((a) => [a.id, a]));

export function getArchetype(id: string): Archetype {
  const found = BY_ID.get(id);
  if (!found) {
    throw new Error(`Unknown archetype: ${id}`);
  }
  return found;
}
