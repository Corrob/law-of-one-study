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
    useWhen: "when your mind is too full, or stuck on one track",
    gloss: "Come back to a fresh, open mind and reach from there.",
  },
  {
    id: "potentiator-mind",
    number: 2,
    name: "Potentiator of Mind",
    stage: "potentiator",
    cycle: "mind",
    verb: "listen",
    useWhen: "when the answer is not in your thoughts",
    gloss: "Be still and let what is underneath come up.",
  },
  {
    id: "catalyst-mind",
    number: 3,
    name: "Catalyst of Mind",
    stage: "catalyst",
    cycle: "mind",
    verb: "receive",
    useWhen: "when something has just arrived",
    gloss: "Take it in as it is, before deciding what it means.",
  },
  {
    id: "experience-mind",
    number: 4,
    name: "Experience of Mind",
    stage: "experience",
    cycle: "mind",
    verb: "digest",
    useWhen: "when something has already happened",
    gloss: "Look at what you made of it, and what you will keep.",
  },
  {
    id: "significator-mind",
    number: 5,
    name: "Significator of Mind",
    stage: "significator",
    cycle: "mind",
    verb: "be",
    useWhen: "when no card fits",
    gloss: "Simply act as yourself. Once per chapter.",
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
