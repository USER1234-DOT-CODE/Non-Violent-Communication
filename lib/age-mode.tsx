"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/**
 * Age mode adapts wording and safety rules across the app.
 * - "kid":   roughly ages 5–12. Picture-first, read-aloud, no open-ended AI chat.
 * - "teen":  13–17.
 * - "adult": 18+.
 */
export type AgeMode = "kid" | "teen" | "adult";

const STORAGE_KEY = "nvc.ageMode";

type Ctx = { ageMode: AgeMode; setAgeMode: (m: AgeMode) => void };
const AgeModeContext = createContext<Ctx>({ ageMode: "adult", setAgeMode: () => {} });

export function AgeModeProvider({ children }: { children: ReactNode }) {
  const [ageMode, setAgeModeState] = useState<AgeMode>("adult");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as AgeMode | null;
    if (saved === "kid" || saved === "teen" || saved === "adult") setAgeModeState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.age = ageMode;
  }, [ageMode]);

  const setAgeMode = (m: AgeMode) => {
    setAgeModeState(m);
    window.localStorage.setItem(STORAGE_KEY, m);
  };

  return <AgeModeContext.Provider value={{ ageMode, setAgeMode }}>{children}</AgeModeContext.Provider>;
}

/** Read the current age mode in any client component. */
export function useAgeMode() {
  return useContext(AgeModeContext);
}

/** Pick wording by age: pickByAge(ageMode, { kid: "...", adult: "..." }). teen falls back to adult. */
export function pickByAge<T>(mode: AgeMode, options: { kid: T; adult: T; teen?: T }): T {
  if (mode === "kid") return options.kid;
  if (mode === "teen") return options.teen ?? options.adult;
  return options.adult;
}
