/**
 * Content for the in-the-moment tools (Help now, Get ready, After the talk).
 * Plain, warm wording. Edit here, not in the pages.
 */

/* ---------- Help now ---------- */

export type NextToolId = "calm" | "say-it";

/** Where the "next options" under a help result link to. */
export const NEXT_TOOLS: Record<NextToolId, { href: string; emoji: string; adult: { title: string; text: string }; kid: { title: string; text: string } }> = {
  calm: {
    href: "/tools/calm",
    emoji: "😮‍💨",
    adult: { title: "Slow down for 60 seconds", text: "Breathe, name what's going on, and find what matters." },
    kid: { title: "Breathe with me", text: "Take a slow breath and name the feeling." },
  },
  "say-it": {
    href: "/tools/say-it",
    emoji: "🗣️",
    adult: { title: "Help me say it", text: "Turn this into a clear, kind sentence." },
    kid: { title: "Find the words", text: "Get help saying how you feel." },
  },
};

export type HelpState = {
  id: string;
  label: string;
  emoji?: string; // kid mode only
  /** One breath cue, shown before the sentence. */
  breath: string;
  /** Exactly two things to say right now. The second is the "other words" option. */
  say: [string, string];
  next: NextToolId[];
  /** Kid mode: show "Find a grown-up you trust" first. */
  grownUp?: { title: string; text: string };
};

export const ADULT_STATES: HelpState[] = [
  {
    id: "angry",
    label: "I'm angry",
    breath: "Breathe in for four, out for six. Do that twice more.",
    say: [
      "I'm feeling angry right now, and I need a few minutes before we keep talking.",
      "I'm too heated to talk well right now. Can we pause and come back to this in 20 minutes?",
    ],
    next: ["calm", "say-it"],
  },
  {
    id: "hurt",
    label: "I'm hurt",
    breath: "Hand on your chest. Breathe out slowly, longer than you breathed in.",
    say: [
      "That really hurt me, and I'd like to tell you about it.",
      "I'm feeling hurt by what happened. Can you help me understand what you meant?",
    ],
    next: ["say-it", "calm"],
  },
  {
    id: "upset-with-me",
    label: "Someone's upset with me",
    breath: "Let your shoulders drop. Breathe in, then out. You don't have to fix it this second.",
    say: [
      "I can see you're upset. I want to understand what happened, and I'm listening.",
      "It sounds like this matters a lot to you. Can you tell me more?",
    ],
    next: ["say-it", "calm"],
  },
  {
    id: "say-no",
    label: "I need to say no",
    breath: "Feet on the floor. As you breathe out, let your voice settle.",
    say: [
      "I'm not able to do that, but thank you for asking.",
      "I can't do this one. I care about this, and I'd like to find something that works for both of us.",
    ],
    next: ["say-it", "calm"],
  },
  {
    id: "overwhelmed",
    label: "I'm overwhelmed",
    breath: "Breathe in for four, hold for two, out for six. Then name five things you can see.",
    say: [
      "I'm feeling overloaded right now. I need a short break before I can think clearly.",
      "This is more than I can take on right now. Can we pick just one thing to focus on?",
    ],
    next: ["calm", "say-it"],
  },
];

export const KID_STATES: HelpState[] = [
  {
    id: "mad",
    label: "I'm mad",
    emoji: "😠",
    breath: "Smell a flower... blow out a candle. Do it three times.",
    say: [
      "I'm mad right now, and I need a minute.",
      "I feel really mad. Can I take a break and come back to this?",
    ],
    next: ["calm", "say-it"],
  },
  {
    id: "sad",
    label: "I'm sad",
    emoji: "😢",
    breath: "Breathe in slowly, then let the breath out like a long sigh.",
    say: [
      "I feel sad right now, and I'd like someone to sit with me.",
      "I'm sad, and I don't want to talk yet. Can you stay with me?",
    ],
    next: ["calm", "say-it"],
  },
  {
    id: "someone-mad",
    label: "Someone is mad at me",
    emoji: "😤",
    breath: "Breathe in through your nose. Breathe out slowly. You're okay.",
    say: [
      "You seem mad at me. Can you tell me what happened?",
      "I don't like it when you're mad at me. Can we talk about it after a minute?",
    ],
    next: ["say-it", "calm"],
  },
  {
    id: "scared",
    label: "I'm scared",
    emoji: "😨",
    breath: "Breathe in slow, breathe out slow. Three times.",
    say: [
      "I'm scared. Can you stay with me?",
      "I don't feel safe right now. I need a grown-up to help me.",
    ],
    next: ["calm"],
    grownUp: {
      title: "Find a grown-up you trust",
      text: "Go to them now, even if it feels silly. Say: “I'm scared.”",
    },
  },
];

/** Always shown on the Help now screen. */
export const EMERGENCY_LINE = "In danger? Call your local emergency number.";

/* ---------- Get ready for a hard talk ---------- */

export type PrepField = {
  id: "happened" | "feeling" | "need" | "ask" | "theirs";
  adult: { title: string; prompt: string; placeholder: string };
  kid: { title: string; prompt: string; placeholder: string };
  emoji: string;
};

/** Adults: all of these on one page. Kids: three simple steps (see prepare page). */
export const PREP_FIELDS: PrepField[] = [
  {
    id: "happened",
    emoji: "👀",
    adult: {
      title: "What happened?",
      prompt: "Only what a camera could record. No judgments, no 'always' or 'never'.",
      placeholder: "e.g. 'We agreed on Tuesday that I'd get the draft to you. It's Friday and I haven't seen it.'",
    },
    kid: {
      title: "What did I see or hear?",
      prompt: "Just what happened.",
      placeholder: "e.g. 'You took my toy.'",
    },
  },
  {
    id: "feeling",
    emoji: "💛",
    adult: {
      title: "What do I feel?",
      prompt: "The feeling inside you, not a guess about what they did.",
      placeholder: "e.g. 'Worried, and a bit let down.'",
    },
    kid: {
      title: "How do I feel?",
      prompt: "The feeling inside you.",
      placeholder: "e.g. 'mad' or 'sad'",
    },
  },
  {
    id: "need",
    emoji: "🌱",
    adult: {
      title: "What do I need?",
      prompt: "What matters to you underneath this.",
      placeholder: "e.g. 'Reliability. Knowing when things will happen.'",
    },
    kid: {
      title: "What matters to me?",
      prompt: "What do I need?",
      placeholder: "e.g. 'being fair'",
    },
  },
  {
    id: "ask",
    emoji: "🙏",
    adult: {
      title: "What will I ask?",
      prompt: "One doable request. Make it something they could say no to.",
      placeholder: "e.g. 'Could you send it by Monday morning? If not, could you tell me a time that works?'",
    },
    kid: {
      title: "What would I like?",
      prompt: "What would help?",
      placeholder: "e.g. 'Can we take turns?'",
    },
  },
  {
    id: "theirs",
    emoji: "🤔",
    adult: {
      title: "What might they be feeling and needing?",
      prompt: "Guess gently. You can be wrong. This is for you, not for them to hear.",
      placeholder: "e.g. 'Maybe overloaded, and needs more time.'",
    },
    kid: {
      title: "What might they feel?",
      prompt: "Guess how they might feel.",
      placeholder: "e.g. 'maybe tired'",
    },
  },
];

/* ---------- After the talk ---------- */

export const FACES = [
  { value: 1, emoji: "😣", adult: "Really hard", kid: "Really hard" },
  { value: 2, emoji: "😕", adult: "Hard", kid: "Hard" },
  { value: 3, emoji: "😐", adult: "Mixed", kid: "So-so" },
  { value: 4, emoji: "🙂", adult: "Okay", kid: "Good" },
  { value: 5, emoji: "😊", adult: "Went well", kid: "Great" },
] as const;
