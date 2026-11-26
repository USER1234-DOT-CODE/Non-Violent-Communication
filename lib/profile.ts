"use client";

import { readJSON, useStored, writeJSON } from "./local-store";

/**
 * What the learner told us during onboarding (/welcome). Stored on this device only.
 * No account, no email: people can try everything first.
 */
export type Goal = "family" | "partner" | "friends" | "work" | "school" | "self";

export type Profile = {
  onboarded: boolean;
  /** Optional first name or nickname, used only on screen. */
  name: string;
  goals: Goal[];
  /** Minutes per session the learner chose. */
  minutes: 3 | 5 | 10;
  /** Practice days per week they're aiming for. Rest days are expected, never punished. */
  daysPerWeek: 3 | 5 | 7;
};

export const GOALS: { id: Goal; label: string; kidLabel: string; emoji: string }[] = [
  { id: "family", label: "Family & parenting", kidLabel: "My family", emoji: "🏡" },
  { id: "partner", label: "My partner", kidLabel: "My family", emoji: "💞" },
  { id: "friends", label: "Friends", kidLabel: "My friends", emoji: "🤝" },
  { id: "work", label: "Work", kidLabel: "School", emoji: "💼" },
  { id: "school", label: "School or classroom", kidLabel: "School", emoji: "🏫" },
  { id: "self", label: "Being kinder to myself", kidLabel: "Being kind to me", emoji: "🌱" },
];

const KEY = "nvc.profile";
export const DEFAULT_PROFILE: Profile = { onboarded: false, name: "", goals: [], minutes: 5, daysPerWeek: 3 };

export function getProfile(): Profile {
  return { ...DEFAULT_PROFILE, ...readJSON<Partial<Profile>>(KEY, DEFAULT_PROFILE) };
}

/** const { profile, updateProfile } = useProfile(); */
export function useProfile() {
  const stored = useStored<Partial<Profile>>(KEY, DEFAULT_PROFILE);
  const profile: Profile = { ...DEFAULT_PROFILE, ...stored };
  const updateProfile = (patch: Partial<Profile>) => writeJSON(KEY, { ...getProfile(), ...patch });
  return { profile, updateProfile };
}
