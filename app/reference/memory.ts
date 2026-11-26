"use client";

import { type AgeMode } from "@/lib/age-mode";
import { useLocalState } from "@/lib/progress";

/** Favorites and recently looked-up items, saved on this device only. Keys look like "feeling:lonely". */
export const RECENT_LIMIT = 6;

export function useReferenceMemory() {
  const [favorites, saveFavorites] = useLocalState<string[]>("ref-favorites", []);
  const [recent, saveRecent] = useLocalState<string[]>("ref-recent", []);

  const toggleFavorite = (key: string) =>
    saveFavorites(favorites.includes(key) ? favorites.filter((k) => k !== key) : [...favorites, key]);

  const noteRecent = (key: string) => saveRecent([key, ...recent.filter((k) => k !== key)].slice(0, RECENT_LIMIT));

  return {
    favorites,
    isFavorite: (key: string) => favorites.includes(key),
    toggleFavorite,
    recent,
    noteRecent,
  };
}

export type ReferenceMemory = ReturnType<typeof useReferenceMemory>;

/** Tap target height: 48px for kids, 44px for everyone else. */
export function tapClass(mode: AgeMode): string {
  return mode === "kid" ? "min-h-12" : "min-h-11";
}
