/**
 * The pilot PLAN. Nothing here is a result. No pilot has been run yet.
 */

export const PILOT_SUMMARY =
  "A four-week pilot in one classroom or one family group. We want to learn whether practice changes how people talk about conflict, and whether it fits into a short, regular routine.";

export const PILOT_WEEKS: { when: string; title: string; body: string }[] = [
  {
    when: "Before week 1",
    title: "Set up in about 30 minutes",
    body: "Teachers or families agree on a purpose, such as one 10-minute advisory block a week, and on what stays private. Schools sign the privacy agreement first. Everyone takes the starting measures below.",
  },
  {
    when: "Weeks 1–3",
    title: "Practice on a schedule",
    body: "Use Heartwise about three times a week: a lesson or story, then a drill, then a mission at home or at school. Nobody is penalized for missed days. We ask people to note what got in the way.",
  },
  {
    when: "Week 4",
    title: "Repeat the measures",
    body: "Take the same role-play and observation checklist again, then a short debrief with participants about what helped and what did not.",
  },
];

export const PILOT_MEASURES: { name: string; what: string; how: string }[] = [
  {
    name: "Blind-scored role-play",
    what: "How someone responds to a short, realistic disagreement, before and after the pilot.",
    how: "Given a short scenario, a participant replies in writing or aloud without Heartwise open. Names are removed. Two raters who do not know whether it is the start or week 4 score each reply against a four-part rubric: observation, feeling, need, request (0 to 2 each).",
  },
  {
    name: "Observation checklist",
    what: "What a teacher or parent sees in everyday talk.",
    how: "A six-item checklist, for example “names a feeling without blaming” or “asks for something specific”. Rated never, sometimes or often. Completed at the start and at week 4, by someone who does not know the rater scores.",
  },
  {
    name: "Use at 7 and 30 days",
    what: "Whether people come back, and for how long.",
    how: "Share of participants who used Heartwise at least once in the first 7 days and in the first 30 days, plus minutes per week against the 10-minute purpose. This is reported as use, not as skill.",
  },
];

export const EFFECT_EXPECTATION =
  "We expect modest effects. For a four-week pilot, we plan for small-to-moderate changes on the role-play rubric, at most about d = 0.3 to 0.5. (d is a standardized effect size: about 0.2 is small and 0.5 is moderate.) Company-reported numbers are often larger and are rarely blind-scored. A result close to zero is a real possibility, and we will report it.";

export const ESSA_TIERS: { tier: string; name: string; meaning: string }[] = [
  { tier: "Tier 1", name: "Strong", meaning: "Evidence from at least one well-designed randomized controlled trial." },
  { tier: "Tier 2", name: "Moderate", meaning: "Evidence from a quasi-experimental study, such as a matched comparison group." },
  { tier: "Tier 3", name: "Promising", meaning: "Evidence from a correlational study that controls for other factors." },
  { tier: "Tier 4", name: "Demonstrates a rationale", meaning: "A clear logic model and a planned study, with no outcome evidence yet." },
];

export const WHERE_WE_STAND =
  "We have no outcome evidence in any ESSA tier yet. A single-group pilot like this one can show whether skills change over four weeks. It cannot show that Heartwise caused the change. A comparison group is needed before we would claim Tier 2 or above.";
