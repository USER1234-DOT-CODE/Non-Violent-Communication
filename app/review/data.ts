/**
 * Cards for the /review spaced-retrieval session. Edit wording here, not in the page.
 *
 * Each card is answered BEFORE the learner sees the explanation. `answer` must match
 * one of the `options` exactly. Option order is shuffled at play time.
 * Ids: rv-k-<type>-<n> for kids, rv-a-<type>-<n> for teens and adults.
 * Scheduling lives in lib/review.ts (Leitner boxes); this file only holds content.
 */

export type CardSet = "kid" | "adult";

export type CardType = "obs-or-judgment" | "feeling-or-thought" | "need-behind" | "make-it-a-request";

export type ReviewCard = {
  id: string;
  set: CardSet;
  type: CardType;
  /** The sentence the learner reads, shown in quotes. */
  prompt: string;
  options: string[];
  answer: string;
  /** Shown after answering. Points at the exact words in the prompt. */
  explanation: string;
};

const QUESTIONS: Record<CardSet, Record<CardType, string>> = {
  kid: {
    "obs-or-judgment": "Is this what I saw, or a label?",
    "feeling-or-thought": "Is this a feeling, or a thought about what someone did?",
    "need-behind": "What might I need underneath this feeling?",
    "make-it-a-request": "Which one is a clear ask?",
  },
  adult: {
    "obs-or-judgment": "Observation or judgment?",
    "feeling-or-thought": "Feeling, or thought about what someone did?",
    "need-behind": "Which need is most likely underneath?",
    "make-it-a-request": "Which one is a doable request?",
  },
};

/** The question line for a card, shown above its prompt. */
export function questionFor(card: ReviewCard): string {
  return QUESTIONS[card.set][card.type];
}

export const REVIEW_CARDS: ReviewCard[] = [
  // ---- Kid set ----
  {
    id: "rv-k-obs-1",
    set: "kid",
    type: "obs-or-judgment",
    prompt: "You never listen to me!",
    options: ["What I saw", "A label"],
    answer: "A label",
    explanation: "“Never” is a label. What you could see is something like “You kept talking while I was talking.”",
  },
  {
    id: "rv-k-obs-2",
    set: "kid",
    type: "obs-or-judgment",
    prompt: "You knocked the blocks over.",
    options: ["What I saw", "A label"],
    answer: "What I saw",
    explanation: "“Knocked the blocks over” is something you could see happen, the way a camera would record it.",
  },
  {
    id: "rv-k-obs-3",
    set: "kid",
    type: "obs-or-judgment",
    prompt: "She is so mean.",
    options: ["What I saw", "A label"],
    answer: "A label",
    explanation: "“Mean” is a name we give someone. Look for the action instead, like “she took the ball from me.”",
  },
  {
    id: "rv-k-feeling-1",
    set: "kid",
    type: "feeling-or-thought",
    prompt: "I feel ignored.",
    options: ["A feeling", "A thought about what someone did"],
    answer: "A thought about what someone did",
    explanation: "“Ignored” tells what you think someone did. A feeling word would be “I feel lonely” or “I feel sad.”",
  },
  {
    id: "rv-k-feeling-2",
    set: "kid",
    type: "feeling-or-thought",
    prompt: "I feel happy.",
    options: ["A feeling", "A thought about what someone did"],
    answer: "A feeling",
    explanation: "“Happy” is a feeling inside you. It doesn't say what anyone else did.",
  },
  {
    id: "rv-k-feeling-3",
    set: "kid",
    type: "feeling-or-thought",
    prompt: "I feel tricked.",
    options: ["A feeling", "A thought about what someone did"],
    answer: "A thought about what someone did",
    explanation: "“Tricked” says what someone did to you. The feeling under it might be “worried” or “mad.”",
  },
  {
    id: "rv-k-need-1",
    set: "kid",
    type: "need-behind",
    prompt: "I feel worried about tomorrow.",
    options: ["Knowing what's next", "Having fun", "Helping someone"],
    answer: "Knowing what's next",
    explanation: "“Worried about tomorrow” is about not knowing what's next. That is the need.",
  },
  {
    id: "rv-k-need-2",
    set: "kid",
    type: "need-behind",
    prompt: "I feel lonely at recess.",
    options: ["Being included", "Getting to choose", "Rest"],
    answer: "Being included",
    explanation: "“Lonely at recess” points at wanting to be included, like being part of the game.",
  },
  {
    id: "rv-k-need-3",
    set: "kid",
    type: "need-behind",
    prompt: "I feel tired and grumpy.",
    options: ["Rest", "Helping", "Being treated fairly"],
    answer: "Rest",
    explanation: "“Tired” points at rest. Grumpy is the feeling; rest is the need.",
  },
  {
    id: "rv-k-request-1",
    set: "kid",
    type: "make-it-a-request",
    prompt: "Stop being so messy!",
    options: ["Be more responsible.", "Could you put your shoes by the door when you come in?", "Never leave your stuff around."],
    answer: "Could you put your shoes by the door when you come in?",
    explanation: "“Be more responsible” and “never” are big labels that are hard to do. “Put your shoes by the door” names one thing to do now.",
  },
  {
    id: "rv-k-request-2",
    set: "kid",
    type: "make-it-a-request",
    prompt: "You always take my turn!",
    options: ["Stop being unfair.", "Could we take turns, one minute each?", "Let me win this time."],
    answer: "Could we take turns, one minute each?",
    explanation: "“Always” and “unfair” are labels. “Take turns, one minute each” is a clear plan they can say yes or no to.",
  },
  {
    id: "rv-k-request-3",
    set: "kid",
    type: "make-it-a-request",
    prompt: "Stop being so loud!",
    options: ["Be respectful.", "Quit making noise, you're annoying.", "Could you use your indoor voice while I'm on the phone?"],
    answer: "Could you use your indoor voice while I'm on the phone?",
    explanation: "“Respectful” and “annoying” are labels. “Use your indoor voice while I'm on the phone” says exactly what to do.",
  },

  // ---- Teen and adult set ----
  {
    id: "rv-a-obs-1",
    set: "adult",
    type: "obs-or-judgment",
    prompt: "You're always late to our meetings.",
    options: ["Observation", "Judgment"],
    answer: "Judgment",
    explanation: "“Always” turns a few late arrivals into a verdict. An observation names the times, like “You joined at 10:05 on three of our last four calls.”",
  },
  {
    id: "rv-a-obs-2",
    set: "adult",
    type: "obs-or-judgment",
    prompt: "You joined the call at 10:05 today.",
    options: ["Observation", "Judgment"],
    answer: "Observation",
    explanation: "A time and an action. A camera could record it.",
  },
  {
    id: "rv-a-obs-3",
    set: "adult",
    type: "obs-or-judgment",
    prompt: "You don't care about my project.",
    options: ["Observation", "Judgment"],
    answer: "Judgment",
    explanation: "“Don't care” guesses at what is going on inside someone. An observation would be “You haven't asked about the project this week.”",
  },
  {
    id: "rv-a-feeling-1",
    set: "adult",
    type: "feeling-or-thought",
    prompt: "I feel ignored.",
    options: ["Feeling", "Thought about what someone did"],
    answer: "Thought about what someone did",
    explanation: "“Ignored” describes what you think happened to you. Underneath it may be “lonely” or “disappointed.”",
  },
  {
    id: "rv-a-feeling-2",
    set: "adult",
    type: "feeling-or-thought",
    prompt: "I feel manipulated.",
    options: ["Feeling", "Thought about what someone did"],
    answer: "Thought about what someone did",
    explanation: "“Manipulated” judges what they intended. A feeling word for the same moment could be “uneasy” or “wary.”",
  },
  {
    id: "rv-a-feeling-3",
    set: "adult",
    type: "feeling-or-thought",
    prompt: "I feel discouraged.",
    options: ["Feeling", "Thought about what someone did"],
    answer: "Feeling",
    explanation: "“Discouraged” names an emotion in you and makes no claim about them.",
  },
  {
    id: "rv-a-need-1",
    set: "adult",
    type: "need-behind",
    prompt: "I feel frustrated when my plans keep changing.",
    options: ["Predictability", "Fun", "Contribution"],
    answer: "Predictability",
    explanation: "“Plans keep changing” points at wanting to know what comes next: predictability.",
  },
  {
    id: "rv-a-need-2",
    set: "adult",
    type: "need-behind",
    prompt: "I feel lonely at work, even with people around.",
    options: ["Belonging", "Rest", "Learning"],
    answer: "Belonging",
    explanation: "“Lonely … even with people around” points at belonging: feeling part of something, not just being near people.",
  },
  {
    id: "rv-a-need-3",
    set: "adult",
    type: "need-behind",
    prompt: "I feel exhausted after back-to-back meetings all day.",
    options: ["Rest", "Respect", "Choice"],
    answer: "Rest",
    explanation: "“Exhausted” after “back-to-back meetings all day” points at rest.",
  },
  {
    id: "rv-a-request-1",
    set: "adult",
    type: "make-it-a-request",
    prompt: "You never pull your weight on this team.",
    options: ["Step up more.", "Could you take the Thursday release checklist by Wednesday noon?", "Stop being so careless with the work."],
    answer: "Could you take the Thursday release checklist by Wednesday noon?",
    explanation: "“Never pull your weight” is a verdict. The doable version names a task and a time, and leaves room for a no.",
  },
  {
    id: "rv-a-request-2",
    set: "adult",
    type: "make-it-a-request",
    prompt: "You keep making decisions without me.",
    options: ["Respect my role here.", "Would you check with me before changing the shared schedule?", "Quit going rogue."],
    answer: "Would you check with me before changing the shared schedule?",
    explanation: "“Respect my role” and “going rogue” are judgments. The request names one action and a clear yes or no.",
  },
  {
    id: "rv-a-request-3",
    set: "adult",
    type: "make-it-a-request",
    prompt: "You're so rude when you interrupt.",
    options: ["Show some courtesy.", "Would you let me finish my sentence before you respond?", "Stop being so rude."],
    answer: "Would you let me finish my sentence before you respond?",
    explanation: "“Show some courtesy” and “rude” are labels. The request names the exact moment and is easy to say yes or no to.",
  },
];

export function cardsForSet(set: CardSet): ReviewCard[] {
  return REVIEW_CARDS.filter((c) => c.set === set);
}
