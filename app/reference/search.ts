/**
 * Search for the Reference library. Pure functions, no React.
 * Builds one list of entries (feelings, needs, faux-feeling "thoughts", the four parts)
 * and scores everyday words against them, using synonyms.ts.
 */
import { COMPONENTS, FAUX_FEELINGS, FEELING_GROUPS, NEED_GROUPS } from "@/lib/nvc-data";
import { FAUX_KIDS, FEELING_NEEDS, FOUR_PARTS, NEED_NOTES } from "./data";
import { SYNONYMS } from "./synonyms";

export type EntryKind = "feeling" | "need" | "thought" | "part";
export type Bilingual = { adult: string; kid: string };

export type Entry = {
  key: string; // "feeling:lonely", "need:rest", "thought:ignored", "part:observation"
  kind: EntryKind;
  id: string;
  word: string;
  kidWord: string;
  emoji: string;
  href: string;
  explain: Bilingual;
  related: string[]; // entry keys
};

export type Hit = { entry: Entry; score: number };

/** What each result is called. The thought label is the wording the app promises. */
export const KIND_LABEL: Record<EntryKind, Bilingual> = {
  feeling: { adult: "Feeling", kid: "Feeling" },
  need: { adult: "Need", kid: "Something that matters" },
  thought: { adult: "Sounds like a feeling, but it’s a thought", kid: "Sounds like a feeling, but it’s a thought" },
  part: { adult: "Part", kid: "One of the four parts" },
};

const feelingEntries: Entry[] = FEELING_GROUPS.flatMap((g) =>
  g.feelings.map((f) => ({
    key: `feeling:${f.id}`,
    kind: "feeling" as const,
    id: f.id,
    word: f.word,
    kidWord: f.kidWord,
    emoji: f.emoji,
    href: `/reference/feelings#${f.id}`,
    explain: {
      adult: g.kind === "met" ? "Often shows up when needs are met." : "Often shows up when needs are not met.",
      kid: g.kind === "met" ? "This feeling comes when things are going well." : "This feeling comes when something you need is missing.",
    },
    related: (FEELING_NEEDS[f.id] ?? []).map((n) => `need:${n}`),
  })),
);

const needEntries: Entry[] = NEED_GROUPS.flatMap((g) =>
  g.needs.map((n) => ({
    key: `need:${n.id}`,
    kind: "need" as const,
    id: n.id,
    word: n.word,
    kidWord: n.kidWord,
    emoji: g.emoji,
    href: `/reference/needs#${n.id}`,
    explain: NEED_NOTES[n.id]?.explain ?? { adult: "", kid: "" },
    related: Object.entries(FEELING_NEEDS)
      .filter(([, needIds]) => needIds.includes(n.id))
      .map(([feelingId]) => `feeling:${feelingId}`),
  })),
);

const thoughtEntries: Entry[] = FAUX_FEELINGS.map((f) => ({
  key: `thought:${f.id}`,
  kind: "thought" as const,
  id: f.id,
  word: f.phrase,
  kidWord: f.phrase,
  emoji: "💭",
  href: "/reference/decoder",
  explain: { adult: f.whyFaux, kid: FAUX_KIDS[f.id] ?? f.whyFaux },
  related: [...f.likelyFeelings.map((id) => `feeling:${id}`), ...f.likelyNeeds.map((id) => `need:${id}`)],
}));

const partEntries: Entry[] = COMPONENTS.map((c) => ({
  key: `part:${c.id}`,
  kind: "part" as const,
  id: c.id,
  word: c.label,
  kidWord: c.kidLabel,
  emoji: c.emoji,
  href: `/reference/four-parts#part-${c.id}`,
  explain: FOUR_PARTS[c.id].explain,
  related: [],
}));

export const ENTRIES: Entry[] = [...feelingEntries, ...needEntries, ...thoughtEntries, ...partEntries];
const BY_KEY = new Map(ENTRIES.map((e) => [e.key, e]));

/** Look up an entry by its key, e.g. "feeling:lonely". Returns undefined if it no longer exists. */
export function entryByKey(key: string): Entry | undefined {
  return BY_KEY.get(key);
}

/** Lower case, no apostrophes or hyphens, other punctuation becomes a space. */
export function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/['’`-]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/* ---------- Index: every word and phrase that can match each entry ---------- */

const termWords = new Map<string, Set<string>>();
// Whole phrases. "own" is the entry's own name; "syn" comes from synonyms.ts (scored a little lower).
const ownPhrases = new Map<string, Set<string>>();
const synPhrases = new Map<string, Set<string>>();

for (const e of ENTRIES) {
  termWords.set(e.key, new Set([...normalizeText(e.word).split(" "), ...normalizeText(e.kidWord).split(" ")]));
  ownPhrases.set(e.key, new Set([normalizeText(e.word), normalizeText(e.kidWord)]));
  synPhrases.set(e.key, new Set());
}

for (const group of SYNONYMS) {
  for (const raw of group.words) {
    const phrase = normalizeText(raw);
    if (!phrase) continue;
    for (const id of group.ids) {
      for (const e of ENTRIES) {
        if (e.id !== id) continue;
        phrase.split(" ").forEach((w) => termWords.get(e.key)?.add(w));
        synPhrases.get(e.key)?.add(phrase);
      }
    }
  }
}

/* ---------- Scoring ---------- */

// Words that carry no meaning in a search like "I feel left out".
const STOP = new Set([
  "i", "im", "am", "a", "an", "the", "and", "or", "to", "of", "so", "is", "it", "feel", "feels", "me", "my",
  "be", "that", "this", "when", "we", "you", "they", "he", "she", "at", "do", "was", "are", "been", "very", "really", "just",
]);

function editDistance(a: string, b: string): number {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diag + (a[i - 1] === b[j - 1] ? 0 : 1));
      diag = tmp;
    }
  }
  return prev[b.length];
}

/** Score one typed word against an entry's words. Exact > prefix > typo > inside a word. */
function tokenScore(token: string, words: Set<string>): number {
  let best = 0;
  for (const w of words) {
    if (w === token) return 70;
    if (token.length >= 2 && w.startsWith(token)) best = Math.max(best, 45);
    else if (token.length >= 5 && w.length >= 4 && Math.abs(w.length - token.length) <= 1 && editDistance(w, token) <= 1) {
      best = Math.max(best, 40);
    } else if (token.length >= 3 && w.includes(token)) best = Math.max(best, 25);
  }
  return best;
}

function hasPhrase(phrases: Set<string> | undefined, padded: string): boolean {
  for (const p of phrases ?? []) if (p && padded.includes(` ${p} `)) return true;
  return false;
}

/**
 * Find entries for what someone typed. Forgiving: ignores case and punctuation,
 * matches partial words and one-letter typos, and uses everyday synonyms.
 * Returns the best matches first.
 */
export function searchEntries(raw: string, limit = 12): Hit[] {
  const q = normalizeText(raw);
  if (!q) return [];
  const tokens = q.split(" ").filter((t) => t.length >= 2 && !STOP.has(t));
  const padded = ` ${q} `;
  const hits: Hit[] = [];

  for (const e of ENTRIES) {
    const words = termWords.get(e.key) ?? new Set<string>();
    let score = 0;
    for (const t of tokens) score += tokenScore(t, words);
    // A whole phrase like "left out" or "angry" is a strong signal.
    // The entry's own name counts most, so "ignored" finds the thought before the need it links to.
    if (hasPhrase(ownPhrases.get(e.key), padded)) score += 100;
    else if (hasPhrase(synPhrases.get(e.key), padded)) score += 80;
    if (score >= 40) hits.push({ entry: e, score });
  }

  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}
