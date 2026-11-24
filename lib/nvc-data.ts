/**
 * Shared NVC core data: feelings, needs, faux-feelings.
 * Original wording written for this app. Every section should import from here
 * instead of keeping its own lists, so the whole app stays consistent.
 */

export type Feeling = {
  id: string;
  word: string;
  kidWord: string; // simpler word for kid mode
  emoji: string;
};

export type FeelingGroup = {
  id: string;
  label: string;
  kidLabel: string;
  kind: "met" | "unmet"; // how we tend to feel when needs are met vs. not met
  color: string; // tailwind-safe hex, used for chips
  feelings: Feeling[];
};

export const FEELING_GROUPS: FeelingGroup[] = [
  {
    id: "peaceful",
    label: "Peaceful",
    kidLabel: "Calm",
    kind: "met",
    color: "#7fb8a8",
    feelings: [
      { id: "calm", word: "calm", kidWord: "calm", emoji: "😌" },
      { id: "relieved", word: "relieved", kidWord: "phew, better", emoji: "😮‍💨" },
      { id: "content", word: "content", kidWord: "cozy", emoji: "🙂" },
    ],
  },
  {
    id: "joyful",
    label: "Joyful",
    kidLabel: "Happy",
    kind: "met",
    color: "#f2b84b",
    feelings: [
      { id: "happy", word: "happy", kidWord: "happy", emoji: "😄" },
      { id: "grateful", word: "grateful", kidWord: "thankful", emoji: "🥰" },
      { id: "excited", word: "excited", kidWord: "excited", emoji: "🤩" },
    ],
  },
  {
    id: "sad",
    label: "Sad",
    kidLabel: "Sad",
    kind: "unmet",
    color: "#7d9fd3",
    feelings: [
      { id: "sad", word: "sad", kidWord: "sad", emoji: "😢" },
      { id: "lonely", word: "lonely", kidWord: "lonely", emoji: "😔" },
      { id: "disappointed", word: "disappointed", kidWord: "let down", emoji: "😞" },
    ],
  },
  {
    id: "scared",
    label: "Scared",
    kidLabel: "Scared",
    kind: "unmet",
    color: "#a88bd1",
    feelings: [
      { id: "worried", word: "worried", kidWord: "worried", emoji: "😟" },
      { id: "nervous", word: "nervous", kidWord: "jittery", emoji: "😬" },
      { id: "overwhelmed", word: "overwhelmed", kidWord: "too much", emoji: "😵‍💫" },
    ],
  },
  {
    id: "mad",
    label: "Mad",
    kidLabel: "Mad",
    kind: "unmet",
    color: "#e0703f",
    feelings: [
      { id: "frustrated", word: "frustrated", kidWord: "frustrated", emoji: "😤" },
      { id: "annoyed", word: "annoyed", kidWord: "grumpy", emoji: "😒" },
      { id: "angry", word: "angry", kidWord: "mad", emoji: "😠" },
    ],
  },
];

export type Need = { id: string; word: string; kidWord: string };
export type NeedGroup = { id: string; label: string; kidLabel: string; emoji: string; needs: Need[] };

export const NEED_GROUPS: NeedGroup[] = [
  {
    id: "connection",
    label: "Connection",
    kidLabel: "Being close",
    emoji: "🤝",
    needs: [
      { id: "belonging", word: "belonging", kidWord: "being included" },
      { id: "understanding", word: "understanding", kidWord: "being understood" },
      { id: "respect", word: "respect", kidWord: "being treated fairly" },
    ],
  },
  {
    id: "autonomy",
    label: "Autonomy",
    kidLabel: "Choosing",
    emoji: "🧭",
    needs: [
      { id: "choice", word: "choice", kidWord: "getting to choose" },
      { id: "independence", word: "independence", kidWord: "doing it myself" },
    ],
  },
  {
    id: "wellbeing",
    label: "Rest & play",
    kidLabel: "Rest & play",
    emoji: "🌿",
    needs: [
      { id: "rest", word: "rest", kidWord: "rest" },
      { id: "fun", word: "fun", kidWord: "play" },
      { id: "ease", word: "ease", kidWord: "things being easy" },
    ],
  },
  {
    id: "safety",
    label: "Safety",
    kidLabel: "Feeling safe",
    emoji: "🛡️",
    needs: [
      { id: "security", word: "security", kidWord: "feeling safe" },
      { id: "predictability", word: "predictability", kidWord: "knowing what's next" },
    ],
  },
  {
    id: "meaning",
    label: "Meaning",
    kidLabel: "Helping & growing",
    emoji: "🌱",
    needs: [
      { id: "contribution", word: "contribution", kidWord: "helping" },
      { id: "learning", word: "learning", kidWord: "learning" },
    ],
  },
];

/**
 * "Faux feelings" — words that sound like feelings but are really thoughts about
 * what someone else did. Each maps to feelings and needs that are often underneath.
 */
export type FauxFeeling = {
  id: string;
  phrase: string; // "ignored"
  whyFaux: string;
  likelyFeelings: string[]; // feeling ids
  likelyNeeds: string[]; // need ids
};

export const FAUX_FEELINGS: FauxFeeling[] = [
  {
    id: "ignored",
    phrase: "ignored",
    whyFaux: "“Ignored” describes what you think someone did to you, not what is happening inside you.",
    likelyFeelings: ["lonely", "sad", "frustrated"],
    likelyNeeds: ["belonging", "understanding"],
  },
  {
    id: "disrespected",
    phrase: "disrespected",
    whyFaux: "“Disrespected” is a judgment about the other person's attitude.",
    likelyFeelings: ["angry", "frustrated", "disappointed"],
    likelyNeeds: ["respect", "understanding"],
  },
];

/** Helpers */
export const ALL_FEELINGS = FEELING_GROUPS.flatMap((g) => g.feelings.map((f) => ({ ...f, group: g })));
export const ALL_NEEDS = NEED_GROUPS.flatMap((g) => g.needs.map((n) => ({ ...n, group: g })));
export const feelingById = (id: string) => ALL_FEELINGS.find((f) => f.id === id);
export const needById = (id: string) => ALL_NEEDS.find((n) => n.id === id);

/** The four components, used for labels and colors everywhere. */
export const COMPONENTS = [
  { id: "observation", label: "Observation", kidLabel: "What I saw", emoji: "👀", short: "What happened, like a camera would record it" },
  { id: "feeling", label: "Feeling", kidLabel: "How I feel", emoji: "💛", short: "An emotion in you, not a judgment of them" },
  { id: "need", label: "Need", kidLabel: "What matters to me", emoji: "🌱", short: "Something everyone needs, not a specific way to get it" },
  { id: "request", label: "Request", kidLabel: "What I'd like", emoji: "🙏", short: "A doable ask they could say no to" },
] as const;
export type ComponentId = (typeof COMPONENTS)[number]["id"];
