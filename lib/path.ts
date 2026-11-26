import type { AgeMode } from "./age-mode";
import { readJSON } from "./local-store";

/**
 * The learning path: one suggested order through the whole app, grouped into units.
 * Nothing is locked (autonomy matters for motivation); the path just highlights "next up".
 * Each step points at an existing activity by the id its page passes to markComplete().
 */
export type StepKind = "lesson" | "game" | "story" | "drill" | "practice" | "mission" | "kids" | "reflect" | "review" | "checkin";

export type PathStep = {
  activityId: string;
  href: string;
  title: string;
  kidTitle?: string;
  emoji: string;
  kind: StepKind;
  minutes: number;
  /** Which age modes see this step. Omit = everyone. */
  ages?: AgeMode[];
};

export type PathUnit = {
  id: string;
  title: string;
  kidTitle: string;
  emoji: string;
  goal: string;
  kidGoal: string;
  steps: PathStep[];
};

const ADULTISH: AgeMode[] = ["teen", "adult"];
const KID: AgeMode[] = ["kid"];

export const PATH_UNITS: PathUnit[] = [
  {
    id: "notice",
    title: "Notice what happened",
    kidTitle: "What I saw",
    emoji: "👀",
    goal: "Describe a moment like a camera would, without blame.",
    kidGoal: "Say what you saw and heard.",
    steps: [
      { activityId: "learn/observations", href: "/learn/observations", title: "Lesson: Observations", kidTitle: "Lesson: Camera eyes", emoji: "📘", kind: "lesson", minutes: 4 },
      { activityId: "games/obs-vs-judgment", href: "/games/obs-vs-judgment", title: "Game: Observation or judgment?", kidTitle: "Game: Camera or story?", emoji: "🎯", kind: "game", minutes: 2 },
      { activityId: "stories/playground", href: "/stories/playground", title: "Story: The playground", emoji: "🎭", kind: "story", minutes: 3, ages: KID },
      { activityId: "reflect/missions/camera-eyes", href: "/reflect/missions", title: "Real-life mission: Camera eyes", emoji: "🚀", kind: "mission", minutes: 1 },
    ],
  },
  {
    id: "feel",
    title: "Name the feeling",
    kidTitle: "How I feel",
    emoji: "💛",
    goal: "Find precise feeling words, and tell feelings from thoughts.",
    kidGoal: "Find the feeling word inside you.",
    steps: [
      { activityId: "learn/feelings", href: "/learn/feelings", title: "Lesson: Feelings", emoji: "📘", kind: "lesson", minutes: 4 },
      { activityId: "checkin/daily", href: "/checkin", title: "Check in with yourself", kidTitle: "How do I feel today?", emoji: "🌡️", kind: "checkin", minutes: 1 },
      { activityId: "games/feeling-vs-thought", href: "/games/feeling-vs-thought", title: "Game: Feeling or thought?", emoji: "🎯", kind: "game", minutes: 2 },
      { activityId: "kids/faces", href: "/kids/faces", title: "Feelings faces", emoji: "😊", kind: "kids", minutes: 2, ages: KID },
    ],
  },
  {
    id: "need",
    title: "Find the need",
    kidTitle: "What I need",
    emoji: "🌱",
    goal: "Connect each feeling to the need underneath it.",
    kidGoal: "Find what you need under the feeling.",
    steps: [
      { activityId: "learn/needs", href: "/learn/needs", title: "Lesson: Needs", emoji: "📘", kind: "lesson", minutes: 4 },
      { activityId: "kids/body", href: "/kids/body", title: "Body check-in", emoji: "🎈", kind: "kids", minutes: 2, ages: KID },
      { activityId: "review/session", href: "/review", title: "Quick review", emoji: "🔁", kind: "review", minutes: 2 },
      { activityId: "reflect/missions/feelings-guess", href: "/reflect/missions", title: "Real-life mission: Guess a feeling", emoji: "🚀", kind: "mission", minutes: 1 },
    ],
  },
  {
    id: "ask",
    title: "Make a request",
    kidTitle: "Ask kindly",
    emoji: "🙏",
    goal: "Ask for something clear and doable, not a demand.",
    kidGoal: "Ask for something small and clear.",
    steps: [
      { activityId: "learn/requests", href: "/learn/requests", title: "Lesson: Requests", emoji: "📘", kind: "lesson", minutes: 4 },
      { activityId: "drills/markers", href: "/drills/markers", title: "Say it kindly: The markers", emoji: "🔁", kind: "drill", minutes: 3, ages: KID },
      { activityId: "drills/phone-listening", href: "/drills/phone-listening", title: "Drill: Phone at dinner", emoji: "🔁", kind: "drill", minutes: 3, ages: ADULTISH },
      { activityId: "drills/sloppy-report", href: "/drills/sloppy-report", title: "Drill: The sloppy report", emoji: "🔁", kind: "drill", minutes: 3, ages: ["adult"] },
    ],
  },
  {
    id: "together",
    title: "Put it all together",
    kidTitle: "All together",
    emoji: "🤝",
    goal: "Use all four parts in a real conversation, and listen for theirs.",
    kidGoal: "Use all four steps with someone you love.",
    steps: [
      { activityId: "stories/dinner-phone", href: "/stories/dinner-phone", title: "Story: Phone at dinner", emoji: "🎭", kind: "story", minutes: 3, ages: ADULTISH },
      { activityId: "practice/roommate-dishes", href: "/practice/roommate-dishes", title: "Practice with Sam (AI)", emoji: "💬", kind: "practice", minutes: 5, ages: ADULTISH },
      { activityId: "kids/together", href: "/kids/together", title: "Do it together (with a grown-up)", emoji: "👨‍👧", kind: "kids", minutes: 5, ages: KID },
      { activityId: "drills/swing-turn", href: "/drills/swing-turn", title: "Say it kindly: Swing turn", emoji: "🔁", kind: "drill", minutes: 3, ages: KID },
      { activityId: "reflect/journal", href: "/reflect/journal", title: "Reflect in your journal", kidTitle: "Draw or write about today", emoji: "📓", kind: "reflect", minutes: 3 },
    ],
  },
];

export function stepsFor(unit: PathUnit, ageMode: AgeMode): PathStep[] {
  return unit.steps.filter((s) => !s.ages || s.ages.includes(ageMode));
}

export function unitsFor(ageMode: AgeMode) {
  return PATH_UNITS.map((u) => ({ ...u, steps: stepsFor(u, ageMode) })).filter((u) => u.steps.length > 0);
}

/** First step in path order that isn't done yet, or null when everything is finished. */
/** A real-life mission with a saved "When…, I will…" plan is in progress: it finishes on a later day. */
function missionPlanned(step: PathStep): boolean {
  if (step.kind !== "mission" || typeof window === "undefined") return false;
  const plans = readJSON<Record<string, unknown>>("nvc.mission-plans", {});
  return Boolean(plans[step.activityId.replace("reflect/missions/", "")]);
}

export function nextStep(ageMode: AgeMode, isDone: (id: string) => boolean): { unit: PathUnit; step: PathStep } | null {
  for (const unit of unitsFor(ageMode)) {
    const step = unit.steps.find((s) => !isDone(s.activityId) && !missionPlanned(s));
    if (step) return { unit, step };
  }
  return null;
}

export function unitProgress(unit: PathUnit, isDone: (id: string) => boolean) {
  const done = unit.steps.filter((s) => isDone(s.activityId)).length;
  return { done, total: unit.steps.length };
}
