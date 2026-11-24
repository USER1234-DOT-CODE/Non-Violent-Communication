/**
 * Content for the Kids corner (ages 5-10, many can't read well yet).
 * Everything here is spoken aloud or shown as pictures. Edit the words freely.
 * Feeling ids refer to lib/nvc-data.ts (FEELING_GROUPS).
 */

export const PIP = {
  name: "Pip the Owl",
  emoji: "🦉",
  greeting: "Hi! I'm Pip the Owl. I like noticing feelings, and the things we need. Want to play a game?",
};

export const GRUMBLE = {
  name: "Grumble the Badger",
  emoji: "🦡",
  // Grumble is kind, not a villain. Everyone has a Grumble voice sometimes.
  line:
    "Grumble the Badger sometimes says, 'It's ALL your fault!' Everyone has a Grumble voice sometimes. Grumble is learning to say how he feels, and what he needs, instead.",
};

/* ---------- Feelings faces ---------- */

export type FaceRound = {
  id: string;
  scene: string; // 2-3 big emoji
  sentence: string; // one short sentence
  feelingIds: string[]; // exactly 3 choices
  likelyFeelingId: string; // the most likely fit (gets a warm "Yes" reply)
  pipNeed: string; // Pip names a need in kid words
};

export const FACE_ROUNDS: FaceRound[] = [
  {
    id: "tower",
    scene: "🧱🏰💥",
    sentence: "Mia's block tower fell down.",
    feelingIds: ["disappointed", "frustrated", "sad"],
    likelyFeelingId: "disappointed",
    pipNeed: "Maybe Mia needs help, or a hug.",
  },
  {
    id: "balloon",
    scene: "🎈👦💨",
    sentence: "Leo's balloon flew away up high.",
    feelingIds: ["sad", "lonely", "excited"],
    likelyFeelingId: "sad",
    pipNeed: "Maybe Leo needs a cuddle, and someone to sit with him.",
  },
  {
    id: "cookie",
    scene: "🍪⏳🙅",
    sentence: "Sam wanted a cookie now, but it isn't time yet.",
    feelingIds: ["frustrated", "annoyed", "calm"],
    likelyFeelingId: "frustrated",
    pipNeed: "Maybe Sam needs to know when the cookie is coming.",
  },
  {
    id: "turns",
    scene: "🎮👫🚫",
    sentence: "Jo was playing a game, and Kai took all the turns.",
    feelingIds: ["angry", "frustrated", "lonely"],
    likelyFeelingId: "angry",
    pipNeed: "Maybe Jo needs a fair turn, so everyone gets to play.",
  },
];

/* ---------- Body check-in ---------- */

export type BodyPartId = "head" | "chest" | "tummy" | "arms" | "legs";

export const BODY_PARTS: { id: BodyPartId; label: string }[] = [
  { id: "head", label: "Head" },
  { id: "chest", label: "Chest" },
  { id: "tummy", label: "Tummy" },
  { id: "arms", label: "Arms" },
  { id: "legs", label: "Legs" },
];

export const WEATHER = [
  { id: "sunny", emoji: "☀️", label: "Sunny", line: "Sunny means you feel good and bright inside." },
  { id: "cloudy", emoji: "⛅", label: "Cloudy", line: "Cloudy means a bit of everything, and that's okay." },
  {
    id: "rainy",
    emoji: "🌧️",
    label: "Rainy",
    line: "Rainy means some sad or lonely feelings are around. Thanks for noticing.",
  },
  {
    id: "stormy",
    emoji: "⛈️",
    label: "Stormy",
    line: "Stormy means big feelings are rumbling. Big feelings can calm down, one breath at a time.",
  },
];

export const BREATH_COUNT = 3;
export const BREATH_PHASE_MS = 4000;

const BREATH_IN = { grow: true, say: "Breathe in, and fill your balloon up big." };
const BREATH_OUT = { grow: false, say: "Breathe out slowly, and let the air go. Whoooosh." };

export const BREATH_PHASES: { grow: boolean; say: string }[] = [
  BREATH_IN,
  BREATH_OUT,
  BREATH_IN,
  BREATH_OUT,
  BREATH_IN,
  BREATH_OUT,
];

export const BODY_QUESTION = "Where in your body do you feel something right now? Tap any part. Tap it again to turn it off.";
export const WEATHER_QUESTION = "What does your feelings weather look like today? Pick one.";
export const BREATH_INTRO = `Let's do ${BREATH_COUNT} balloon breaths together. Tap start when you're ready.`;
export const KIND_ENDING =
  "Thank you for checking in with your body. All of your feelings are welcome here, and you can check in again anytime.";

export const FACES_QUESTION = "Which face do you think it feels like? Tap one. There's no wrong answer.";
export const FACES_CELEBRATION =
  "Wow! You noticed lots of feelings. Feelings tell us what we need, and you're really good at spotting them!";
