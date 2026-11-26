/**
 * CASEL mapping. This is Heartwise's own mapping of its activity types to the five CASEL SEL
 * competencies. It is not endorsed by CASEL. Edit the levels here; the page only renders them.
 */

export const CASEL_COMPETENCIES = [
  { id: "sa", name: "Self-awareness" },
  { id: "sm", name: "Self-management" },
  { id: "soc", name: "Social awareness" },
  { id: "rs", name: "Relationship skills" },
  { id: "rdm", name: "Responsible decision-making" },
] as const;

export type CaselId = (typeof CASEL_COMPETENCIES)[number]["id"];
export type CaselLevel = "primary" | "secondary" | "none";

export type CaselRow = {
  activity: string;
  example: string;
  levels: Record<CaselId, CaselLevel>;
};

export const CASEL_ROWS: CaselRow[] = [
  {
    activity: "Lessons",
    example: "Observations, feelings, needs, requests",
    levels: { sa: "primary", sm: "none", soc: "secondary", rs: "secondary", rdm: "secondary" },
  },
  {
    activity: "Games",
    example: "Observation or judgment sorts",
    levels: { sa: "secondary", sm: "none", soc: "primary", rs: "none", rdm: "secondary" },
  },
  {
    activity: "Stories",
    example: "The playground, phone at dinner",
    levels: { sa: "secondary", sm: "none", soc: "primary", rs: "secondary", rdm: "none" },
  },
  {
    activity: "Drills",
    example: "Say it kindly, swing turn",
    levels: { sa: "none", sm: "secondary", soc: "secondary", rs: "primary", rdm: "none" },
  },
  {
    activity: "Check-in",
    example: "How do I feel today?",
    levels: { sa: "primary", sm: "primary", soc: "none", rs: "none", rdm: "none" },
  },
  {
    activity: "Missions",
    example: "Real-life camera eyes, guess a feeling",
    levels: { sa: "secondary", sm: "secondary", soc: "none", rs: "primary", rdm: "primary" },
  },
  {
    activity: "AI practice",
    example: "Practice with a role-play partner (teens and adults)",
    levels: { sa: "none", sm: "secondary", soc: "secondary", rs: "primary", rdm: "secondary" },
  },
  {
    activity: "Kids together",
    example: "Do it together with a grown-up",
    levels: { sa: "secondary", sm: "none", soc: "primary", rs: "primary", rdm: "none" },
  },
];

export const LEVEL_LABEL: Record<CaselLevel, string> = {
  primary: "Primary",
  secondary: "Secondary",
  none: "Not a focus",
};

export const LEVEL_SYMBOL: Record<CaselLevel, string> = {
  primary: "●",
  secondary: "◐",
  none: "–",
};
