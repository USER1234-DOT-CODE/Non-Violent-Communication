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
    why: "Guessing gets you curious about what is going on inside other people. Over time, that curiosity turns into understanding.",
  },
];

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
