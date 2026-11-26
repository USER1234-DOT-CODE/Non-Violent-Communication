/**
 * Licensing content. Plain wording. No prices: every paid tier says "Contact us".
 * Items marked "(planned)" are not built yet in this prototype.
 */

export type LicenseTier = {
  id: string;
  name: string;
  emoji: string;
  forWho: string;
  included: string[];
  cta: string;
};

export const LICENSE_TIERS: LicenseTier[] = [
  {
    id: "free",
    name: "Free for families and teachers",
    emoji: "🏡",
    forWho: "Parents, caregivers, and individual teachers who want to use the core practice.",
    included: [
      "Core practice: lessons, games, stories, drills, check-ins, and real-life missions",
      "Family activities and printable lesson plans",
      "Progress that stays on your device",
      "No ads, ever",
    ],
    cta: "Free to start. No account needed.",
  },
  {
    id: "school-district",
    name: "School / District",
    emoji: "🏫",
    forWho: "Schools and districts that want a defined use, such as a weekly 10-minute advisory block.",
    included: [
      "Everything in the free tier, for every class in the school or district",
      "Per-student reporting (planned)",
      "Rostering with Clever or ClassLink (planned)",
      "Student data privacy agreement for your district (planned)",
      "Staff training and a parent-night guide",
    ],
    cta: "Contact us for pricing",
  },
  {
    id: "organization",
    name: "Organizations",
    emoji: "🏢",
    forWho: "Teams, school counselors, and clinics that want to use Heartwise with groups.",
    included: [
      "Team and group setup",
      "Training for counselors and facilitators",
      "Guidance for using Heartwise in group settings",
      "Heartwise is a learning tool, not a substitute for therapy or clinical care",
    ],
    cta: "Contact us for pricing",
  },
];

export const PRIVACY_COMMITMENTS: string[] = [
  "Designed with children’s privacy laws, such as COPPA, in mind. This is a design goal, not a legal certification.",
  "No ads, ever.",
  "We do not sell personal data.",
  "On-device by default: progress and personal notes stay on the device that made them.",
  "No accounts are needed to try the app.",
  "The AI practice partner is turned off for children under 13.",
];
