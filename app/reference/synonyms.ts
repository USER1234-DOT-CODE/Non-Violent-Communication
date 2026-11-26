/**
 * Everyday words people actually type, mapped to Reference entries.
 * Each group: the words someone might use, and the entry ids they point to
 * (feelings, needs, faux feelings "thought", or the four parts).
 * Edit wording freely. Ids must match lib/nvc-data.ts or data.ts.
 */

export type SynonymGroup = { words: string[]; ids: string[] };

export const SYNONYMS: SynonymGroup[] = [
  // Anger and frustration
  { words: ["angry", "pissed", "pissed off", "furious", "livid", "fuming", "rage", "raging", "mad"], ids: ["angry", "frustrated"] },
  { words: ["annoyed", "irritated", "bugged", "bothered", "irked", "peeved", "grumpy"], ids: ["annoyed"] },
  { words: ["frustrated", "fed up", "exasperated", "stuck", "blocked"], ids: ["frustrated"] },
  { words: ["disgusted", "grossed out", "fed up with"], ids: ["annoyed", "angry"] },

  // Stress and worry
  { words: ["stressed", "stress", "stressing", "pressure", "swamped", "overloaded", "burned out", "burnt out"], ids: ["overwhelmed", "worried"] },
  { words: ["anxious", "anxiety", "nervous", "on edge", "uneasy", "tense", "panicky", "butterflies"], ids: ["nervous", "worried"] },
  { words: ["scared", "afraid", "fearful", "terrified", "frightened", "spooked"], ids: ["worried", "nervous"] },
  { words: ["worried", "concerned", "fretting", "uncertain"], ids: ["worried"] },
  { words: ["overwhelmed", "too much", "cant cope", "cannot cope"], ids: ["overwhelmed"] },

  // Sad and disappointed
  { words: ["sad", "down", "upset", "blue", "hurt", "crying", "heartbroken"], ids: ["sad"] },
  { words: ["disappointed", "let down", "bummed", "letdown", "bummer"], ids: ["disappointed"] },
  { words: ["hopeless", "defeated", "failure", "giving up", "useless feeling"], ids: ["disappointed", "sad"] },

  // Connection
  { words: ["lonely", "alone", "isolated", "by myself", "nobody"], ids: ["lonely", "belonging"] },
  { words: ["left out", "excluded", "not invited", "shut out", "ostracized", "forgotten", "left behind"], ids: ["lonely", "belonging"] },
  { words: ["jealous", "envious", "green with envy", "not fair that they"], ids: ["sad", "belonging"] },
  { words: ["accepted", "welcome", "loved", "cared for", "belong", "fit in"], ids: ["belonging"] },

  // Thoughts that sound like feelings
  { words: ["ignored", "ignore", "overlooked", "no one listens", "didnt listen", "not listened to", "brushed off", "invisible"], ids: ["ignored", "understanding"] },
  { words: ["disrespected", "disrespect", "dissed", "insulted", "talked down to", "treated like a baby"], ids: ["disrespected", "respect"] },
  { words: ["unfair", "not fair", "cheated", "treated unfairly", "picked on"], ids: ["respect"] },
  { words: ["bossed around", "controlled", "no say", "pushed around", "not allowed to choose", "forced", "made to"], ids: ["choice", "independence"] },

  // Calm, rest, fun, happy
  { words: ["calm", "relaxed", "chill", "peaceful", "at ease", "fine"], ids: ["calm", "content"] },
  { words: ["happy", "glad", "pleased", "yay", "joyful", "cheerful"], ids: ["happy"] },
  { words: ["thankful", "appreciative", "grateful", "blessed"], ids: ["grateful"] },
  { words: ["excited", "pumped", "hyped", "cant wait", "thrilled"], ids: ["excited"] },
  { words: ["tired", "exhausted", "worn out", "sleepy", "drained", "wiped out"], ids: ["rest"] },
  { words: ["bored", "boring", "meh", "dull", "nothing to do"], ids: ["fun"] },
  { words: ["hard", "too hard", "difficult", "struggling", "tough", "easy"], ids: ["ease"] },

  // Understanding, safety, predictability, help, learning
  { words: ["confused", "lost", "dont get it", "misunderstood", "unclear"], ids: ["understanding"] },
  { words: ["unsafe", "safe", "threatened", "in danger", "protected"], ids: ["security"] },
  { words: ["surprised", "plans changed", "schedule", "what's next", "whats next", "unexpected"], ids: ["predictability"] },
  { words: ["useless", "helpless", "pointless", "not needed", "unhelpful", "helping"], ids: ["contribution"] },
  { words: ["learn", "learning", "practice", "improve", "study"], ids: ["learning"] },

  // The four parts and common phrases
  { words: ["what happened", "facts", "observe", "camera", "just the facts"], ids: ["observation"] },
  { words: ["emotion", "emotions", "feelings", "how i feel"], ids: ["feeling"] },
  { words: ["need", "needs", "what i need", "what matters"], ids: ["need"] },
  { words: ["request", "ask", "asking", "please", "would you", "could you"], ids: ["request"] },
  { words: ["you always", "you never", "blame", "judging", "name calling", "always", "never"], ids: ["observation"] },
];
