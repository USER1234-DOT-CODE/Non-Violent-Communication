"use client";

import { useEffect, type ReactNode } from "react";
import { useStored, writeJSON } from "./local-store";

/**
 * Age mode adapts wording and safety rules across the app.
 * - "kid":   roughly ages 5–12. Picture-first, read-aloud, no open-ended AI chat.
 * - "teen":  13–17.
 * - "adult": 18+.
 */
export type AgeMode = "kid" | "teen" | "adult";

const STORAGE_KEY = "nvc.ageMode";
const DEFAULT: AgeMode = "adult";

function normalize(v: unknown): AgeMode {
  return v === "kid" || v === "teen" || v === "adult" ? v : DEFAULT;
}

/** Keeps <html data-age> in sync so CSS can adapt (bigger text in kid mode). */
export function AgeModeProvider({ children }: { children: ReactNode }) {
  const { ageMode } = useAgeMode();
  useEffect(() => {
    document.documentElement.dataset.age = ageMode;
  }, [ageMode]);
  return <>{children}</>;
}

/** Read the current age mode in any client component. */
export function useAgeMode() {
  const ageMode = normalize(useStored<unknown>(STORAGE_KEY, DEFAULT));
  const setAgeMode = (m: AgeMode) => writeJSON(STORAGE_KEY, m);
  return { ageMode, setAgeMode };
}

/** Pick wording by age: pickByAge(ageMode, { kid: "...", adult: "..." }). teen falls back to adult. */
export function pickByAge<T>(mode: AgeMode, options: { kid: T; adult: T; teen?: T }): T {
  if (mode === "kid") return options.kid;
  if (mode === "teen") return options.teen ?? options.adult;
  return options.adult;
}
