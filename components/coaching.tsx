"use client";

import type { Coaching, SafetyNotice } from "@/lib/ai/schemas";
import { COMPONENTS } from "@/lib/nvc-data";
import { useAgeMode } from "@/lib/age-mode";

/** Shows AI (or demo) coaching on the four parts. Used by drills and the practice partner. */
export function CoachingPanel({ coaching, mode }: { coaching: Coaching; mode?: "ai" | "demo" }) {
  const { ageMode } = useAgeMode();
  return (
    <div className="mt-3 rounded-2xl border border-line bg-surface-2 p-4 text-sm">
      <div className="mb-2 flex items-center justify-between">
        <p className="font-extrabold">Coach notes</p>
        {mode === "demo" && <span className="text-xs text-muted">Demo coach (offline)</span>}
      </div>
      <ul className="space-y-2">
        {COMPONENTS.map((c) => {
          const item = coaching[c.id];
          return (
            <li key={c.id} className="flex gap-2">
              <span aria-hidden>{item.present ? "✅" : "➕"}</span>
              <span>
                <span className="font-bold">
                  {c.emoji} {ageMode === "kid" ? c.kidLabel : c.label}:
                </span>{" "}
                {item.note}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-good">🌟 {coaching.encouragement}</p>
      <p className="mt-2">
        <span className="font-bold">One way to say it: </span>
        <em>“{coaching.suggestion}”</em>
      </p>
    </div>
  );
}

/** Shown instead of any AI content when the safety screen trips. */
export function SafetyPanel({ safety }: { safety: SafetyNotice }) {
  return (
    <div role="alert" className="rounded-2xl border-2 border-warn bg-warn-soft p-5">
      <p className="font-extrabold">💛 Let&apos;s pause here</p>
      <p className="mt-1">{safety.message}</p>
      <ul className="mt-3 space-y-1 text-sm">
        {safety.resources.map((r) => (
          <li key={r.label}>
            <span className="font-bold">{r.label}:</span> {r.detail}
          </li>
        ))}
      </ul>
    </div>
  );
}
