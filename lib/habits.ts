"use client";

import { readJSON, useStored, writeJSON } from "./local-store";

/**
 * Gentle practice rhythm. Research on streaks shows they lift return visits but also cause
 * "streak anxiety" and guilt when broken. So Heartwise tracks a WEEKLY rhythm
 * (e.g. 3 of 7 days) instead of a fragile daily streak: rest days are normal, nothing is lost.
 * Every markComplete() call logs today as a practice day automatically.
 */
const KEY = "nvc.activity";
type ActivityLog = { days: Record<string, number>; points: number };
const EMPTY: ActivityLog = { days: {}, points: 0 };

/** Local date as "YYYY-MM-DD". */
export function dateKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function addDays(key: string, n: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return dateKey(new Date(y, m - 1, d + n));
}

/** Record one practice moment today. Called by markComplete(). */
export function logPractice(points = 10) {
  const log = readJSON<ActivityLog>(KEY, EMPTY);
  const today = dateKey();
  writeJSON(KEY, { days: { ...log.days, [today]: (log.days[today] ?? 0) + 1 }, points: log.points + points });
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export type WeekDay = { key: string; label: string; done: boolean; isToday: boolean; isFuture: boolean };

/**
 * const { week, daysThisWeek, practicedToday, totalDays, points } = useHabits();
 * `week` is Monday→Sunday of the current week.
 */
export function useHabits() {
  const log = useStored<ActivityLog>(KEY, EMPTY);
  const today = dateKey();
  const now = new Date();
  const mondayOffset = (now.getDay() + 6) % 7; // 0 = Monday
  const monday = addDays(today, -mondayOffset);
  const week: WeekDay[] = DAY_LABELS.map((label, i) => {
    const key = addDays(monday, i);
    return { key, label, done: Boolean(log.days[key]), isToday: key === today, isFuture: i > mondayOffset };
  });
  return {
    week,
    daysThisWeek: week.filter((d) => d.done).length,
    practicedToday: Boolean(log.days[today]),
    todayCount: log.days[today] ?? 0,
    totalDays: Object.keys(log.days).length,
    points: log.points,
  };
}
