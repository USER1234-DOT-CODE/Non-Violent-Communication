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

export const FACES_QUESTION = "Which face do you think it feels like? Tap one.";
export const FACES_CELEBRATION =
  "Wow! You noticed lots of feelings. Feelings tell us what we need, and you're really good at spotting them!";
export const FACES_TRY_AGAIN =
  "Let's try again! Look at the picture again, and think about how the person feels. You can tap a different face.";
export const FACES_SHOW_ME_LABEL = "Show me a clue";

/* ---------- Do it together (kid and grown-up) ---------- */

export const TOGETHER_INTRO =
  "Let's do this one together. You each have a different job, and you can take turns. Tap the big picture to start.";

export const TOGETHER_MOMENTS: { id: string; emoji: string; label: string; need: string }[] = [
  { id: "toys", emoji: "🧸⚡", label: "Toy fight", need: "being treated fairly" },
  { id: "bedtime", emoji: "🛏️🌙", label: "Bedtime", need: "rest" },
  { id: "sharing", emoji: "🍎🤝", label: "Sharing", need: "being included" },
  { id: "homework", emoji: "📚✏️", label: "Homework", need: "things being easy" },
];

/** Feeling ids (lib/nvc-data.ts) shown as big faces in the together activity. */
export const TOGETHER_FEELING_IDS = ["sad", "frustrated", "worried", "calm"];

/** Small requests for tomorrow. Kid and grown-up pick one together. */
export const TOGETHER_REQUESTS: string[] = [
  "Give a warning before we stop playing, like 'five more minutes.'",
  "Ask for a turn, and say 'Can I have a turn next?'",
  "Take two quiet breaths together when things get loud.",
];

export type TogetherRole = {
  who: "kid" | "grown";
  label: string; // "Kid does:", "Grown-up asks:" and so on
  text: string; // "___" is filled in from the choices the pair made
};

export type TogetherStep = {
  id: "moment" | "camera" | "feeling" | "swap" | "request";
  say: string; // read aloud (and shown in Pip's bubble) when the screen opens
  roles: TogetherRole[];
  passPhone?: string; // shown as a big "Pass the phone" cue when roles swap
};

export const TOGETHER_STEPS: TogetherStep[] = [
  {
    id: "moment",
    say: "Pick a picture of a moment from today or yesterday.",
    roles: [
      { who: "kid", label: "Kid does:", text: "Tap the picture of a moment that happened recently." },
      { who: "grown", label: "Grown-up asks:", text: "Which one should we talk about?" },
    ],
  },
  {
    id: "camera",
    say: "Be the camera. Tell what you saw and heard. Grown-up, ask: what did you see and hear?",
    roles: [
      { who: "kid", label: "Kid does:", text: "Be the camera. Say what you saw and heard." },
      { who: "grown", label: "Grown-up asks:", text: "What did you see and hear?" },
    ],
  },
  {
    id: "feeling",
    say: "Tap the face that matches how you felt. Then listen to the grown-up's guess.",
    roles: [
      { who: "kid", label: "Kid does:", text: "Tap the face that matches how you felt." },
      { who: "grown", label: "Grown-up guesses:", text: "Were you feeling ___ because you needed ___?" },
    ],
  },
  {
    id: "swap",
    say: "Pass the phone! Now the grown-up shares one feeling and one need from their day, and the kid guesses.",
    passPhone: "Pass the phone! Now it's the grown-up's turn.",
    roles: [
      { who: "grown", label: "Grown-up shares:", text: "Tell one feeling and one need from your day." },
      { who: "kid", label: "Kid guesses:", text: "Ask: Were you feeling ___ because you needed ___?" },
    ],
  },
  {
    id: "request",
    say: "Now pick one small request for tomorrow, together.",
    roles: [
      { who: "kid", label: "Kid does:", text: "Tap one small request you both like." },
      { who: "grown", label: "Grown-up asks:", text: "What is one small thing we can try tomorrow?" },
    ],
  },
];

export const TOGETHER_CELEBRATION =
  "You did this as a team! Talking things through together helps everyone feel understood.";
