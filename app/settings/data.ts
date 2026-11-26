import type { AgeMode } from "@/lib/age-mode";
import type { Settings } from "@/lib/settings";

/** Plain-language options and copy for /settings. Edit wording here, not in the page. */

export const TEXT_SIZES: { value: Settings["textSize"]; label: string }[] = [
  { value: "md", label: "Normal" },
  { value: "lg", label: "Large" },
  { value: "xl", label: "Extra large" },
];

export const MOTION_OPTIONS: { value: Settings["motion"]; label: string }[] = [
  { value: "system", label: "Follow my device" },
  { value: "reduce", label: "Always reduce" },
];

export const AGE_MODES: { value: AgeMode; label: string; help: string }[] = [
  {
    value: "kid",
    label: "Kid (about 5 to 12)",
    help: "Turns off the AI chat, adds read-aloud and bigger pictures and words. Grown-up areas sit behind a quick check.",
  },
  {
    value: "teen",
    label: "Teen (13 to 17)",
    help: "Direct, respectful wording for teenagers. The AI coach is available.",
  },
  {
    value: "adult",
    label: "Adult (18 and up)",
    help: "Full wording for adults. This is the default.",
  },
];

export const DAYS_OPTIONS: { value: 3 | 5 | 7; label: string }[] = [
  { value: 3, label: "3 days" },
  { value: 5, label: "5 days" },
  { value: 7, label: "7 days" },
];

export const MINUTES_OPTIONS: { value: 3 | 5 | 10; label: string }[] = [
  { value: 3, label: "3 min" },
  { value: 5, label: "5 min" },
  { value: 10, label: "10 min" },
];

/** Shown under the comfort controls so people can see what they changed. */
export const PREVIEW_SENTENCE =
  "When the door slams, I feel nervous, because I need quiet and a sense of safety. Would you tell me what you saw?";

export const RHYTHM_NOTE = "Some people find trackers stressful. Turn it off anytime.";

export const ERASE_WARNING =
  "This removes your progress, practice history, settings and nickname from this browser. It cannot be undone.";
