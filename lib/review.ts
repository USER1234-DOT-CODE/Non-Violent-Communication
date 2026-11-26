"use client";

import { addDays, dateKey } from "./habits";
import { readJSON, useStored, writeJSON } from "./local-store";

/**
 * Spaced review (Leitner boxes). Retrieval practice spread over days is one of the
 * best-supported learning techniques, so cards come back just before you'd forget them.
 * Box 0 = new/missed (due now) … box 5 = well known (due in 14 days).
 * Card CONTENT lives in app/review/data.ts; this file only schedules card ids.
 */
const KEY = "nvc.review";
const INTERVAL_DAYS = [0, 1, 2, 4, 7, 14];

export type CardState = { box: number; due: string; seen: number; correct: number };
type ReviewMap = Record<string, CardState>;
const EMPTY: ReviewMap = {};

export function gradeCard(id: string, correct: boolean) {
  const all = { ...readJSON<ReviewMap>(KEY, EMPTY) };
  const prev = all[id] ?? { box: 0, due: dateKey(), seen: 0, correct: 0 };
  const box = correct ? Math.min(prev.box + 1, INTERVAL_DAYS.length - 1) : 0;
  all[id] = {
    box,
    // Missed cards are retried within the session, then come back tomorrow.
    due: addDays(dateKey(), correct ? INTERVAL_DAYS[box] : 1),
    seen: prev.seen + 1,
    correct: prev.correct + (correct ? 1 : 0),
  };
  writeJSON(KEY, all);
}

/** const { stateOf, isDue, dueIds, grade } = useReview(); */
export function useReview() {
  const states = useStored<ReviewMap>(KEY, EMPTY);
  const today = dateKey();
  const stateOf = (id: string): CardState | undefined => states[id];
  /** New cards (never seen) count as due. */
  const isDue = (id: string) => !states[id] || states[id].due <= today;
  const dueIds = (ids: string[]) => ids.filter(isDue);
  return { states, stateOf, isDue, dueIds, grade: gradeCard };
}
