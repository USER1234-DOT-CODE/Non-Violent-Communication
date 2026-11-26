/**
 * Content for the /welcome onboarding flow. Plain, warm language.
 * Edit the text here; the screens in page.tsx only read these values.
 */

export type AgeChoice = "kid" | "teen" | "adult" | "together";

export const AGE_CHOICES: { id: AgeChoice; label: string; emoji: string; hint: string }[] = [
  { id: "kid", label: "A kid (5–12)", emoji: "🧒", hint: "Pictures, reading aloud, and short games." },
  { id: "teen", label: "A teen", emoji: "🧑", hint: "Short, direct practice in your own words." },
  { id: "adult", label: "An adult", emoji: "🧑‍💼", hint: "Practice for real conversations." },
  { id: "together", label: "A grown-up and kid together", emoji: "👨‍👧", hint: "Set up for a kid, with a grown-up guiding." },
];

export const TIME_OPTIONS: { minutes: 3 | 5 | 10; label: string }[] = [
  { minutes: 3, label: "3 minutes" },
  { minutes: 5, label: "5 minutes" },
  { minutes: 10, label: "10 minutes" },
];

export const DAY_OPTIONS: { days: 3 | 5 | 7; label: string }[] = [
  { days: 3, label: "3 days" },
  { days: 5, label: "5 days" },
  { days: 7, label: "7 days" },
];

export const REST_DAY_COPY = "Rest days are part of the plan. Nothing is lost if you skip.";

export type TasteItem = {
  id: string;
  text: string;
  /** The right answer: "camera" = observation, "story" = judgment. */
  answer: "camera" | "story";
  /** Shown after the learner taps. Refers to the specific words in `text`. */
  explain: string;
  /** A camera-style rewrite of the sentence, when the answer is "story". */
  cameraVersion?: string;
};

/** About one minute. Learner taps Camera or Story BEFORE seeing the explanation. */
export const FIRST_TASTE_ADULT: TasteItem[] = [
  {
    id: "late-reply",
    text: "“Your reply took two days, so clearly you don’t care.”",
    answer: "story",
    explain: "“Clearly you don’t care” is a guess about what is in their heart. The part about two days is what a camera would record.",
    cameraVersion: "“Your reply came two days after I asked.”",
  },
  {
    id: "bag-chair",
    text: "“You came in, put your bag on the chair, and didn’t look up.”",
    answer: "camera",
    explain: "Every part of this could be seen or heard. It names actions and says nothing about why they happened. That is an observation.",
  },
  {
    id: "meeting",
    text: "“This meeting was a waste of everyone’s time.”",
    answer: "story",
    explain: "“A waste” is a judgment of the meeting. A camera would name what happened in it.",
    cameraVersion: "“We spent forty minutes on one question and didn’t decide anything.”",
  },
];

export const FIRST_TASTE_KID: TasteItem[] = [
  {
    id: "jamal-mean",
    text: "“Jamal is so mean!”",
    answer: "story",
    explain: "“So mean” is a story about what kind of person Jamal is. A camera would only see what he did.",
    cameraVersion: "“Jamal pushed me in line.”",
  },
  {
    id: "crayon-bag",
    text: "“Jamal took the blue crayon and put it in his bag.”",
    answer: "camera",
    explain: "A camera could catch every bit of that: taking and putting. No guessing about why.",
  },
  {
    id: "brother-pest",
    text: "“My little brother is such a pest.”",
    answer: "story",
    explain: "“Pest” is a story word. A camera would say what he actually did.",
    cameraVersion: "“My brother touched my drawing three times.”",
  },
];

export const COPY = {
  kid: {
    who: { title: "Who's learning?", subtitle: "Tap one. You can change it later." },
    goals: { title: "What would you like help with?", subtitle: "Tap all that fit. Or skip." },
    minutes: { title: "How much time?", subtitle: "A short time each day is plenty." },
    days: { title: "How many days a week?", subtitle: REST_DAY_COPY },
    nickname: { title: "What should we call you?", subtitle: "Optional. Only on this device." },
    taste: { title: "First taste", subtitle: "About one minute. Tap first. Then we'll show you." },
    finishCelebration: "You just practiced the first part of the skill: noticing with a camera eye.",
  },
  adult: {
    who: { title: "Who's learning?", subtitle: "Pick one. You can change it later." },
    goals: { title: "What would you like help with?", subtitle: "Select any that apply, or skip." },
    minutes: { title: "How much time?", subtitle: "Per session. Shorter sessions still count." },
    days: { title: "How many days a week?", subtitle: REST_DAY_COPY },
    nickname: { title: "What should we call you?", subtitle: "Optional. Stored only on this device." },
    taste: { title: "First taste", subtitle: "About one minute. Choose first, then see the reasoning." },
    finishCelebration: "You just practiced the first part of the skill.",
  },
} as const;
