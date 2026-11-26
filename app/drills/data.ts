import type { AgeMode } from "@/lib/age-mode";
import type { ComponentId } from "@/lib/nvc-data";

/**
 * Translation drills: learners rewrite a blaming sentence into a connecting one.
 * Edit the words here, not in the UI.
 *
 * `hints` is a ladder for the whole sentence, from gentle (1) to more specific (3).
 * The learner reveals one at a time, and only if they ask. Keep each hint short.
 *
 * `partHints` says what to write for each of the four parts. The page adds the small
 * joining words ("When", "I feel", "because I need", "Would you be willing to") in step-by-step mode.
 *
 * `example` is one connecting answer. It stays hidden until the learner asks for it.
 *
 * Hints and example are written so they work for the age group in `audience`.
 */
export type Drill = {
  id: string;
  audience: "kid" | "adult"; // teens get the adult drills
  title: string;
  emoji: string;
  blame: string; // the blaming sentence
  context: string; // one line of setting
  hints: [string, string, string]; // gentle → more specific, shown one at a time
  partHints: Record<ComponentId, string>;
  example: string; // one connecting answer
};

export const DRILLS: Drill[] = [
  {
    id: "phone-listening",
    audience: "adult",
    title: "Eyes on the phone",
    emoji: "📱",
    blame: "You never listen to me!",
    context: "You're telling your partner about your day, and they keep scrolling on their phone.",
    hints: [
      "What would a camera have seen? Describe what you saw or heard, not what it meant.",
      "Try starting with “When I saw you looking at your phone…”",
      "Name one feeling word, like lonely or hurt. Then name what you need, like to feel connected.",
    ],
    partHints: {
      observation: "Write only what you saw or heard, like “you're looking at your phone while I'm talking.” Leave out “never” and “always.”",
      feeling: "Write one feeling word, like lonely, hurt, or disappointed. “I feel like you don't care” is a thought, so skip it.",
      need: "Write what matters to you, like “to feel connected to you” or “to be heard.”",
      request: "Write the ask itself, like “put your phone down for ten minutes so we can talk.”",
    },
    example:
      "When I'm telling you about my day and you're looking at your phone, I feel lonely, because I need to feel connected to you. Would you be willing to put your phone down for ten minutes so we can talk?",
  },
  {
    id: "sloppy-report",
    audience: "adult",
    title: "The sloppy report",
    emoji: "📄",
    blame: "This report is sloppy, again.",
    context: "A coworker sent you a report with typos and missing totals. It's the second time this month.",
    hints: [
      "What would a camera have seen on the page? Describe the totals and the typos, and leave out the judgment.",
      "Try starting with “When I saw the totals were missing…”",
      "Name one feeling word, like worried or frustrated. Then name what you need, like accuracy.",
    ],
    partHints: {
      observation: "Describe what's on the page, like “the totals are missing and there are typos on pages two and three.” Leave out “sloppy.”",
      feeling: "Write one feeling word, like worried, frustrated, or tired.",
      need: "Write what matters to you, like “accuracy,” “trust in our work,” or “to share work we're proud of.”",
      request: "Write the ask itself, like “check the totals and run a spell-check before you send the next one.”",
    },
    example:
      "When the report came back with missing totals and typos, and this is the second time this month, I feel worried, because I need our work to be accurate enough to share with clients. Would you be willing to check the totals and run a spell-check before you send the next one?",
  },
  {
    id: "markers",
    audience: "kid",
    title: "The markers",
    emoji: "🖍️",
    blame: "You're so mean, you took my markers!",
    context: "It's art time. A friend took the markers you were using without asking.",
    hints: [
      "What would a camera have seen? Think about what happened with the markers.",
      "Try starting with “When I saw you take my markers…”",
      "Name one feeling word, like sad, mad, or upset.",
    ],
    partHints: {
      observation: "Write what you saw, like “you took my markers while I was coloring.” Leave out “mean.”",
      feeling: "How do you feel inside? Write one word, like sad, mad, or upset.",
      need: "What matters to you? Write it simply, like “to be treated fairly” or “to finish my picture.”",
      request: "What would you like them to do? Write it like “ask me first next time.”",
    },
    example:
      "When you took my markers while I was still coloring, I feel upset, because I need to be treated fairly and finish my picture. Would you be willing to ask me first next time?",
  },
  {
    id: "swing-turn",
    audience: "kid",
    title: "The swing",
    emoji: "🛝",
    blame: "You're so selfish, you never share!",
    context: "At the playground, your sister won't let you have a turn on the swing.",
    hints: [
      "What would a camera have seen at the swings?",
      "Try starting with “When I saw you…”",
      "Name one feeling word, like sad, left out, or grumpy.",
    ],
    partHints: {
      observation: "Write what happened, like “you didn't let me have a turn on the swing.” Leave out “selfish.”",
      feeling: "How do you feel inside? Write one word, like sad, left out, or grumpy.",
      need: "What matters to you? Write it simply, like “fun” or “to take turns.”",
      request: "What would you like them to do? Write it like “take turns with me, five minutes each.”",
    },
    example:
      "When you didn't let me have a turn on the swing, I feel sad, because I need fun and a fair turn too. Would you be willing to take turns with me, five minutes each?",
  },
];

export function drillById(id: string): Drill | undefined {
  return DRILLS.find((d) => d.id === id);
}

/** Kid mode sees kid drills. Teen and adult modes see the adult drills. */
export function drillsFor(mode: AgeMode): Drill[] {
  const audience = mode === "kid" ? "kid" : "adult";
  return DRILLS.filter((d) => d.audience === audience);
}
