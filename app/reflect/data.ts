/**
 * Content for the "Reflect & listen" section.
 * Edit the wording here; the pages only render what is in this file.
 */

export type Bilingual = { kid: string; adult: string };

/* ---------- Weekly real-life missions ---------- */

export type Mission = {
  id: string; // used in progress ids: "reflect/missions/<id>"
  emoji: string;
  title: Bilingual;
  instructions: Bilingual;
  /** The "I will ___" part of a plan. Prefilled for the learner, who can edit it. */
  planAction: Bilingual;
  why: string;
};

export const MISSIONS: Mission[] = [
  {
    id: "camera-eyes",
    emoji: "📷",
    title: {
      kid: "Camera eyes",
      adult: "Camera eyes: say one thing today with no judgment words",
    },
    instructions: {
      kid: "Today, say one thing about what you see or hear. Talk like a camera. Skip words like 'always', 'never', or mean names.",
      adult:
        "Today, make one statement that describes only what you observed, the kind of thing a camera could record. Leave out judgment words like 'always', 'never', 'lazy', or 'rude'.",
    },
    planAction: {
      kid: "say one thing I see or hear, like a camera",
      adult: "make one statement that only describes what I observed",
    },
    why: "Facts without judgment are easier for people to hear. When someone doesn't feel blamed, they are more likely to listen and talk back.",
  },
  {
    id: "feelings-guess",
    emoji: "🔍",
    title: {
      kid: "Feelings guess",
      adult: "Feelings guess: once today, guess what someone else feels and needs (silently is fine)",
    },
    instructions: {
      kid: "Once today, look at someone and guess how they feel and what they might need. You can keep the guess inside your head.",
      adult:
        "Once today, notice someone and guess silently what they might be feeling and needing. You don't have to say it out loud. Afterward, notice how close you were.",
    },
    planAction: {
      kid: "guess how someone feels and what they need",
      adult: "guess silently what someone is feeling and needing",
    },
    why: "Guessing gets you curious about what is going on inside other people. Over time, that curiosity turns into understanding.",
  },
  {
    id: "self-kindness",
    emoji: "🌿",
    title: {
      kid: "Kind words for me",
      adult: "Self-kindness: on a hard moment, say one kind thing to yourself",
    },
    instructions: {
      kid: "On a hard moment, say one kind thing to yourself, like 'that was hard, and I'm still okay.'",
      adult:
        "On a hard moment, name the feeling, then say one thing to yourself the way you would to a friend having a rough day.",
    },
    planAction: {
      kid: "say one kind thing to myself",
      adult: "name the feeling and say one kind thing to myself",
    },
    why: "Being kind to yourself after a hard moment makes it easier to try again, instead of giving up.",
  },
  {
    id: "thank-you",
    emoji: "💛",
    title: {
      kid: "A thank you that lands",
      adult: "Thank you that lands: name what someone did and what it meant to you",
    },
    instructions: {
      kid: "Tell someone what they did, and how it helped you feel. Keep it true, and keep it short.",
      adult:
        "Name what someone specifically did, how it affected you, and which need it met. Then say thank you.",
    },
    planAction: {
      kid: "say thank you and tell what it helped me with",
      adult: "say thank you and name what it meant to me",
    },
    why: "A thank you that names the specific thing someone did feels real. It tells people what to keep doing.",
  },
];

/** Quick picks for "When ___" in a plan. Learners can also type their own moment. */
export const PLAN_MOMENTS: { kid: string[]; adult: string[] } = {
  kid: ["at dinner", "after school", "at bedtime", "at recess"],
  adult: ["at dinner", "after school", "in my next meeting", "on my commute"],
};

/* ---------- Journal prompts ---------- */

export type JournalPrompt = { id: string; text: Bilingual };

/** Rotates: each saved page moves on to the next prompt. Learners can also tap "Another prompt". */
export const JOURNAL_PROMPTS: JournalPrompt[] = [
  {
    id: "hard",
    text: {
      kid: "Tell about something hard that happened. What was the hardest part?",
      adult: "Think of something hard that happened recently. What made it hard, and what did you feel?",
    },
  },
  {
    id: "need-met",
    text: {
      kid: "Think of a time you felt cared for. What did you need, and who helped?",
      adult: "Describe a moment when one of your needs was met. What was the need, and what made it possible?",
    },
  },
  {
    id: "someone-else",
    text: {
      kid: "Think about someone else today. What might they have felt?",
      adult: "Think of someone you spent time with today. What might they have been feeling and needing?",
    },
  },
];

export const JOURNAL_INTRO: Bilingual = {
  kid: "Hard days belong here too. Write what is true.",
  adult: "Hard days belong here too. Write what is true, even when it is uncomfortable.",
};

/** Shown under the kid "What happened?" question. */
export const KID_WRITE_OPTIONS = "Tell a grown-up, or type a few words.";

/* ---------- Guided audio sessions ---------- */

export type ListenSession = {
  id: string; // used in progress ids: "reflect/listen/<id>"
  emoji: string;
  title: string;
  subtitle: string;
  segments: string[]; // one spoken part per entry, read in order
};

export const LISTEN_SESSIONS: ListenSession[] = [
  {
    id: "self-kindness",
    emoji: "🌿",
    title: "Being kind to yourself",
    subtitle: "About 3 minutes. A gentle practice for hard moments.",
    segments: [
      "Let's take a slow breath together. Breathe in, and let it out slowly. There is nothing you need to fix right now.",
      "Notice what is going on inside you. Maybe there is a tight feeling, a wobbly feeling, or a heavy feeling. You don't have to like it. Just notice it.",
      "See if you can give that feeling a name. Maybe it is sad, or worried, or frustrated. Naming it is a way of saying, I see you.",
      "Now ask yourself what you need. Maybe it is rest, or understanding, or a little more time. Feelings are signals that point to our needs.",
      "Imagine a good friend who is having a hard time. What would you say to them? Maybe something like, that was really hard, and of course you feel this way.",
      "Now say some of those same words to yourself. You can be on your own side, even when things go wrong.",
      "Mistakes are part of learning. You are still worth care, even on messy days.",
      "Take one more slow breath. Notice how your body feels now. Thank yourself for taking this time. When you are ready, open your eyes or move on.",
    ],
  },
  {
    id: "thank-you",
    emoji: "💛",
    title: "Saying thank you that lands",
    subtitle: "About 3 minutes. Practice a thank you that shows what it meant to you.",
    segments: [
      "Let's practice a thank you that really lands. Think of someone who did something that helped you recently.",
      "First, describe what they did, the way a camera would see it. For example: you saved me a seat at lunch. Keep it to what actually happened.",
      "Next, notice how you feel because of it. For example: I felt happy and relaxed. Name the feeling inside you.",
      "Then name the need that was met. For example: I needed to belong, and that helped me feel included.",
      "Now put it together. When you saved me a seat, I felt happy, because I needed to belong. Thank you. Say it out loud, or in your head.",
      "Notice how it feels to say it. Thank you for practicing kindness today. When you are ready, you can say it to someone who deserves to hear it.",
    ],
  },
];
