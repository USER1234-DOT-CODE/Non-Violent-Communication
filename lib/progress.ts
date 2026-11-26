"use client";

import { useCallback } from "react";
import { logPractice } from "./habits";
import { readJSON, useStored, writeJSON } from "./local-store";

/**
 * Tiny on-device progress store (localStorage). Nothing leaves the device.
 * Activity ids are namespaced by section, e.g. "learn/observations", "games/obs-vs-eval".
 */
const KEY = "nvc.progress";
const EMPTY: ProgressMap = {};

export type ProgressEntry = { completedAt: string; score?: number };
type ProgressMap = Record<string, ProgressEntry>;

export function markComplete(activityId: string, score?: number) {
  const all = { ...readJSON<ProgressMap>(KEY, EMPTY) };
  const prev = all[activityId]?.score;
  // Keep the best score across attempts.
  const best = score === undefined ? prev : prev === undefined ? score : Math.max(prev, score);
  all[activityId] = { completedAt: new Date().toISOString(), score: best };
  writeJSON(KEY, all);
  logPractice(10); // counts today toward the weekly rhythm
}

/** React hook: const { progress, isDone, markComplete } = useProgress(); */
export function useProgress() {
  const progress = useStored<ProgressMap>(KEY, EMPTY);
  const isDone = useCallback((id: string) => Boolean(progress[id]), [progress]);
  return { progress, isDone, markComplete };
}

/** Generic on-device storage for a section's own data (journal entries, etc.). */
export function useLocalState<T>(key: string, initial: T) {
  const fullKey = `nvc.${key}`;
  const value = useStored<T>(fullKey, initial);
  const save = useCallback((next: T) => writeJSON(fullKey, next), [fullKey]);
  return [value, save] as const;
}
