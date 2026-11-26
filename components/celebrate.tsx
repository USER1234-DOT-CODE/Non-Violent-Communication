"use client";

import { useEffect, useRef } from "react";
import { pickByAge, useAgeMode } from "@/lib/age-mode";
import { prefersReducedMotion } from "@/lib/settings";
import { playChime } from "@/lib/sound";
import { Button } from "./ui";

/**
 * Praise EFFORT and strategy, not ability ("you kept going", not "you're so smart").
 * Research on kids' feedback shows effort praise builds persistence.
 */
const PRAISE = {
  kid: ["You kept trying. That's how brains grow!", "You did it, one step at a time!", "Great listening, and great trying!", "You worked hard on that!"],
  adult: ["Nice work. Practice is what makes this natural.", "That's a real rep. It gets easier each time.", "You stayed with it. That's the skill.", "Well done. Small reps add up."],
};

export function effortPraise(ageMode: "kid" | "teen" | "adult", seed = Date.now()): string {
  const list = ageMode === "kid" ? PRAISE.kid : PRAISE.adult;
  return list[Math.abs(seed) % list.length];
}

const CONFETTI = ["🎉", "✨", "💛", "🌱", "⭐", "💚", "🎈", "🌟"];

/**
 * Finish-of-activity celebration. Shows a short burst (skipped with reduced motion),
 * plays a soft chime if sounds are on, and offers a next action.
 *   <Celebration show={done} title="Lesson complete" onClose={() => setDone(false)} nextHref="/path" />
 */
export function Celebration({
  show,
  title,
  message,
  emoji = "🎉",
  onClose,
  nextHref,
  nextLabel,
}: {
  show: boolean;
  title?: string;
  message?: string;
  emoji?: string;
  onClose: () => void;
  nextHref?: string;
  nextLabel?: string;
}) {
  const { ageMode } = useAgeMode();
  const closeRef = useRef<HTMLButtonElement>(null);
  // Keep the latest onClose without re-running the effect (callers often pass inline arrows).
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const reduced = typeof window !== "undefined" && prefersReducedMotion();

  useEffect(() => {
    if (!show) return;
    playChime();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show]);

  if (!show) return null;
  const heading = title ?? pickByAge(ageMode, { kid: "Hooray!", adult: "Nicely done" });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" role="dialog" aria-modal="true" aria-labelledby="celebrate-title">
      {!reduced && (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {CONFETTI.concat(CONFETTI).map((c, i) => (
            <span key={i} className="nvc-confetti absolute text-2xl" style={{ left: `${(i * 6.1) % 100}%`, animationDelay: `${(i % 8) * 0.08}s` }}>
              {c}
            </span>
          ))}
        </div>
      )}
      <div className={`relative w-full max-w-sm rounded-3xl bg-surface p-6 text-center shadow-xl ${reduced ? "" : "nvc-pop"}`}>
        <p className="text-5xl" aria-hidden>
          {emoji}
        </p>
        <h2 id="celebrate-title" className="mt-2 text-2xl font-extrabold">
          {heading}
        </h2>
        <p className="mt-2 text-muted" role="status">
          {message ?? effortPraise(ageMode)}
        </p>
        <div className="mt-5 flex flex-col gap-2">
          {nextHref && (
            <a href={nextHref} className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 py-2 font-bold text-primary-ink hover:opacity-90">
              {nextLabel ?? pickByAge(ageMode, { kid: "What's next?", adult: "Next step" })}
            </a>
          )}
          <Button ref={closeRef} variant={nextHref ? "secondary" : "primary"} onClick={onClose} className="min-h-12">
            {pickByAge(ageMode, { kid: "Yay! Close", adult: "Close" })}
          </Button>
        </div>
      </div>
    </div>
  );
}
