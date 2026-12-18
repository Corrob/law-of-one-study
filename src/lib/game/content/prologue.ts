import type { Chapter } from "@/lib/schemas/game";

/**
 * Prologue: Before the Veil. Draft text from docs/archetype-game-chapters.md.
 * Every answer resolves every Moment; that is the lesson.
 */
export const PROLOGUE: Chapter = {
  id: "prologue",
  label: "Prologue",
  title: "Before the Veil",
  voice: "The Creator's view",
  preVeil: true,
  hand: ["matrix-mind", "potentiator-mind"],
  significators: ["significator-mind"],
  passAt: 0,
  goal: "Watch three moments of one life, and choose how it meets each.",
  opening: [
    {
      kind: "story",
      text: "You are a Logos: a creator, and the world below is yours.\n\nOn it, one of your people is starting an ordinary day. This is a world with no veil. Its people remember everything, including that they are part of you.\n\nYou will watch this one through three moments of its life: a morning, a midday, and its last evening.",
    },
    {
      kind: "teaching",
      text: "In each Moment you choose how this being meets what comes. You choose by playing an archetype: one of the basic ways a mind can meet a moment.\n\nYou start with two archetype cards and learn more as the story goes on. There are 22 in all.",
    },
    {
      kind: "teaching",
      archetypeId: "matrix-mind",
      text: "Matrix of Mind: reach.\n\nThis is the waking mind: fresh, open, turning toward something. Play it to have the being reach for what it wants with a clear mind.",
    },
    {
      kind: "teaching",
      archetypeId: "potentiator-mind",
      text: "Potentiator of Mind: listen.\n\nThis is the deep mind, underneath thought, where everything is kept. Play it to have the being go still and let what is underneath come up.",
    },
    {
      kind: "teaching",
      archetypeId: "significator-mind",
      text: "Significator of Mind: be.\n\nThis is the self: the one who is actually meeting the moment. It is not in your hand. It is always on the board, and once per chapter you can choose it to answer simply as yourself, with no card.",
    },
  ],
  moments: [
    {
      id: "p1-question",
      title: "The question",
      scene: "Morning",
      text: "A question comes to the one you are watching: where was I, before I was here?",
      complex: "mind",
      answers: {
        "matrix-mind": {
          text: "It reaches for the answer, and the answer is there, the way a hand finds its other hand. It was many places. It remembers them all.",
        },
        "potentiator-mind": {
          text: "It listens, and the deep mind gives up what it holds at once and in full. Nothing in there has ever been locked.",
        },
        self: { text: "It does not need to ask. It is the one who was there." },
      },
      after: [
        {
          kind: "story",
          text: "The question closes as easily as it opened. Nothing was sought, so nothing was found.",
        },
      ],
    },
    {
      id: "p2-fruit",
      title: "The fruit",
      scene: "Midday",
      text: "It has gathered fruit all morning. Another of your own walks up, takes the fruit and eats it.",
      complex: "mind",
      answers: {
        "matrix-mind": {
          text: "It turns its attention to the other and sees itself, plainly, eating. There is no one to be angry with.",
        },
        "potentiator-mind": {
          text: "It listens for some feeling of loss. The deep mind reports, accurately, that nothing has been lost.",
        },
        self: { text: "It is the one who gathered and the one who ate. It goes to gather more." },
      },
      after: [
        {
          kind: "story",
          text: "No offence was taken, so nothing was forgiven. It was kind without having had to decide to be.",
        },
        {
          kind: "teaching",
          text: "Notice that every answer works. Before the veil the waking mind and the deep mind are not separated, so reaching and listening always arrive.",
        },
      ],
    },
    {
      id: "p3-door",
      title: "The door",
      scene: "Its last evening",
      text: "Its body is old now. It knows what dying is: a door it has used before. It lies down.",
      complex: "mind",
      answers: {
        "matrix-mind": {
          text: "It reaches toward what comes next and sees it clearly, as it always has. It is not afraid. It is also not curious.",
        },
        "potentiator-mind": {
          text: "It listens to the deep mind, which shows it every life before this one. They look alike.",
        },
        self: { text: "It lays the body down the way one lays down a tool at evening." },
      },
    },
  ],
  closingPass: [
    {
      kind: "story",
      text: "It goes through the door, and after a while it comes back, and the day you watched begins again. And again. It learns, but slowly, the way a turtle crosses a field.\n\nIt loves, and it was never able not to. It has never once had to choose.\n\nYou are a Logos, and you want to know yourself. So you try something no one has tried.\n\nWhat if it did not know?",
    },
    {
      kind: "teaching",
      text: "You resolved every Moment, and nothing changed. That is the lesson of this chapter. Ra describes experience before the veil as pale, with so little pull toward choosing that beings repeated the same cycle many times over. (82.18, 82.21)\n\nIn the next chapter the veil falls. From then on, which archetype you choose will matter.",
    },
  ],
  closingFail: [],
  teaching: {},
};
