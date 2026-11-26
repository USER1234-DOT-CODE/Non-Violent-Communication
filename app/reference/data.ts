/**
 * Content for the Reference library. Edit wording here, not in the pages.
 * Each text has an adult version and a kid version. Kid versions use simpler words.
 * Ids must match lib/nvc-data.ts (needs, faux feelings, the four parts).
 */
import type { ComponentId } from "@/lib/nvc-data";

type Bilingual = { adult: string; kid: string };

/* ---------- Needs: one short explanation and one "need vs strategy" example each ---------- */

export type NeedNote = {
  explain: Bilingual;
  strategy: Bilingual; // one way to meet this need (a strategy, not the need itself)
};

export const NEED_NOTES: Record<string, NeedNote> = {
  belonging: {
    explain: { adult: "Feeling part of something and welcome as you are.", kid: "Wanting to be part of the group." },
    strategy: { adult: "Invite someone to join you for lunch.", kid: "Ask a friend to join your game." },
  },
  understanding: {
    explain: { adult: "Wanting to be understood, and to understand others.", kid: "Wanting people to get what you mean." },
    strategy: { adult: "Ask, “Did I get that right?” and wait for the answer.", kid: "Say, “So you mean…?” to check." },
  },
  respect: {
    explain: { adult: "Feeling that your worth and effort are seen and honored.", kid: "Wanting people to treat you fairly." },
    strategy: { adult: "Ask for a turn to finish speaking.", kid: "Ask for a turn to talk." },
  },
  choice: {
    explain: { adult: "Having a say in what you do and how you do it.", kid: "Getting to pick something yourself." },
    strategy: { adult: "Offer two options you are both happy with.", kid: "Pick between two snacks." },
  },
  independence: {
    explain: { adult: "Being able to do things on your own terms.", kid: "Doing it by myself." },
    strategy: { adult: "Try the task first, then ask for help if you need it.", kid: "Try it on my own first." },
  },
  rest: {
    explain: { adult: "Time to recharge your body and mind.", kid: "Time to slow down." },
    strategy: { adult: "Take a 20-minute quiet break before dinner.", kid: "Lie down with a book for a bit." },
  },
  fun: {
    explain: { adult: "Play, enjoyment and lightness.", kid: "Playing and laughing." },
    strategy: { adult: "Put on a favorite song while you cook.", kid: "Play tag with your sibling." },
  },
  ease: {
    explain: { adult: "Things flowing without too much struggle.", kid: "Things not being too hard." },
    strategy: { adult: "Split a big chore into three small steps.", kid: "Do one small step at a time." },
  },
  security: {
    explain: { adult: "Feeling safe in body, home, relationships and money.", kid: "Feeling safe and protected." },
    strategy: { adult: "Keep a spare key with a trusted neighbor.", kid: "Stay close to a grown-up at the store." },
  },
  predictability: {
    explain: { adult: "Knowing roughly what comes next.", kid: "Knowing what will happen next." },
    strategy: { adult: "Post the week’s plan on the fridge.", kid: "Use a picture schedule for the day." },
  },
  contribution: {
    explain: { adult: "Feeling that your effort makes a difference.", kid: "Feeling like your help matters." },
    strategy: { adult: "Volunteer to do the dishes after dinner.", kid: "Help set the table." },
  },
  learning: {
    explain: { adult: "Growing, trying new things and understanding more.", kid: "Learning something new." },
    strategy: { adult: "Sign up for one beginner class this month.", kid: "Practice a new trick every day." },
  },
};

/* ---------- Faux-feelings decoder: kid-friendly reason ---------- */

export const FAUX_KIDS: Record<string, string> = {
  ignored: "This word tells what someone did to you. It doesn’t tell how you feel inside.",
  disrespected: "This word is a judgment about someone. Under it there is often a feeling, and a need.",
};

/* ---------- The four parts: two examples each ---------- */

export type PartPair = { insteadOf: string; tryThis: string };
export type PartNote = {
  explain: Bilingual;
  examples: [{ adult: PartPair; kid: PartPair }, { adult: PartPair; kid: PartPair }];
};

export const FOUR_PARTS: Record<ComponentId, PartNote> = {
  observation: {
    explain: {
      adult: "Say what happened, like a camera would record it. Leave out judgments and labels.",
      kid: "Say what you saw or heard, like a camera. No name-calling.",
    },
    examples: [
      {
        adult: { insteadOf: "You never listen to me.", tryThis: "You were looking at your phone when I started talking." },
        kid: { insteadOf: "You’re so mean!", tryThis: "You said ‘no’ before I finished." },
      },
      {
        adult: { insteadOf: "You’re so messy.", tryThis: "There are three cups on the couch since Monday." },
        kid: { insteadOf: "You’re a slob!", tryThis: "Your shoes are in the hallway." },
      },
    ],
  },
  feeling: {
    explain: {
      adult: "Name the emotion inside you. Feelings are yours, not a verdict on the other person.",
      kid: "Say how you feel inside, like sad or happy.",
    },
    examples: [
      {
        adult: { insteadOf: "I feel ignored.", tryThis: "I feel lonely." },
        kid: { insteadOf: "I feel like nobody cares.", tryThis: "I feel sad." },
      },
      {
        adult: { insteadOf: "I feel like a failure.", tryThis: "I feel discouraged." },
        kid: { insteadOf: "I feel stupid.", tryThis: "I feel frustrated." },
      },
    ],
  },
  need: {
    explain: {
      adult: "Name what matters to you underneath the feeling. A need is not a specific thing to do.",
      kid: "Say what you need or what matters to you.",
    },
    examples: [
      {
        adult: { insteadOf: "You need to stop making plans without me.", tryThis: "I need to be included in plans." },
        kid: { insteadOf: "You never let me play!", tryThis: "I need to play too." },
      },
      {
        adult: { insteadOf: "I need you to be more careful.", tryThis: "I need to feel safe when we’re driving." },
        kid: { insteadOf: "You’re not careful!", tryThis: "I need to feel safe on the stairs." },
      },
    ],
  },
  request: {
    explain: {
      adult: "Ask for something specific and doable, in the present. Make it easy to say no.",
      kid: "Ask for one clear thing. It’s okay if they say no.",
    },
    examples: [
      {
        adult: { insteadOf: "Stop being so careless.", tryThis: "Would you text me when you’re running late?" },
        kid: { insteadOf: "Stop yelling!", tryThis: "Could you use a quieter voice for a minute?" },
      },
      {
        adult: { insteadOf: "Don’t ever do that again.", tryThis: "Could we agree you’ll ask before borrowing my things?" },
        kid: { insteadOf: "Go away.", tryThis: "Would you play somewhere else for ten minutes?" },
      },
    ],
  },
};

/* ---------- Feelings to the needs often underneath (need ids from lib/nvc-data.ts) ---------- */

export const FEELING_NEEDS: Record<string, string[]> = {
  calm: ["rest", "ease"],
  relieved: ["ease", "security"],
  content: ["belonging", "ease"],
  happy: ["fun", "belonging"],
  grateful: ["contribution", "belonging"],
  excited: ["fun", "learning"],
  sad: ["belonging", "understanding"],
  lonely: ["belonging", "understanding"],
  disappointed: ["predictability", "respect"],
  worried: ["security", "predictability"],
  nervous: ["security", "predictability"],
  overwhelmed: ["rest", "ease"],
  frustrated: ["choice", "ease"],
  annoyed: ["respect", "understanding"],
  angry: ["respect", "choice"],
};

/* ---------- Pocket card: the feelings and request starters printed on the card ---------- */

/** Six feelings that show up when needs are met, six when they are not. Ids from lib/nvc-data.ts. */
export const POCKET_MET = ["happy", "calm", "grateful", "excited", "content", "relieved"];
export const POCKET_UNMET = ["sad", "lonely", "worried", "frustrated", "overwhelmed", "angry"];

/** Three ways to start a request. Each is a starter the reader can finish. */
export const POCKET_REQUESTS: Bilingual[] = [
  { adult: "Would you be willing to…?", kid: "Would you…?" },
  { adult: "Could we try…?", kid: "Could you try…?" },
  { adult: "Would you tell me what you heard me say?", kid: "Can you tell me what you heard?" },
];
