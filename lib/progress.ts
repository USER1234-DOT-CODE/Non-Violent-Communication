"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Tiny on-device progress store (localStorage). Nothing leaves the device.
 * Activity ids are namespaced by section, e.g. "learn/observations", "games/obs-vs-eval".
 */
const KEY = "nvc.progress";

export type ProgressEntry = { completedAt: string; score?: number };
type ProgressMap = Record<string, ProgressEntry>;

function read(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "{}") as ProgressMap;
  } catch {
    return {};
  }
}

export function markComplete(activityId: string, score?: number) {
  const all = read();
  all[activityId] = { completedAt: new Date().toISOString(), score };
  window.localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new Event("nvc-progress"));
}

/** React hook: const { progress, isDone, markComplete } = useProgress(); */
export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    const sync = () => setProgress(read());
    sync();
    window.addEventListener("nvc-progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("nvc-progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isDone = useCallback((id: string) => Boolean(progress[id]), [progress]);
  return { progress, isDone, markComplete };
}

/** Generic on-device storage for a section's own data (journal entries, etc.). */
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(`nvc.${key}`);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore */
    }
  }, [key]);
  const save = useCallback(
    (next: T) => {
      setValue(next);
      window.localStorage.setItem(`nvc.${key}`, JSON.stringify(next));
    },
    [key],
  );
  return [value, save] as const;
}
