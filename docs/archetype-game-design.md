# Archetype Game: Design Document

**Status:** Draft v0.3, for iteration. Nothing here is built.
**Working title:** *Catalyst* (alternatives: *The Great Way*, *Tableau*)

A solo card game with a journey that begins before the veil, for learning the 22 archetypes of the Ra Material by using them. Fully algorithmic: no LLM at play time, no accounts, original code-drawn artwork.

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
- **Personal interpretation is expected** (91.34). The game cannot mark a reading of a situation as wrong. See §4.5 for how the rules handle this.
- **Paraphrase and link.** Like Ask, in-game text paraphrases Ra and links the session on llresearch.org. No long verbatim quotes on cards.
- **Tone.** No combat, no opponents, no health bars. The only "opposition" is unused catalyst.
- **Both paths, without caricature.** Polarity is central to The Choice, so the game offers both. The service-to-self reading of a Moment is written as control and self-protection, not villainy, and the game shows consequences without preaching.

---

## 2. Research summary

Notes on confidence: most of this comes from interviews, reviews and review-article abstracts, not from full primary texts. Where evidence is thin it is said so.

| Finding | Source | What it means for this game |
|---|---|---|
| Learning content works best when it lives in the core mechanic, not in the theme around it ("intrinsic integration"). Recent reviews call this better supported in theory than by experiment. | [Habgood et al. 2005](https://ideas.repec.org/a/sae/simgam/v36y2005i4p483-498.html), [Habgood thesis 2007](https://eprints.nottingham.ac.uk/10385) | The 7×3 grid, the pairs and the triads must *be* the rules. A trivia quiz with tarot art would fail this test. |
| Retrieval practice and spacing are among the most robust learning effects (roughly g ≈ 0.5 and g ≈ 0.74 in meta-analyses). Retrieval without feedback can backfire. Interleaving helps only under some conditions. | [Rohrer & Pashler 2010](https://home.cs.colorado.edu/~mozer/Teaching/syllabi/TopicsInCognitiveScienceFall2011/RohrerPashler2010ER.pdf), [Carpenter et al. 2022](https://www.nature.com/articles/s44159-022-00089-1) | Every play shows a reflection. Unprocessed moments come back later (spacing). Introduce a few archetypes at a time before mixing cycles. |
| In scenario-based learning, show a believable consequence, not a verdict. If one option is obviously best, the learner is spotting answers, not judging. Early choices should affect what follows. Practitioner guidance, little controlled research. | [Training Industry](https://trainingindustry.com/articles/content-development/show-dont-tell-a-better-approach-to-feedback/), [ATD](https://www.td.org/content/atd-blog/branching-scenarios-5-principles-for-building-decision-making-skills) | No red crosses. A weak response leaves the moment "still with you" and it returns. Each moment has more than one resonant archetype. |
| *Signs of the Sojourner* models conversation with cards instead of battles. The deck is about ten cards, each gain costs a card, and the deck stands for who the character is. | [Game Developer interview](https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-), [Vice](https://www.vice.com/en/article/how-signs-of-the-sojourner-tries-to-rethink-the-video-game-dialogue-tree) | Non-combat card play is proven. Keep the deck tiny: one copy of each archetype, nothing else. |
| *Reigns* reduces a management sim to one swipe and four meters. A minority of cards that remember earlier choices make a random pool feel authored. Critics found pure randomness hard to balance. | [Game Developer deep dive](https://gamedeveloper.com/design/game-design-deep-dive-creating-an-adaptive-narrative-in-i-reigns-i-), [Emily Short](https://emshort.blog/2016/08/20/reigns/) | One decision per turn, playable one-handed on a phone. Add a few follow-up moments that depend on earlier plays. |
| *Slay the Spire* gave every card a distinct purpose and balanced with run telemetry plus playtester feedback. The designer warns metrics alone mislead. | [GDC 2019 talk](https://gdcvault.com/play/1025731/), [Game Developer](https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder) | Each pair and each Significator does something distinct. PostHog is already in the stack: log which archetypes get played and which moments never resolve. |
| *Balatro* uses few systems explored deeply, in runs short enough for one sitting. Its main frustration is a random boss cancelling a build. | [Game Wisdom](https://game-wisdom.com/analysis/balatro), [GMTK](https://gmtk.substack.com/p/balatros-cursed-design-problem) | Chapters of 5–8 minutes. Acting as yourself (§4.2) means no hand is ever useless. |
| The Transformational Framework asks designers to state the player change, the barriers to it and how it will be assessed before building. | [Culyba 2018, ETC Press](https://press.etc.cmu.edu/books/transformational-framework) | §1 states the change, §7 the barriers, §8 the assessment. |
| Existing tarot games (*Cartomantic*, *Taromancy*, *Tarot*) mostly use the Major Arcana as theme for combat deckbuilders. | [Pocket Tactics](https://www.pockettactics.com/cosmic-wheel-sisterhood/tarot-in-games), [PC Gamer](https://www.pcgamer.com/au/read-your-future-with-22-videogame-interpretations-of-the-tarot/) | Nothing found that teaches the archetypes as functions. The gap is real. |

**From the two games named in the original idea.** Magic's colours and Pokémon's types give every card an identity visible in its frame before you read it. Here the frame shows cycle (colour) and stage (glyph), so a card's place in the grid is readable at a glance. Pokémon's evolution has a direct counterpart in the material: Catalyst becomes Experience when processed (93.12).

---

## 3. The game in one paragraph

The journey opens from the Creator's side, before the veil, with only Matrix, Potentiator and Significator and nothing hidden. Then the veil falls and you play one year of an ordinary life. Each chapter is a short run of **Moments**: everyday situations that arrive as catalyst. You answer each Moment twice over: first by choosing an archetype to embody (*which function does this call for?*), then by choosing a **reading** (*toward others, or toward self?*). A resonant archetype processes the Moment and your reading polarises it; a choice that does not meet the Moment leaves it unprocessed, and it comes back. Played archetypes fill the 7×3 **tableau**, where pairs and triads unlock abilities. New archetypes arrive a few at a time as the story moves from mind to body to spirit. The year ends with **The Choice**, which looks at how the Significator has been polarised.

---

## 4. Rules (v0.2)

### 4.1 Components

- **Archetype deck:** the Matrix, Potentiator, Catalyst, Experience, Transformation and Great Way of each cycle: 18 cards at full size, one copy each.
- **Significators:** not in the deck. The three Significators (5, 12, 19) sit in their tableau cells from the start. They are you: the one who acts and is acted upon.
- **The Choice (22):** held apart until the end of the run.
- **Moment deck:** authored situations. Each has a *complex* (mind, body or spirit), one *primary* stage it asks for, one or two *secondary* stages, and two readings.
- **Tableau:** a 3×7 grid. Rows are Mind, Body, Spirit. Columns are Matrix to Great Way.
- **Polarity bar:** one bar with a segment per Moment in the run. Segments fill from the right for *toward others*, from the left for *toward self*, and stay empty for unprocessed Moments.

### 4.2 Turn

1. The current Moment is shown. The next two are visible in a queue; some are face down (the veil).
2. **Embody:** choose one of the cards in hand (4 at full size).
3. Resolve resonance (§4.3) and show the archetype's reflection.
4. **Read:** if the Moment was processed, choose its reading (§4.4). The polarity bar fills one segment.
5. Place the card in its tableau cell. Check for pairs and triads (§4.6).
6. Draw one card.

A played archetype stays in the tableau, so each can be embodied once per run. In early chapters with fewer than seven cards, cards return to hand instead.

**Acting as yourself.** Once per run for each Significator on the board, you may answer a Moment with no card at all. It processes at resonance 2. This is the answer to a hand that does not fit, and it teaches what the Significator is: the self that can simply own the moment.

### 4.3 Resonance

| Condition | Resonance |
|---|---|
| Card's cycle matches the Moment's complex | +1 |
| Card's stage is the Moment's primary stage | +2 |
| Card's stage is a secondary stage | +1 |

- **3:** deeply processed. Draw an extra card.
- **2:** processed.
- **0–1:** the Moment stays with you. It rejoins the queue three places later, now showing a hint about what it asks for.

The right function in a different complex scores 2 and still processes. The right complex with an unrelated function scores 1 and does not. Function matters more than cycle.

### 4.4 Readings and polarity

A processed Moment becomes Experience, and Experience is always stored with a lean (94.12). So each Moment offers two readings:

- **Toward self:** what the moment can do for me; control, protection, advantage.
- **Toward others:** what the moment asks me to give, accept or understand.

The toward-self reading is listed first. Ra describes catalyst as tending to suggest the left-hand path (93.13–93.14), so the reactive reading is the one nearest to hand.

Writing cost is kept down by attaching readings to the Moment, not to each archetype: a Moment needs two or three archetype reflections plus two readings.

### 4.5 Why this is not a quiz

- Every Moment has two or three archetypes that process it, each with its own reflection.
- Neither reading is marked right. Each shows a short, believable consequence.
- A weak response gets "this is still with you", never "wrong", and the Moment returns. That return is the game's spaced repetition, and it matches the material's picture of catalyst only partly used (92.14).
- Moments unprocessed at the end of a run are saved and open the next one.

### 4.6 Tableau abilities

| Completed | Ability |
|---|---|
| Matrix + Potentiator, same row | **Unveil:** turn all face-down Moments in the queue face up |
| Catalyst + Experience, same row | **Process:** resolve one returning Moment now, with a reading of your choice |
| Transformation + Great Way, same row | **Turn:** change the reading of one Moment already processed |
| Triad (one stage in all three rows) | Hand size +1 for the rest of the run |

Each ability acts out its relationship: the conscious reaching into the unconscious reveals what was hidden; catalyst met with experience is processed; transformation is the changing of a path already taken.

### 4.7 Ending: The Choice

After the last Moment, The Choice is played. It reads the polarity bar using the thresholds Ra gives for harvest (session 17; exact citation to confirm):

| Share of the run's Moments | Outcome |
|---|---|
| 51% or more read toward others | The Choice is made: service to others |
| 95% or more read toward self | The Choice is made: service to self |
| Anything else | Not yet chosen. Unprocessed Moments carry into the next run. |

In a ten-Moment run that is six Moments toward others, or all ten toward self. The asymmetry is the lesson: the negative path demands that every Moment be processed and every reading be consistent, and mixing readings leads nowhere. No rule punishes indecision. It is simply what an unfilled or divided bar adds up to.

### 4.8 Example turn

> **Moment (mind):** You have been turning the same decision over for three days. Every list of pros and cons comes out even.
> *Primary:* Potentiator. *Secondary:* Matrix.

Embody:

- **Potentiator of Mind** → resonance 3. The conscious mind has done what it can; the answer may be waiting in what you have not yet consulted. Link: 92.
- **Matrix of Mind** → resonance 2. Set the lists down and return to the mind before it filled up. Link: 91.35.
- **Great Way of Mind** → resonance 1. The Moment returns in three turns with the hint "something below the surface has not been heard."

Then read:

- **Toward self:** you choose the option that leaves you owing nobody anything.
- **Toward others:** you choose the option you would be glad to explain to the people it touches.

---

## 5. The journey

### 5.1 Shape

The story has two voices.

- **Before the veil (the Creator's view).** Short, mythic scenes in which a Logos watches its creation. Only the three archetypes that existed before the veil are in play: Matrix, Potentiator and Significator (79.20). Every Moment is face up, every Moment resolves, and nothing changes. There are no readings, no polarity bar and no Choice to reach. The player should feel in two or three minutes what the material says about that condition: it is harmonious and almost nothing is learned.
- **After the veil (one life).** The Logos tries the experiment of forgetting. The view drops into one year of an ordinary life, told in the second person with a small recurring cast. Moments now arrive face down, some are not met and come back, and for the first time a Moment can be read toward others or toward self. Catalyst, Experience, Transformation and the Great Way arrive here because this is where the material says they arose.

The same before-and-after opens each act: a brief pre-veil scene introduces the Matrix, Potentiator and Significator of the new complex, then the veil falls on it. The journey closes by returning to the Creator's view to see what the year's Choice added.

This puts the lesson in the rules. The veil is not explained: the cards turn face down, the bar appears, and the game becomes worth playing.

### 5.2 Chapters

The Prologue and Chapter 1 are drafted in full in [`archetype-game-chapters.md`](./archetype-game-chapters.md).

| Ch. | Voice | New archetypes | New rule | Moments |
|---|---|---|---|---|
| Prologue | Before the veil | Matrix, Potentiator, Significator of Mind | Embodying; acting as yourself. Everything face up, nothing at stake. | 3 |
| 1 | The veil falls | Catalyst, Experience of Mind | Face-down Moments; returning Moments; Unveil and Process | 5 |
| 2 | One life | none | Readings and the polarity bar: the Significator can now choose | 5 |
| 3 | | Transformation, Great Way of Mind | Turn; cards now played once per run | 6 |
| 4 | | The Choice (first meeting) | A small Choice closes Act I | 6 |
| 5 | Before the veil, then life | Matrix, Potentiator, Significator of Body | Complex matching: the same functions in a second row | 6 |
| 6 | | Catalyst, Experience of Body | none | 7 |
| 7 | | Transformation, Great Way of Body | none | 7 |
| 8 | Before the veil, then life | Matrix, Potentiator, Significator of Spirit | Triads | 8 |
| 9 | | Catalyst, Experience of Spirit | none | 8 |
| 10 | | Transformation, Great Way of Spirit | none | 9 |
| 11 | The Choice, then the Creator's view | none | Full deck, full thresholds | 10 |

- **Passing a chapter.** The prologue cannot be failed. Chapter 1: process more than half the Moments. From chapter 2: the chapter's Choice must be made, in either direction. A chapter not passed replays with its unprocessed Moments first.
- **Endings.** Act endings and the final chapter have two written variants, one for each polarity. The journey can be replayed along the other path.
- **After the journey.** Free play with the full deck, and a daily run seeded the same for everyone.
- **Journal.** Each archetype embodied for the first time unlocks its page: the card art, a paraphrase of its function, its pair and triad, and a link into the existing study content.

**Writing load.** About 80 Moments for the full journey, each with roughly three reflections and two readings: around 400 short texts per language, plus chapter prose. Act I alone is about 26 Moments, around 130 texts, and is a complete first release.

---

## 6. Artwork direction

All 22 cards will be drawn in code by Claude as SVG, replacing the linked third-party images.

- **Keep what Ra attests.** Each file in `docs/archetypes/` has a visual symbolism table drawn from the sessions (for card 3: the seated figure, the leftward gaze, the bird). Those tables are the brief for each card.
- **Drop what Ra asked removed.** The astrological additions (96.20 and similar).
- **A shared symbol library.** Recurring elements (figure, sun, bird, veil, pillars, chequered ground) are drawn once as reusable SVG parts and composed per card, so the set stays consistent and a correction to one symbol updates every card that uses it.
- **A frame that teaches.** One colour per cycle, one glyph per stage, the card's number, and its tableau position shown as a small 3×7 dot grid with one dot lit.
- **Style.** Flat, geometric, readable at phone size. Colours come from the theme tokens so cards follow dark and light mode.
- **Process.** A per-card brief (symbols, composition, facing) is written into this document before drawing; cards are reviewed from rendered screenshots, the Mind cycle first.
- **To decide:** how the male and female figures Ra treats as symbols are drawn in a modern style without losing the meaning Ra gives them.

---

## 7. Barriers

| Barrier | Response |
|---|---|
| The vocabulary is dense (Potentiator, Significator) | Two cards at a time. Each card carries a plain one-line verb: *reach*, *listen*, *receive*, *digest*, *be*, *release*, *rest in the whole*. |
| A game may seem to trivialise sacred material | Quiet tone, no scores to brag about, Ra's cautions shown in the introduction. |
| Tarot suggests fortune-telling | The player always chooses. Nothing is ever dealt as a "reading" of the player. |
| Offering the service-to-self path may trouble some players | Both readings are plain and unglamorous, consequences are shown, and the thresholds are Ra's own. |
| Authored situations encode one person's interpretation | Several resonant archetypes per Moment; community review of the Moment set; content in open JSON anyone can propose changes to. |
| Four locales multiply the writing | English first, Act I first (§5). |

---

## 8. Building and testing it

- **Paper first.** The prologue and chapters 1–4 can be played with index cards. Do that before writing code.
- **Pure engine.** A deterministic, seeded reducer in `src/lib/game/` with no UI dependencies, content validated by Zod schemas, unit tests on every rule.
- **Simulated balance.** Bots can play thousands of runs. Targets: random play rarely makes The Choice; a player who reads the Moments usually can toward others; toward self is reachable but demanding.
- **Storage.** `localStorage` only: chapter progress, journal, carried-over Moments.
- **Assessment.** Anonymous PostHog events: archetype pick rates, Moments that never resolve (probably badly written), chapter completion, reading split, return visits. A sign the game teaches: fewer returning Moments per run as a player advances.

---

## 9. Open questions

1. **Stored bias.** Should earlier readings make later ones in the same direction easier, as 94.12 suggests, or is the single bar enough?
2. **Polarity per complex.** One bar (proposed), or one per Significator, so a run can be polarised in mind but not in body?
3. **The pre-veil scenes.** They must be short enough that "nothing at stake" reads as a point being made, not as a dull opening. What do pre-veil Moments look like? They need grounding in what the sessions say about that condition (77–79, 82–83) before any are written.
4. **The Choice as a playable card.** Should 22 be usable once mid-run, for instance to answer a face-down Moment without seeing it?
5. **The player's own reading.** Is there a place for "I see this differently", such as tagging a Moment with your own archetype?
6. **Moment sources.** Everyday situations only, or also situations paraphrased from the sessions?
7. **Citations to confirm before any text ships:** the 51% and 95% thresholds, the recurrence of unused catalyst, and the description of pre-veil experience.

---

## Changelog

- **v0.3.1** Prologue and Chapter 1 drafted in `archetype-game-chapters.md`.
- **v0.3** Journey now begins from the Creator's perspective before the veil with Matrix, Potentiator and Significator only; the veil's arrival introduces hidden Moments, polarity and the remaining archetypes. Each act opens with a pre-veil scene.
- **v0.2** Polarity added: readings, polarity bar, The Choice using the harvest thresholds. Significators moved onto the board as the player. Twelve-chapter journey with gradual unlocks replaces cycle unlocks. Experience points removed; pairs and triads now grant abilities. Art to be code-drawn SVG.
- **v0.1** Initial draft: research summary, core loop, rules, progression, art direction.
