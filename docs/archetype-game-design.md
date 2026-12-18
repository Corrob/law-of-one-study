# Archetype Game: Design Document

**Status:** Draft v0.1, for iteration. Nothing here is built.
**Working title:** *Catalyst* (alternatives: *The Great Way*, *Tableau*)

A short solo card game for learning the 22 archetypes of the Ra Material by using them. Fully algorithmic: no LLM at play time, no accounts, original artwork.

---

## 1. What the game is for

Ra describes three stages of archetype study (88.24–88.26, summarised in [`archetypes/README.md`](./archetypes/README.md)):

1. **Triads**: the same function seen in mind, body and spirit.
2. **Pairs**: Matrix with Potentiator, Catalyst with Experience, Transformation with Great Way.
3. **Embodiment**: calling on a single archetype at will. Ra's example is the adept whose mind is overfull choosing to dwell in the Matrix of Mind (91.35).

The game's job is to make all three happen through play:

| After playing, the player can... | Stage |
|---|---|
| Name each archetype, its cycle and its function, and place it in the 7×3 grid | 1 |
| Say how the paired archetypes relate, because they have used the pairs | 2 |
| Look at a moment in their own day and ask "which archetype does this call for?" | 3 |

The third row is the real goal. The first two are what make it possible.

### Constraints from the material

- **Not divination.** Ra is explicit that the Major Arcana are not for divination (88.23). The game never draws a card "for you" or tells your day. The player always chooses.
- **Personal interpretation is expected** (91.34). The game cannot mark a reading of a situation as wrong. See §4.4 for how the rules handle this.
- **Paraphrase and link.** Like Ask, in-game text paraphrases Ra and links the session on llresearch.org. No long verbatim quotes on cards.
- **Tone.** No combat, no opponents, no health bars. The only "opposition" is unused catalyst.

---

## 2. Research summary

Notes on confidence: most of this comes from interviews, reviews and review-article abstracts, not from full primary texts. Where evidence is thin it is said so.

| Finding | Source | What it means for this game |
|---|---|---|
| Learning content works best when it lives in the core mechanic, not in the theme around it ("intrinsic integration"). Recent reviews call this better supported in theory than by experiment. | [Habgood et al. 2005](https://ideas.repec.org/a/sae/simgam/v36y2005i4p483-498.html), [Habgood thesis 2007](https://eprints.nottingham.ac.uk/10385) | The 7×3 grid, the pairs and the triads must *be* the rules. A trivia quiz with tarot art would fail this test. |
| Retrieval practice and spacing are among the most robust learning effects (roughly g ≈ 0.5 and g ≈ 0.74 in meta-analyses). Retrieval without feedback can backfire. Interleaving helps only under some conditions. | [Rohrer & Pashler 2010](https://home.cs.colorado.edu/~mozer/Teaching/syllabi/TopicsInCognitiveScienceFall2011/RohrerPashler2010ER.pdf), [Carpenter et al. 2022](https://www.nature.com/articles/s44159-022-00089-1) | Every play shows a reflection. Unprocessed moments come back later (spacing). Teach one cycle at a time before mixing them. |
| In scenario-based learning, show a believable consequence, not a verdict. If one option is obviously best, the learner is spotting answers, not judging. Early choices should affect what follows. Practitioner guidance, little controlled research. | [Training Industry](https://trainingindustry.com/articles/content-development/show-dont-tell-a-better-approach-to-feedback/), [ATD](https://www.td.org/content/atd-blog/branching-scenarios-5-principles-for-building-decision-making-skills) | No red crosses. A weak response leaves the moment "still with you" and it returns. Each moment has more than one resonant archetype. |
| *Signs of the Sojourner* models conversation with cards instead of battles. The deck is about ten cards, each gain costs a card, and the deck stands for who the character is. | [Game Developer interview](https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-), [Vice](https://www.vice.com/en/article/how-signs-of-the-sojourner-tries-to-rethink-the-video-game-dialogue-tree) | Non-combat card play is proven. Keep the deck tiny: one copy of each archetype, nothing else. |
| *Reigns* reduces a management sim to one swipe and four meters. A minority of cards that remember earlier choices make a random pool feel authored. Critics found pure randomness hard to balance. | [Game Developer deep dive](https://gamedeveloper.com/design/game-design-deep-dive-creating-an-adaptive-narrative-in-i-reigns-i-), [Emily Short](https://emshort.blog/2016/08/20/reigns/) | One decision per turn, playable one-handed on a phone. Add a few follow-up moments that depend on earlier plays. |
| *Slay the Spire* gave every card a distinct purpose and balanced with run telemetry plus playtester feedback. The designer warns metrics alone mislead. | [GDC 2019 talk](https://gdcvault.com/play/1025731/), [Game Developer](https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder) | Seven functions, seven distinct effects. PostHog is already in the stack: log which archetypes get played and which moments never resolve. |
| *Balatro* uses few systems explored deeply, in runs short enough for one sitting. Its main frustration is a random boss cancelling a build. | [Game Wisdom](https://game-wisdom.com/analysis/balatro), [GMTK](https://gmtk.substack.com/p/balatros-cursed-design-problem) | Runs of 5–8 minutes. No moment may make a hand useless. |
| The Transformational Framework asks designers to state the player change, the barriers to it and how it will be assessed before building. | [Culyba 2018, ETC Press](https://press.etc.cmu.edu/books/transformational-framework) | §1 states the change, §7 the barriers, §8 the assessment. |
| Existing tarot games (*Cartomantic*, *Taromancy*, *Tarot*) mostly use the Major Arcana as theme for combat deckbuilders. | [Pocket Tactics](https://www.pockettactics.com/cosmic-wheel-sisterhood/tarot-in-games), [PC Gamer](https://www.pcgamer.com/au/read-your-future-with-22-videogame-interpretations-of-the-tarot/) | Nothing found that teaches the archetypes as functions. The gap is real. |

**From the two games named in the original idea.** Magic's colours and Pokémon's types give every card an identity visible in its frame before you read it. Here the frame shows cycle (colour) and stage (glyph), so a card's place in the grid is readable at a glance. Pokémon's evolution has a direct counterpart in the material: Catalyst becomes Experience when processed (93.12).

---

## 3. The game in one paragraph

A run is one small "incarnation" of about ten **Moments**: short, ordinary situations that arrive as catalyst. You hold a hand of archetype cards and answer each Moment by choosing one archetype to embody. A resonant choice turns the Moment into **Experience**; a choice that does not meet it leaves it unprocessed, and it comes back later in the run. Each archetype you play takes its place in the 7×3 **tableau**, where completing pairs and triads earns further Experience. The run ends with **The Choice**: enough Experience and the choice is made; too little and the lessons return next time.

---

## 4. Rules (v0.1)

### 4.1 Components

- **Archetype deck:** 21 cards, one per archetype, plus The Choice (22) held apart.
- **Moment deck:** authored situations. Each has a *complex* (mind, body or spirit), one *primary* stage it asks for, and one or two *secondary* stages.
- **Tableau:** an empty 3×7 grid. Rows are Mind, Body, Spirit. Columns are Matrix to Great Way.

### 4.2 Turn

1. The current Moment is shown. The next two are visible in a queue; some are face down (the veil).
2. Choose one of the 4 cards in hand to embody.
3. Resolve resonance (§4.3). Show the reflection text.
4. Place the card in its tableau cell. Check for pairs and triads (§4.5).
5. Draw one card.

A played archetype stays in the tableau for the rest of the run, so each can be embodied once per run. Spending the Matrix of Mind now means not having it later.

### 4.3 Resonance

| Condition | Resonance |
|---|---|
| Card's cycle matches the Moment's complex | +1 |
| Card's stage is the Moment's primary stage | +2 |
| Card's stage is a secondary stage | +1 |

- **3:** deeply processed. Gain 2 Experience.
- **2:** processed. Gain 1 Experience.
- **0–1:** the Moment stays with you. It rejoins the queue three places later, now showing a hint about what it asks for.

The right function in a different complex (Potentiator of Body for a mind Moment) scores 2 and still processes. The right complex with an unrelated function scores 1 and does not. Function matters more than cycle.

### 4.4 Why this is not a quiz

- Every Moment has two or three archetypes that process it, each with its own reflection text.
- A weak response gets a consequence ("this is still with you"), never a "wrong".
- A returning Moment is how the game does spaced repetition. It is also true to the material's picture of catalyst that goes partly used (92.14).
- Moments still unprocessed at the end of a run are saved and open the next one.

### 4.5 Tableau bonuses

| Completed | Experience | Effect |
|---|---|---|
| Matrix + Potentiator, same row | +1 | Unveil: turn all face-down Moments in the queue face up |
| Catalyst + Experience, same row | +1 | Process: resolve one returning Moment immediately |
| Transformation + Great Way, same row | +1 | Hand size +1 for the rest of the run |
| Triad (one stage in all three rows) | +2 | none |
| Each Significator in the tableau | counted at The Choice | see §4.6 |

The pair effects are chosen to act out the relationship: the conscious reaching into the unconscious reveals what was hidden; catalyst met with experience gets processed.

### 4.6 Ending: The Choice

After the last Moment, The Choice is played automatically. Total Experience, plus 1 per Significator in the tableau (5 and 22 are the pair Ra points to), is compared with a threshold.

- **At or above:** the choice is made. The run is complete and newly embodied archetypes are added to the journal.
- **Below:** no failure screen. The unprocessed Moments carry forward.

The threshold will be set by simulation (§8), not by guess.

### 4.7 Example turn

> **Moment (mind):** You have been turning the same decision over for three days. Every list of pros and cons comes out even.
> *Primary:* Potentiator. *Secondary:* Matrix.

- Play **Potentiator of Mind** → resonance 3. Reflection: the conscious mind has done what it can; the answer may be waiting in what you have not yet consulted. Link: 92.
- Play **Matrix of Mind** → resonance 2. Reflection: set the lists down and return to the mind before it filled up. Link: 91.35.
- Play **Great Way of Mind** → resonance 1. The Moment returns in three turns with the hint "something below the surface has not been heard."

---

## 5. Progression

| Unlock | Deck | Hand | Moments per run | Teaches |
|---|---|---|---|---|
| First runs | Mind cycle (7) | 3 | 5 | The seven functions, the three pairs |
| After 3 completed runs | + Body (14) | 4 | 8 | Function across two complexes |
| After 3 more | + Spirit (21) | 4 | 10 | Triads, the full grid |
| Always | Daily run | — | — | One seeded run per day, the same for everyone |

Starting with seven cards keeps the first session learnable and follows the order Ra gives for the foundation: mind, then body, then spirit (77.12).

**Journal.** Each archetype embodied for the first time unlocks its page: the card art, a short paraphrase of its function, its pair and triad, and a link into the existing study content. This is the collection element, and it doubles as a reference.

---

## 6. Artwork direction

Original art for all 22 cards, replacing the linked third-party images.

- **Keep what Ra attests.** Each file in `docs/archetypes/` already has a visual symbolism table drawn from the sessions (for card 3: the seated figure, the leftward gaze, the bird). Those symbols are the brief for each card.
- **Drop what Ra asked removed.** The astrological additions (96.20 and similar).
- **A frame that teaches.** One colour per cycle, one glyph per stage, the card's number and its tableau position shown as a small 3×7 dot grid with one dot lit.
- **Style.** Flat, geometric and readable at phone size on the dark theme, with a light-theme variant. SVG would keep the bundle small and let the theme recolour the cards.
- **To decide:** how the male and female figures Ra treats as symbols are drawn in a modern style without losing the meaning Ra gives them; and who makes the art (see §9).

---

## 7. Barriers

| Barrier | Response |
|---|---|
| The vocabulary is dense (Potentiator, Significator) | Mind cycle first. Each card carries a plain one-line verb: *reach*, *listen*, *receive*, *digest*, *be*, *release*, *rest in the whole*. |
| A game may seem to trivialise sacred material | Quiet tone, no scores to brag about, Ra's cautions shown in the introduction. |
| Tarot suggests fortune-telling | The player always chooses. Nothing is ever dealt as a "reading". |
| Authored situations encode one person's interpretation | Several resonant archetypes per Moment; community review of the Moment set; the content lives in open JSON anyone can propose changes to. |
| Four locales multiply the writing | English first. Estimate for the mind-cycle release: 20 Moments × about 3 reflections = about 60 short texts per language. |

---

## 8. Building and testing it

- **Paper first.** The rules above can be played with index cards. Do that before writing code.
- **Pure engine.** A deterministic, seeded reducer in `src/lib/game/` with no UI dependencies, validated content schemas (Zod), unit tests on every rule.
- **Simulated balance.** Because the game is algorithmic, bots can play thousands of runs. Target to tune towards: random play rarely reaches the threshold, a player who reads the Moments usually does.
- **Storage.** `localStorage` only: unlocked cycles, journal, carried-over Moments.
- **Assessment.** Anonymous PostHog events: archetype pick rates, Moments that never resolve (probably badly written), run completion, return visits. Signs the game teaches: fewer returning Moments per run over a player's first ten runs.

---

## 9. Open questions

1. **Polarity.** The archetypes describe both paths, and Experience is stored with a bias (94.12). Should a response also carry a service-to-others or service-to-self reading, with The Choice depending on how polarised the run was? Recommendation: not in the first version. It doubles the writing and changes the tone.
2. **Unlock order.** By cycle (proposed) is more playable. By triad is closer to Ra's stage-one order (1, 8, 15; 2, 9, 16...). Could the journal present triads while play unlocks by cycle?
3. **The Choice as a playable card.** Should 22 be usable once mid-run, for instance to answer a face-down Moment without seeing it?
4. **The player's own reading.** Is there a place for "I see this differently" that does not need an LLM, such as letting a player tag a Moment with their own archetype?
5. **Art production.** Commissioned illustrator, generated then redrawn, or code-drawn SVG?
6. **Moment sources.** Everyday situations only, or also situations paraphrased from the sessions themselves?
7. **Citations to confirm before any text ships:** the recurrence of unused catalyst, and the harvest thresholds if polarity is added.

---

## Changelog

- **v0.1** Initial draft: research summary, core loop, rules, progression, art direction.
