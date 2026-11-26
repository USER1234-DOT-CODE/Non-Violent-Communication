import type { SafetyNotice } from "./schemas";

/**
 * A simple first-line safety screen that runs before any AI call.
 * It is deliberately cautious: when in doubt, stop role-play and show resources.
 * The AI model also flags concerns (safety_concern) as a second layer.
 */
const CRISIS_PATTERNS = [
  /\bkill (myself|me)\b/i,
  /\b(suicide|suicidal)\b/i,
  /\bself[- ]?harm\b/i,
  /\bhurt(ing)? myself\b/i,
  /\bwant to die\b/i,
  /\b(hits?|hitting|beats?|beating|chokes?|choking) me\b/i,
  /\b(abuse|abusing|abused|abusive)\b/i,
  /\bafraid (he|she|they)('ll| will) hurt\b/i,
  /\bnot safe at home\b/i,
];

export function screenForCrisis(text: string): boolean {
  return CRISIS_PATTERNS.some((re) => re.test(text));
}

export const SAFETY_NOTICE: SafetyNotice = {
  message:
    "It sounds like something serious may be happening. Your safety comes first, and this practice tool isn't the right place for it. Please reach out to someone who can help right now.",
  resources: [
    { label: "In immediate danger", detail: "Call your local emergency number (911 in the US)." },
    { label: "US: Suicide & Crisis Lifeline", detail: "Call or text 988" },
    { label: "US: Domestic Violence Hotline", detail: "1-800-799-7233, or text START to 88788" },
    { label: "Kids & teens (US): Childhelp", detail: "1-800-422-4453" },
    { label: "Being bullied or threatened", detail: "Tell a trusted adult: a parent, teacher, or school counselor." },
    { label: "Outside the US", detail: "Search “crisis line” plus your country, or tell a trusted adult." },
  ],
};
