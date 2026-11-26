/**
 * Content for the /checkin screen. Edit the words here, not in the page.
 *
 * Shape: four quadrants on two axes (energy high/low x pleasant/unpleasant).
 * Feeling words reuse FEELING_GROUPS from lib/nvc-data.ts where they fit,
 * and add a few finer-grained words (research: naming feelings precisely
 * builds emotional granularity).
 *
 * Hard feelings are welcome. Nothing here scores or judges a check-in.
 */
import { feelingById, needById } from "@/lib/nvc-data";

export type QuadrantId = "stormy" | "fizzy" | "droopy" | "cozy";

export type CheckinFeeling = { id: string; word: string; kidWord: string; emoji: string };

export type Quadrant = {
  id: QuadrantId;
  high: boolean; // high energy (top row) or low energy (bottom row)
  pleasant: boolean; // pleasant (right column) or unpleasant (left column)
  emoji: string;
  label: string; // adult label
  kidLabel: string; // kid label, faces and simple words
  feelings: CheckinFeeling[]; // adult/teen list, about 8
  kidFeelings: CheckinFeeling[]; // kid list, about 4 (subset of the adult list)
};

/** Stored check-in. Feelings are feeling ids, need is a need id or null ("not sure"). */
export type Checkin = {
  id: string;
  at: string; // ISO time
  quadrant: QuadrantId;
  feelings: string[];
  need: string | null;
  note?: string; // adults and teens only; stays on this device
};

/** Reuse a feeling from the shared core list so wording stays consistent across the app. */
function core(id: string): CheckinFeeling {
  const f = feelingById(id);
  if (!f) throw new Error(`Unknown feeling id in checkin data: ${id}`);
  return { id: f.id, word: f.word, kidWord: f.kidWord, emoji: f.emoji };
}

/** Finer-grained words that the core list does not have yet. */
function extra(id: string, word: string, kidWord: string, emoji: string): CheckinFeeling {
  return { id, word, kidWord, emoji };
}

const tense = extra("tense", "tense", "tight", "😣");
const impatient = extra("impatient", "impatient", "can't wait", "😑");
const playful = extra("playful", "playful", "silly", "😜");
const energized = extra("energized", "energized", "buzzing", "⚡");
const proud = extra("proud", "proud", "proud", "😊");
const hopeful = extra("hopeful", "hopeful", "hopeful", "🌤️");
const curious = extra("curious", "curious", "curious", "🧐");
const tired = extra("tired", "tired", "sleepy", "🥱");
const drained = extra("drained", "drained", "worn out", "😩");
const bored = extra("bored", "bored", "blah", "😐");
const discouraged = extra("discouraged", "discouraged", "stuck", "😓");
const heavy = extra("heavy", "heavy", "heavy", "☁️");
const peaceful = extra("peaceful", "peaceful", "peaceful", "🕊️");
const relaxed = extra("relaxed", "relaxed", "chill", "😎");
const cozy = extra("cozy", "cozy", "snug", "🧸");
const thoughtful = extra("thoughtful", "thoughtful", "thinking", "🤔");
const safe = extra("safe", "safe", "safe", "🏡");

export const QUADRANTS: Quadrant[] = [
  {
    id: "stormy",
    high: true,
    pleasant: false,
    emoji: "⛈️",
    label: "Wired & uncomfortable",
    kidLabel: "Stormy",
    feelings: [core("angry"), core("frustrated"), core("annoyed"), core("worried"), core("nervous"), core("overwhelmed"), tense, impatient],
    kidFeelings: [core("angry"), core("annoyed"), core("worried"), core("overwhelmed")],
  },
  {
    id: "fizzy",
    high: true,
    pleasant: true,
    emoji: "🫧",
    label: "Energized & pleasant",
    kidLabel: "Fizzy & happy",
    feelings: [core("excited"), core("happy"), core("grateful"), proud, playful, energized, hopeful, curious],
    kidFeelings: [core("excited"), core("happy"), proud, playful],
  },
  {
    id: "droopy",
    high: false,
    pleasant: false,
    emoji: "🌧️",
    label: "Drained & heavy",
    kidLabel: "Droopy",
    feelings: [core("sad"), core("lonely"), core("disappointed"), tired, drained, bored, discouraged, heavy],
    kidFeelings: [core("sad"), core("lonely"), core("disappointed"), tired],
  },
  {
    id: "cozy",
    high: false,
    pleasant: true,
    emoji: "🌤️",
    label: "Calm & pleasant",
    kidLabel: "Calm & cozy",
    feelings: [core("calm"), core("content"), core("relieved"), peaceful, relaxed, cozy, thoughtful, safe],
    kidFeelings: [core("calm"), core("content"), core("relieved"), relaxed],
  },
];

/** Every feeling in the check-in, looked up by id (for labels on saved check-ins). */
const ALL_CHECKIN_FEELINGS = QUADRANTS.flatMap((q) => q.feelings);
export function feelingLookup(id: string): CheckinFeeling | undefined {
  return ALL_CHECKIN_FEELINGS.find((f) => f.id === id);
}

/** Names the needs from NEED_GROUPS; this list just holds the tiny suggestions tied to each need. */
export const NEED_TIPS: Record<string, { adult: string; kid: string }> = {
  belonging: { adult: "Send one small hello to someone you feel close to.", kid: "Ask someone to play or sit with you." },
  understanding: { adult: "Tell one person one thing you wish they understood about you.", kid: "Tell a grown-up, \"I want you to know...\"" },
  respect: { adult: "Name one boundary you'd like honored, in a single sentence.", kid: "Ask for what you need in a calm voice." },
  choice: { adult: "Pick one small thing you get to decide today.", kid: "Choose one small thing for yourself today." },
  independence: { adult: "Take on one task you can finish without help.", kid: "Try one thing by yourself first." },
  rest: { adult: "Give yourself ten quiet minutes, with no screen.", kid: "Take a rest break with something quiet." },
  fun: { adult: "Do one thing today just because it's enjoyable.", kid: "Find one fun thing to do for five minutes." },
  ease: { adult: "Shorten or drop one item on today's list.", kid: "Pick the easiest job first." },
  security: { adult: "Name one thing that feels steady right now.", kid: "Tell a grown-up you trust how you feel." },
  predictability: { adult: "Write down the next step so the day feels clearer.", kid: "Look at the plan for today together." },
  contribution: { adult: "Offer one small help to someone today.", kid: "Help with one small job." },
  learning: { adult: "Spend ten minutes on something you want to understand.", kid: "Learn one new thing today." },
};

export const NOT_SURE_TIP = { adult: "Notice where you feel this in your body, and take one slow breath.", kid: "Take three slow breaths." };

export function needName(id: string | null, kid: boolean): string {
  if (!id) return "Not sure yet";
  const n = needById(id);
  if (!n) return id;
  return kid ? n.kidWord : n.word;
}

export function feelingNames(ids: string[], kid: boolean): string {
  return ids
    .map((id) => {
      const f = feelingLookup(id);
      return f ? (kid ? f.kidWord : f.word) : id;
    })
    .join(" and ");
}

/** Reflection line for the done screen, plus one tiny suggestion tied to the need. */
export function buildReflection(entry: Pick<Checkin, "quadrant" | "feelings" | "need">, kid: boolean): { text: string; tip: string } {
  const pleasant = QUADRANTS.find((q) => q.id === entry.quadrant)?.pleasant ?? false;
  const feels = feelingNames(entry.feelings, kid);
  const need = entry.need ? needById(entry.need) : undefined;
  const tip = (entry.need && NEED_TIPS[entry.need]?.[kid ? "kid" : "adult"]) || NOT_SURE_TIP[kid ? "kid" : "adult"];

  if (!need) {
    return { text: `You're feeling ${feels}. You don't have to know what you need yet, and that's okay.`, tip };
  }
  const word = kid ? need.kidWord : need.word;
  if (kid) {
    return { text: `You're feeling ${feels}, maybe because ${word} matters to you${pleasant ? " right now" : ""}.`, tip };
  }
  return {
    text: pleasant
      ? `You're feeling ${feels}, maybe because your need for ${word} is being met.`
      : `You're feeling ${feels}, maybe because you need ${word}.`,
    tip,
  };
}
