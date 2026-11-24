"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny on-device JSON store on top of localStorage, exposed to React through
 * useSyncExternalStore so every component stays in sync (and across tabs).
 */
const EVENT = "nvc-store";
const cache = new Map<string, { raw: string | null; value: unknown }>();
const fallbacks = new Map<string, unknown>();

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

function stableFallback<T>(key: string, fallback: T): T {
  if (!fallbacks.has(key)) fallbacks.set(key, fallback);
  return fallbacks.get(key) as T;
}

export function readJSON<T>(key: string, fallback: T): T {
  const fb = stableFallback(key, fallback);
  if (typeof window === "undefined") return fb;
  const raw = window.localStorage.getItem(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = fb;
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = fb;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

export function writeJSON(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT));
}

export function useStored<T>(key: string, fallback: T): T {
  return useSyncExternalStore(
    subscribe,
    () => readJSON(key, fallback),
    () => stableFallback(key, fallback),
  );
}
