import type { Chapter } from "@/lib/schemas/game";

/**
 * Chapter 1: The Veil Falls. Draft text from docs/archetype-game-chapters.md.
 * Only Mind cards exist, so the primary stage scores 3, the secondary 2, and
 * the other two cards leave the Moment unprocessed.
 */
export const CHAPTER_1: Chapter = {
  id: "chapter-1",
  label: "Chapter 1",
  title: "The Veil Falls",
  voice: "One life. January.",
  preVeil: false,
  hand: ["matrix-mind", "potentiator-mind", "catalyst-mind", "experience-mind"],
  significators: ["significator-mind"],
  passAt: 3,
  goal: "Meet at least 3 of the day's 5 Moments.",
  opening: [
    {
      kind: "story",
      text: "The Logos tries its experiment. A veil comes down between the waking mind and the deep one, and the being you were watching forgets everything. From here on, you are that being.\n\nYou open your eyes in a narrow bed. It is still dark and the heating is ticking. You are thirty-four, or you think you are. You have a job you need to get to.\n\nYou do not remember being anything else.",
    },
    {
      kind: "teaching",
      text: "This chapter is one ordinary day: waking, the tram to work, a meeting, and the evening at home. Five Moments.\n\nYour goal is to meet at least three of them.\n\nBefore the veil every answer worked. Now each Moment needs a particular kind of answer. Under each Moment you will see what it is like from the inside. Match that to the card whose \u201cuse when\u201d line fits best.",
    },
    {
      kind: "teaching",
      text: "A card that fits meets the Moment. A card that does not fit leaves the Moment with you, and it comes back later in the day for a second try.\n\nNothing is lost by trying. If no card seems right, you can answer as yourself once.",
    },
    {
      kind: "teaching",
      archetypeId: "catalyst-mind",
      text: "New card. Catalyst of Mind: receive.\n\nCatalyst is anything that arrives and has not yet been worked with: a message, a remark, a surprise. It carries no meaning until you give it one. Play this card when something has just arrived, to take it in as it is before deciding what it means. (93.11)",
    },
    {
      kind: "teaching",
      archetypeId: "experience-mind",
      text: "New card. Experience of Mind: digest.\n\nOnce something has happened, you make something of it and keep that. What you keep colours how the next thing looks. Play this card when something has already happened, to look at what you made of it. (94.12)",
    },
  ],
  moments: [
    {
      id: "c1-dream",
      title: "The dream",
      scene: "6:40 · Your bed",
      need: "The thing you want is inside you, and thinking harder is not reaching it.",
      text: "You were dreaming, and it mattered. You had hold of it a second ago. Now there is only the shape of where it was.",
      complex: "mind",
      primary: "potentiator",
      secondary: ["matrix"],
      hint: "Something below the surface has not been heard.",
      answers: {
        "potentiator-mind": {
          text: "You stop grabbing and lie still. You do not get the dream back. You get one thing from it: a door, and the sense that you had meant to go through. It is enough to carry.",
          refs: ["92"],
        },
        "matrix-mind": {
          text: "You reach, and the reaching itself tells you something: there is a place in you that you cannot simply walk into any more. You get up knowing that much.",
          refs: ["79.22"],
        },
        "catalyst-mind": {
          text: "You treat the dream as something that happened to you. But it came from inside, and it is already gone.",
        },
        "experience-mind": {
          text: "You try to make sense of it, and find you have nothing yet to make sense of.",
        },
        self: {
          text: "You let it go and put your feet on the cold floor. You are someone who dreams. That will do for now.",
        },
      },
    },
    {
      id: "c1-message",
      title: "The message",
      scene: "8:15 · The tram",
      need: "Something has just arrived, and you are already deciding what it means.",
      text: "On the tram your phone lights up. Tomas, from work: “Can we talk about your part of the report when you're in?” Your stomach drops, and by the next stop you have written the whole conversation in your head, and it goes badly.",
      complex: "mind",
      primary: "catalyst",
      secondary: ["matrix"],
      hint: "This has only arrived. It has not yet been anything.",
      answers: {
        "catalyst-mind": {
          text: "You read it again. It is eleven words, and none of them says what you have decided they say. You see that it is something arriving, and that it is not a verdict. You can let it arrive.",
          refs: ["93.11"],
        },
        "matrix-mind": {
          text: "You put the phone in your pocket and look out of the window until the conversation in your head runs out of lines.",
          refs: ["91.35"],
        },
        "potentiator-mind": {
          text: "You go looking inside for what it means. But the meaning is not in you yet. Nothing has happened.",
        },
        "experience-mind": {
          text: "You start drawing conclusions. There is nothing to conclude from. You are digesting a meal that has not been served.",
        },
        self: { text: "You type “Sure, see you at ten,” and you send it." },
      },
    },
    {
      id: "c1-stranger",
      title: "The stranger",
      scene: "8:40 · Your stop",
      need: "Something unexpected has just been handed to you.",
      text: "As you get off, an old woman in a green coat is looking at you with open interest. As the doors open she says, pleasantly, “You look like someone who's forgotten something,” and gets on.",
      complex: "mind",
      primary: "catalyst",
      secondary: ["potentiator"],
      faceDown: true,
      hint: "Something was offered. It has not been taken in.",
      teachingBefore:
        "This Moment was face down. You could not see what was coming before it was in front of you. Much of life after the veil is like this.",
      answers: {
        "catalyst-mind": {
          text: "You could pat your pockets, or decide she is odd. You do neither. You let the sentence be what it is: a thing that was offered to you on a Tuesday. You keep it.",
          refs: ["93.11"],
        },
        "potentiator-mind": {
          text: "Something in you answers her before you can think. Yes. You do not know what the yes is about. You notice that it came from further down than your thoughts do.",
          refs: ["92"],
        },
        "matrix-mind": { text: "You clear your mind of it. It was worth more than that." },
        "experience-mind": {
          text: "You file it under “strange people on trams”. It does not stay filed.",
        },
        self: {
          text: "“Probably,” you say to the closing doors, and you find you are smiling.",
        },
      },
    },
    {
      id: "c1-meeting",
      title: "The meeting",
      scene: "10:00 · The office",
      need: "It has happened, and it was not what you told yourself it would be.",
      text: "Ten o'clock. Tomas shuts the door and says, “Your section's the only part that makes sense. Could you help me fix mine?” You say of course. Walking back to your desk you realise you have been braced since the tram.",
      complex: "mind",
      primary: "experience",
      secondary: ["catalyst"],
      hint: "It has happened. What did you make of it?",
      answers: {
        "experience-mind": {
          text: "You look at what you did with the morning. Eleven neutral words came in, and you stored them as danger. You wonder how many other things are in that same drawer. You move this one to a different drawer.",
          refs: ["94.12"],
        },
        "catalyst-mind": {
          text: "You see the two halves side by side: what arrived, and what you made of it before it had finished arriving.",
          refs: ["93.12"],
        },
        "matrix-mind": {
          text: "You wipe the morning clean and start again. The bracing goes with you, unexamined. It will be there for the next message.",
        },
        "potentiator-mind": {
          text: "You listen inward, but what needs attention is in plain view. It is what you did with this morning.",
        },
        self: {
          text: "You were wrong about the morning. You tell Tomas so and he laughs. So do you.",
        },
      },
    },
    {
      id: "c1-evening",
      title: "The evening",
      scene: "Evening · Home",
      need: "Your head is full. There is no room for one more thing.",
      text: "Home. The day is still going on in your head: the report, the green coat, tomorrow's list. Your sister's name lights up the phone. You watch it ring.",
      complex: "mind",
      primary: "matrix",
      secondary: ["potentiator"],
      faceDown: true,
      hint: "There is no room. Something must be set down first.",
      answers: {
        "matrix-mind": {
          text: "You put down everything you are holding. You do not sort it. For one breath your mind is as it was before the day got into it, and with that mind you pick up the phone. “Ines. Hi.”",
          refs: ["91.35"],
        },
        "potentiator-mind": {
          text: "Under the noise there is one quiet fact: you want to hear her voice. You answer on the last ring.",
          refs: ["92"],
        },
        "catalyst-mind": {
          text: "You take the call as one more thing arriving. There is no room left for it to arrive in.",
        },
        "experience-mind": {
          text: "You try to finish thinking the day through first. The phone stops ringing.",
        },
        self: {
          text: "You answer because she is your sister. You can be tired and still do that.",
        },
      },
    },
  ],
  closingPass: [
    {
      kind: "story",
      text: "You lie in the dark with the heating ticking.\n\nIt was an ordinary day. A message turned out to be nothing. A stranger said one sentence to you. Your sister called. But each of those reached you, and one of them changed how you will read the next.\n\nYesterday, if there was a yesterday, nothing could do that.\n\nSomewhere a door is waiting. You nearly remember it, and then you are asleep.",
    },
    {
      kind: "teaching",
      text: "Before the veil, every answer worked and nothing changed. Today some answers did not work, and something did change. That is the trade the veil makes. Next: the one who chooses.",
    },
  ],
  closingFail: [
    {
      kind: "story",
      text: "You lie in the dark with the heating ticking, and the day is still sitting on your chest, most of it unopened.\n\nIt will be there in the morning. That is not a punishment. It is what a day does when it has not been met.",
    },
  ],
  teaching: {
    firstStay:
      "That Moment is not lost and you have not failed. It will come round again in a few turns. Catalyst that is not used returns.",
    unveil:
      "Unveil. The waking mind has reached and the deep mind has answered. For a moment you see further: every face-down Moment ahead turns face up.",
    process:
      "Process. You have received and you have digested. If a Moment has stayed with you, you may choose one and it is resolved.",
  },
};
