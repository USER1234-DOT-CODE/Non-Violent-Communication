/** Role-play characters for the AI practice partner. Safe to import in the browser. */

/** Which of the four NVC parts a checklist item checks. Matches the coaching object keys. */
export type ChecklistPart = "observation" | "feeling" | "need" | "request";

export type ChecklistItem = {
  text: string; // short, observable: what the learner did
  part: ChecklistPart;
};

export type Persona = {
  id: string;
  name: string;
  emoji: string;
  relationship: string;
  situation: string; // shown to the learner before they start
  goal: string; // what the learner is practicing (one sentence)
  successChecklist: ChecklistItem[]; // 3-4 observable items shown before the chat and checked in the summary
  turnLimit: number; // learner replies allowed before the scene wraps up
  openingLine: string; // the character's first line
  difficulty: "gentle" | "realistic";
  ages: ("teen" | "adult")[];
  /** Server-side character notes */
  character: string;
  /** Offline demo replies, used in order when no API key is configured */
  demoReplies: string[];
};

export const PERSONAS: Persona[] = [
  {
    id: "roommate-dishes",
    name: "Sam",
    emoji: "🍽️",
    relationship: "Roommate",
    situation: "Sam has left dirty dishes in the sink for three days. You want to bring it up without starting a fight.",
    goal: "Practice honest expression: observation, feeling, need, request.",
    successChecklist: [
      { text: "Described what happened without a label", part: "observation" },
      { text: "Named a feeling, not a thought about Sam", part: "feeling" },
      { text: "Said what you need, like a usable kitchen", part: "need" },
      { text: "Asked for one specific, doable thing", part: "request" },
    ],
    turnLimit: 8,
    openingLine: "Hey, what's up? You said you wanted to talk?",
    difficulty: "gentle",
    ages: ["teen", "adult"],
    character:
      "You are Sam, a friendly but busy roommate who has been working late shifts. You are a little defensive at first if you hear blame, and you soften quickly when you hear the other person's feelings and needs without judgment. If they make a clear, doable request, you are open to it or offer an alternative.",
    demoReplies: [
      "Oh. Yeah, I know the sink's been a mess. I've had late shifts all week.",
      "Hm, I didn't realize it was bugging you that much. What would help?",
      "Okay, I can do that. Thanks for saying it calmly, honestly.",
    ],
  },
  {
    id: "coworker-interrupts",
    name: "Jordan",
    emoji: "💼",
    relationship: "Coworker",
    situation: "In the last two team meetings, Jordan started talking while you were mid-sentence. You want to address it one-on-one.",
    goal: "Stay with observations (not judgments) when the other person gets defensive.",
    successChecklist: [
      { text: "Described the interruptions without “always” or “rude”", part: "observation" },
      { text: "Named how it felt in the meeting", part: "feeling" },
      { text: "Said what you need, like being heard all the way through", part: "need" },
      { text: "Agreed on one concrete signal or next step", part: "request" },
    ],
    turnLimit: 8,
    openingLine: "You wanted a minute? I've only got about five before my next call.",
    difficulty: "realistic",
    ages: ["adult"],
    character:
      "You are Jordan, an energetic coworker who doesn't notice you interrupt people. If you hear words like 'always', 'rude', or 'you never', you get defensive and justify yourself. If you hear a specific observation and the other person's feelings and needs, you become curious and a bit embarrassed, and you are willing to agree on something concrete.",
    demoReplies: [
      "Interrupting? I don't think I do that. I'm just excited about ideas.",
      "Huh. I didn't notice in the moment. Which part was hard for you?",
      "That's fair. Want to flag me with a hand signal if I do it again?",
    ],
  },
];

export const personaById = (id: string) => PERSONAS.find((p) => p.id === id);
