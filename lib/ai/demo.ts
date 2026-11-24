import { ALL_FEELINGS, ALL_NEEDS, FAUX_FEELINGS } from "@/lib/nvc-data";
import type { Coaching } from "./schemas";

/**
 * Offline "demo mode" coach used when no ANTHROPIC_API_KEY is set.
 * Rough keyword rules, good enough to show how the feedback UI works.
 */
const JUDGMENT_WORDS = /\b(always|never|constantly|lazy|rude|selfish|inconsiderate|ridiculous|you're so|you are so|typical)\b/i;
const FAKE_FEELING = /\bfeel (like|that|as if)\b/i;
const NEED_WORDS = new RegExp(`\\b(need|needs|matters to me|important to me|value|${ALL_NEEDS.map((n) => n.word).join("|")})\\b`, "i");
const FEELING_WORDS = new RegExp(`\\b(${ALL_FEELINGS.map((f) => f.word).join("|")}|scared|upset|hurt|tired|glad|stressed|anxious)\\b`, "i");
const REQUEST_WORDS = /\b(would you|could you|are you willing|would it work|can we|how about|would you be open)\b/i;

export function demoCoach(text: string): Coaching {
  const hasJudgment = JUDGMENT_WORDS.test(text);
  const fakeFeeling = FAKE_FEELING.test(text);
  const faux = FAUX_FEELINGS.find((f) => new RegExp(`\\b${f.phrase}\\b`, "i").test(text));
  const hasFeeling = FEELING_WORDS.test(text) && !fakeFeeling;
  const hasNeed = NEED_WORDS.test(text);
  const hasRequest = REQUEST_WORDS.test(text) || /\?\s*$/.test(text.trim());
  const hasObservation = !hasJudgment && /\b(when|i saw|i noticed|i heard|yesterday|today|this morning|last|times?|days?)\b/i.test(text);

  return {
    observation: {
      present: hasObservation,
      note: hasJudgment
        ? "I'm hearing a word like “always” or a label. What exactly did you see or hear?"
        : hasObservation
          ? "Nice, that sounds like something a camera could record."
          : "Try starting with what actually happened: when, where, what was said or done.",
    },
    feeling: {
      present: hasFeeling,
      note: faux
        ? `“${faux.phrase}” is more of a thought about them. Maybe you feel ${faux.likelyFeelings.slice(0, 2).join(" or ")}?`
        : fakeFeeling
          ? "“I feel like…” usually leads to a thought. What emotion is in you?"
          : hasFeeling
            ? "You named a feeling. That helps the other person understand you."
            : "Could you add how you feel? For example frustrated, worried, or tired.",
    },
    need: {
      present: hasNeed,
      note: hasNeed ? "You connected it to something that matters to you." : "What do you need here? Maybe rest, respect, or understanding?",
    },
    request: {
      present: hasRequest,
      note: hasRequest ? "That's a clear ask they could say yes or no to." : "End with a doable ask, like “Would you be willing to…?”",
    },
    encouragement: "Thanks for trying this. Every attempt builds the habit.",
    suggestion:
      "When I see the dishes still in the sink after three days, I feel frustrated, because I need the kitchen to be usable. Would you be willing to wash them tonight?",
  };
}
